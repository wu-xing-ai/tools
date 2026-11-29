((root) => {
  'use strict';

  function lineColAt(text, pos) {
    const clamped = Math.max(0, Math.min(pos, text.length));
    let line = 1;
    let col = 1;
    for (let i = 0; i < clamped; i += 1) {
      if (text[i] === '\n') {
        line += 1;
        col = 1;
      } else {
        col += 1;
      }
    }
    return { line, col };
  }

  function buildCodeSnippet(raw, line, col) {
    if (!raw) return null;
    const lines = raw.replace(/\r\n/g, '\n').split('\n');
    const targetLine = Math.max(1, Math.min(line || lines.length, lines.length));
    const startLine = Math.max(1, targetLine - 1);
    const endLine = Math.min(lines.length, targetLine + 1);
    const targetText = lines[targetLine - 1] || '';
    const targetCol = Math.max(1, Math.min(col || targetText.length + 1, targetText.length + 1));

    const snippetLines = [];
    for (let ln = startLine; ln <= endLine; ln += 1) {
      snippetLines.push({
        num: ln,
        text: lines[ln - 1],
        isError: ln === targetLine,
        caretCol: ln === targetLine ? targetCol : null,
      });
    }
    return {
      line: targetLine,
      col: targetCol,
      lines: snippetLines,
    };
  }

  function extractErrorLocation(raw, err) {
    const msg = String(err && err.message ? err.message : err);
    const normalized = raw.replace(/\r\n/g, '\n');

    const lcMatch = msg.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lcMatch) {
      return { line: Number(lcMatch[1]), col: Number(lcMatch[2]), detail: msg };
    }

    const posMatch = msg.match(/position\s+(\d+)/i);
    if (posMatch) {
      const lc = lineColAt(normalized, Number(posMatch[1]));
      return { line: lc.line, col: lc.col, detail: msg };
    }

    if (/unexpected end of json input/i.test(msg)) {
      const lines = normalized.split('\n');
      let ln = lines.length;
      while (ln > 1 && lines[ln - 1].trim() === '') ln -= 1;
      return { line: ln, col: lines[ln - 1].length + 1, detail: msg };
    }

    return { line: 1, col: 1, detail: msg };
  }

  function diagnoseError(raw, err) {
    const normalized = raw.replace(/\r\n/g, '\n');
    const loc = extractErrorLocation(normalized, err);
    const snippet = buildCodeSnippet(normalized, loc.line, loc.col);
    const lines = normalized.split('\n');
    const errLineText = lines[(loc.line || 1) - 1] || '';
    const msg = loc.detail;

    let reasonKey = 'generic';
    if (/```/.test(normalized)) {
      reasonKey = 'markdownFence';
    } else if (/^\s*\/\//.test(errLineText) || /\/\/|\/\*/.test(errLineText)) {
      reasonKey = 'comments';
    } else if (/,\s*[}\]]/.test(normalized)) {
      reasonKey = 'trailingComma';
    } else if (/'[^']*'/.test(errLineText) || /unexpected token\s*'/i.test(msg)) {
      reasonKey = 'singleQuote';
    } else if (/expected property name|expected double-quoted property name/i.test(msg)) {
      reasonKey = 'unquotedKey';
    } else if (/\b(True|False|None|undefined|NaN|Infinity)\b/.test(errLineText)) {
      reasonKey = 'nonJsonLiteral';
    } else if (/expected\s*','\s*or/i.test(msg)) {
      reasonKey = 'missingComma';
    } else if (/unterminated string|bad control character/i.test(msg)) {
      reasonKey = 'unterminatedOrControl';
    } else if (/unexpected end of json input/i.test(msg)) {
      reasonKey = 'unexpectedEof';
    }

    return {
      line: loc.line,
      col: loc.col,
      detail: msg,
      reasonKey,
      snippet,
    };
  }

  function pushIssue(issuesMap, code, line, extra) {
    if (!issuesMap.has(code)) {
      issuesMap.set(code, { code, lines: [], count: 0, extra: extra || null });
    }
    const entry = issuesMap.get(code);
    entry.count += 1;
    if (line && !entry.lines.includes(line)) {
      entry.lines.push(line);
    }
  }

  // Step 1: Strip Markdown fences or surrounding prose
  function stripWrapper(text, issuesMap) {
    const normalized = text.replace(/\r\n/g, '\n');

    // Check for ```json ... ``` or ``` ... ```
    const fenceRe = /```(?:json|jsonc|json5|js|javascript)?\s*\n([\s\S]*?)```/i;
    const fenceMatch = normalized.match(fenceRe);
    if (fenceMatch) {
      const startLine = lineColAt(normalized, fenceMatch.index).line;
      pushIssue(issuesMap, 'markdownFence', startLine);
      return fenceMatch[1].trim();
    }

    // Check for unclosed ```json fence (even with leading prose)
    const openFenceRe = /```(?:json|jsonc|json5|js|javascript)?\s*\n([\s\S]*)$/i;
    const openMatch = normalized.match(openFenceRe);
    if (openMatch) {
      pushIssue(issuesMap, 'markdownFence', lineColAt(normalized, openMatch.index).line);
      return openMatch[1].replace(/\n\s*```\s*$/, '').trim();
    }

    // Check for leading/trailing prose wrapper (e.g., "Here is the JSON:\n{ ... }\nHope this helps!")
    const trimmed = normalized.trim();
    if (trimmed && trimmed[0] !== '{' && trimmed[0] !== '[' && trimmed[0] !== '"') {
      const firstObj = normalized.indexOf('{');
      const firstArr = normalized.indexOf('[');
      let startIdx = -1;
      let openCh = '{';
      let closeCh = '}';
      if (firstObj !== -1 && (firstArr === -1 || firstObj < firstArr)) {
        startIdx = firstObj;
        openCh = '{';
        closeCh = '}';
      } else if (firstArr !== -1) {
        startIdx = firstArr;
        openCh = '[';
        closeCh = ']';
      }
      if (startIdx !== -1) {
        const lastClose = normalized.lastIndexOf(closeCh);
        const extracted = lastClose > startIdx
          ? normalized.slice(startIdx, lastClose + 1)
          : normalized.slice(startIdx);
        if (extracted.length >= 2 && extracted[0] === openCh) {
          pushIssue(issuesMap, 'proseWrapper', lineColAt(normalized, startIdx).line);
          return extracted;
        }
      }
    }

    return normalized;
  }

  // Step 2: Token-aware lexical repair
  function lexicalPass(src, issuesMap) {
    let out = '';
    let i = 0;
    let line = 1;
    const len = src.length;

    const isIdentStart = (ch) => /[A-Za-z_$]/.test(ch);
    const isIdentChar = (ch) => /[A-Za-z0-9_$-]/.test(ch);

    // Track whether the previous significant non-whitespace char could precede an object key
    let prevSig = '';

    while (i < len) {
      const ch = src[i];

      // Normalize curly double quotes
      if (ch === '\u201C' || ch === '\u201D') {
        pushIssue(issuesMap, 'smartQuotes', line);
        out += '"';
        prevSig = '"';
        i += 1;
        continue;
      }

      // Normalize curly single quotes to straight single quote for handling below
      if (ch === '\u2018' || ch === '\u2019') {
        pushIssue(issuesMap, 'smartQuotes', line);
        // fall through by treating as single quote
      }

      // Line comment //
      if (ch === '/' && src[i + 1] === '/') {
        pushIssue(issuesMap, 'lineComment', line);
        i += 2;
        while (i < len && src[i] !== '\n') i += 1;
        continue;
      }

      // Block comment /* ... */
      if (ch === '/' && src[i + 1] === '*') {
        pushIssue(issuesMap, 'blockComment', line);
        i += 2;
        while (i < len && !(src[i] === '*' && src[i + 1] === '/')) {
          if (src[i] === '\n') {
            line += 1;
            out += '\n';
          }
          i += 1;
        }
        if (i < len) i += 2;
        continue;
      }

      // Double-quoted string
      if (ch === '"') {
        out += '"';
        i += 1;
        let closed = false;
        while (i < len) {
          const c = src[i];
          if (c === '\\') {
            if (i + 1 < len) {
              out += c + src[i + 1];
              if (src[i + 1] === '\n') line += 1;
              i += 2;
            } else {
              out += '\\\\';
              i += 1;
            }
            continue;
          }
          if (c === '"') {
            out += '"';
            i += 1;
            closed = true;
            break;
          }
          if (c === '\n') {
            pushIssue(issuesMap, 'unescapedControl', line);
            out += '\\n';
            line += 1;
            i += 1;
            continue;
          }
          if (c === '\r') {
            pushIssue(issuesMap, 'unescapedControl', line);
            out += '\\r';
            i += 1;
            continue;
          }
          if (c === '\t') {
            pushIssue(issuesMap, 'unescapedControl', line);
            out += '\\t';
            i += 1;
            continue;
          }
          out += c;
          i += 1;
        }
        if (!closed) {
          pushIssue(issuesMap, 'unclosedString', line);
          out += '"';
        }
        prevSig = '"';
        continue;
      }

      // Single-quoted string -> double-quoted string
      if (ch === "'" || ch === '\u2018' || ch === '\u2019') {
        pushIssue(issuesMap, 'singleQuote', line);
        out += '"';
        i += 1;
        let closed = false;
        while (i < len) {
          const c = src[i];
          if (c === '\\') {
            const next = src[i + 1];
            if (next === "'") {
              out += "'";
              i += 2;
              continue;
            }
            if (i + 1 < len) {
              out += c + next;
              if (next === '\n') line += 1;
              i += 2;
              continue;
            }
          }
          if (c === "'" || c === '\u2018' || c === '\u2019') {
            out += '"';
            i += 1;
            closed = true;
            break;
          }
          if (c === '"') {
            out += '\\"';
            i += 1;
            continue;
          }
          if (c === '\n') {
            pushIssue(issuesMap, 'unescapedControl', line);
            out += '\\n';
            line += 1;
            i += 1;
            continue;
          }
          if (c === '\t') {
            pushIssue(issuesMap, 'unescapedControl', line);
            out += '\\t';
            i += 1;
            continue;
          }
          out += c;
          i += 1;
        }
        if (!closed) {
          pushIssue(issuesMap, 'unclosedString', line);
          out += '"';
        }
        prevSig = '"';
        continue;
      }

      // Identifiers: either unquoted object keys or Python/JS literals
      if (isIdentStart(ch) || (ch === '-' && src.slice(i, i + 9) === '-Infinity')) {
        let end = i + 1;
        if (ch === '-') {
          end = i + 9;
        } else {
          while (end < len && isIdentChar(src[end])) end += 1;
        }
        const word = src.slice(i, end);

        // Peek ahead past whitespace to see if followed by ':'
        let peek = end;
        while (peek < len && (src[peek] === ' ' || src[peek] === '\t')) peek += 1;
        const followedByColon = src[peek] === ':';

        if (followedByColon && (prevSig === '{' || prevSig === ',' || prevSig === '' || prevSig === '"' || prevSig === '}' || prevSig === ']' || /[0-9a-zA-Z]/.test(prevSig))) {
          pushIssue(issuesMap, 'unquotedKey', line);
          out += `"${word}"`;
          prevSig = '"';
          i = end;
          continue;
        }

        // Python / JS literal conversion
        if (word === 'True') {
          pushIssue(issuesMap, 'nonJsonLiteral', line);
          out += 'true';
          prevSig = 'e';
          i = end;
          continue;
        }
        if (word === 'False') {
          pushIssue(issuesMap, 'nonJsonLiteral', line);
          out += 'false';
          prevSig = 'e';
          i = end;
          continue;
        }
        if (word === 'None' || word === 'undefined' || word === 'NaN' || word === 'Infinity' || word === '-Infinity') {
          pushIssue(issuesMap, 'nonJsonLiteral', line);
          out += 'null';
          prevSig = 'l';
          i = end;
          continue;
        }

        out += word;
        prevSig = word[word.length - 1];
        i = end;
        continue;
      }

      if (ch === '\n') {
        line += 1;
      }
      if (!/\s/.test(ch)) {
        prevSig = ch;
      }
      out += ch;
      i += 1;
    }

    return out;
  }

  // Step 3: Tokenize cleaned JSON for structural repair (trailing commas, missing commas, unclosed brackets)
  function tokenize(src) {
    const tokens = [];
    let i = 0;
    let line = 1;
    const len = src.length;

    while (i < len) {
      const ch = src[i];
      if (ch === ' ' || ch === '\t' || ch === '\r') {
        i += 1;
        continue;
      }
      if (ch === '\n') {
        line += 1;
        i += 1;
        continue;
      }
      if (ch === '{' || ch === '}' || ch === '[' || ch === ']' || ch === ':' || ch === ',') {
        tokens.push({ type: ch, value: ch, line });
        i += 1;
        continue;
      }
      if (ch === '"') {
        let j = i + 1;
        while (j < len) {
          if (src[j] === '\\') {
            j += 2;
            continue;
          }
          if (src[j] === '"') {
            j += 1;
            break;
          }
          j += 1;
        }
        tokens.push({ type: 'string', value: src.slice(i, j), line });
        i = j;
        continue;
      }
      // Number or literal
      let j = i;
      while (j < len && !/[\s{}\[\]:,]/.test(src[j])) j += 1;
      const val = src.slice(i, j);
      const isLit = val === 'true' || val === 'false' || val === 'null';
      const isNum = /^-?\d+(?:\.\d+)?(?:[eE][+-]?\d+)?$/.test(val);
      tokens.push({ type: isLit ? 'literal' : (isNum ? 'number' : 'raw'), value: val, line });
      i = j;
    }
    return tokens;
  }

  function isValueEnd(tok) {
    return tok && (tok.type === 'string' || tok.type === 'number' || tok.type === 'literal' || tok.type === '}' || tok.type === ']');
  }

  function isValueStart(tok) {
    return tok && (tok.type === 'string' || tok.type === 'number' || tok.type === 'literal' || tok.type === '{' || tok.type === '[');
  }

  function structuralPass(src, issuesMap) {
    const tokens = tokenize(src);
    if (tokens.length === 0) return src;

    const fixed = [];
    const stack = []; // '{' or '['

    for (let i = 0; i < tokens.length; i += 1) {
      const tok = tokens[i];
      const prev = fixed.length > 0 ? fixed[fixed.length - 1] : null;
      const next = i + 1 < tokens.length ? tokens[i + 1] : null;

      // Remove trailing comma before } or ] and duplicate commas
      if (tok.type === ',') {
        if (!next || next.type === '}' || next.type === ']') {
          pushIssue(issuesMap, 'trailingComma', tok.line);
          continue;
        }
        if (!prev || prev.type === ',' || prev.type === '{' || prev.type === '[' || prev.type === ':') {
          pushIssue(issuesMap, 'trailingComma', tok.line);
          continue;
        }
        fixed.push(tok);
        continue;
      }

      // Insert missing comma between adjacent values / properties
      if (isValueEnd(prev) && isValueStart(tok)) {
        const container = stack[stack.length - 1];
        if (container === '[' || container === '{') {
          // Make sure prev is not an object key right before ':' (which would have tok.type === ':')
          pushIssue(issuesMap, 'missingComma', tok.line);
          fixed.push({ type: ',', value: ',', line: tok.line });
        }
      }

      if (tok.type === '{' || tok.type === '[') {
        stack.push(tok.type);
        fixed.push(tok);
        continue;
      }

      if (tok.type === '}' || tok.type === ']') {
        const expectedOpen = tok.type === '}' ? '{' : '[';
        if (stack.length > 0 && stack[stack.length - 1] === expectedOpen) {
          stack.pop();
          fixed.push(tok);
        } else if (stack.length > 0) {
          // Mismatched closer: close top container instead
          const top = stack.pop();
          const properClose = top === '{' ? '}' : ']';
          pushIssue(issuesMap, 'unclosedBracket', tok.line);
          fixed.push({ type: properClose, value: properClose, line: tok.line });
        }
        continue;
      }

      fixed.push(tok);
    }

    // Balance any unclosed brackets/braces at EOF
    const lastLine = fixed.length > 0 ? fixed[fixed.length - 1].line : 1;
    while (stack.length > 0) {
      const top = stack.pop();
      const closeChar = top === '{' ? '}' : ']';
      pushIssue(issuesMap, 'unclosedBracket', lastLine);
      fixed.push({ type: closeChar, value: closeChar, line: lastLine });
    }

    return fixed.map((t) => t.value).join(' ');
  }

  function buildLineDiff(beforeRaw, afterFormatted) {
    const beforeLines = beforeRaw.replace(/\r\n/g, '\n').split('\n');
    const afterLines = afterFormatted.replace(/\r\n/g, '\n').split('\n');
    const maxLen = Math.max(beforeLines.length, afterLines.length);
    const changes = [];
    for (let i = 0; i < maxLen; i += 1) {
      const b = beforeLines[i];
      const a = afterLines[i];
      if (b !== a) {
        changes.push({
          line: i + 1,
          before: b === undefined ? '' : b,
          after: a === undefined ? '' : a,
        });
      }
    }
    return {
      beforeLineCount: beforeLines.length,
      afterLineCount: afterLines.length,
      changedCount: changes.length,
      preview: changes.slice(0, 6),
    };
  }

  function repairJson(raw, indentValue = 2) {
    const trimmed = (raw || '').trim();
    if (!trimmed) {
      return { ok: false, issues: [], repaired: '', parsed: null, changed: false };
    }

    // Check if already valid
    try {
      const alreadyValid = JSON.parse(trimmed);
      return {
        ok: true,
        alreadyValid: true,
        changed: false,
        parsed: alreadyValid,
        repaired: JSON.stringify(alreadyValid, null, indentValue),
        issues: [],
        diff: null,
      };
    } catch {
      // Proceed to repair
    }

    const issuesMap = new Map();
    let candidate = stripWrapper(raw, issuesMap);
    candidate = lexicalPass(candidate, issuesMap);
    candidate = structuralPass(candidate, issuesMap);

    try {
      const parsed = JSON.parse(candidate);
      const formatted = JSON.stringify(parsed, null, indentValue);
      return {
        ok: true,
        alreadyValid: false,
        changed: true,
        parsed,
        repaired: formatted,
        issues: Array.from(issuesMap.values()),
        diff: buildLineDiff(raw, formatted),
      };
    } catch (err) {
      return {
        ok: false,
        alreadyValid: false,
        changed: false,
        parsed: null,
        repaired: candidate,
        issues: Array.from(issuesMap.values()),
        error: diagnoseError(candidate, err),
      };
    }
  }

  const api = {
    diagnoseError,
    repairJson,
    buildCodeSnippet,
  };

  if (typeof module !== 'undefined' && module.exports) {
    module.exports = api;
  } else {
    root.SmartJsonRepair = api;
  }
})(typeof window !== 'undefined' ? window : globalThis);
