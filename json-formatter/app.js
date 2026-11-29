(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'preferred_lang';
  const Repair = window.SmartJsonRepair;

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'JSON 智能诊断与格式化 · 在线修复与树形视图',
      metaDesc: '智能 JSON 诊断、一键自动修复与在线格式化工具，支持语法错误精确定位与代码片段提示、LLM 破损 JSON 自动修复、美化缩进、压缩、键名排序、转义与可折叠树形视图。',
      brandTitle: 'JSON 智能诊断与格式化',
      brandBadge: '智能诊断 · 一键修复',
      navLabel: '站点导航',
      devLabel: '开发人员',
      devTitle: '访问开发人员主页',
      toolbarAria: '格式化与修复操作栏',
      modeGroupAria: '转换模式',
      workspaceAria: 'JSON 编辑与结果预览',
      viewTabsAria: '输出视图切换',
      treeAria: 'JSON 树形结构',
      diagAria: 'JSON 智能诊断与修复报告',
      btnFormat: '格式化',
      btnMinify: '压缩',
      btnEscape: '转义',
      btnUnescape: '反转义',
      btnRepair: '一键智能修复',
      btnRepairNow: '立即一键修复',
      btnUndoRepair: '撤销修复',
      btnCloseDiag: '收起',
      labelIndent: '缩进',
      indent2: '2 空格',
      indent4: '4 空格',
      indentTab: 'Tab',
      labelSortKeys: '键名排序',
      btnPaste: '粘贴',
      btnSample: '填入示例',
      btnBrokenSample: '示例错误 JSON',
      btnClear: '清空',
      inputTitle: '输入 JSON',
      inputPlaceholder: '请输入或粘贴 JSON 内容（支持破损 JSON 或 AI 生成的 Markdown 代码块，点击“一键智能修复”自动纠错）...',
      tabCode: '代码视图',
      tabTree: '树形视图',
      btnExpandAll: '全部展开',
      btnCollapseAll: '全部折叠',
      btnCopy: '复制',
      btnDownload: '下载 .json',
      emptyTitle: '暂无输出结果',
      emptyDesc: '在左侧输入有效 JSON 后，将实时展示高亮代码或交互式树形结构。',
      footerNote: '所有 JSON 解析、智能诊断与自动修复均在浏览器本地完成，不上传任何数据。',
      statusIdle: '等待输入 JSON 内容',
      inputStats: (chars, lines) => `${chars} 字符 · ${lines} 行`,
      arrayStats: (n) => `数组 · ${n} 项`,
      objectStats: (n) => `对象 · ${n} 个键`,
      primitiveStats: (type) => `基础值（${type}）`,
      treeItems: (n) => `${n} 项`,
      treeKeys: (n) => `${n} 键`,
      modeFormat: (indent, sorted) => `模式：格式化（${indent}${sorted ? ' · 键名已排序' : ''}）`,
      modeMinify: (sorted) => `模式：压缩${sorted ? '（键名已排序）' : ''}`,
      modeEscape: '模式：JSON 字符串转义',
      modeUnescape: '模式：反转义',
      statusValid: (stats) => `JSON 语法有效 · ${stats}`,
      statusUnescapeJson: (stats) => `反转义成功并已格式化（${stats}）`,
      statusUnescapeText: '反转义成功（结果为纯文本）',
      statusUnescapeErr: (msg) => `反转义失败：${msg}`,
      errNotEscapedStr: '输入不是有效的转义字符串',
      statusSyntaxErr: (line, col, detail) =>
        `语法错误 — ${line ? `第 ${line} 行，第 ${col} 列：` : ''}${detail}`,
      // Diagnostic & Repair strings
      diagBadgeErr: '语法诊断',
      diagBadgeOk: '智能修复完成',
      diagTitleErr: (line, col) => `第 ${line} 行，第 ${col} 列发现 JSON 语法错误`,
      diagTitleRepaired: (n) => `已自动修复 ${n} 类问题并格式化为标准 JSON`,
      diagDetectedIssuesTitle: (n) => `智能引擎检测到 ${n} 类可自动修复的问题：`,
      diagRepairedIssuesTitle: (n) => `本次修复详情（共 ${n} 类问题）：`,
      diagDiffTitle: (changed, beforeLines, afterLines) =>
        `修复前后对比摘要（改动 ${changed} 行 · ${beforeLines} 行 → ${afterLines} 行，展示前几处变更）：`,
      diagLineBadge: (lines, count) =>
        lines && lines.length ? `第 ${lines.slice(0, 3).join(', ')}${lines.length > 3 ? '…' : ''} 行 · ${count} 处` : `${count} 处`,
      diagReasons: {
        markdownFence: {
          explain: '检测到 Markdown 代码块围栏（```json ... ```），标准 JSON 不允许外层 Markdown 标记。',
          suggest: '建议：移除 ``` 代码块围栏及外层说明文字，或点击“一键智能修复”。',
        },
        comments: {
          explain: '检测到注释符号（// 或 /* ... */），标准 JSON 规范不支持注释。',
          suggest: '建议：删除注释内容，或点击“一键智能修复”自动剥离所有注释。',
        },
        trailingComma: {
          explain: '检测到对象或数组末尾存在多余的尾随逗号（,）。',
          suggest: '建议：删除最后一个元素后的逗号，或点击“一键智能修复”。',
        },
        singleQuote: {
          explain: '检测到单引号（\'...\'），标准 JSON 仅允许使用双引号（"..."）包裹键名与字符串。',
          suggest: '建议：将单引号统一转换为双引号并正确转义内部引号。',
        },
        unquotedKey: {
          explain: '检测到未加双引号的对象键名，标准 JSON 要求所有键名必须用双引号包裹。',
          suggest: '建议：为键名补齐双引号（如 name → "name"），或点击“一键智能修复”。',
        },
        nonJsonLiteral: {
          explain: '检测到 Python / JS 专属字面量（如 True / False / None / undefined / NaN）。',
          suggest: '建议：替换为标准 JSON 值（true / false / null）。',
        },
        missingComma: {
          explain: '属性或数组元素之间可能缺少逗号分隔符（,）。',
          suggest: '建议：检查当前行及上一行末尾是否遗漏逗号，或点击“一键智能修复”。',
        },
        unterminatedOrControl: {
          explain: '字符串未正确闭合，或字符串内部包含未转义的换行符 / 制表符。',
          suggest: '建议：补齐闭合引号并将原始换行符转义为 \\n。',
        },
        unexpectedEof: {
          explain: 'JSON 在末尾意外截断，可能缺少闭合的大括号 } 或中括号 ]。',
          suggest: '建议：检查嵌套层级并补齐末尾缺失的闭合括号，或点击“一键智能修复”。',
        },
        generic: {
          explain: '此处存在不符合 RFC 8259 标准的 JSON 语法问题。',
          suggest: '建议：查看下方 ^ 指向的列位置，或点击“一键智能修复”尝试自动纠错。',
        },
      },
      issueLabels: {
        markdownFence: { name: '剥离 Markdown 代码块围栏', tip: '自动提取 ```json ... ``` 内部的 JSON 内容' },
        proseWrapper: { name: '剥离外层非 JSON 说明文本', tip: '自动去除前缀/后缀自然语言包装' },
        smartQuotes: { name: '规范化中文/弯引号', tip: '将弯引号 “ ” ‘ ’ 转为标准英文引号' },
        lineComment: { name: '移除 // 单行注释', tip: '标准 JSON 不允许单行注释' },
        blockComment: { name: '移除 /* ... */ 多行注释', tip: '标准 JSON 不允许块级注释' },
        singleQuote: { name: '单引号转双引号', tip: '将单引号字符串/键名转换为标准双引号' },
        unquotedKey: { name: '补齐未加引号的对象键名', tip: '自动为裸键名添加双引号' },
        nonJsonLiteral: { name: '转换 Python / JS 字面量', tip: 'True/False → true/false，None/undefined/NaN/Infinity → null' },
        unescapedControl: { name: '转义字符串内原始控制字符', tip: '将字符串内未转义换行/制表符转为 \\n / \\t' },
        unclosedString: { name: '补齐未闭合的字符串引号', tip: '在字符串末尾补齐缺失的双引号' },
        trailingComma: { name: '移除多余尾随/重复逗号', tip: '删除 } 或 ] 前的多余逗号' },
        missingComma: { name: '补全缺失的分隔逗号', tip: '在相邻属性或数组元素之间自动插入逗号' },
        unclosedBracket: { name: '补齐末尾缺失的闭合括号', tip: '按嵌套栈顺序补齐 } 或 ]' },
      },
      toastNeedValidTree: '请输入有效 JSON 后再切换到树形视图',
      toastClipUnsupported: '当前环境不支持一键读取剪贴板，请按 Ctrl+V 粘贴',
      toastClipEmpty: '剪贴板为空',
      toastPasted: '已粘贴剪贴板内容',
      toastClipDenied: '未获得剪贴板权限，请直接按 Ctrl+V 粘贴',
      toastSample: '已填入标准示例 JSON',
      toastBrokenSample: '已填入常见破损 JSON 示例，可点击“一键智能修复”体验',
      toastCleared: '已清空输入',
      toastCopied: '已复制输出结果到剪贴板',
      toastCopyFailed: '复制失败，请手动选中复制',
      toastDownloaded: '已开始下载 .json 文件',
      toastAlreadyValid: '当前 JSON 已完全合法，无需修复',
      toastRepairEmpty: '请先输入需要修复的 JSON 内容',
      toastRepaired: (n) => `智能修复成功！共自动修复 ${n} 类问题`,
      toastRepairFailed: '该文本破损较严重，无法自动完全修复，请参考诊断提示手动调整',
      toastUndoRepair: '已恢复修复前的原始内容',
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Smart JSON Repair & Formatter · Validator & Tree Viewer',
      metaDesc: 'Smart JSON diagnostics, one-click auto-repair, and online formatter supporting precise line/column snippets, LLM broken JSON repair, beautify, minify, sort keys, escape/unescape, and tree view.',
      brandTitle: 'Smart JSON Repair & Formatter',
      brandBadge: 'Diagnose · Auto-Repair',
      navLabel: 'Site Navigation',
      devLabel: 'Developer',
      devTitle: 'Visit Developer Homepage',
      toolbarAria: 'Formatting and repair toolbar',
      modeGroupAria: 'Transform mode',
      workspaceAria: 'JSON editor and preview',
      viewTabsAria: 'Output view switcher',
      treeAria: 'JSON tree view',
      diagAria: 'JSON Smart Diagnostics and Repair Report',
      btnFormat: 'Format',
      btnMinify: 'Minify',
      btnEscape: 'Escape',
      btnUnescape: 'Unescape',
      btnRepair: 'Smart Auto-Repair',
      btnRepairNow: 'Auto-Repair Now',
      btnUndoRepair: 'Undo Repair',
      btnCloseDiag: 'Dismiss',
      labelIndent: 'Indent',
      indent2: '2 Spaces',
      indent4: '4 Spaces',
      indentTab: 'Tab',
      labelSortKeys: 'Sort Keys',
      btnPaste: 'Paste',
      btnSample: 'Sample',
      btnBrokenSample: 'Broken JSON Sample',
      btnClear: 'Clear',
      inputTitle: 'Input JSON',
      inputPlaceholder: 'Paste JSON here (broken JSON or LLM Markdown code blocks supported — click "Smart Auto-Repair" to fix)...',
      tabCode: 'Code View',
      tabTree: 'Tree View',
      btnExpandAll: 'Expand All',
      btnCollapseAll: 'Collapse All',
      btnCopy: 'Copy',
      btnDownload: 'Download .json',
      emptyTitle: 'No Output Yet',
      emptyDesc: 'Enter valid JSON on the left to inspect highlighted code or interactive tree view.',
      footerNote: 'All JSON parsing, diagnostics, and auto-repair run locally in your browser — no data is uploaded.',
      statusIdle: 'Waiting for JSON input',
      inputStats: (chars, lines) => `${chars} chars · ${lines} ${lines === 1 ? 'line' : 'lines'}`,
      arrayStats: (n) => `Array · ${n} ${n === 1 ? 'item' : 'items'}`,
      objectStats: (n) => `Object · ${n} ${n === 1 ? 'key' : 'keys'}`,
      primitiveStats: (type) => `Primitive (${type})`,
      treeItems: (n) => `${n} ${n === 1 ? 'item' : 'items'}`,
      treeKeys: (n) => `${n} ${n === 1 ? 'key' : 'keys'}`,
      modeFormat: (indent, sorted) => `Mode: Format (${indent}${sorted ? ' · Sorted' : ''})`,
      modeMinify: (sorted) => `Mode: Minify${sorted ? ' (Sorted)' : ''}`,
      modeEscape: 'Mode: JSON String Escape',
      modeUnescape: 'Mode: Unescape',
      statusValid: (stats) => `Valid JSON · ${stats}`,
      statusUnescapeJson: (stats) => `Unescaped and formatted (${stats})`,
      statusUnescapeText: 'Unescaped successfully (plain text)',
      statusUnescapeErr: (msg) => `Unescape failed: ${msg}`,
      errNotEscapedStr: 'Input is not a valid escaped JSON string',
      statusSyntaxErr: (line, col, detail) =>
        `Syntax Error — ${line ? `Line ${line}, Col ${col}: ` : ''}${detail}`,
      // Diagnostic & Repair strings
      diagBadgeErr: 'Diagnostics',
      diagBadgeOk: 'Auto-Repaired',
      diagTitleErr: (line, col) => `JSON Syntax Error at Line ${line}, Column ${col}`,
      diagTitleRepaired: (n) => `Auto-repaired ${n} issue ${n === 1 ? 'category' : 'categories'} into valid JSON`,
      diagDetectedIssuesTitle: (n) => `Detected ${n} auto-fixable issue ${n === 1 ? 'category' : 'categories'}:`,
      diagRepairedIssuesTitle: (n) => `Repair Report (${n} ${n === 1 ? 'category' : 'categories'} fixed):`,
      diagDiffTitle: (changed, beforeLines, afterLines) =>
        `Before / After Summary (${changed} changed ${changed === 1 ? 'line' : 'lines'} · ${beforeLines} → ${afterLines} lines, preview):`,
      diagLineBadge: (lines, count) =>
        lines && lines.length ? `L${lines.slice(0, 3).join(', ')}${lines.length > 3 ? '…' : ''} · ${count}x` : `${count}x`,
      diagReasons: {
        markdownFence: {
          explain: 'Markdown code fence (```json ... ```) detected. Standard JSON cannot contain Markdown wrappers.',
          suggest: 'Suggestion: Strip the ``` fence markers or click "Smart Auto-Repair".',
        },
        comments: {
          explain: 'Comments (// or /* ... */) detected. Standard JSON (RFC 8259) does not allow comments.',
          suggest: 'Suggestion: Remove comments or click "Smart Auto-Repair" to strip them safely.',
        },
        trailingComma: {
          explain: 'Trailing comma detected before a closing } or ].',
          suggest: 'Suggestion: Remove the trailing comma after the last item, or click "Smart Auto-Repair".',
        },
        singleQuote: {
          explain: 'Single-quoted string or key detected. JSON strictly requires double quotes ("...").',
          suggest: 'Suggestion: Convert single quotes to double quotes and escape inner quotes.',
        },
        unquotedKey: {
          explain: 'Unquoted object property name detected. All JSON keys must be wrapped in double quotes.',
          suggest: 'Suggestion: Quote object keys (e.g. name → "name") or click "Smart Auto-Repair".',
        },
        nonJsonLiteral: {
          explain: 'Python / JS literal detected (True, False, None, undefined, NaN, or Infinity).',
          suggest: 'Suggestion: Replace with valid JSON literals (true, false, or null).',
        },
        missingComma: {
          explain: 'Missing comma separator (,) between adjacent object properties or array elements.',
          suggest: 'Suggestion: Check the end of the previous line for a missing comma, or click "Smart Auto-Repair".',
        },
        unterminatedOrControl: {
          explain: 'Unterminated string or unescaped raw newline/tab inside a JSON string.',
          suggest: 'Suggestion: Close the string quote and escape raw newlines as \\n.',
        },
        unexpectedEof: {
          explain: 'JSON ended unexpectedly — likely missing one or more closing } or ] brackets.',
          suggest: 'Suggestion: Balance open braces/brackets at the end, or click "Smart Auto-Repair".',
        },
        generic: {
          explain: 'Syntax violation against RFC 8259 JSON specification at this position.',
          suggest: 'Suggestion: Inspect the caret (^) location below, or click "Smart Auto-Repair".',
        },
      },
      issueLabels: {
        markdownFence: { name: 'Stripped Markdown code fence', tip: 'Extracted JSON inside ```json ... ``` wrapper' },
        proseWrapper: { name: 'Stripped surrounding prose', tip: 'Removed leading/trailing non-JSON text' },
        smartQuotes: { name: 'Normalized curly quotes', tip: 'Replaced smart quotes “ ” ‘ ’ with straight ASCII quotes' },
        lineComment: { name: 'Removed // line comments', tip: 'Standard JSON does not permit comments' },
        blockComment: { name: 'Removed /* ... */ block comments', tip: 'Standard JSON does not permit block comments' },
        singleQuote: { name: 'Converted single quotes to double quotes', tip: 'Normalized strings/keys to RFC 8259 double quotes' },
        unquotedKey: { name: 'Quoted unquoted object keys', tip: 'Wrapped bare property names in double quotes' },
        nonJsonLiteral: { name: 'Converted Python / JS literals', tip: 'True/False → true/false; None/undefined/NaN/Infinity → null' },
        unescapedControl: { name: 'Escaped raw control characters', tip: 'Escaped raw newlines/tabs inside strings as \\n / \\t' },
        unclosedString: { name: 'Closed unterminated string', tip: 'Appended missing closing quote at end of string' },
        trailingComma: { name: 'Removed trailing/duplicate commas', tip: 'Stripped stray commas before } or ]' },
        missingComma: { name: 'Inserted missing commas', tip: 'Added missing comma separators between properties/elements' },
        unclosedBracket: { name: 'Balanced missing closing brackets', tip: 'Appended missing } or ] at EOF' },
      },
      toastNeedValidTree: 'Enter valid JSON before switching to Tree View',
      toastClipUnsupported: 'Clipboard read is not supported here — press Ctrl+V',
      toastClipEmpty: 'Clipboard is empty',
      toastPasted: 'Pasted from clipboard',
      toastClipDenied: 'Clipboard permission denied — press Ctrl+V',
      toastSample: 'Valid sample JSON inserted',
      toastBrokenSample: 'Broken JSON sample inserted — click "Smart Auto-Repair" to fix',
      toastCleared: 'Input cleared',
      toastCopied: 'Output copied to clipboard',
      toastCopyFailed: 'Copy failed — please select and copy manually',
      toastDownloaded: '.json download started',
      toastAlreadyValid: 'JSON is already valid — no repair needed',
      toastRepairEmpty: 'Enter JSON content to repair first',
      toastRepaired: (n) => `Auto-repaired ${n} issue ${n === 1 ? 'category' : 'categories'}!`,
      toastRepairFailed: 'Unable to fully auto-repair — please check the diagnostic snippet',
      toastUndoRepair: 'Restored original broken input',
    },
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const q = (params.get('lang') || '').toLowerCase();
      if (q === 'zh' || q.startsWith('zh-')) {
        localStorage.setItem(LANG_STORAGE_KEY, 'zh');
        return 'zh';
      }
      if (q === 'en' || q.startsWith('en-')) {
        localStorage.setItem(LANG_STORAGE_KEY, 'en');
        return 'en';
      }
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === 'zh' || saved === 'en') return saved;
    } catch {
      // ignore
    }
    return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }

  const SAMPLE_JSON = {
    tool: 'Smart JSON Repair & Formatter',
    version: '2.0.0',
    features: ['Diagnostics', 'Auto-Repair', 'Beautify', 'Minify', 'Sort Keys', 'Tree View'],
    config: {
      indent: 2,
      offline: true,
      sortKeys: false,
      limits: {
        maxPreviewMB: 10,
        nullable: null,
      },
    },
    developer: {
      name: 'Developer',
      homepage: 'https://resume.wujiaxin.xyz/',
    },
  };

  const BROKEN_SAMPLE_JSON = `\`\`\`json
{
  // Common LLM / hand-edited JSON issues
  name: 'Smart JSON Repair',
  /* Python & JS literals */
  enabled: True,
  fallback: None,
  score: NaN,
  tags: ['diagnostics' 'auto-repair',],
  author: {
    homepage: 'https://resume.wujiaxin.xyz/'
    verified: False,
  }
\`\`\``;

  const state = {
    lang: detectInitialLang(),
    mode: 'format', // 'format' | 'minify' | 'escape' | 'unescape'
    view: 'code',   // 'code' | 'tree'
    indent: '2',
    sortKeys: false,
    parsed: null,
    hasValidJson: false,
    rawOutput: '',
    lastDiag: null,       // { diag, previewRepair } when error
    lastRepairReport: null, // { issues, diff, beforeRaw } after clicking Auto-Repair
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  // Elements
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');
  const metaDescEl = document.querySelector('meta[name="description"]');

  const inputEl = document.getElementById('json-input');
  const inputStats = document.getElementById('input-stats');
  const validationBar = document.getElementById('validation-bar');
  const validationMsg = document.getElementById('validation-msg');

  const btnFormat = document.getElementById('btn-format');
  const btnMinify = document.getElementById('btn-minify');
  const btnEscape = document.getElementById('btn-escape');
  const btnUnescape = document.getElementById('btn-unescape');
  const btnRepair = document.getElementById('btn-repair');
  const optIndent = document.getElementById('opt-indent');
  const optSortKeys = document.getElementById('opt-sort-keys');

  const btnPaste = document.getElementById('btn-paste');
  const btnSample = document.getElementById('btn-sample');
  const btnBrokenSample = document.getElementById('btn-broken-sample');
  const btnClear = document.getElementById('btn-clear');

  const diagPanel = document.getElementById('diag-panel');
  const diagBadge = document.getElementById('diag-badge');
  const diagTitle = document.getElementById('diag-title');
  const btnDiagRepair = document.getElementById('btn-diag-repair');
  const btnUndoRepair = document.getElementById('btn-undo-repair');
  const btnCloseDiag = document.getElementById('btn-close-diag');
  const diagErrorBox = document.getElementById('diag-error-box');
  const diagExplanation = document.getElementById('diag-explanation');
  const diagSuggestion = document.getElementById('diag-suggestion');
  const diagSnippet = document.getElementById('diag-snippet');
  const diagIssuesWrap = document.getElementById('diag-issues-wrap');
  const diagIssuesTitle = document.getElementById('diag-issues-title');
  const diagIssuesList = document.getElementById('diag-issues-list');
  const diagDiffWrap = document.getElementById('diag-diff-wrap');
  const diagDiffTitle = document.getElementById('diag-diff-title');
  const diagDiffPreview = document.getElementById('diag-diff-preview');

  const tabCode = document.getElementById('tab-code');
  const tabTree = document.getElementById('tab-tree');
  const treeControls = document.getElementById('tree-controls');
  const btnExpandAll = document.getElementById('btn-expand-all');
  const btnCollapseAll = document.getElementById('btn-collapse-all');
  const btnCopy = document.getElementById('btn-copy');
  const btnDownload = document.getElementById('btn-download');

  const outputEmpty = document.getElementById('output-empty');
  const codeOutput = document.getElementById('code-output');
  const treeOutput = document.getElementById('tree-output');
  const outputMeta = document.getElementById('output-meta');
  const outputSize = document.getElementById('output-size');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  function applyLanguage(lang, persist = true) {
    state.lang = lang === 'en' ? 'en' : 'zh';
    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, state.lang);
      } catch {
        // ignore
      }
    }

    document.documentElement.lang = t('htmlLang');
    document.title = t('pageTitle');
    if (metaDescEl) metaDescEl.setAttribute('content', t('metaDesc'));

    langButtons.forEach((btn) => {
      const active = btn.dataset.lang === state.lang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', String(active));
    });

    document.querySelectorAll('[data-i18n]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18n];
      if (typeof val === 'string') el.textContent = val;
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18nPlaceholder];
      if (typeof val === 'string') el.setAttribute('placeholder', val);
    });

    document.querySelectorAll('[data-i18n-title]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18nTitle];
      if (typeof val === 'string') el.setAttribute('title', val);
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18nAria];
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    process(true);
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return `${bytes} B`;
    if (bytes < 1024 * 1024) return `${(bytes / 1024).toFixed(2)} KB`;
    return `${(bytes / (1024 * 1024)).toFixed(2)} MB`;
  }

  function escapeHtml(str) {
    return str
      .replace(/&/g, '&amp;')
      .replace(/</g, '&lt;')
      .replace(/>/g, '&gt;');
  }

  function getIndentValue() {
    if (state.indent === 'tab') return '\t';
    return Number(state.indent) || 2;
  }

  function getIndentLabel() {
    if (state.indent === 'tab') return t('indentTab');
    return state.indent === '4' ? t('indent4') : t('indent2');
  }

  function sortObjectKeys(value) {
    if (Array.isArray(value)) return value.map(sortObjectKeys);
    if (value !== null && typeof value === 'object') {
      const sorted = {};
      Object.keys(value)
        .sort((a, b) => a.localeCompare(b))
        .forEach((k) => {
          sorted[k] = sortObjectKeys(value[k]);
        });
      return sorted;
    }
    return value;
  }

  function highlightJson(jsonText) {
    const escaped = escapeHtml(jsonText);
    return escaped.replace(
      /("(\\u[a-zA-Z0-9]{4}|\\[^u]|[^\\"])*"(\s*:)?|\b(true|false|null)\b|-?\d+(?:\.\d*)?(?:[eE][+-]?\d+)?)/g,
      (match) => {
        if (/^"/.test(match)) {
          if (/:$/.test(match)) {
            const keyPart = match.slice(0, -1);
            return `<span class="tok-key">${keyPart}</span><span class="tok-punc">:</span>`;
          }
          return `<span class="tok-str">${match}</span>`;
        }
        if (/true|false/.test(match)) return `<span class="tok-bool">${match}</span>`;
        if (/null/.test(match)) return `<span class="tok-null">${match}</span>`;
        return `<span class="tok-num">${match}</span>`;
      }
    );
  }

  function countStats(val) {
    if (Array.isArray(val)) return t('arrayStats')(val.length);
    if (val !== null && typeof val === 'object') return t('objectStats')(Object.keys(val).length);
    return t('primitiveStats')(val === null ? 'null' : typeof val);
  }

  function buildTreeNode(key, value, isRoot) {
    const wrapper = document.createElement('div');
    wrapper.className = isRoot ? 'tree-node tree-root' : 'tree-node';

    const isArray = Array.isArray(value);
    const isObject = value !== null && typeof value === 'object';

    const row = document.createElement('div');
    row.className = 'tree-row';

    if (isObject) {
      const entries = isArray ? value.map((v, i) => [i, v]) : Object.entries(value);
      const toggle = document.createElement('button');
      toggle.type = 'button';
      toggle.className = 'tree-toggle';
      toggle.textContent = '▼';
      toggle.setAttribute('aria-label', 'Toggle node');
      row.appendChild(toggle);

      if (key !== null) {
        const keySpan = document.createElement('span');
        keySpan.className = 'tok-key';
        keySpan.textContent = isRoot ? '' : `"${key}"`;
        row.appendChild(keySpan);
        const colon = document.createElement('span');
        colon.className = 'tok-punc';
        colon.textContent = ': ';
        row.appendChild(colon);
      }

      const openPunc = document.createElement('span');
      openPunc.className = 'tok-punc';
      openPunc.textContent = isArray ? '[' : '{';
      row.appendChild(openPunc);

      const badge = document.createElement('span');
      badge.className = 'tree-badge';
      badge.textContent = isArray ? t('treeItems')(entries.length) : t('treeKeys')(entries.length);
      row.appendChild(badge);

      const closedSuffix = document.createElement('span');
      closedSuffix.className = 'tok-punc hidden';
      closedSuffix.textContent = isArray ? ' ... ]' : ' ... }';
      row.appendChild(closedSuffix);

      wrapper.appendChild(row);

      const childrenBox = document.createElement('div');
      childrenBox.className = 'tree-children';
      entries.forEach(([k, v]) => {
        childrenBox.appendChild(buildTreeNode(isArray ? String(k) : k, v, false));
      });
      wrapper.appendChild(childrenBox);

      const closeRow = document.createElement('div');
      closeRow.className = 'tree-row';
      const closeSpacer = document.createElement('span');
      closeSpacer.className = 'tree-spacer';
      closeRow.appendChild(closeSpacer);
      const closePunc = document.createElement('span');
      closePunc.className = 'tok-punc';
      closePunc.textContent = isArray ? ']' : '}';
      closeRow.appendChild(closePunc);
      wrapper.appendChild(closeRow);

      toggle.addEventListener('click', () => {
        const isCollapsed = toggle.classList.toggle('collapsed');
        childrenBox.classList.toggle('hidden', isCollapsed);
        closeRow.classList.toggle('hidden', isCollapsed);
        closedSuffix.classList.toggle('hidden', !isCollapsed);
      });
    } else {
      const spacer = document.createElement('span');
      spacer.className = 'tree-spacer';
      row.appendChild(spacer);

      if (key !== null) {
        const keySpan = document.createElement('span');
        keySpan.className = 'tok-key';
        keySpan.textContent = `"${key}"`;
        row.appendChild(keySpan);
        const colon = document.createElement('span');
        colon.className = 'tok-punc';
        colon.textContent = ': ';
        row.appendChild(colon);
      }

      const valSpan = document.createElement('span');
      if (typeof value === 'string') {
        valSpan.className = 'tok-str';
        valSpan.textContent = JSON.stringify(value);
      } else if (typeof value === 'number') {
        valSpan.className = 'tok-num';
        valSpan.textContent = String(value);
      } else if (typeof value === 'boolean') {
        valSpan.className = 'tok-bool';
        valSpan.textContent = String(value);
      } else {
        valSpan.className = 'tok-null';
        valSpan.textContent = 'null';
      }
      row.appendChild(valSpan);
      wrapper.appendChild(row);
    }

    return wrapper;
  }

  function renderTree(data) {
    treeOutput.innerHTML = '';
    treeOutput.appendChild(buildTreeNode(null, data, true));
  }

  function setAllTreeCollapsed(collapsed) {
    const toggles = treeOutput.querySelectorAll('.tree-toggle');
    toggles.forEach((toggle) => {
      const node = toggle.closest('.tree-node');
      if (!node) return;
      const childrenBox = node.querySelector(':scope > .tree-children');
      const closeRow = node.querySelector(':scope > .tree-row:last-child');
      const closedSuffix = toggle.parentElement.querySelector('.tok-punc:last-child');
      toggle.classList.toggle('collapsed', collapsed);
      if (childrenBox) childrenBox.classList.toggle('hidden', collapsed);
      if (closeRow) closeRow.classList.toggle('hidden', collapsed);
      if (closedSuffix) closedSuffix.classList.toggle('hidden', !collapsed);
    });
  }

  function renderIssuesList(issues) {
    diagIssuesList.innerHTML = '';
    const labels = t('issueLabels');
    issues.forEach((issue) => {
      const info = labels[issue.code] || { name: issue.code, tip: '' };
      const li = document.createElement('li');
      li.className = 'diag-issue-item';

      const top = document.createElement('div');
      top.className = 'diag-issue-top';

      const name = document.createElement('span');
      name.className = 'diag-issue-name';
      name.textContent = info.name;

      const meta = document.createElement('span');
      meta.className = 'diag-issue-meta';
      meta.textContent = t('diagLineBadge')(issue.lines, issue.count);

      top.appendChild(name);
      top.appendChild(meta);
      li.appendChild(top);

      if (info.tip) {
        const tip = document.createElement('span');
        tip.className = 'diag-issue-tip';
        tip.textContent = info.tip;
        li.appendChild(tip);
      }
      diagIssuesList.appendChild(li);
    });
  }

  function renderDiagPanel() {
    // Priority 1: Show error diagnostics if current input is invalid
    if (state.lastDiag) {
      const { diag, previewRepair } = state.lastDiag;
      const reason = (t('diagReasons')[diag.reasonKey] || t('diagReasons').generic);

      diagPanel.classList.remove('hidden', 'is-repaired');
      diagBadge.className = 'diag-badge diag-badge-err';
      diagBadge.textContent = t('diagBadgeErr');
      diagTitle.textContent = t('diagTitleErr')(diag.line || 1, diag.col || 1);

      btnDiagRepair.classList.toggle('hidden', !(previewRepair && previewRepair.ok));
      btnUndoRepair.classList.add('hidden');
      btnCloseDiag.classList.add('hidden');

      diagErrorBox.classList.remove('hidden');
      diagExplanation.textContent = reason.explain;
      diagSuggestion.textContent = reason.suggest;

      if (diag.snippet && diag.snippet.lines.length) {
        const htmlLines = [];
        diag.snippet.lines.forEach((ln) => {
          const numStr = String(ln.num).padStart(3, ' ');
          htmlLines.push(
            `<span class="snip-line${ln.isError ? ' is-err' : ''}"><span class="snip-ln">${numStr} |</span>${escapeHtml(ln.text)}</span>`
          );
          if (ln.isError && ln.caretCol) {
            const spaces = ' '.repeat(Math.max(0, ln.caretCol - 1));
            htmlLines.push(`<span class="snip-caret"><span class="snip-ln">    |</span>${spaces}^</span>`);
          }
        });
        diagSnippet.innerHTML = htmlLines.join('');
      } else {
        diagSnippet.textContent = diag.detail;
      }

      if (previewRepair && previewRepair.issues && previewRepair.issues.length > 0) {
        diagIssuesWrap.classList.remove('hidden');
        diagIssuesTitle.textContent = t('diagDetectedIssuesTitle')(previewRepair.issues.length);
        renderIssuesList(previewRepair.issues);
      } else {
        diagIssuesWrap.classList.add('hidden');
      }
      diagDiffWrap.classList.add('hidden');
      return;
    }

    // Priority 2: Show repair success report if user just auto-repaired
    if (state.lastRepairReport) {
      const { issues, diff } = state.lastRepairReport;
      diagPanel.classList.remove('hidden');
      diagPanel.classList.add('is-repaired');
      diagBadge.className = 'diag-badge diag-badge-ok';
      diagBadge.textContent = t('diagBadgeOk');
      diagTitle.textContent = t('diagTitleRepaired')(issues.length);

      btnDiagRepair.classList.add('hidden');
      btnUndoRepair.classList.remove('hidden');
      btnCloseDiag.classList.remove('hidden');
      diagErrorBox.classList.add('hidden');

      if (issues.length > 0) {
        diagIssuesWrap.classList.remove('hidden');
        diagIssuesTitle.textContent = t('diagRepairedIssuesTitle')(issues.length);
        renderIssuesList(issues);
      } else {
        diagIssuesWrap.classList.add('hidden');
      }

      if (diff && diff.preview && diff.preview.length > 0) {
        diagDiffWrap.classList.remove('hidden');
        diagDiffTitle.textContent = t('diagDiffTitle')(diff.changedCount, diff.beforeLineCount, diff.afterLineCount);
        const diffHtml = [];
        diff.preview.forEach((ch) => {
          if (ch.before) diffHtml.push(`<span class="diff-del">- L${ch.line}: ${escapeHtml(ch.before)}</span>`);
          if (ch.after) diffHtml.push(`<span class="diff-add">+ L${ch.line}: ${escapeHtml(ch.after)}</span>`);
        });
        diagDiffPreview.innerHTML = diffHtml.join('');
      } else {
        diagDiffWrap.classList.add('hidden');
      }
      return;
    }

    diagPanel.classList.add('hidden');
  }

  function updateModeButtons() {
    const map = {
      format: btnFormat,
      minify: btnMinify,
      escape: btnEscape,
      unescape: btnUnescape,
    };
    Object.entries(map).forEach(([mode, btn]) => {
      btn.classList.toggle('btn-primary', state.mode === mode);
      btn.classList.toggle('btn-secondary', state.mode !== mode);
    });
  }

  function updateViewUI() {
    const isTree = state.view === 'tree';
    tabCode.classList.toggle('active', !isTree);
    tabCode.setAttribute('aria-selected', String(!isTree));
    tabTree.classList.toggle('active', isTree);
    tabTree.setAttribute('aria-selected', String(isTree));
    treeControls.classList.toggle('hidden', !isTree || !state.hasValidJson);

    if (!state.rawOutput) {
      outputEmpty.classList.remove('hidden');
      codeOutput.classList.add('hidden');
      treeOutput.classList.add('hidden');
      return;
    }

    outputEmpty.classList.add('hidden');
    if (isTree && state.hasValidJson) {
      codeOutput.classList.add('hidden');
      treeOutput.classList.remove('hidden');
    } else {
      treeOutput.classList.add('hidden');
      codeOutput.classList.remove('hidden');
    }
  }

  function updateInputStats(text) {
    const lines = text ? text.split('\n').length : 1;
    inputStats.textContent = t('inputStats')(text.length, lines);
  }

  function setStatus(type, message) {
    validationBar.className = `status-bar status-${type}`;
    validationMsg.textContent = message;
  }

  function process(keepRepairReport = false) {
    const raw = inputEl.value;
    const trimmed = raw.trim();
    if (!keepRepairReport) {
      state.lastRepairReport = null;
    }
    updateInputStats(raw);
    updateModeButtons();

    if (!trimmed) {
      state.parsed = null;
      state.hasValidJson = false;
      state.rawOutput = '';
      state.lastDiag = null;
      setStatus('idle', t('statusIdle'));
      outputMeta.textContent = t('modeFormat')(getIndentLabel(), state.sortKeys);
      outputSize.textContent = '0 B';
      btnCopy.disabled = true;
      btnDownload.disabled = true;
      updateViewUI();
      renderDiagPanel();
      return;
    }

    if (state.mode === 'unescape') {
      state.lastDiag = null;
      try {
        let candidate = trimmed;
        if (!(candidate.startsWith('"') && candidate.endsWith('"'))) {
          candidate = `"${candidate.replace(/"/g, '\\"')}"`;
        }
        const unescaped = JSON.parse(candidate);
        if (typeof unescaped !== 'string') {
          throw new Error(t('errNotEscapedStr'));
        }
        let finalOut = unescaped;
        try {
          const parsedInner = JSON.parse(unescaped);
          const prepared = state.sortKeys ? sortObjectKeys(parsedInner) : parsedInner;
          finalOut = JSON.stringify(prepared, null, getIndentValue());
          state.parsed = prepared;
          state.hasValidJson = true;
          renderTree(prepared);
          codeOutput.classList.remove('wrap-mode');
          codeOutput.innerHTML = highlightJson(finalOut);
          setStatus('ok', t('statusUnescapeJson')(countStats(prepared)));
        } catch {
          state.parsed = null;
          state.hasValidJson = false;
          codeOutput.classList.add('wrap-mode');
          codeOutput.textContent = finalOut;
          setStatus('ok', t('statusUnescapeText'));
        }
        state.rawOutput = finalOut;
        outputMeta.textContent = t('modeUnescape');
        outputSize.textContent = formatBytes(new Blob([finalOut]).size);
        btnCopy.disabled = false;
        btnDownload.disabled = false;
        updateViewUI();
        renderDiagPanel();
      } catch (err) {
        state.parsed = null;
        state.hasValidJson = false;
        state.rawOutput = '';
        setStatus('error', t('statusUnescapeErr')(err.message));
        btnCopy.disabled = true;
        btnDownload.disabled = true;
        updateViewUI();
        renderDiagPanel();
      }
      return;
    }

    try {
      const parsed = JSON.parse(raw);
      const prepared = state.sortKeys ? sortObjectKeys(parsed) : parsed;
      state.parsed = prepared;
      state.hasValidJson = true;
      state.lastDiag = null;

      let outText = '';
      if (state.mode === 'format') {
        outText = JSON.stringify(prepared, null, getIndentValue());
        codeOutput.classList.remove('wrap-mode');
        codeOutput.innerHTML = highlightJson(outText);
        outputMeta.textContent = t('modeFormat')(getIndentLabel(), state.sortKeys);
      } else if (state.mode === 'minify') {
        outText = JSON.stringify(prepared);
        codeOutput.classList.add('wrap-mode');
        codeOutput.innerHTML = highlightJson(outText);
        outputMeta.textContent = t('modeMinify')(state.sortKeys);
      } else if (state.mode === 'escape') {
        const compact = JSON.stringify(prepared);
        outText = JSON.stringify(compact);
        codeOutput.classList.add('wrap-mode');
        codeOutput.innerHTML = `<span class="tok-str">${escapeHtml(outText)}</span>`;
        outputMeta.textContent = t('modeEscape');
      }

      state.rawOutput = outText;
      renderTree(prepared);
      setStatus('ok', t('statusValid')(countStats(prepared)));
      outputSize.textContent = formatBytes(new Blob([outText]).size);
      btnCopy.disabled = false;
      btnDownload.disabled = false;
      updateViewUI();
      renderDiagPanel();
    } catch (err) {
      state.parsed = null;
      state.hasValidJson = false;
      state.rawOutput = '';
      const diag = Repair.diagnoseError(raw, err);
      const previewRepair = Repair.repairJson(raw, getIndentValue());
      state.lastDiag = { diag, previewRepair };
      setStatus('error', t('statusSyntaxErr')(diag.line, diag.col, diag.detail));
      outputSize.textContent = '0 B';
      btnCopy.disabled = true;
      btnDownload.disabled = true;
      updateViewUI();
      renderDiagPanel();
    }
  }

  function runSmartRepair() {
    const raw = inputEl.value;
    if (!raw.trim()) {
      showToast(t('toastRepairEmpty'));
      return;
    }

    const res = Repair.repairJson(raw, getIndentValue());
    if (res.alreadyValid) {
      showToast(t('toastAlreadyValid'));
      return;
    }

    if (res.ok) {
      state.mode = 'format';
      state.lastDiag = null;
      state.lastRepairReport = {
        issues: res.issues,
        diff: res.diff,
        beforeRaw: raw,
      };
      const prepared = state.sortKeys ? sortObjectKeys(res.parsed) : res.parsed;
      inputEl.value = JSON.stringify(prepared, null, getIndentValue());
      process(true);
      showToast(t('toastRepaired')(res.issues.length));
    } else {
      showToast(t('toastRepairFailed'));
    }
  }

  // Language switcher
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang, true);
    });
  });

  // Event Listeners
  inputEl.addEventListener('input', () => process(false));

  btnFormat.addEventListener('click', () => {
    state.mode = 'format';
    process(true);
  });

  btnMinify.addEventListener('click', () => {
    state.mode = 'minify';
    process(true);
  });

  btnEscape.addEventListener('click', () => {
    state.mode = 'escape';
    process(true);
  });

  btnUnescape.addEventListener('click', () => {
    state.mode = 'unescape';
    process(true);
  });

  btnRepair.addEventListener('click', runSmartRepair);
  btnDiagRepair.addEventListener('click', runSmartRepair);

  btnUndoRepair.addEventListener('click', () => {
    if (state.lastRepairReport && state.lastRepairReport.beforeRaw !== undefined) {
      inputEl.value = state.lastRepairReport.beforeRaw;
      state.lastRepairReport = null;
      process(false);
      showToast(t('toastUndoRepair'));
    }
  });

  btnCloseDiag.addEventListener('click', () => {
    state.lastRepairReport = null;
    renderDiagPanel();
  });

  optIndent.addEventListener('change', () => {
    state.indent = optIndent.value;
    if (state.mode !== 'format') state.mode = 'format';
    process(true);
  });

  optSortKeys.addEventListener('change', () => {
    state.sortKeys = optSortKeys.checked;
    process(true);
  });

  tabCode.addEventListener('click', () => {
    state.view = 'code';
    updateViewUI();
  });

  tabTree.addEventListener('click', () => {
    if (!state.hasValidJson) {
      showToast(t('toastNeedValidTree'));
      return;
    }
    state.view = 'tree';
    updateViewUI();
  });

  btnExpandAll.addEventListener('click', () => setAllTreeCollapsed(false));
  btnCollapseAll.addEventListener('click', () => setAllTreeCollapsed(true));

  btnPaste.addEventListener('click', async () => {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      inputEl.focus();
      showToast(t('toastClipUnsupported'));
      return;
    }
    try {
      const text = await navigator.clipboard.readText();
      if (!text) {
        showToast(t('toastClipEmpty'));
        return;
      }
      inputEl.value = text;
      process(false);
      showToast(t('toastPasted'));
    } catch {
      inputEl.focus();
      showToast(t('toastClipDenied'));
    }
  });

  btnSample.addEventListener('click', () => {
    state.mode = 'format';
    inputEl.value = JSON.stringify(SAMPLE_JSON, null, 2);
    process(false);
    showToast(t('toastSample'));
  });

  btnBrokenSample.addEventListener('click', () => {
    state.mode = 'format';
    inputEl.value = BROKEN_SAMPLE_JSON;
    process(false);
    showToast(t('toastBrokenSample'));
  });

  btnClear.addEventListener('click', () => {
    inputEl.value = '';
    process(false);
    inputEl.focus();
    showToast(t('toastCleared'));
  });

  btnCopy.addEventListener('click', async () => {
    if (!state.rawOutput) return;
    try {
      await navigator.clipboard.writeText(state.rawOutput);
      showToast(t('toastCopied'));
    } catch {
      showToast(t('toastCopyFailed'));
    }
  });

  btnDownload.addEventListener('click', () => {
    if (!state.rawOutput) return;
    const blob = new Blob([state.rawOutput], { type: 'application/json;charset=utf-8' });
    const url = URL.createObjectURL(blob);
    const a = document.createElement('a');
    a.href = url;
    a.download = `formatted-${Date.now()}.json`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(() => URL.revokeObjectURL(url), 1000);
    showToast(t('toastDownloaded'));
  });

  // Initial load
  inputEl.value = JSON.stringify(SAMPLE_JSON, null, 2);
  applyLanguage(state.lang, false);
})();
