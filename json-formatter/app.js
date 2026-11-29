(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'preferred_lang';

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'JSON 格式化 · 在线解析与校验工具',
      metaDesc: '简洁现代的在线 JSON 格式化工具，支持美化缩进、压缩、键名排序、转义与反转义、行号错误校验及可折叠树形视图。',
      brandTitle: 'JSON 格式化',
      brandBadge: '本地实时解析',
      navLabel: '站点导航',
      devLabel: '开发人员',
      devTitle: '访问开发人员主页',
      btnFormat: '格式化',
      btnMinify: '压缩',
      btnEscape: '转义',
      btnUnescape: '反转义',
      labelIndent: '缩进',
      indent2: '2 空格',
      indent4: '4 空格',
      indentTab: 'Tab',
      labelSortKeys: '键名排序',
      btnPaste: '粘贴',
      btnSample: '填入示例',
      btnClear: '清空',
      inputTitle: '输入 JSON',
      inputPlaceholder: '请输入或粘贴 JSON 内容，例如 {"name": "工具箱", "active": true}...',
      tabCode: '代码视图',
      tabTree: '树形视图',
      btnExpandAll: '全部展开',
      btnCollapseAll: '全部折叠',
      btnCopy: '复制',
      btnDownload: '下载 .json',
      emptyTitle: '暂无输出结果',
      emptyDesc: '在左侧输入有效 JSON 后，将实时展示高亮代码或交互式树形结构。',
      footerNote: '所有 JSON 解析与转换均在浏览器本地完成，不上传任何数据。',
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
      toastNeedValidTree: '请输入有效 JSON 后再切换到树形视图',
      toastClipUnsupported: '当前环境不支持一键读取剪贴板，请按 Ctrl+V 粘贴',
      toastClipEmpty: '剪贴板为空',
      toastPasted: '已粘贴剪贴板内容',
      toastClipDenied: '未获得剪贴板权限，请直接按 Ctrl+V 粘贴',
      toastSample: '已填入示例 JSON',
      toastCleared: '已清空输入',
      toastCopied: '已复制输出结果到剪贴板',
      toastCopyFailed: '复制失败，请手动选中复制',
      toastDownloaded: '已开始下载 .json 文件',
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'JSON Formatter · Online Validator & Tree Viewer',
      metaDesc: 'Clean, modern online JSON formatter with beautify, minify, sort keys, escape/unescape, line/column error validation, and collapsible tree view.',
      brandTitle: 'JSON Formatter',
      brandBadge: 'Local · Instant',
      navLabel: 'Site Navigation',
      devLabel: 'Developer',
      devTitle: 'Visit Developer Homepage',
      btnFormat: 'Format',
      btnMinify: 'Minify',
      btnEscape: 'Escape',
      btnUnescape: 'Unescape',
      labelIndent: 'Indent',
      indent2: '2 Spaces',
      indent4: '4 Spaces',
      indentTab: 'Tab',
      labelSortKeys: 'Sort Keys',
      btnPaste: 'Paste',
      btnSample: 'Sample',
      btnClear: 'Clear',
      inputTitle: 'Input JSON',
      inputPlaceholder: 'Enter or paste JSON here, e.g. {"name": "Toolbox", "active": true}...',
      tabCode: 'Code View',
      tabTree: 'Tree View',
      btnExpandAll: 'Expand All',
      btnCollapseAll: 'Collapse All',
      btnCopy: 'Copy',
      btnDownload: 'Download .json',
      emptyTitle: 'No Output Yet',
      emptyDesc: 'Enter valid JSON on the left to inspect highlighted code or interactive tree view.',
      footerNote: 'All JSON parsing and formatting run locally in your browser — no data is uploaded.',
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
      toastNeedValidTree: 'Enter valid JSON before switching to Tree View',
      toastClipUnsupported: 'Clipboard read is not supported here — press Ctrl+V',
      toastClipEmpty: 'Clipboard is empty',
      toastPasted: 'Pasted from clipboard',
      toastClipDenied: 'Clipboard permission denied — press Ctrl+V',
      toastSample: 'Sample JSON inserted',
      toastCleared: 'Input cleared',
      toastCopied: 'Output copied to clipboard',
      toastCopyFailed: 'Copy failed — please select and copy manually',
      toastDownloaded: '.json download started',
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
    tool: 'JSON Formatter',
    version: '1.0.0',
    features: ['Beautify', 'Minify', 'Sort Keys', 'Escape / Unescape', 'Tree View'],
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

  const state = {
    lang: detectInitialLang(),
    mode: 'format', // 'format' | 'minify' | 'escape' | 'unescape'
    view: 'code',   // 'code' | 'tree'
    indent: '2',
    sortKeys: false,
    parsed: null,
    hasValidJson: false,
    rawOutput: '',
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
  const optIndent = document.getElementById('opt-indent');
  const optSortKeys = document.getElementById('opt-sort-keys');

  const btnPaste = document.getElementById('btn-paste');
  const btnSample = document.getElementById('btn-sample');
  const btnClear = document.getElementById('btn-clear');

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

    // Re-run process to refresh dynamic labels/stats/tree badges while keeping current input & view
    process();
  }

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2200);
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
    if (Array.isArray(value)) {
      return value.map(sortObjectKeys);
    }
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

  function extractLineCol(raw, err) {
    const msg = String(err && err.message ? err.message : err);
    const lcMatch = msg.match(/line\s+(\d+)\s+column\s+(\d+)/i);
    if (lcMatch) {
      return { line: Number(lcMatch[1]), col: Number(lcMatch[2]), detail: msg };
    }
    const posMatch = msg.match(/position\s+(\d+)/i);
    if (posMatch) {
      const pos = Math.min(Number(posMatch[1]), raw.length);
      const before = raw.slice(0, pos);
      const lines = before.split('\n');
      return {
        line: lines.length,
        col: lines[lines.length - 1].length + 1,
        detail: msg,
      };
    }
    return { line: null, col: null, detail: msg };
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
        if (/true|false/.test(match)) {
          return `<span class="tok-bool">${match}</span>`;
        }
        if (/null/.test(match)) {
          return `<span class="tok-null">${match}</span>`;
        }
        return `<span class="tok-num">${match}</span>`;
      }
    );
  }

  function countStats(val) {
    if (Array.isArray(val)) {
      return t('arrayStats')(val.length);
    }
    if (val !== null && typeof val === 'object') {
      return t('objectStats')(Object.keys(val).length);
    }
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

  function process() {
    const raw = inputEl.value;
    const trimmed = raw.trim();
    updateInputStats(raw);
    updateModeButtons();

    if (!trimmed) {
      state.parsed = null;
      state.hasValidJson = false;
      state.rawOutput = '';
      setStatus('idle', t('statusIdle'));
      outputMeta.textContent = t('modeFormat')(getIndentLabel(), state.sortKeys);
      outputSize.textContent = '0 B';
      btnCopy.disabled = true;
      btnDownload.disabled = true;
      updateViewUI();
      return;
    }

    if (state.mode === 'unescape') {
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
      } catch (err) {
        state.parsed = null;
        state.hasValidJson = false;
        state.rawOutput = '';
        setStatus('error', t('statusUnescapeErr')(err.message));
        btnCopy.disabled = true;
        btnDownload.disabled = true;
        updateViewUI();
      }
      return;
    }

    try {
      const parsed = JSON.parse(trimmed);
      const prepared = state.sortKeys ? sortObjectKeys(parsed) : parsed;
      state.parsed = prepared;
      state.hasValidJson = true;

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
    } catch (err) {
      state.parsed = null;
      state.hasValidJson = false;
      state.rawOutput = '';
      const loc = extractLineCol(raw, err);
      setStatus('error', t('statusSyntaxErr')(loc.line, loc.col, loc.detail));
      outputSize.textContent = '0 B';
      btnCopy.disabled = true;
      btnDownload.disabled = true;
      updateViewUI();
    }
  }

  // Language switcher
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang, true);
    });
  });

  // Event Listeners
  inputEl.addEventListener('input', process);

  btnFormat.addEventListener('click', () => {
    state.mode = 'format';
    process();
  });

  btnMinify.addEventListener('click', () => {
    state.mode = 'minify';
    process();
  });

  btnEscape.addEventListener('click', () => {
    state.mode = 'escape';
    process();
  });

  btnUnescape.addEventListener('click', () => {
    state.mode = 'unescape';
    process();
  });

  optIndent.addEventListener('change', () => {
    state.indent = optIndent.value;
    if (state.mode !== 'format') state.mode = 'format';
    process();
  });

  optSortKeys.addEventListener('change', () => {
    state.sortKeys = optSortKeys.checked;
    process();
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
      process();
      showToast(t('toastPasted'));
    } catch {
      inputEl.focus();
      showToast(t('toastClipDenied'));
    }
  });

  btnSample.addEventListener('click', () => {
    state.mode = 'format';
    inputEl.value = JSON.stringify(SAMPLE_JSON, null, 2);
    process();
    showToast(t('toastSample'));
  });

  btnClear.addEventListener('click', () => {
    inputEl.value = '';
    process();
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
