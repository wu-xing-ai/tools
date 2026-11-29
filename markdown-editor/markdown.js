(function (global) {
  'use strict';

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;')
      .replace(/"/g, '&quot;')
      .replace(/'/g, '&#39;');
  }

  function sanitizeUrl(url, allowDataImage) {
    var trimmed = String(url || '').trim();
    if (!trimmed) return '';
    // Decode control chars / whitespace tricks
    var normalized = trimmed.replace(/[\u0000-\u0020]+/g, '');
    var lower = normalized.toLowerCase();

    if (
      lower.startsWith('http://') ||
      lower.startsWith('https://') ||
      lower.startsWith('mailto:') ||
      lower.startsWith('#') ||
      lower.startsWith('/') ||
      lower.startsWith('./') ||
      lower.startsWith('../')
    ) {
      return escapeHtml(trimmed);
    }

    if (allowDataImage && /^data:image\/(png|jpe?g|gif|webp|avif);base64,/i.test(normalized)) {
      return escapeHtml(trimmed);
    }

    // Relative path without scheme
    if (!/^[a-z][a-z0-9+.-]*:/i.test(normalized)) {
      return escapeHtml(trimmed);
    }

    return '';
  }

  function slugify(text) {
    return String(text || '')
      .toLowerCase()
      .replace(/<[^>]+>/g, '')
      .replace(/[^\w\u4e00-\u9fa5\s-]/g, '')
      .trim()
      .replace(/\s+/g, '-') || 'section';
  }

  function parseInline(text) {
    if (!text) return '';

    var tokens = [];
    function stash(html) {
      var key = '\u0000TOKEN' + tokens.length + '\u0000';
      tokens.push(html);
      return key;
    }

    var str = String(text);

    // 1. Code spans (handle multi-backtick first)
    str = str.replace(/(`+)([\s\S]*?)\1/g, function (_, _ticks, code) {
      var cleaned = code;
      if (cleaned.length >= 2 && cleaned.startsWith(' ') && cleaned.endsWith(' ') && /[^ ]/.test(cleaned)) {
        cleaned = cleaned.slice(1, -1);
      }
      return stash('<code>' + escapeHtml(cleaned) + '</code>');
    });

    // 2. Backslash escapes
    str = str.replace(/\\([\\`*{}\[\]()#+\-.!_>~|])/g, function (_, ch) {
      return stash(escapeHtml(ch));
    });

    // 3. Images: ![alt](url "title")
    str = str.replace(/!\[([^\]]*)\]\(\s*<?([^)\s>]+)>?(?:\s+["']([^"']*)["'])?\s*\)/g, function (_, alt, url, title) {
      var safe = sanitizeUrl(url, true);
      if (!safe) {
        return stash(escapeHtml(alt));
      }
      var titleAttr = title ? ' title="' + escapeHtml(title) + '"' : '';
      return stash('<img src="' + safe + '" alt="' + escapeHtml(alt) + '"' + titleAttr + ' loading="lazy" />');
    });

    // 4. Links: [text](url "title")
    str = str.replace(/\[([^\]]+)\]\(\s*<?([^)\s>]+)>?(?:\s+["']([^"']*)["'])?\s*\)/g, function (_, label, url, title) {
      var safe = sanitizeUrl(url, false);
      var inner = parseInline(label);
      if (!safe) {
        return stash(inner);
      }
      var titleAttr = title ? ' title="' + escapeHtml(title) + '"' : '';
      var isExternal = /^https?:\/\//i.test(url.trim());
      var targetAttr = isExternal ? ' target="_blank" rel="noopener noreferrer"' : '';
      return stash('<a href="' + safe + '"' + titleAttr + targetAttr + '>' + inner + '</a>');
    });

    // 5. Angle-bracket autolinks: <https://...> or <mailto:...>
    str = str.replace(/<((?:https?:\/\/|mailto:)[^<>\s]+)>/gi, function (_, url) {
      var safe = sanitizeUrl(url, false);
      if (!safe) return escapeHtml('<' + url + '>');
      var label = url.replace(/^mailto:/i, '');
      var targetAttr = /^https?:\/\//i.test(url) ? ' target="_blank" rel="noopener noreferrer"' : '';
      return stash('<a href="' + safe + '"' + targetAttr + '>' + escapeHtml(label) + '</a>');
    });

    // 6. Escape remaining raw HTML
    str = escapeHtml(str);

    // 7. Bare URLs
    str = str.replace(/(^|[\s(])(https?:\/\/[^\s<)"']+)/g, function (match, prefix, url) {
      var trailing = '';
      while (/[.,;:!?)]$/.test(url)) {
        if (url.endsWith(')') && (url.match(/\(/g) || []).length >= (url.match(/\)/g) || []).length) {
          break;
        }
        trailing = url.slice(-1) + trailing;
        url = url.slice(0, -1);
      }
      var safe = sanitizeUrl(url, false);
      if (!safe) return match;
      return prefix + stash('<a href="' + safe + '" target="_blank" rel="noopener noreferrer">' + escapeHtml(url) + '</a>') + trailing;
    });

    // 8. Strikethrough
    str = str.replace(/~~(?=\S)(.+?)(?<=\S)~~/g, '<del>$1</del>');

    // 9. Bold + Italic
    str = str.replace(/\*\*\*(?=\S)(.+?)(?<=\S)\*\*\*/g, '<strong><em>$1</em></strong>');
    str = str.replace(/___(?=\S)(.+?)(?<=\S)___/g, '<strong><em>$1</em></strong>');

    // 10. Bold
    str = str.replace(/\*\*(?=\S)(.+?)(?<=\S)\*\*/g, '<strong>$1</strong>');
    str = str.replace(/(^|[^\w])__(?=\S)(.+?)(?<=\S)__(?=$|[^\w])/g, '$1<strong>$2</strong>');

    // 11. Italic
    str = str.replace(/\*(?=\S)(.+?)(?<=\S)\*/g, '<em>$1</em>');
    str = str.replace(/(^|[^\w])_(?=\S)(.+?)(?<=\S)_(?=$|[^\w])/g, '$1<em>$2</em>');

    // 12. Hard line breaks (two spaces + newline)
    str = str.replace(/ {2,}\n/g, '<br />\n');

    // Restore stashed tokens (multiple passes in case of nested tokens)
    for (var pass = 0; pass < 3; pass++) {
      if (str.indexOf('\u0000TOKEN') === -1) break;
      str = str.replace(/\u0000TOKEN(\d+)\u0000/g, function (_, idx) {
        return tokens[Number(idx)] || '';
      });
    }

    return str;
  }

  function isHrLine(line) {
    return /^\s{0,3}(?:(\*\s*){3,}|(-\s*){3,}|(_\s*){3,})$/.test(line);
  }

  function isFenceStart(line) {
    var m = line.match(/^\s{0,3}(`{3,}|~{3,})\s*([^\s`]*).*$/);
    if (!m) return null;
    return {
      marker: m[1][0],
      length: m[1].length,
      lang: (m[2] || '').trim()
    };
  }

  function isHeading(line) {
    var m = line.match(/^\s{0,3}(#{1,6})(?:\s+(.*?))?\s*#*\s*$/);
    if (!m) return null;
    return {
      level: m[1].length,
      text: (m[2] || '').trim()
    };
  }

  function splitTableRow(line) {
    var trimmed = line.trim();
    if (trimmed.startsWith('|')) trimmed = trimmed.slice(1);
    if (trimmed.endsWith('|') && !trimmed.endsWith('\\|')) trimmed = trimmed.slice(0, -1);

    var cells = [];
    var current = '';
    for (var i = 0; i < trimmed.length; i++) {
      if (trimmed[i] === '\\' && trimmed[i + 1] === '|') {
        current += '|';
        i++;
      } else if (trimmed[i] === '|') {
        cells.push(current.trim());
        current = '';
      } else {
        current += trimmed[i];
      }
    }
    cells.push(current.trim());
    return cells;
  }

  function isTableSeparator(line) {
    if (!line || line.indexOf('|') === -1) return null;
    var cells = splitTableRow(line);
    if (cells.length === 0) return null;
    var aligns = [];
    for (var i = 0; i < cells.length; i++) {
      var c = cells[i];
      if (!/^:?-{3,}:?$/.test(c)) return null;
      if (c.startsWith(':') && c.endsWith(':')) aligns.push('center');
      else if (c.endsWith(':')) aligns.push('right');
      else if (c.startsWith(':')) aligns.push('left');
      else aligns.push('');
    }
    return aligns;
  }

  function getListInfo(line) {
    var m = line.match(/^(\s*)([-*+]|\d+[.)])\s+(.*)$/);
    if (!m) return null;
    var indent = m[1].replace(/\t/g, '  ').length;
    var marker = m[2];
    var ordered = /\d/.test(marker);
    var start = ordered ? parseInt(marker, 10) : 1;
    var content = m[3];
    var taskMatch = content.match(/^\[([ xX])\]\s+(.*)$/);
    return {
      indent: indent,
      ordered: ordered,
      start: start,
      isTask: !!taskMatch,
      checked: taskMatch ? taskMatch[1].toLowerCase() === 'x' : false,
      content: taskMatch ? taskMatch[2] : content
    };
  }

  function parseBlocks(src) {
    var lines = String(src || '').replace(/\r\n?/g, '\n').split('\n');
    var html = [];
    var i = 0;
    var n = lines.length;

    while (i < n) {
      var line = lines[i];

      // Blank line
      if (/^\s*$/.test(line)) {
        i++;
        continue;
      }

      // Fenced code block
      var fence = isFenceStart(line);
      if (fence) {
        i++;
        var codeLines = [];
        var closeRe = new RegExp('^\\s{0,3}' + fence.marker + '{' + fence.length + ',}\\s*$');
        while (i < n && !closeRe.test(lines[i])) {
          codeLines.push(lines[i]);
          i++;
        }
        if (i < n) i++; // consume closing fence
        var langSafe = fence.lang ? escapeHtml(fence.lang.toLowerCase()) : '';
        var langBadge = langSafe ? '<span class="code-lang">' + langSafe + '</span>' : '';
        var clsAttr = langSafe ? ' class="language-' + langSafe + '"' : '';
        html.push(
          '<div class="code-block">' +
            langBadge +
            '<pre><code' + clsAttr + '>' + escapeHtml(codeLines.join('\n')) + '</code></pre>' +
          '</div>'
        );
        continue;
      }

      // Heading
      var heading = isHeading(line);
      if (heading) {
        var renderedHeading = parseInline(heading.text);
        var id = slugify(heading.text);
        html.push('<h' + heading.level + ' id="' + escapeHtml(id) + '">' + renderedHeading + '</h' + heading.level + '>');
        i++;
        continue;
      }

      // Horizontal rule
      if (isHrLine(line)) {
        html.push('<hr />');
        i++;
        continue;
      }

      // Blockquote
      if (/^\s{0,3}>\s?/.test(line)) {
        var quoteLines = [];
        while (i < n && (/^\s{0,3}>\s?/.test(lines[i]) || (lines[i].trim() !== '' && quoteLines.length > 0 && !isHeading(lines[i]) && !isFenceStart(lines[i]) && !isHrLine(lines[i]) && !getListInfo(lines[i])))) {
          if (/^\s{0,3}>\s?/.test(lines[i])) {
            quoteLines.push(lines[i].replace(/^\s{0,3}>\s?/, ''));
          } else {
            quoteLines.push(lines[i]);
          }
          i++;
        }
        html.push('<blockquote>' + parseBlocks(quoteLines.join('\n')) + '</blockquote>');
        continue;
      }

      // GFM Table
      if (line.indexOf('|') !== -1 && i + 1 < n) {
        var aligns = isTableSeparator(lines[i + 1]);
        if (aligns) {
          var headerCells = splitTableRow(line);
          i += 2;
          var bodyRows = [];
          while (i < n && lines[i].trim() !== '' && lines[i].indexOf('|') !== -1) {
            bodyRows.push(splitTableRow(lines[i]));
            i++;
          }
          var colCount = Math.max(headerCells.length, aligns.length);
          var thead = '<thead><tr>';
          for (var c = 0; c < colCount; c++) {
            var align = aligns[c] ? ' style="text-align:' + aligns[c] + '"' : '';
            thead += '<th' + align + '>' + parseInline(headerCells[c] || '') + '</th>';
          }
          thead += '</tr></thead>';

          var tbody = '<tbody>';
          for (var r = 0; r < bodyRows.length; r++) {
            tbody += '<tr>';
            for (var bc = 0; bc < colCount; bc++) {
              var bAlign = aligns[bc] ? ' style="text-align:' + aligns[bc] + '"' : '';
              tbody += '<td' + bAlign + '>' + parseInline(bodyRows[r][bc] || '') + '</td>';
            }
            tbody += '</tr>';
          }
          tbody += '</tbody>';

          html.push('<div class="table-wrap"><table>' + thead + tbody + '</table></div>');
          continue;
        }
      }

      // Lists (unordered / ordered / task lists with nesting)
      var listStart = getListInfo(line);
      if (listStart) {
        var listResult = parseList(lines, i, listStart.indent);
        html.push(listResult.html);
        i = listResult.nextIndex;
        continue;
      }

      // Paragraph
      var paraLines = [];
      while (i < n) {
        var cur = lines[i];
        if (/^\s*$/.test(cur)) break;
        if (paraLines.length > 0) {
          if (isFenceStart(cur) || isHeading(cur) || isHrLine(cur) || /^\s{0,3}>\s?/.test(cur) || getListInfo(cur)) {
            break;
          }
          if (cur.indexOf('|') !== -1 && i + 1 < n && isTableSeparator(lines[i + 1])) {
            break;
          }
        }
        paraLines.push(cur);
        i++;
      }
      html.push('<p>' + parseInline(paraLines.join('\n')) + '</p>');
    }

    return html.join('\n');
  }

  function parseList(lines, startIndex, baseIndent) {
    var first = getListInfo(lines[startIndex]);
    var tag = first.ordered ? 'ol' : 'ul';
    var startAttr = first.ordered && first.start !== 1 ? ' start="' + first.start + '"' : '';
    var hasTask = false;
    var items = [];
    var i = startIndex;
    var n = lines.length;

    while (i < n) {
      if (/^\s*$/.test(lines[i])) {
        // Peek ahead: if next non-empty line continues this list at >= baseIndent, keep going
        var peek = i + 1;
        while (peek < n && /^\s*$/.test(lines[peek])) peek++;
        if (peek < n) {
          var nextInfo = getListInfo(lines[peek]);
          if (nextInfo && nextInfo.indent >= baseIndent && (nextInfo.indent > baseIndent || nextInfo.ordered === first.ordered)) {
            i = peek;
            continue;
          }
        }
        break;
      }

      var info = getListInfo(lines[i]);
      if (!info) break;

      if (info.indent < baseIndent) {
        break;
      }

      if (info.indent > baseIndent) {
        // Nested list attached to previous item
        var nested = parseList(lines, i, info.indent);
        if (items.length > 0) {
          items[items.length - 1].children += nested.html;
        }
        i = nested.nextIndex;
        continue;
      }

      if (info.ordered !== first.ordered) {
        break;
      }

      if (info.isTask) hasTask = true;
      var itemLines = [info.content];
      i++;

      // Collect continuation lines for this item
      while (i < n && !/^\s*$/.test(lines[i])) {
        var contInfo = getListInfo(lines[i]);
        if (contInfo) break;
        if (isFenceStart(lines[i]) || isHeading(lines[i]) || isHrLine(lines[i])) break;
        var leadingSpaces = lines[i].match(/^(\s*)/)[1].replace(/\t/g, '  ').length;
        if (leadingSpaces >= baseIndent + 2) {
          itemLines.push(lines[i].trim());
          i++;
        } else {
          break;
        }
      }

      items.push({
        isTask: info.isTask,
        checked: info.checked,
        text: itemLines.join('\n'),
        children: ''
      });
    }

    var listClass = hasTask ? ' class="task-list"' : '';
    var out = '<' + tag + startAttr + listClass + '>';
    for (var j = 0; j < items.length; j++) {
      var it = items[j];
      if (it.isTask) {
        var checkedAttr = it.checked ? ' checked' : '';
        out +=
          '<li class="task-list-item">' +
            '<input type="checkbox" disabled' + checkedAttr + ' aria-label="任务状态" /> ' +
            '<span>' + parseInline(it.text) + '</span>' +
            it.children +
          '</li>';
      } else {
        out += '<li>' + parseInline(it.text) + it.children + '</li>';
      }
    }
    out += '</' + tag + '>';

    return {
      html: out,
      nextIndex: i
    };
  }

  function renderMarkdown(markdownText) {
    if (!markdownText || !String(markdownText).trim()) {
      return '';
    }
    return parseBlocks(markdownText);
  }

  global.MarkdownParser = {
    render: renderMarkdown,
    escapeHtml: escapeHtml
  };
})(typeof window !== 'undefined' ? window : globalThis);
