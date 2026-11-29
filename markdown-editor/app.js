(function () {
  'use strict';

  var STORAGE_KEY = 'md_editor_content_v1';
  var LANG_STORAGE_KEY = 'md_editor_lang_v1';

  var SAMPLE_MARKDOWN = {
    zh: [
      '# 欢迎使用 Markdown 编辑器',
      '',
      '这是一个**纯前端、本地实时渲染**的在线 Markdown 编辑器。所有内容均在浏览器本地解析并自动保存，无需上传服务器。',
      '',
      '## 核心特性',
      '',
      '- **实时分屏预览**：支持编辑、分屏、预览三种视图模式切换',
      '- **完整 GFM 语法**：支持表格、代码块、任务列表、删除线与引用',
      '- **多格式导出**：支持一键复制 Markdown / HTML，以及导出 `.md` 与独立 `.html` 文件',
      '',
      '### 待办清单（任务列表）',
      '',
      '- [x] 搭建实时分屏预览界面',
      '- [x] 内置零依赖 GFM 解析与安全过滤',
      '- [ ] 开始撰写你的第一篇技术文档',
      '',
      '### 语法示例表格',
      '',
      '| 功能 | Markdown 语法 | 说明 |',
      '| :--- | :---: | ---: |',
      '| 粗体 | `**文本**` | **加粗强调** |',
      '| 斜体 | `*文本*` | *斜体文字* |',
      '| 删除线 | `~~文本~~` | ~~已删除内容~~ |',
      '| 链接 | `[名称](https://...)` | [访问示例](https://example.com) |',
      '',
      '### 代码块示例',
      '',
      '```javascript',
      'function greet(name) {',
      '  const time = new Date().toLocaleTimeString("zh-CN");',
      '  return `你好，${name}！当前时间：${time}`;',
      '}',
      '',
      'console.log(greet("开发者"));',
      '```',
      '',
      '> 提示：使用上方工具栏或快捷键 `Ctrl/Cmd + B`（粗体）、`Ctrl/Cmd + I`（斜体）、`Ctrl/Cmd + K`（链接）可大幅提升写作效率。',
      '',
      '---',
      '',
      '祝你写作愉快！'
    ].join('\n'),
    en: [
      '# Welcome to Markdown Editor',
      '',
      'A **pure client-side, live-preview** Markdown editor. Everything is parsed and auto-saved locally in your browser with zero server uploads.',
      '',
      '## Key Features',
      '',
      '- **Live Split Preview**: Switch smoothly between Edit, Split, and Preview modes',
      '- **Full GFM Support**: Tables, fenced code blocks, task lists, strikethrough, and blockquotes',
      '- **Multi-format Export**: Copy Markdown / HTML or export `.md` and standalone styled `.html`',
      '',
      '### Checklist (Task List)',
      '',
      '- [x] Build live split-pane preview layout',
      '- [x] Bundle zero-dependency GFM parser with XSS protection',
      '- [ ] Start writing your next technical document',
      '',
      '### Syntax Table Example',
      '',
      '| Feature | Markdown Syntax | Output |',
      '| :--- | :---: | ---: |',
      '| Bold | `**text**` | **Bold text** |',
      '| Italic | `*text*` | *Italic text* |',
      '| Strikethrough | `~~text~~` | ~~Deleted text~~ |',
      '| Link | `[label](https://...)` | [Example](https://example.com) |',
      '',
      '### Fenced Code Block',
      '',
      '```javascript',
      'function greet(name) {',
      '  const time = new Date().toLocaleTimeString("en-US");',
      '  return `Hello, ${name}! Current time: ${time}`;',
      '}',
      '',
      'console.log(greet("Developer"));',
      '```',
      '',
      '> Tip: Use the toolbar above or shortcuts `Ctrl/Cmd + B` (Bold), `Ctrl/Cmd + I` (Italic), and `Ctrl/Cmd + K` (Link) to write faster.',
      '',
      '---',
      '',
      'Happy writing!'
    ].join('\n')
  };

  var I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'Markdown 编辑器 · 实时分屏预览',
      brandTitle: 'Markdown 编辑器',
      brandBadge: '本地实时渲染',
      viewEdit: '编辑',
      viewSplit: '分屏',
      viewPreview: '预览',
      devLink: '开发人员',
      devTitle: '访问开发人员主页',
      toolH1: '一级标题 (H1)',
      toolH2: '二级标题 (H2)',
      toolH3: '三级标题 (H3)',
      toolBold: '粗体 (Ctrl+B)',
      toolItalic: '斜体 (Ctrl+I)',
      toolStrike: '删除线',
      toolCode: '行内代码',
      toolCodeblock: '代码块',
      toolQuote: '引用',
      toolUl: '无序列表',
      toolOl: '有序列表',
      toolTask: '任务列表',
      toolLink: '插入链接 (Ctrl+K)',
      toolTable: '插入表格',
      toolHr: '分割线',
      btnSample: '示例模板',
      btnSampleTitle: '载入示例 Markdown 文档',
      btnClear: '清空',
      btnClearTitle: '清空内容',
      btnCopyMd: '复制 MD',
      btnCopyMdTitle: '复制 Markdown 原文',
      btnCopyHtml: '复制 HTML',
      btnCopyHtmlTitle: '复制渲染后的 HTML',
      btnExportMd: '导出 .md',
      btnExportMdTitle: '导出 .md 文件',
      btnExportHtml: '导出 .html',
      btnExportHtmlTitle: '导出独立 .html 文件',
      paneEditor: 'Markdown 编辑',
      panePreview: '实时预览',
      paneBadge: 'GFM 安全渲染',
      saveSaved: '已自动保存',
      saveSaving: '保存中...',
      saveUnavailable: '本地存储不可用',
      editorPlaceholder: '在此输入 Markdown 内容，支持标题、粗体、表格、代码块、任务列表等 GFM 语法...',
      emptyTitle: '预览区暂无内容',
      emptyDesc: '在左侧输入 Markdown 文本，或点击上方「示例模板」快速体验。',
      statWordsLabel: '字数：',
      statCharsLabel: '字符：',
      statLinesLabel: '行数：',
      statReadLabel: '预计阅读：',
      statReadUnit: ' 分钟',
      statHint: '快捷键：Ctrl/Cmd + B 粗体 · I 斜体 · K 链接',
      footerNote: '所有文档均在浏览器本地实时解析与自动保存，不上传任何数据。',
      phH1: '一级标题',
      phH2: '二级标题',
      phH3: '三级标题',
      phBold: '粗体文字',
      phItalic: '斜体文字',
      phStrike: '删除线文字',
      phCode: 'code',
      phCodeblock: '// 在此输入代码',
      phQuote: '引用内容',
      phUl: '列表项',
      phOl: '有序列表项',
      phTask: '待办事项',
      phLink: '链接描述',
      tableSnippet: '| 列 1 | 列 2 | 列 3 |\n| :--- | :---: | ---: |\n| 内容 A | 内容 B | 内容 C |\n| 内容 D | 内容 E | 内容 F |',
      toastNothingToCopy: '当前没有可复制的内容',
      toastCopyFailed: '复制失败，请手动复制',
      toastSampleLoaded: '已载入示例 Markdown 模板',
      toastCleared: '已清空编辑器内容',
      toastCopiedMd: '已复制 Markdown 原文',
      toastCopiedHtml: '已复制渲染后的 HTML',
      toastNothingToExport: '请先输入内容再导出',
      toastExportedMd: '已导出 document.md',
      toastExportedHtml: '已导出 document.html',
      exportHtmlTitle: 'Markdown 导出文档'
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Markdown Editor · Live Split Preview',
      brandTitle: 'Markdown Editor',
      brandBadge: 'Live Local Render',
      viewEdit: 'Edit',
      viewSplit: 'Split',
      viewPreview: 'Preview',
      devLink: 'Developer',
      devTitle: 'Visit developer homepage',
      toolH1: 'Heading 1 (H1)',
      toolH2: 'Heading 2 (H2)',
      toolH3: 'Heading 3 (H3)',
      toolBold: 'Bold (Ctrl+B)',
      toolItalic: 'Italic (Ctrl+I)',
      toolStrike: 'Strikethrough',
      toolCode: 'Inline Code',
      toolCodeblock: 'Code Block',
      toolQuote: 'Blockquote',
      toolUl: 'Bulleted List',
      toolOl: 'Numbered List',
      toolTask: 'Task List',
      toolLink: 'Insert Link (Ctrl+K)',
      toolTable: 'Insert Table',
      toolHr: 'Horizontal Rule',
      btnSample: 'Sample',
      btnSampleTitle: 'Load sample Markdown template',
      btnClear: 'Clear',
      btnClearTitle: 'Clear editor content',
      btnCopyMd: 'Copy MD',
      btnCopyMdTitle: 'Copy Markdown source',
      btnCopyHtml: 'Copy HTML',
      btnCopyHtmlTitle: 'Copy rendered HTML',
      btnExportMd: 'Export .md',
      btnExportMdTitle: 'Download .md file',
      btnExportHtml: 'Export .html',
      btnExportHtmlTitle: 'Download standalone .html file',
      paneEditor: 'Markdown Editor',
      panePreview: 'Live Preview',
      paneBadge: 'GFM Safe Render',
      saveSaved: 'Auto-saved',
      saveSaving: 'Saving...',
      saveUnavailable: 'Local storage unavailable',
      editorPlaceholder: 'Type Markdown here — supports headings, bold, tables, code blocks, task lists, and GFM syntax...',
      emptyTitle: 'Nothing to preview yet',
      emptyDesc: 'Type Markdown in the editor or click "Sample" above to try a template.',
      statWordsLabel: 'Words: ',
      statCharsLabel: 'Chars: ',
      statLinesLabel: 'Lines: ',
      statReadLabel: 'Read time: ',
      statReadUnit: ' min',
      statHint: 'Shortcuts: Ctrl/Cmd + B Bold · I Italic · K Link',
      footerNote: 'All documents are parsed and auto-saved locally in your browser. No data is uploaded.',
      phH1: 'Heading 1',
      phH2: 'Heading 2',
      phH3: 'Heading 3',
      phBold: 'bold text',
      phItalic: 'italic text',
      phStrike: 'strikethrough',
      phCode: 'code',
      phCodeblock: '// Enter code here',
      phQuote: 'Blockquote text',
      phUl: 'List item',
      phOl: 'Ordered item',
      phTask: 'Task item',
      phLink: 'Link text',
      tableSnippet: '| Col 1 | Col 2 | Col 3 |\n| :--- | :---: | ---: |\n| Cell A | Cell B | Cell C |\n| Cell D | Cell E | Cell F |',
      toastNothingToCopy: 'Nothing to copy',
      toastCopyFailed: 'Copy failed, please copy manually',
      toastSampleLoaded: 'Sample Markdown template loaded',
      toastCleared: 'Editor cleared',
      toastCopiedMd: 'Markdown source copied',
      toastCopiedHtml: 'Rendered HTML copied',
      toastNothingToExport: 'Enter some content before exporting',
      toastExportedMd: 'Exported document.md',
      toastExportedHtml: 'Exported document.html',
      exportHtmlTitle: 'Markdown Export'
    }
  };

  var currentLang = 'zh';
  var saveStateKey = 'saveSaved';

  var els = {
    input: document.getElementById('md-input'),
    preview: document.getElementById('md-preview'),
    workspace: document.getElementById('workspace'),
    saveStatus: document.getElementById('save-status'),
    statWords: document.getElementById('stat-words'),
    statChars: document.getElementById('stat-chars'),
    statLines: document.getElementById('stat-lines'),
    statRead: document.getElementById('stat-read'),
    btnSample: document.getElementById('btn-sample'),
    btnClear: document.getElementById('btn-clear'),
    btnCopyMd: document.getElementById('btn-copy-md'),
    btnCopyHtml: document.getElementById('btn-copy-html'),
    btnExportMd: document.getElementById('btn-export-md'),
    btnExportHtml: document.getElementById('btn-export-html'),
    toast: document.getElementById('toast'),
    viewTabs: document.querySelectorAll('.view-tab'),
    toolBtns: document.querySelectorAll('.tool-btn'),
    langBtns: document.querySelectorAll('.lang-btn')
  };

  var toastTimer = null;
  var saveTimer = null;
  var syncingScroll = false;
  var lastRenderedHtml = '';

  function t(key) {
    var dict = I18N[currentLang] || I18N.zh;
    return dict[key] !== undefined ? dict[key] : (I18N.zh[key] || '');
  }

  function detectInitialLang() {
    try {
      var params = new URLSearchParams(window.location.search);
      var urlLang = (params.get('lang') || '').toLowerCase();
      if (urlLang === 'zh' || urlLang === 'en') return urlLang;
    } catch (_err) {
      // ignore
    }

    try {
      var stored = localStorage.getItem(LANG_STORAGE_KEY);
      if (stored === 'zh' || stored === 'en') return stored;
    } catch (_err) {
      // ignore
    }

    var navLang = (navigator.language || navigator.userLanguage || '').toLowerCase();
    return navLang.indexOf('zh') === 0 ? 'zh' : 'en';
  }

  function applyLanguage(lang, persist) {
    currentLang = lang === 'en' ? 'en' : 'zh';
    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, currentLang);
      } catch (_err) {
        // ignore
      }
    }

    document.documentElement.lang = t('htmlLang');
    document.title = t('pageTitle');

    document.querySelectorAll('[data-i18n]').forEach(function (el) {
      var key = el.getAttribute('data-i18n');
      el.textContent = t(key);
    });

    document.querySelectorAll('[data-i18n-title]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-title');
      el.setAttribute('title', t(key));
    });

    document.querySelectorAll('[data-i18n-placeholder]').forEach(function (el) {
      var key = el.getAttribute('data-i18n-placeholder');
      el.setAttribute('placeholder', t(key));
    });

    els.langBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-lang') === currentLang;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-pressed', active ? 'true' : 'false');
    });

    els.saveStatus.textContent = t(saveStateKey);
    renderPreview();
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove('show');
    }, 2200);
  }

  function countWords(text) {
    if (!text || !text.trim()) return 0;
    var cjkMatches = text.match(/[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/g) || [];
    var nonCjk = text.replace(/[\u4e00-\u9fa5\u3040-\u30ff\uac00-\ud7af]/g, ' ');
    var latinWords = nonCjk.trim() ? nonCjk.trim().split(/\s+/).filter(Boolean).length : 0;
    return cjkMatches.length + latinWords;
  }

  function updateStats(text) {
    var words = countWords(text);
    var chars = text.length;
    var lines = text ? text.split(/\r?\n/).length : 0;
    var minutes = words === 0 ? 0 : Math.max(1, Math.ceil(words / 300));

    els.statWords.textContent = String(words);
    els.statChars.textContent = String(chars);
    els.statLines.textContent = String(lines);
    els.statRead.textContent = minutes + t('statReadUnit');
  }

  function renderPreview() {
    var src = els.input.value;
    updateStats(src);

    if (!src.trim()) {
      lastRenderedHtml = '';
      els.preview.innerHTML =
        '<div class="preview-empty">' +
          '<p>' + window.MarkdownParser.escapeHtml(t('emptyTitle')) + '</p>' +
          '<p>' + window.MarkdownParser.escapeHtml(t('emptyDesc')) + '</p>' +
        '</div>';
      return;
    }

    lastRenderedHtml = window.MarkdownParser.render(src);
    els.preview.innerHTML = lastRenderedHtml;
  }

  function scheduleSave() {
    saveStateKey = 'saveSaving';
    els.saveStatus.textContent = t(saveStateKey);
    if (saveTimer) clearTimeout(saveTimer);
    saveTimer = setTimeout(function () {
      try {
        localStorage.setItem(STORAGE_KEY, els.input.value);
        saveStateKey = 'saveSaved';
      } catch (_err) {
        saveStateKey = 'saveUnavailable';
      }
      els.saveStatus.textContent = t(saveStateKey);
    }, 280);
  }

  function setView(mode) {
    els.workspace.classList.remove('view-edit', 'view-split', 'view-preview');
    els.workspace.classList.add('view-' + mode);
    els.viewTabs.forEach(function (tab) {
      var active = tab.getAttribute('data-view') === mode;
      tab.classList.toggle('active', active);
      tab.setAttribute('aria-selected', active ? 'true' : 'false');
    });
  }

  function replaceSelection(before, after, placeholder) {
    var ta = els.input;
    var start = ta.selectionStart;
    var end = ta.selectionEnd;
    var value = ta.value;
    var selected = value.slice(start, end) || placeholder || '';
    var inserted = before + selected + after;

    ta.value = value.slice(0, start) + inserted + value.slice(end);
    var selStart = start + before.length;
    var selEnd = selStart + selected.length;
    ta.focus();
    ta.setSelectionRange(selStart, selEnd);
    renderPreview();
    scheduleSave();
  }

  function prefixLines(prefix, placeholder) {
    var ta = els.input;
    var start = ta.selectionStart;
    var end = ta.selectionEnd;
    var value = ta.value;

    var lineStart = value.lastIndexOf('\n', start - 1) + 1;
    var lineEndIdx = value.indexOf('\n', end);
    var lineEnd = lineEndIdx === -1 ? value.length : lineEndIdx;

    var block = value.slice(lineStart, lineEnd);
    if (!block) {
      block = placeholder || '';
    }

    var transformed = block
      .split('\n')
      .map(function (line, idx) {
        if (prefix === '1. ') {
          return (idx + 1) + '. ' + line;
        }
        return prefix + line;
      })
      .join('\n');

    ta.value = value.slice(0, lineStart) + transformed + value.slice(lineEnd);
    ta.focus();
    ta.setSelectionRange(lineStart, lineStart + transformed.length);
    renderPreview();
    scheduleSave();
  }

  function insertBlock(snippet) {
    var ta = els.input;
    var start = ta.selectionStart;
    var end = ta.selectionEnd;
    var value = ta.value;
    var needLeadingNewline = start > 0 && value[start - 1] !== '\n';
    var lead = needLeadingNewline ? '\n\n' : '';
    var trail = end < value.length && value[end] !== '\n' ? '\n\n' : '\n';
    var full = lead + snippet + trail;

    ta.value = value.slice(0, start) + full + value.slice(end);
    var cursor = start + full.length;
    ta.focus();
    ta.setSelectionRange(cursor, cursor);
    renderPreview();
    scheduleSave();
  }

  function handleFormatAction(action) {
    switch (action) {
      case 'h1':
        prefixLines('# ', t('phH1'));
        break;
      case 'h2':
        prefixLines('## ', t('phH2'));
        break;
      case 'h3':
        prefixLines('### ', t('phH3'));
        break;
      case 'bold':
        replaceSelection('**', '**', t('phBold'));
        break;
      case 'italic':
        replaceSelection('*', '*', t('phItalic'));
        break;
      case 'strike':
        replaceSelection('~~', '~~', t('phStrike'));
        break;
      case 'code':
        replaceSelection('`', '`', t('phCode'));
        break;
      case 'codeblock':
        replaceSelection('```javascript\n', '\n```', t('phCodeblock'));
        break;
      case 'quote':
        prefixLines('> ', t('phQuote'));
        break;
      case 'ul':
        prefixLines('- ', t('phUl'));
        break;
      case 'ol':
        prefixLines('1. ', t('phOl'));
        break;
      case 'task':
        prefixLines('- [ ] ', t('phTask'));
        break;
      case 'link':
        replaceSelection('[', '](https://example.com)', t('phLink'));
        break;
      case 'table':
        insertBlock(t('tableSnippet'));
        break;
      case 'hr':
        insertBlock('---');
        break;
      default:
        break;
    }
  }

  function copyText(text, successMsg) {
    if (!text) {
      showToast(t('toastNothingToCopy'));
      return;
    }
    if (navigator.clipboard && navigator.clipboard.writeText) {
      navigator.clipboard.writeText(text).then(
        function () { showToast(successMsg); },
        function () { fallbackCopy(text, successMsg); }
      );
    } else {
      fallbackCopy(text, successMsg);
    }
  }

  function fallbackCopy(text, successMsg) {
    var temp = document.createElement('textarea');
    temp.value = text;
    temp.style.position = 'fixed';
    temp.style.opacity = '0';
    document.body.appendChild(temp);
    temp.select();
    try {
      document.execCommand('copy');
      showToast(successMsg);
    } catch (_err) {
      showToast(t('toastCopyFailed'));
    }
    document.body.removeChild(temp);
  }

  function downloadFile(filename, content, mimeType) {
    var blob = new Blob([content], { type: mimeType });
    var url = URL.createObjectURL(blob);
    var a = document.createElement('a');
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
  }

  function buildStandaloneHtml(bodyHtml) {
    return [
      '<!DOCTYPE html>',
      '<html lang="' + t('htmlLang') + '">',
      '<head>',
      '  <meta charset="UTF-8" />',
      '  <meta name="viewport" content="width=device-width, initial-scale=1.0" />',
      '  <title>' + t('exportHtmlTitle') + '</title>',
      '  <style>',
      '    body{margin:0;padding:32px 20px;background:#f8fafc;color:#0f172a;font-family:-apple-system,BlinkMacSystemFont,"Segoe UI","PingFang SC","Microsoft YaHei",sans-serif;line-height:1.75;}',
      '    .doc{max-width:860px;margin:0 auto;background:#fff;border:1px solid #e2e8f0;border-radius:14px;padding:32px 36px;box-shadow:0 4px 20px rgba(15,23,42,.06);}',
      '    h1,h2{border-bottom:1px solid #e2e8f0;padding-bottom:.3em;}',
      '    a{color:#2563eb;text-decoration:none;} a:hover{text-decoration:underline;}',
      '    code{font-family:ui-monospace,SFMono-Regular,Menlo,Consolas,monospace;background:#f1f5f9;color:#be123c;padding:2px 6px;border-radius:5px;font-size:.88em;}',
      '    pre{background:#0f172a;color:#e2e8f0;padding:16px 18px;border-radius:10px;overflow-x:auto;}',
      '    pre code{background:transparent;color:inherit;padding:0;}',
      '    blockquote{margin:1em 0;padding:10px 16px;border-left:4px solid #2563eb;background:#eff6ff;color:#475569;border-radius:0 8px 8px 0;}',
      '    table{width:100%;border-collapse:collapse;margin:1em 0;} th,td{border:1px solid #e2e8f0;padding:8px 12px;} thead th{background:#f1f5f9;}',
      '    ul.task-list{list-style:none;padding-left:0;} li.task-list-item{display:flex;gap:8px;align-items:flex-start;}',
      '    hr{border:none;border-top:2px solid #e2e8f0;margin:1.5em 0;} img{max-width:100%;border-radius:8px;}',
      '  </style>',
      '</head>',
      '<body>',
      '  <article class="doc">',
      bodyHtml,
      '  </article>',
      '</body>',
      '</html>'
    ].join('\n');
  }

  function syncScroll(source, target) {
    if (syncingScroll || !els.workspace.classList.contains('view-split')) return;
    var maxSrc = source.scrollHeight - source.clientHeight;
    var maxDst = target.scrollHeight - target.clientHeight;
    if (maxSrc <= 0 || maxDst <= 0) return;
    syncingScroll = true;
    target.scrollTop = (source.scrollTop / maxSrc) * maxDst;
    requestAnimationFrame(function () {
      syncingScroll = false;
    });
  }

  function bindEvents() {
    els.input.addEventListener('input', function () {
      renderPreview();
      scheduleSave();
    });

    els.input.addEventListener('keydown', function (e) {
      if (e.key === 'Tab') {
        e.preventDefault();
        replaceSelection('  ', '', '');
        return;
      }
      if (e.ctrlKey || e.metaKey) {
        var key = e.key.toLowerCase();
        if (key === 'b') {
          e.preventDefault();
          handleFormatAction('bold');
        } else if (key === 'i') {
          e.preventDefault();
          handleFormatAction('italic');
        } else if (key === 'k') {
          e.preventDefault();
          handleFormatAction('link');
        }
      }
    });

    els.input.addEventListener('scroll', function () {
      syncScroll(els.input, els.preview);
    });

    els.preview.addEventListener('scroll', function () {
      syncScroll(els.preview, els.input);
    });

    els.toolBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        handleFormatAction(btn.getAttribute('data-action'));
      });
    });

    els.viewTabs.forEach(function (tab) {
      tab.addEventListener('click', function () {
        setView(tab.getAttribute('data-view'));
      });
    });

    els.langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        if (lang !== currentLang) {
          applyLanguage(lang, true);
        }
      });
    });

    els.btnSample.addEventListener('click', function () {
      els.input.value = SAMPLE_MARKDOWN[currentLang] || SAMPLE_MARKDOWN.zh;
      renderPreview();
      scheduleSave();
      showToast(t('toastSampleLoaded'));
    });

    els.btnClear.addEventListener('click', function () {
      if (!els.input.value) return;
      els.input.value = '';
      renderPreview();
      scheduleSave();
      showToast(t('toastCleared'));
    });

    els.btnCopyMd.addEventListener('click', function () {
      copyText(els.input.value, t('toastCopiedMd'));
    });

    els.btnCopyHtml.addEventListener('click', function () {
      copyText(lastRenderedHtml, t('toastCopiedHtml'));
    });

    els.btnExportMd.addEventListener('click', function () {
      if (!els.input.value.trim()) {
        showToast(t('toastNothingToExport'));
        return;
      }
      downloadFile('document.md', els.input.value, 'text/markdown;charset=utf-8');
      showToast(t('toastExportedMd'));
    });

    els.btnExportHtml.addEventListener('click', function () {
      if (!lastRenderedHtml) {
        showToast(t('toastNothingToExport'));
        return;
      }
      var doc = buildStandaloneHtml(lastRenderedHtml);
      downloadFile('document.html', doc, 'text/html;charset=utf-8');
      showToast(t('toastExportedHtml'));
    });
  }

  function init() {
    currentLang = detectInitialLang();

    var saved = null;
    try {
      saved = localStorage.getItem(STORAGE_KEY);
    } catch (_err) {
      saved = null;
    }

    if (saved !== null) {
      els.input.value = saved;
    } else {
      els.input.value = SAMPLE_MARKDOWN[currentLang] || SAMPLE_MARKDOWN.zh;
    }

    if (window.innerWidth <= 860) {
      setView('edit');
    } else {
      setView('split');
    }

    bindEvents();
    applyLanguage(currentLang, false);
  }

  init();
})();
