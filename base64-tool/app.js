(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'preferred_lang';

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: 'Base64 编解码 · 文本与图片在线转换',
      metaDesc: '简洁现代的在线 Base64 编解码工具，支持完整 UTF-8 文本编解码、URL-Safe 模式、文件与图片转 Base64 Data URI 及图片还原预览下载。',
      brandTitle: 'Base64 编解码',
      brandBadge: 'UTF-8 · 本地处理',
      navLabel: '站点导航',
      devLabel: '开发人员',
      devTitle: '访问开发人员主页',
      tabText: '文本编解码',
      tabFile: '文件 / 图片与 Data URI',
      dirEncode: '编码（文本 → Base64）',
      dirDecode: '解码（Base64 → 文本）',
      labelRealtime: '实时转换',
      btnConvert: '立即转换',
      btnSwap: '互换输入输出',
      btnSample: '填入示例',
      btnClear: '清空',
      btnPaste: '粘贴',
      btnCopyResult: '复制结果',
      outputPlaceholder: '转换结果将实时显示在此处...',
      fileEncodeTitle: '文件 / 图片 → Base64',
      btnClearFile: '清空文件',
      dropTitle: '拖拽文件到此处，或点击选择文件',
      dropDesc: '支持图片及任意本地文件，完全在浏览器内读取编码',
      fileOutLabel: 'Base64 Data URI 输出',
      btnCopyDataUri: '复制 Data URI',
      btnCopyRawB64: '复制纯 Base64',
      fileOutPlaceholder: '选择文件后，此处将生成完整的 Data URI...',
      imgDecodeTitle: 'Base64 Data URI → 图片预览',
      btnImgSample: '示例图片',
      dataUriPlaceholder: '粘贴 data:image/png;base64,... 或纯图片 Base64 字符串以预览并下载...',
      imgEmptyTitle: '暂无图片预览',
      imgEmptyDesc: '支持 PNG、JPEG、GIF、WebP、SVG 等常见格式。',
      btnDownloadImg: '下载图片',
      footerNote: '所有 Base64 编解码与文件读取均在浏览器本地完成，不上传任何数据。',
      labelRawText: '原始文本（UTF-8）',
      labelB64Input: 'Base64 字符串',
      labelB64Out: 'Base64 结果',
      labelB64OutUrlSafe: 'Base64 结果（URL-Safe）',
      labelDecodedText: '解码文本（UTF-8）',
      placeholderEncode: '请输入需要编码的文本，支持中文与 Emoji...',
      placeholderDecode: '请输入需要解码的 Base64 字符串（兼容标准与 URL-Safe 格式）...',
      textStats: (chars, sizeStr) => `${chars} 字符 · ${sizeStr}`,
      statusIdle: '等待输入内容',
      statusEncoded: 'UTF-8 编码成功',
      statusEncodedUrlSafe: 'UTF-8 编码成功（URL-Safe 模式）',
      statusDecoded: 'Base64 解码成功',
      statusDecodeErr: (msg) => `解码失败：${msg}`,
      errBadLen: 'Base64 长度不合法',
      errBadChar: '包含非 Base64 字符',
      errBadData: '输入不是有效的 Base64 或 UTF-8 数据',
      fileDetails: (mime, origSize, b64Size) => `${mime} · 原文件 ${origSize} · Base64 ${b64Size}`,
      imgMetaIdle: '等待输入图片 Base64',
      imgMetaOnlyImage: '仅支持 image/* 类型的 Base64 Data URI',
      imgMetaInvalidFormat: '输入不是有效的图片 Base64 格式',
      imgMetaParseErr: '无法解析为有效图片，请检查 Base64 内容',
      toastSwapped: '已互换输入输出并切换方向',
      toastSampleText: '已填入示例文本',
      toastCleared: '已清空输入',
      toastClipUnsupported: '当前环境不支持一键读取剪贴板，请按 Ctrl+V 粘贴',
      toastClipEmpty: '剪贴板为空',
      toastPasted: '已粘贴剪贴板内容',
      toastClipDenied: '未获得剪贴板权限，请直接按 Ctrl+V 粘贴',
      toastCopied: '已复制结果到剪贴板',
      toastCopyFailed: '复制失败，请手动选中复制',
      toastFileConverted: '文件已转换为 Base64',
      toastFileReadErr: '读取文件失败，请重试',
      toastFileCleared: '已清空文件',
      toastCopiedDataUri: '已复制完整 Data URI',
      toastCopiedRawB64: '已复制纯 Base64 字符串',
      toastSampleImg: '已填入示例图片 Data URI',
      toastImgCleared: '已清空图片输入',
      toastImgDownloaded: (ext) => `已开始下载 .${ext} 图片`,
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Base64 Encoder & Decoder · Text & Image Converter',
      metaDesc: 'Clean, modern Base64 encoder/decoder with full UTF-8 support, URL-Safe toggle, File/Image to Base64 Data URI, and image preview/download.',
      brandTitle: 'Base64 Tool',
      brandBadge: 'UTF-8 · Local',
      navLabel: 'Site Navigation',
      devLabel: 'Developer',
      devTitle: 'Visit Developer Homepage',
      tabText: 'Text Encode / Decode',
      tabFile: 'File / Image & Data URI',
      dirEncode: 'Encode (Text → Base64)',
      dirDecode: 'Decode (Base64 → Text)',
      labelRealtime: 'Real-time',
      btnConvert: 'Convert',
      btnSwap: 'Swap',
      btnSample: 'Sample',
      btnClear: 'Clear',
      btnPaste: 'Paste',
      btnCopyResult: 'Copy Result',
      outputPlaceholder: 'Converted output will appear here...',
      fileEncodeTitle: 'File / Image → Base64',
      btnClearFile: 'Clear File',
      dropTitle: 'Drag & drop a file here, or click to browse',
      dropDesc: 'Supports images and any local file — encoded entirely in your browser',
      fileOutLabel: 'Base64 Data URI Output',
      btnCopyDataUri: 'Copy Data URI',
      btnCopyRawB64: 'Copy Raw Base64',
      fileOutPlaceholder: 'Select a file to generate its Data URI here...',
      imgDecodeTitle: 'Base64 Data URI → Image Preview',
      btnImgSample: 'Sample Image',
      dataUriPlaceholder: 'Paste data:image/png;base64,... or raw image Base64 to preview and download...',
      imgEmptyTitle: 'No Image Preview',
      imgEmptyDesc: 'Supports PNG, JPEG, GIF, WebP, SVG and more.',
      btnDownloadImg: 'Download Image',
      footerNote: 'All Base64 conversions and file reads run locally in your browser — no data is uploaded.',
      labelRawText: 'Plain Text (UTF-8)',
      labelB64Input: 'Base64 String',
      labelB64Out: 'Base64 Output',
      labelB64OutUrlSafe: 'Base64 Output (URL-Safe)',
      labelDecodedText: 'Decoded Text (UTF-8)',
      placeholderEncode: 'Enter text to encode — supports Chinese, Unicode & Emoji...',
      placeholderDecode: 'Enter Base64 string to decode (supports standard & URL-Safe)...',
      textStats: (chars, sizeStr) => `${chars} chars · ${sizeStr}`,
      statusIdle: 'Waiting for input',
      statusEncoded: 'UTF-8 encoded successfully',
      statusEncodedUrlSafe: 'UTF-8 encoded successfully (URL-Safe)',
      statusDecoded: 'Base64 decoded successfully',
      statusDecodeErr: (msg) => `Decode failed: ${msg}`,
      errBadLen: 'Invalid Base64 length',
      errBadChar: 'Contains invalid Base64 characters',
      errBadData: 'Input is not valid Base64 or UTF-8 data',
      fileDetails: (mime, origSize, b64Size) => `${mime} · File ${origSize} · Base64 ${b64Size}`,
      imgMetaIdle: 'Waiting for image Base64 input',
      imgMetaOnlyImage: 'Only image/* Base64 Data URIs are supported',
      imgMetaInvalidFormat: 'Input is not a valid image Base64 string',
      imgMetaParseErr: 'Unable to parse as a valid image — check the Base64 content',
      toastSwapped: 'Swapped input/output and flipped direction',
      toastSampleText: 'Sample text inserted',
      toastCleared: 'Input cleared',
      toastClipUnsupported: 'Clipboard read is not supported here — press Ctrl+V',
      toastClipEmpty: 'Clipboard is empty',
      toastPasted: 'Pasted from clipboard',
      toastClipDenied: 'Clipboard permission denied — press Ctrl+V',
      toastCopied: 'Result copied to clipboard',
      toastCopyFailed: 'Copy failed — please select and copy manually',
      toastFileConverted: 'File converted to Base64',
      toastFileReadErr: 'Failed to read file. Please try again.',
      toastFileCleared: 'File cleared',
      toastCopiedDataUri: 'Full Data URI copied',
      toastCopiedRawB64: 'Raw Base64 copied',
      toastSampleImg: 'Sample image Data URI inserted',
      toastImgCleared: 'Image input cleared',
      toastImgDownloaded: (ext) => `Downloading .${ext} image`,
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

  const SAMPLE_TEXT = '你好，世界！Base64 完整支持 UTF-8 与 Emoji 🚀\nHomepage: https://resume.wujiaxin.xyz/';
  const SAMPLE_SVG_DATA_URI =
    'data:image/svg+xml;base64,' +
    btoa(
      '<svg xmlns="http://www.w3.org/2000/svg" width="240" height="120" viewBox="0 0 240 120">' +
        '<defs><linearGradient id="g" x1="0" y1="0" x2="1" y2="1">' +
        '<stop offset="0%" stop-color="#2563eb"/><stop offset="100%" stop-color="#4f46e5"/>' +
        '</linearGradient></defs>' +
        '<rect width="240" height="120" rx="16" fill="url(#g)"/>' +
        '<text x="120" y="68" text-anchor="middle" fill="#ffffff" font-family="sans-serif" font-size="24" font-weight="700">Base64 SVG</text>' +
        '</svg>'
    );

  const state = {
    lang: detectInitialLang(),
    direction: 'encode', // 'encode' | 'decode'
    urlSafe: false,
    realtime: true,
    fileDataUri: '',
    fileRawBase64: '',
    fileMeta: null,
    decodedDataUri: '',
    decodedMime: '',
    decodedImgStatusKey: 'imgMetaIdle',
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  // Top Tabs & Lang
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');
  const metaDescEl = document.querySelector('meta[name="description"]');
  const mainTabText = document.getElementById('main-tab-text');
  const mainTabFile = document.getElementById('main-tab-file');
  const sectionText = document.getElementById('section-text');
  const sectionFile = document.getElementById('section-file');

  // Text Mode Elements
  const dirEncode = document.getElementById('dir-encode');
  const dirDecode = document.getElementById('dir-decode');
  const optUrlSafe = document.getElementById('opt-url-safe');
  const optRealtime = document.getElementById('opt-realtime');
  const btnConvert = document.getElementById('btn-convert');
  const btnSwap = document.getElementById('btn-swap');
  const btnTextSample = document.getElementById('btn-text-sample');
  const btnTextClear = document.getElementById('btn-text-clear');

  const textInputLabel = document.getElementById('text-input-label');
  const textOutputLabel = document.getElementById('text-output-label');
  const textInputStats = document.getElementById('text-input-stats');
  const textOutputStats = document.getElementById('text-output-stats');
  const textInput = document.getElementById('text-input');
  const textOutput = document.getElementById('text-output');
  const btnTextPaste = document.getElementById('btn-text-paste');
  const btnTextCopy = document.getElementById('btn-text-copy');
  const textStatus = document.getElementById('text-status');
  const textStatusMsg = document.getElementById('text-status-msg');

  // File / Image Mode Elements
  const dropZone = document.getElementById('drop-zone');
  const fileInput = document.getElementById('file-input');
  const btnFileClear = document.getElementById('btn-file-clear');
  const fileInfoBox = document.getElementById('file-info-box');
  const fileImgPreviewWrap = document.getElementById('file-img-preview-wrap');
  const fileImgPreview = document.getElementById('file-img-preview');
  const fileNameEl = document.getElementById('file-name');
  const fileDetailsEl = document.getElementById('file-details');
  const fileB64Output = document.getElementById('file-b64-output');
  const btnCopyDataUri = document.getElementById('btn-copy-datauri');
  const btnCopyRawB64 = document.getElementById('btn-copy-rawb64');

  const dataUriInput = document.getElementById('datauri-input');
  const btnImgSample = document.getElementById('btn-img-sample');
  const btnImgClear = document.getElementById('btn-img-clear');
  const imgEmptyState = document.getElementById('img-empty-state');
  const decodedImg = document.getElementById('decoded-img');
  const decodedImgMeta = document.getElementById('decoded-img-meta');
  const btnDownloadImg = document.getElementById('btn-download-img');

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

    // Refresh dynamic labels without wiping user inputs or file/image state
    if (state.realtime) {
      convertText();
    } else {
      updateDirectionUI();
      updateTextStats();
      if (!textInput.value) setTextStatus('idle', t('statusIdle'));
    }

    if (state.fileMeta) {
      fileDetailsEl.textContent = t('fileDetails')(
        state.fileMeta.mime,
        formatBytes(state.fileMeta.size),
        formatBytes(state.fileRawBase64.length)
      );
    }

    if (!state.decodedDataUri && state.decodedImgStatusKey) {
      decodedImgMeta.textContent = t(state.decodedImgStatusKey);
    }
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

  function utf8ByteLength(str) {
    return new TextEncoder().encode(str).length;
  }

  function encodeUtf8Base64(text, urlSafe) {
    const bytes = new TextEncoder().encode(text);
    const chunkSize = 0x8000;
    let binary = '';
    for (let i = 0; i < bytes.length; i += chunkSize) {
      binary += String.fromCharCode.apply(null, bytes.subarray(i, i + chunkSize));
    }
    let b64 = btoa(binary);
    if (urlSafe) {
      b64 = b64.replace(/\+/g, '-').replace(/\//g, '_').replace(/=+$/, '');
    }
    return b64;
  }

  function decodeUtf8Base64(raw) {
    const cleaned = raw.replace(/\s+/g, '');
    if (!cleaned) return '';
    let normalized = cleaned.replace(/-/g, '+').replace(/_/g, '/');
    const mod = normalized.length % 4;
    if (mod === 1) {
      throw new Error(t('errBadLen'));
    }
    if (mod > 0) {
      normalized += '='.repeat(4 - mod);
    }
    if (!/^[A-Za-z0-9+/]*={0,2}$/.test(normalized)) {
      throw new Error(t('errBadChar'));
    }
    const binary = atob(normalized);
    const bytes = new Uint8Array(binary.length);
    for (let i = 0; i < binary.length; i++) {
      bytes[i] = binary.charCodeAt(i);
    }
    return new TextDecoder('utf-8', { fatal: true }).decode(bytes);
  }

  function setTextStatus(type, msg) {
    textStatus.className = `status-bar status-${type}`;
    textStatusMsg.textContent = msg;
  }

  function updateDirectionUI() {
    const isEncode = state.direction === 'encode';
    dirEncode.classList.toggle('active', isEncode);
    dirEncode.setAttribute('aria-checked', String(isEncode));
    dirDecode.classList.toggle('active', !isEncode);
    dirDecode.setAttribute('aria-checked', String(!isEncode));

    textInputLabel.textContent = isEncode ? t('labelRawText') : t('labelB64Input');
    textOutputLabel.textContent = isEncode
      ? state.urlSafe
        ? t('labelB64OutUrlSafe')
        : t('labelB64Out')
      : t('labelDecodedText');
    textInput.placeholder = isEncode ? t('placeholderEncode') : t('placeholderDecode');
  }

  function updateTextStats() {
    const inVal = textInput.value;
    const outVal = textOutput.value;
    textInputStats.textContent = t('textStats')(inVal.length, formatBytes(utf8ByteLength(inVal)));
    textOutputStats.textContent = t('textStats')(outVal.length, formatBytes(utf8ByteLength(outVal)));
  }

  function convertText() {
    updateDirectionUI();
    const raw = textInput.value;

    if (!raw) {
      textOutput.value = '';
      btnTextCopy.disabled = true;
      setTextStatus('idle', t('statusIdle'));
      updateTextStats();
      return;
    }

    try {
      if (state.direction === 'encode') {
        const result = encodeUtf8Base64(raw, state.urlSafe);
        textOutput.value = result;
        btnTextCopy.disabled = false;
        setTextStatus('ok', state.urlSafe ? t('statusEncodedUrlSafe') : t('statusEncoded'));
      } else {
        const result = decodeUtf8Base64(raw);
        textOutput.value = result;
        btnTextCopy.disabled = false;
        setTextStatus('ok', t('statusDecoded'));
      }
    } catch (err) {
      textOutput.value = '';
      btnTextCopy.disabled = true;
      setTextStatus('error', t('statusDecodeErr')(err.message || t('errBadData')));
    }
    updateTextStats();
  }

  // Language switcher
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang, true);
    });
  });

  // Top Tab Switching
  function switchMainTab(tab) {
    const isText = tab === 'text';
    mainTabText.classList.toggle('active', isText);
    mainTabText.setAttribute('aria-selected', String(isText));
    mainTabFile.classList.toggle('active', !isText);
    mainTabFile.setAttribute('aria-selected', String(!isText));
    sectionText.classList.toggle('hidden', !isText);
    sectionFile.classList.toggle('hidden', isText);
  }

  mainTabText.addEventListener('click', () => switchMainTab('text'));
  mainTabFile.addEventListener('click', () => switchMainTab('file'));

  // Text Mode Events
  dirEncode.addEventListener('click', () => {
    state.direction = 'encode';
    convertText();
  });

  dirDecode.addEventListener('click', () => {
    state.direction = 'decode';
    convertText();
  });

  optUrlSafe.addEventListener('change', () => {
    state.urlSafe = optUrlSafe.checked;
    if (state.realtime) convertText();
    else updateDirectionUI();
  });

  optRealtime.addEventListener('change', () => {
    state.realtime = optRealtime.checked;
    btnConvert.classList.toggle('hidden', state.realtime);
    if (state.realtime) convertText();
  });

  btnConvert.addEventListener('click', convertText);

  textInput.addEventListener('input', () => {
    updateTextStats();
    if (state.realtime) {
      convertText();
    }
  });

  btnSwap.addEventListener('click', () => {
    const out = textOutput.value;
    state.direction = state.direction === 'encode' ? 'decode' : 'encode';
    if (out) {
      textInput.value = out;
    }
    convertText();
    showToast(t('toastSwapped'));
  });

  btnTextSample.addEventListener('click', () => {
    state.direction = 'encode';
    textInput.value = SAMPLE_TEXT;
    convertText();
    showToast(t('toastSampleText'));
  });

  btnTextClear.addEventListener('click', () => {
    textInput.value = '';
    convertText();
    textInput.focus();
    showToast(t('toastCleared'));
  });

  btnTextPaste.addEventListener('click', async () => {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      textInput.focus();
      showToast(t('toastClipUnsupported'));
      return;
    }
    try {
      const clip = await navigator.clipboard.readText();
      if (!clip) {
        showToast(t('toastClipEmpty'));
        return;
      }
      textInput.value = clip;
      if (state.realtime) convertText();
      else updateTextStats();
      showToast(t('toastPasted'));
    } catch {
      textInput.focus();
      showToast(t('toastClipDenied'));
    }
  });

  btnTextCopy.addEventListener('click', async () => {
    if (!textOutput.value) return;
    try {
      await navigator.clipboard.writeText(textOutput.value);
      showToast(t('toastCopied'));
    } catch {
      showToast(t('toastCopyFailed'));
    }
  });

  // File / Image -> Base64
  function handleFile(file) {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => {
      const dataUri = String(reader.result || '');
      const commaIdx = dataUri.indexOf(',');
      const rawB64 = commaIdx >= 0 ? dataUri.slice(commaIdx + 1) : dataUri;

      state.fileDataUri = dataUri;
      state.fileRawBase64 = rawB64;
      state.fileMeta = {
        name: file.name,
        mime: file.type || 'application/octet-stream',
        size: file.size,
      };

      fileNameEl.textContent = file.name;
      fileDetailsEl.textContent = t('fileDetails')(
        state.fileMeta.mime,
        formatBytes(file.size),
        formatBytes(rawB64.length)
      );
      fileInfoBox.classList.remove('hidden');

      if (file.type && file.type.startsWith('image/')) {
        fileImgPreview.src = dataUri;
        fileImgPreviewWrap.classList.remove('hidden');
      } else {
        fileImgPreviewWrap.classList.add('hidden');
        fileImgPreview.removeAttribute('src');
      }

      fileB64Output.value = dataUri;
      btnFileClear.disabled = false;
      btnCopyDataUri.disabled = false;
      btnCopyRawB64.disabled = false;
      showToast(t('toastFileConverted'));
    };
    reader.onerror = () => {
      showToast(t('toastFileReadErr'));
    };
    reader.readAsDataURL(file);
  }

  dropZone.addEventListener('click', () => fileInput.click());
  dropZone.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      fileInput.click();
    }
  });

  fileInput.addEventListener('change', () => {
    if (fileInput.files && fileInput.files[0]) {
      handleFile(fileInput.files[0]);
    }
  });

  dropZone.addEventListener('dragover', (e) => {
    e.preventDefault();
    dropZone.classList.add('drag-over');
  });

  dropZone.addEventListener('dragleave', () => {
    dropZone.classList.remove('drag-over');
  });

  dropZone.addEventListener('drop', (e) => {
    e.preventDefault();
    dropZone.classList.remove('drag-over');
    if (e.dataTransfer && e.dataTransfer.files && e.dataTransfer.files[0]) {
      handleFile(e.dataTransfer.files[0]);
    }
  });

  btnFileClear.addEventListener('click', () => {
    fileInput.value = '';
    state.fileDataUri = '';
    state.fileRawBase64 = '';
    state.fileMeta = null;
    fileB64Output.value = '';
    fileInfoBox.classList.add('hidden');
    fileImgPreviewWrap.classList.add('hidden');
    fileImgPreview.removeAttribute('src');
    btnFileClear.disabled = true;
    btnCopyDataUri.disabled = true;
    btnCopyRawB64.disabled = true;
    showToast(t('toastFileCleared'));
  });

  btnCopyDataUri.addEventListener('click', async () => {
    if (!state.fileDataUri) return;
    try {
      await navigator.clipboard.writeText(state.fileDataUri);
      showToast(t('toastCopiedDataUri'));
    } catch {
      showToast(t('toastCopyFailed'));
    }
  });

  btnCopyRawB64.addEventListener('click', async () => {
    if (!state.fileRawBase64) return;
    try {
      await navigator.clipboard.writeText(state.fileRawBase64);
      showToast(t('toastCopiedRawB64'));
    } catch {
      showToast(t('toastCopyFailed'));
    }
  });

  // Base64 Data URI -> Image Preview & Download
  function detectImageMimeFromRawBase64(b64) {
    if (b64.startsWith('iVBORw0KGgo')) return 'image/png';
    if (b64.startsWith('/9j/')) return 'image/jpeg';
    if (b64.startsWith('R0lGOD')) return 'image/gif';
    if (b64.startsWith('UklGR')) return 'image/webp';
    if (b64.startsWith('PHN2Zy') || b64.startsWith('PD94bWw')) return 'image/svg+xml';
    return 'image/png';
  }

  function mimeToExt(mime) {
    const map = {
      'image/png': 'png',
      'image/jpeg': 'jpg',
      'image/jpg': 'jpg',
      'image/gif': 'gif',
      'image/webp': 'webp',
      'image/svg+xml': 'svg',
      'image/x-icon': 'ico',
      'image/bmp': 'bmp',
    };
    return map[mime] || 'png';
  }

  function resetDecodedImage(statusKey) {
    state.decodedDataUri = '';
    state.decodedMime = '';
    state.decodedImgStatusKey = statusKey;
    decodedImg.classList.add('hidden');
    decodedImg.removeAttribute('src');
    imgEmptyState.classList.remove('hidden');
    decodedImgMeta.textContent = t(statusKey);
    btnDownloadImg.disabled = true;
  }

  function renderDataUriPreview() {
    const raw = dataUriInput.value.trim();
    if (!raw) {
      resetDecodedImage('imgMetaIdle');
      return;
    }

    let dataUri = '';
    let mime = 'image/png';

    const match = raw.match(/^data:(image\/[a-zA-Z0-9.+-]+);base64,(.+)$/s);
    if (match) {
      mime = match[1].toLowerCase();
      const body = match[2].replace(/\s+/g, '');
      dataUri = `data:${mime};base64,${body}`;
    } else if (/^data:/i.test(raw)) {
      resetDecodedImage('imgMetaOnlyImage');
      return;
    } else {
      const cleaned = raw.replace(/\s+/g, '');
      if (!/^[A-Za-z0-9+/=_-]+$/.test(cleaned)) {
        resetDecodedImage('imgMetaInvalidFormat');
        return;
      }
      mime = detectImageMimeFromRawBase64(cleaned);
      dataUri = `data:${mime};base64,${cleaned}`;
    }

    decodedImg.onload = () => {
      state.decodedDataUri = dataUri;
      state.decodedMime = mime;
      state.decodedImgStatusKey = null;
      imgEmptyState.classList.add('hidden');
      decodedImg.classList.remove('hidden');
      decodedImgMeta.textContent = `${mime} · ${decodedImg.naturalWidth}×${decodedImg.naturalHeight}`;
      btnDownloadImg.disabled = false;
    };

    decodedImg.onerror = () => {
      resetDecodedImage('imgMetaParseErr');
    };

    decodedImg.src = dataUri;
  }

  dataUriInput.addEventListener('input', renderDataUriPreview);

  btnImgSample.addEventListener('click', () => {
    dataUriInput.value = SAMPLE_SVG_DATA_URI;
    renderDataUriPreview();
    showToast(t('toastSampleImg'));
  });

  btnImgClear.addEventListener('click', () => {
    dataUriInput.value = '';
    resetDecodedImage('imgMetaIdle');
    showToast(t('toastImgCleared'));
  });

  btnDownloadImg.addEventListener('click', () => {
    if (!state.decodedDataUri) return;
    const ext = mimeToExt(state.decodedMime);
    const a = document.createElement('a');
    a.href = state.decodedDataUri;
    a.download = `decoded-image-${Date.now()}.${ext}`;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    showToast(t('toastImgDownloaded')(ext));
  });

  // Initial load
  textInput.value = SAMPLE_TEXT;
  applyLanguage(state.lang, false);
})();
