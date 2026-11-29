(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'preferred_lang';

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: '网址转二维码 · 在线生成工具',
      metaDesc: '简洁现代的网址转二维码在线工具，支持实时生成、自定义尺寸配色与容错等级、导出 PNG/SVG 及一键复制图片。',
      brandTitle: '网址转二维码',
      brandBadge: '本地实时生成',
      navLabel: '站点导航',
      devLabel: '开发人员',
      devTitle: '访问开发人员主页',
      inputTitle: '网址或文本内容',
      inputPlaceholder: '请输入网址（例如 https://example.com）或任意文本，输入即实时生成二维码...',
      btnPaste: '粘贴',
      btnSample: '填入示例',
      btnClear: '清空',
      btnFixProtocol: '补全 https://',
      optionsTitle: '外观与编码参数',
      btnReset: '重置默认',
      labelSize: '导出尺寸',
      labelMargin: '四周留白（边距）',
      labelEcl: '容错等级',
      eclDesc: '容错等级越高，二维码受损后仍可被扫描的能力越强，但点阵也会更密集。',
      labelColors: '配色方案',
      swatchInk: '经典墨黑',
      swatchBlue: '深海蓝',
      swatchGreen: '翡翠绿',
      swatchPurple: '优雅紫',
      swatchSepia: '暖纸棕',
      labelFg: '前景色（码点）',
      labelBg: '背景色',
      contrastWarn: '前景色与背景色对比度较低（或前景色偏浅），可能影响部分扫码设备识别。',
      previewTitle: '实时预览',
      emptyTitle: '等待输入内容',
      emptyDesc: '在左侧输入网址或任意文本，此处将自动呈现高清二维码。',
      errorTitle: '无法生成二维码',
      btnPng: '下载 PNG',
      btnSvg: '下载 SVG',
      btnCopyImg: '复制图片',
      footerNote: '所有二维码均在浏览器本地实时计算与渲染，不上传任何数据。',
      hintIdle: '输入网址或文本后将实时生成二维码',
      hintWarn: '内容较长，建议缩短文本或调低容错等级以提升扫码成功率',
      hintUrl: '已识别有效网址，扫码后可直接跳转访问',
      hintSuggest: '检测到域名但缺少协议前缀，建议补全以便扫码直达',
      hintText: '将以纯文本内容进行二维码编码',
      errLibMissing: '本地二维码生成库未能加载，请刷新页面重试。',
      errCapacity: '内容超出当前容错等级的最大编码容量，请缩短文本或降低容错等级。',
      marginUnit: (n) => `${n} 模块`,
      previewMeta: (size, ecl) => `${size}×${size} · 容错 ${ecl}`,
      toastProtocolFixed: '已自动补全 https://',
      toastClipboardUnsupported: '当前环境不支持一键读取剪贴板，请使用 Ctrl+V 粘贴',
      toastClipboardEmpty: '剪贴板为空',
      toastPasted: '已粘贴剪贴板内容',
      toastClipboardDenied: '未获得剪贴板权限，请直接按 Ctrl+V 粘贴',
      toastSampleFilled: '已填入示例网址',
      toastCleared: '已清空输入内容',
      toastInvalidHex: (ex) => `请输入有效的十六进制颜色值，例如 ${ex}`,
      toastReset: '已恢复默认样式与参数',
      toastPngDownloaded: 'PNG 二维码已开始下载',
      toastPngFailed: '导出 PNG 失败，请重试',
      toastSvgDownloaded: 'SVG 矢量二维码已开始下载',
      toastSvgFailed: '导出 SVG 失败，请重试',
      toastCopyImgUnsupported: '当前浏览器不支持复制图片到剪贴板，请使用下载 PNG',
      toastCopyImgDone: '二维码图片已复制到剪贴板',
      toastCopyImgFailed: '复制图片失败（需在 HTTPS 或 localhost 环境下授权）',
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'URL to QR Code · Online Generator',
      metaDesc: 'Clean, modern URL-to-QR-Code generator with live preview, custom size/colors/error correction, PNG/SVG export, and clipboard copy.',
      brandTitle: 'URL to QR Code',
      brandBadge: 'Local · Instant',
      navLabel: 'Site Navigation',
      devLabel: 'Developer',
      devTitle: 'Visit Developer Homepage',
      inputTitle: 'URL or Text',
      inputPlaceholder: 'Enter a URL (e.g. https://example.com) or any text to generate a QR code instantly...',
      btnPaste: 'Paste',
      btnSample: 'Sample',
      btnClear: 'Clear',
      btnFixProtocol: 'Add https://',
      optionsTitle: 'Appearance & Encoding',
      btnReset: 'Reset',
      labelSize: 'Export Size',
      labelMargin: 'Quiet Zone (Margin)',
      labelEcl: 'Error Correction',
      eclDesc: 'Higher error correction improves damage resilience, but produces a denser QR matrix.',
      labelColors: 'Color Scheme',
      swatchInk: 'Classic Ink',
      swatchBlue: 'Ocean Blue',
      swatchGreen: 'Emerald Green',
      swatchPurple: 'Royal Purple',
      swatchSepia: 'Warm Sepia',
      labelFg: 'Foreground',
      labelBg: 'Background',
      contrastWarn: 'Low contrast between foreground and background (or light foreground) may affect scanning.',
      previewTitle: 'Live Preview',
      emptyTitle: 'Waiting for Input',
      emptyDesc: 'Enter a URL or text on the left to preview your high-resolution QR code here.',
      errorTitle: 'Unable to Generate QR Code',
      btnPng: 'Download PNG',
      btnSvg: 'Download SVG',
      btnCopyImg: 'Copy Image',
      footerNote: 'All QR codes are generated locally in your browser — no data is ever uploaded.',
      hintIdle: 'Enter a URL or text to generate a QR code instantly',
      hintWarn: 'Content is long; consider shortening it or lowering error correction for easier scanning',
      hintUrl: 'Valid URL detected — scanning will open the link directly',
      hintSuggest: 'Domain detected without protocol — add https:// for direct scanning',
      hintText: 'Will be encoded as plain text',
      errLibMissing: 'Local QR library failed to load. Please refresh the page.',
      errCapacity: 'Content exceeds the maximum capacity for this error correction level. Shorten text or lower ECC.',
      marginUnit: (n) => `${n} ${n === 1 ? 'module' : 'modules'}`,
      previewMeta: (size, ecl) => `${size}×${size} · ECC ${ecl}`,
      toastProtocolFixed: 'Prepended https://',
      toastClipboardUnsupported: 'Clipboard read is not supported here — please press Ctrl+V',
      toastClipboardEmpty: 'Clipboard is empty',
      toastPasted: 'Pasted from clipboard',
      toastClipboardDenied: 'Clipboard permission denied — please press Ctrl+V',
      toastSampleFilled: 'Sample URL inserted',
      toastCleared: 'Input cleared',
      toastInvalidHex: (ex) => `Please enter a valid hex color, e.g. ${ex}`,
      toastReset: 'Restored default options',
      toastPngDownloaded: 'PNG download started',
      toastPngFailed: 'Failed to export PNG. Please try again.',
      toastSvgDownloaded: 'SVG download started',
      toastSvgFailed: 'Failed to export SVG. Please try again.',
      toastCopyImgUnsupported: 'Image clipboard copy is not supported — use Download PNG',
      toastCopyImgDone: 'QR image copied to clipboard',
      toastCopyImgFailed: 'Failed to copy image (requires HTTPS or localhost permission)',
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
      // ignore storage errors
    }
    return (navigator.language || '').toLowerCase().startsWith('zh') ? 'zh' : 'en';
  }

  const DEFAULTS = {
    size: 512,
    margin: 2,
    ecl: 'M',
    fg: '#0f172a',
    bg: '#ffffff',
  };

  const ECL_LABELS = {
    L: 'L · 7%',
    M: 'M · 15%',
    Q: 'Q · 25%',
    H: 'H · 30%',
  };

  const SAMPLE_URL = 'https://resume.wujiaxin.xyz/';

  const state = {
    lang: detectInitialLang(),
    text: '',
    size: DEFAULTS.size,
    margin: DEFAULTS.margin,
    ecl: DEFAULTS.ecl,
    fg: DEFAULTS.fg,
    bg: DEFAULTS.bg,
    hasQR: false,
    lastErrorKey: null,
  };

  function t(key) {
    return I18N[state.lang][key];
  }

  // Elements
  const langButtons = document.querySelectorAll('.lang-btn[data-lang]');
  const metaDescEl = document.querySelector('meta[name="description"]');

  const inputEl = document.getElementById('qr-input');
  const charCountEl = document.getElementById('char-count');
  const btnPaste = document.getElementById('btn-paste');
  const btnSample = document.getElementById('btn-sample');
  const btnClear = document.getElementById('btn-clear');
  const hintBox = document.getElementById('validation-hint');
  const hintText = document.getElementById('hint-text');
  const btnFixProtocol = document.getElementById('btn-fix-protocol');

  const optSize = document.getElementById('opt-size');
  const valSize = document.getElementById('val-size');
  const sizePills = document.querySelectorAll('.pill-btn[data-size]');

  const optMargin = document.getElementById('opt-margin');
  const valMargin = document.getElementById('val-margin');

  const valEcl = document.getElementById('val-ecl');
  const eclButtons = document.querySelectorAll('.seg-btn[data-ecl]');

  const optFg = document.getElementById('opt-fg');
  const optFgHex = document.getElementById('opt-fg-hex');
  const optBg = document.getElementById('opt-bg');
  const optBgHex = document.getElementById('opt-bg-hex');
  const swatchButtons = document.querySelectorAll('.swatch-btn');
  const contrastWarning = document.getElementById('contrast-warning');
  const btnResetOptions = document.getElementById('btn-reset-options');

  const previewMeta = document.getElementById('preview-meta');
  const emptyState = document.getElementById('empty-state');
  const errorState = document.getElementById('error-state');
  const errorDesc = document.getElementById('error-desc');
  const canvas = document.getElementById('qr-canvas');

  const btnDownloadPng = document.getElementById('btn-download-png');
  const btnDownloadSvg = document.getElementById('btn-download-svg');
  const btnCopyImg = document.getElementById('btn-copy-img');
  const toastEl = document.getElementById('toast');

  let renderToken = 0;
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
      if (typeof val === 'string') {
        el.setAttribute('title', val);
        if (el.hasAttribute('aria-label')) el.setAttribute('aria-label', val);
      }
    });

    document.querySelectorAll('[data-i18n-aria]').forEach((el) => {
      const val = I18N[state.lang][el.dataset.i18nAria];
      if (typeof val === 'string') el.setAttribute('aria-label', val);
    });

    // Refresh dynamic texts without wiping inputs or QR canvas
    valMargin.textContent = t('marginUnit')(state.margin);
    updateMeta();
    updateValidationHint(state.text);
    if (state.lastErrorKey) {
      errorDesc.textContent = t(state.lastErrorKey);
    }
  }

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => {
      toastEl.classList.remove('show');
    }, 2400);
  }

  function normalizeHex(raw) {
    if (!raw) return null;
    let hex = raw.trim();
    if (!hex.startsWith('#')) hex = '#' + hex;
    if (/^#[0-9a-fA-F]{3}$/.test(hex)) {
      hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    if (/^#[0-9a-fA-F]{6}$/.test(hex)) {
      return hex.toLowerCase();
    }
    return null;
  }

  function hexToLuminance(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const toLinear = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    return 0.2126 * toLinear(r) + 0.7152 * toLinear(g) + 0.0722 * toLinear(b);
  }

  function checkContrast() {
    const lumFg = hexToLuminance(state.fg);
    const lumBg = hexToLuminance(state.bg);
    const lighter = Math.max(lumFg, lumBg);
    const darker = Math.min(lumFg, lumBg);
    const ratio = (lighter + 0.05) / (darker + 0.05);
    const inverted = lumFg > lumBg;
    contrastWarning.classList.toggle('hidden', ratio >= 3.0 && !inverted);
  }

  function looksLikeBareDomain(text) {
    if (/\s/.test(text)) return false;
    if (/^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(text)) return false;
    return /^(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/[^\s]*)?$/.test(text);
  }

  function isValidUrl(text) {
    try {
      const parsed = new URL(text);
      return parsed.protocol === 'http:' || parsed.protocol === 'https:';
    } catch {
      return false;
    }
  }

  function updateValidationHint(rawText) {
    const trimmed = rawText.trim();
    const len = rawText.length;

    charCountEl.textContent = `${len} / 2000`;
    charCountEl.classList.toggle('is-warn', len > 1500);
    btnClear.disabled = len === 0;

    hintBox.className = 'validation-hint';
    btnFixProtocol.classList.add('hidden');

    if (!trimmed) {
      hintBox.classList.add('hint-idle');
      hintText.textContent = t('hintIdle');
      return;
    }

    if (len > 1500) {
      hintBox.classList.add('hint-warn');
      hintText.textContent = t('hintWarn');
      return;
    }

    if (isValidUrl(trimmed)) {
      hintBox.classList.add('hint-url');
      hintText.textContent = t('hintUrl');
      return;
    }

    if (looksLikeBareDomain(trimmed)) {
      hintBox.classList.add('hint-suggest');
      hintText.textContent = t('hintSuggest');
      btnFixProtocol.classList.remove('hidden');
      return;
    }

    hintBox.classList.add('hint-text');
    hintText.textContent = t('hintText');
  }

  function setExportEnabled(enabled) {
    state.hasQR = enabled;
    btnDownloadPng.disabled = !enabled;
    btnDownloadSvg.disabled = !enabled;
    btnCopyImg.disabled = !enabled;
  }

  function updateMeta() {
    previewMeta.textContent = t('previewMeta')(state.size, state.ecl);
  }

  function getQROptions() {
    return {
      width: state.size,
      margin: state.margin,
      errorCorrectionLevel: state.ecl,
      color: {
        dark: state.fg,
        light: state.bg,
      },
    };
  }

  async function renderQR() {
    const token = ++renderToken;
    const content = state.text.trim();

    updateMeta();
    checkContrast();

    if (!content) {
      state.lastErrorKey = null;
      canvas.classList.add('hidden');
      errorState.classList.add('hidden');
      emptyState.classList.remove('hidden');
      setExportEnabled(false);
      return;
    }

    if (typeof window.QRCode === 'undefined') {
      state.lastErrorKey = 'errLibMissing';
      canvas.classList.add('hidden');
      emptyState.classList.add('hidden');
      errorState.classList.remove('hidden');
      errorDesc.textContent = t('errLibMissing');
      setExportEnabled(false);
      return;
    }

    try {
      await window.QRCode.toCanvas(canvas, content, getQROptions());
      if (token !== renderToken) return;
      state.lastErrorKey = null;
      emptyState.classList.add('hidden');
      errorState.classList.add('hidden');
      canvas.classList.remove('hidden');
      setExportEnabled(true);
    } catch {
      if (token !== renderToken) return;
      state.lastErrorKey = 'errCapacity';
      canvas.classList.add('hidden');
      emptyState.classList.add('hidden');
      errorState.classList.remove('hidden');
      errorDesc.textContent = t('errCapacity');
      setExportEnabled(false);
    }
  }

  function makeFilename(ext) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    const stamp = `${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}`;
    return `qrcode-${stamp}.${ext}`;
  }

  function triggerDownload(url, filename) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  function syncSizeUI(size) {
    state.size = size;
    optSize.value = String(size);
    valSize.textContent = `${size} px`;
    sizePills.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.size) === size);
    });
  }

  function syncMarginUI(margin) {
    state.margin = margin;
    optMargin.value = String(margin);
    valMargin.textContent = t('marginUnit')(margin);
  }

  function syncEclUI(ecl) {
    state.ecl = ecl;
    valEcl.textContent = ECL_LABELS[ecl] || ecl;
    eclButtons.forEach((btn) => {
      const isActive = btn.dataset.ecl === ecl;
      btn.classList.toggle('active', isActive);
      btn.setAttribute('aria-checked', String(isActive));
    });
  }

  function syncColorUI(fg, bg) {
    state.fg = fg;
    state.bg = bg;
    optFg.value = fg;
    optFgHex.value = fg.toUpperCase();
    optBg.value = bg;
    optBgHex.value = bg.toUpperCase();
  }

  // Language switcher
  langButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      applyLanguage(btn.dataset.lang, true);
    });
  });

  // Event Listeners
  inputEl.addEventListener('input', () => {
    state.text = inputEl.value;
    updateValidationHint(state.text);
    renderQR();
  });

  btnFixProtocol.addEventListener('click', () => {
    const trimmed = inputEl.value.trim();
    if (!trimmed) return;
    inputEl.value = `https://${trimmed}`;
    state.text = inputEl.value;
    updateValidationHint(state.text);
    renderQR();
    showToast(t('toastProtocolFixed'));
  });

  btnPaste.addEventListener('click', async () => {
    if (!navigator.clipboard || !navigator.clipboard.readText) {
      inputEl.focus();
      showToast(t('toastClipboardUnsupported'));
      return;
    }
    try {
      const clipText = await navigator.clipboard.readText();
      if (!clipText) {
        showToast(t('toastClipboardEmpty'));
        return;
      }
      inputEl.value = clipText;
      state.text = clipText;
      updateValidationHint(state.text);
      renderQR();
      showToast(t('toastPasted'));
    } catch {
      inputEl.focus();
      showToast(t('toastClipboardDenied'));
    }
  });

  btnSample.addEventListener('click', () => {
    inputEl.value = SAMPLE_URL;
    state.text = SAMPLE_URL;
    updateValidationHint(state.text);
    renderQR();
    showToast(t('toastSampleFilled'));
  });

  btnClear.addEventListener('click', () => {
    inputEl.value = '';
    state.text = '';
    updateValidationHint('');
    renderQR();
    inputEl.focus();
    showToast(t('toastCleared'));
  });

  optSize.addEventListener('input', () => {
    syncSizeUI(Number(optSize.value));
    renderQR();
  });

  sizePills.forEach((btn) => {
    btn.addEventListener('click', () => {
      syncSizeUI(Number(btn.dataset.size));
      renderQR();
    });
  });

  optMargin.addEventListener('input', () => {
    syncMarginUI(Number(optMargin.value));
    renderQR();
  });

  eclButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      syncEclUI(btn.dataset.ecl);
      renderQR();
    });
  });

  optFg.addEventListener('input', () => {
    syncColorUI(optFg.value.toLowerCase(), state.bg);
    renderQR();
  });

  optBg.addEventListener('input', () => {
    syncColorUI(state.fg, optBg.value.toLowerCase());
    renderQR();
  });

  optFgHex.addEventListener('change', () => {
    const valid = normalizeHex(optFgHex.value);
    if (valid) {
      syncColorUI(valid, state.bg);
      renderQR();
    } else {
      optFgHex.value = state.fg.toUpperCase();
      showToast(t('toastInvalidHex')('#0F172A'));
    }
  });

  optBgHex.addEventListener('change', () => {
    const valid = normalizeHex(optBgHex.value);
    if (valid) {
      syncColorUI(state.fg, valid);
      renderQR();
    } else {
      optBgHex.value = state.bg.toUpperCase();
      showToast(t('toastInvalidHex')('#FFFFFF'));
    }
  });

  swatchButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      syncColorUI(btn.dataset.fg.toLowerCase(), btn.dataset.bg.toLowerCase());
      renderQR();
    });
  });

  btnResetOptions.addEventListener('click', () => {
    syncSizeUI(DEFAULTS.size);
    syncMarginUI(DEFAULTS.margin);
    syncEclUI(DEFAULTS.ecl);
    syncColorUI(DEFAULTS.fg, DEFAULTS.bg);
    renderQR();
    showToast(t('toastReset'));
  });

  btnDownloadPng.addEventListener('click', () => {
    if (!state.hasQR) return;
    try {
      const dataUrl = canvas.toDataURL('image/png');
      triggerDownload(dataUrl, makeFilename('png'));
      showToast(t('toastPngDownloaded'));
    } catch {
      showToast(t('toastPngFailed'));
    }
  });

  btnDownloadSvg.addEventListener('click', async () => {
    const content = state.text.trim();
    if (!state.hasQR || !content) return;
    try {
      const svgString = await window.QRCode.toString(content, {
        ...getQROptions(),
        type: 'svg',
      });
      const blob = new Blob([svgString], { type: 'image/svg+xml;charset=utf-8' });
      const url = URL.createObjectURL(blob);
      triggerDownload(url, makeFilename('svg'));
      setTimeout(() => URL.revokeObjectURL(url), 1000);
      showToast(t('toastSvgDownloaded'));
    } catch {
      showToast(t('toastSvgFailed'));
    }
  });

  btnCopyImg.addEventListener('click', async () => {
    if (!state.hasQR) return;
    if (!navigator.clipboard || typeof window.ClipboardItem === 'undefined') {
      showToast(t('toastCopyImgUnsupported'));
      return;
    }
    try {
      const blob = await new Promise((resolve, reject) => {
        canvas.toBlob((b) => (b ? resolve(b) : reject(new Error('toBlob failed'))), 'image/png');
      });
      await navigator.clipboard.write([new window.ClipboardItem({ 'image/png': blob })]);
      showToast(t('toastCopyImgDone'));
    } catch {
      showToast(t('toastCopyImgFailed'));
    }
  });

  // Initialize
  inputEl.value = SAMPLE_URL;
  state.text = SAMPLE_URL;
  syncSizeUI(DEFAULTS.size);
  syncMarginUI(DEFAULTS.margin);
  syncEclUI(DEFAULTS.ecl);
  syncColorUI(DEFAULTS.fg, DEFAULTS.bg);
  applyLanguage(state.lang, false);
  renderQR();
})();
