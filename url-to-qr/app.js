(() => {
  'use strict';

  const LANG_STORAGE_KEY = 'preferred_lang';

  const I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: '美化二维码生成器 · 网址转二维码工作室',
      metaDesc: '美化二维码生成器：支持渐变配色、自定义码点形状与定位眼样式、居中 Logo 上传、外框圆角及 2048px 高清 PNG/SVG 导出。',
      brandTitle: '美化二维码生成器',
      brandBadge: '本地实时渲染 · 高清导出',
      navLabel: '站点导航',
      devLabel: '开发人员',
      devTitle: '访问开发人员主页',
      inputTitle: '网址或文本内容',
      inputPlaceholder: '请输入网址（例如 https://example.com）或任意文本，输入即实时生成二维码...',
      btnPaste: '粘贴',
      btnSample: '填入示例',
      btnClear: '清空',
      btnFixProtocol: '补全 https://',
      styleThemesTitle: '主题预设与配色',
      btnReset: '重置默认',
      themeClassic: '经典墨黑',
      themeOcean: '深海渐变',
      themeSunset: '落日余晖',
      themeEmerald: '翡翠森系',
      themeRoyal: '极光紫蓝',
      themeNeon: '暗夜霓虹',
      labelFillMode: '前景填充模式',
      fillSolid: '纯色',
      fillGradient: '线性渐变',
      labelFg: '前景色',
      labelFgStart: '渐变起点色',
      labelFg2: '渐变终点色',
      labelBg: '背景色',
      labelGradAngle: '渐变角度',
      contrastWarn: '前景色与背景色对比度较低，可能影响部分扫码设备识别。',
      patternCardTitle: '码点形状与定位眼样式',
      labelDotStyle: '码点形状',
      dotSquare: '方形',
      dotRounded: '圆角',
      dotDots: '圆点',
      dotDiamond: '菱形',
      labelEyeStyle: '定位眼样式',
      labelCustomEye: '独立眼色',
      eyeSquare: '方形',
      eyeRounded: '圆角',
      eyeCircle: '圆形',
      logoCardTitle: '居中 Logo 徽标',
      btnClearLogo: '移除 Logo',
      btnUploadLogo: '上传 PNG / JPG / SVG',
      logoNone: '无 Logo',
      logoLink: '链接图标',
      logoStar: '星标图标',
      logoBolt: '闪电图标',
      logoCode: '代码图标',
      logoEccTip: '已自动启用高容错等级 H (30%) 并清理 Logo 区域码点，确保高扫码成功率。',
      labelLogoSize: 'Logo 尺寸占比',
      labelLogoRadius: 'Logo 圆角',
      labelLogoFrame: '为 Logo 添加白色留白边框',
      exportCardTitle: '画布圆角、尺寸与容错',
      labelSize: '导出分辨率',
      labelOuterRadius: '外框圆角',
      labelMargin: '四周留白（边距）',
      labelEcl: '容错等级',
      eclDesc: '容错等级越高，二维码受损或叠加 Logo 后仍可被扫描的能力越强。',
      previewTitle: '实时预览',
      emptyTitle: '等待输入内容',
      emptyDesc: '在左侧输入网址或任意文本，此处将自动呈现美化二维码。',
      errorTitle: '无法生成二维码',
      btnPng: '下载高清 PNG',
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
      toastThemeApplied: (name) => `已切换主题：${name}`,
      toastLogoLoaded: '已添加居中 Logo 并自动开启 H 级容错',
      toastLogoFailed: 'Logo 图片读取失败，请更换 PNG/JPG/SVG 文件',
      toastLogoRemoved: '已移除居中 Logo',
      toastReset: '已恢复默认样式与参数',
      toastPngDownloaded: (size) => `高清 PNG (${size}px) 已开始下载`,
      toastPngFailed: '导出 PNG 失败，请重试',
      toastSvgDownloaded: '美化 SVG 矢量二维码已开始下载',
      toastSvgFailed: '导出 SVG 失败，请重试',
      toastCopyImgUnsupported: '当前浏览器不支持复制图片到剪贴板，请使用下载 PNG',
      toastCopyImgDone: '二维码图片已复制到剪贴板',
      toastCopyImgFailed: '复制图片失败（需在 HTTPS 或 localhost 环境下授权）',
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Styled QR Code Studio · URL to QR Generator',
      metaDesc: 'Styled QR Code Studio with gradients, custom dot & eye shapes, center logo upload, corner radius, and 2048px HD PNG/SVG export.',
      brandTitle: 'Styled QR Studio',
      brandBadge: 'Local · HD Export',
      navLabel: 'Site Navigation',
      devLabel: 'Developer',
      devTitle: 'Visit Developer Homepage',
      inputTitle: 'URL or Text',
      inputPlaceholder: 'Enter a URL (e.g. https://example.com) or any text to generate a styled QR code...',
      btnPaste: 'Paste',
      btnSample: 'Sample',
      btnClear: 'Clear',
      btnFixProtocol: 'Add https://',
      styleThemesTitle: 'Themes & Colors',
      btnReset: 'Reset',
      themeClassic: 'Classic Ink',
      themeOcean: 'Ocean Gradient',
      themeSunset: 'Sunset Glow',
      themeEmerald: 'Emerald',
      themeRoyal: 'Royal Violet',
      themeNeon: 'Neon Dark',
      labelFillMode: 'Foreground Fill',
      fillSolid: 'Solid',
      fillGradient: 'Linear Gradient',
      labelFg: 'Foreground',
      labelFgStart: 'Gradient Start',
      labelFg2: 'Gradient End',
      labelBg: 'Background',
      labelGradAngle: 'Gradient Angle',
      contrastWarn: 'Low contrast between foreground and background may reduce scan reliability.',
      patternCardTitle: 'Dot Pattern & Finder Eyes',
      labelDotStyle: 'Module (Dot) Style',
      dotSquare: 'Square',
      dotRounded: 'Rounded',
      dotDots: 'Dots',
      dotDiamond: 'Diamond',
      labelEyeStyle: 'Finder Eye Style',
      labelCustomEye: 'Custom Eye Color',
      eyeSquare: 'Square',
      eyeRounded: 'Rounded',
      eyeCircle: 'Circle',
      logoCardTitle: 'Center Logo',
      btnClearLogo: 'Remove Logo',
      btnUploadLogo: 'Upload PNG / JPG / SVG',
      logoNone: 'No Logo',
      logoLink: 'Link Icon',
      logoStar: 'Star Icon',
      logoBolt: 'Bolt Icon',
      logoCode: 'Code Icon',
      logoEccTip: 'Auto-enabled Error Correction H (30%) and cleared center modules for reliable scanning.',
      labelLogoSize: 'Logo Size',
      labelLogoRadius: 'Logo Corner Radius',
      labelLogoFrame: 'Add white padding frame around logo',
      exportCardTitle: 'Canvas Radius, Size & ECC',
      labelSize: 'Export Resolution',
      labelOuterRadius: 'Outer Corner Radius',
      labelMargin: 'Quiet Zone (Margin)',
      labelEcl: 'Error Correction',
      eclDesc: 'Higher error correction improves resilience against damage or center logos.',
      previewTitle: 'Live Preview',
      emptyTitle: 'Waiting for Input',
      emptyDesc: 'Enter a URL or text on the left to preview your styled QR code here.',
      errorTitle: 'Unable to Generate QR Code',
      btnPng: 'Download HD PNG',
      btnSvg: 'Download SVG',
      btnCopyImg: 'Copy Image',
      footerNote: 'All QR codes are rendered locally in your browser — no data is ever uploaded.',
      hintIdle: 'Enter a URL or text to generate a QR code instantly',
      hintWarn: 'Content is long; shorten it or lower error correction for easier scanning',
      hintUrl: 'Valid URL detected — scanning will open the link directly',
      hintSuggest: 'Domain detected without protocol — add https:// for direct scanning',
      hintText: 'Will be encoded as plain text',
      errLibMissing: 'Local QR library failed to load. Please refresh the page.',
      errCapacity: 'Content exceeds the maximum capacity for this ECC level. Shorten text or lower ECC.',
      marginUnit: (n) => `${n} ${n === 1 ? 'module' : 'modules'}`,
      previewMeta: (size, ecl) => `${size}×${size} · ECC ${ecl}`,
      toastProtocolFixed: 'Prepended https://',
      toastClipboardUnsupported: 'Clipboard read is not supported here — press Ctrl+V',
      toastClipboardEmpty: 'Clipboard is empty',
      toastPasted: 'Pasted from clipboard',
      toastClipboardDenied: 'Clipboard permission denied — press Ctrl+V',
      toastSampleFilled: 'Sample URL inserted',
      toastCleared: 'Input cleared',
      toastInvalidHex: (ex) => `Please enter a valid hex color, e.g. ${ex}`,
      toastThemeApplied: (name) => `Theme applied: ${name}`,
      toastLogoLoaded: 'Center logo added & ECC auto-boosted to H',
      toastLogoFailed: 'Failed to load logo image — try PNG, JPG, or SVG',
      toastLogoRemoved: 'Center logo removed',
      toastReset: 'Restored default studio settings',
      toastPngDownloaded: (size) => `HD PNG (${size}px) download started`,
      toastPngFailed: 'Failed to export PNG. Please try again.',
      toastSvgDownloaded: 'Styled SVG download started',
      toastSvgFailed: 'Failed to export SVG. Please try again.',
      toastCopyImgUnsupported: 'Image clipboard copy is not supported — use Download PNG',
      toastCopyImgDone: 'QR image copied to clipboard',
      toastCopyImgFailed: 'Failed to copy image (requires HTTPS or localhost permission)',
    },
  };

  const THEMES = {
    classic: {
      nameKey: 'themeClassic',
      fillMode: 'solid',
      fg: '#0f172a',
      fg2: '#334155',
      bg: '#ffffff',
      gradAngle: 135,
      dotStyle: 'square',
      eyeStyle: 'square',
      customEyeColor: false,
      eyeColor: '#0f172a',
    },
    ocean: {
      nameKey: 'themeOcean',
      fillMode: 'gradient',
      fg: '#2563eb',
      fg2: '#06b6d4',
      bg: '#ffffff',
      gradAngle: 135,
      dotStyle: 'rounded',
      eyeStyle: 'rounded',
      customEyeColor: true,
      eyeColor: '#1d4ed8',
    },
    sunset: {
      nameKey: 'themeSunset',
      fillMode: 'gradient',
      fg: '#f97316',
      fg2: '#db2777',
      bg: '#fffbf7',
      gradAngle: 135,
      dotStyle: 'dots',
      eyeStyle: 'circle',
      customEyeColor: true,
      eyeColor: '#ea580c',
    },
    emerald: {
      nameKey: 'themeEmerald',
      fillMode: 'gradient',
      fg: '#059669',
      fg2: '#0d9488',
      bg: '#ffffff',
      gradAngle: 135,
      dotStyle: 'rounded',
      eyeStyle: 'rounded',
      customEyeColor: true,
      eyeColor: '#047857',
    },
    royal: {
      nameKey: 'themeRoyal',
      fillMode: 'gradient',
      fg: '#6d28d9',
      fg2: '#2563eb',
      bg: '#ffffff',
      gradAngle: 135,
      dotStyle: 'diamond',
      eyeStyle: 'rounded',
      customEyeColor: true,
      eyeColor: '#5b21b6',
    },
    neon: {
      nameKey: 'themeNeon',
      fillMode: 'gradient',
      fg: '#38bdf8',
      fg2: '#c084fc',
      bg: '#0f172a',
      gradAngle: 135,
      dotStyle: 'dots',
      eyeStyle: 'circle',
      customEyeColor: true,
      eyeColor: '#38bdf8',
    },
  };

  function makeSvgDataUri(svgMarkup) {
    return 'data:image/svg+xml;base64,' + btoa(svgMarkup);
  }

  const BUILTIN_LOGOS = {
    link: makeSvgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#2563eb"/><path d="M27 37a9 9 0 0 1 0-12.7l4.3-4.3a9 9 0 1 1 12.7 12.7l-2.5 2.5" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/><path d="M37 27a9 9 0 0 1 0 12.7L32.7 44A9 9 0 1 1 20 31.3l2.5-2.5" fill="none" stroke="#fff" stroke-width="5" stroke-linecap="round"/></svg>'
    ),
    star: makeSvgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#f59e0b"/><path d="M32 13l5.7 11.6 12.8 1.9-9.3 9 2.2 12.7L32 42.2 20.6 48.2l2.2-12.7-9.3-9 12.8-1.9z" fill="#fff"/></svg>'
    ),
    bolt: makeSvgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#7c3aed"/><path d="M35 12L17 35h13l-2 17 19-24H34l1-16z" fill="#fff"/></svg>'
    ),
    code: makeSvgDataUri(
      '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 64 64"><rect width="64" height="64" rx="14" fill="#0f172a"/><polyline points="24 22 14 32 24 42" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><polyline points="40 22 50 32 40 42" fill="none" stroke="#38bdf8" stroke-width="5" stroke-linecap="round" stroke-linejoin="round"/><line x1="35" y1="18" x2="29" y2="46" stroke="#c084fc" stroke-width="4.5" stroke-linecap="round"/></svg>'
    ),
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

  const DEFAULTS = {
    size: 1024,
    margin: 2,
    outerRadius: 4,
    ecl: 'M',
    fillMode: 'solid',
    fg: '#0f172a',
    fg2: '#06b6d4',
    bg: '#ffffff',
    gradAngle: 135,
    dotStyle: 'square',
    eyeStyle: 'square',
    customEyeColor: false,
    eyeColor: '#1d4ed8',
    logoSize: 22,
    logoRadius: 20,
    logoFrame: true,
  };

  const ECL_LABELS = { L: 'L · 7%', M: 'M · 15%', Q: 'Q · 25%', H: 'H · 30%' };
  const SAMPLE_URL = 'https://resume.wujiaxin.xyz/';

  const state = {
    lang: detectInitialLang(),
    text: SAMPLE_URL,
    ...DEFAULTS,
    activeTheme: 'classic',
    logoPreset: 'none',
    logoDataUri: null,
    logoImage: null,
    hasQR: false,
    lastErrorKey: null,
    qrMatrix: null,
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

  const themeChips = document.querySelectorAll('.theme-chip[data-theme]');
  const btnResetOptions = document.getElementById('btn-reset-options');
  const fillButtons = document.querySelectorAll('.mini-seg-btn[data-fill]');
  const labelFgText = document.getElementById('label-fg-text');
  const optFg = document.getElementById('opt-fg');
  const optFgHex = document.getElementById('opt-fg-hex');
  const fg2Field = document.getElementById('fg2-field');
  const optFg2 = document.getElementById('opt-fg2');
  const optFg2Hex = document.getElementById('opt-fg2-hex');
  const optBg = document.getElementById('opt-bg');
  const optBgHex = document.getElementById('opt-bg-hex');
  const gradientAngleWrap = document.getElementById('gradient-angle-wrap');
  const optGradAngle = document.getElementById('opt-grad-angle');
  const valGradAngle = document.getElementById('val-grad-angle');
  const contrastWarning = document.getElementById('contrast-warning');

  const dotButtons = document.querySelectorAll('.seg-btn[data-dot]');
  const eyeButtons = document.querySelectorAll('.seg-btn[data-eye]');
  const optCustomEye = document.getElementById('opt-custom-eye');
  const eyeColorWrap = document.getElementById('eye-color-wrap');
  const optEyeColor = document.getElementById('opt-eye-color');
  const optEyeHex = document.getElementById('opt-eye-hex');

  const logoFileInput = document.getElementById('logo-file-input');
  const btnUploadLogo = document.getElementById('btn-upload-logo');
  const btnClearLogo = document.getElementById('btn-clear-logo');
  const logoPresetBtns = document.querySelectorAll('.logo-icon-btn[data-logo-preset]');
  const logoSettings = document.getElementById('logo-settings');
  const optLogoSize = document.getElementById('opt-logo-size');
  const valLogoSize = document.getElementById('val-logo-size');
  const optLogoRadius = document.getElementById('opt-logo-radius');
  const valLogoRadius = document.getElementById('val-logo-radius');
  const optLogoFrame = document.getElementById('opt-logo-frame');

  const optSize = document.getElementById('opt-size');
  const valSize = document.getElementById('val-size');
  const sizePills = document.querySelectorAll('.pill-btn[data-size]');
  const optOuterRadius = document.getElementById('opt-outer-radius');
  const valOuterRadius = document.getElementById('val-outer-radius');
  const optMargin = document.getElementById('opt-margin');
  const valMargin = document.getElementById('val-margin');
  const valEcl = document.getElementById('val-ecl');
  const eclButtons = document.querySelectorAll('.seg-btn[data-ecl]');

  const previewMeta = document.getElementById('preview-meta');
  const emptyState = document.getElementById('empty-state');
  const errorState = document.getElementById('error-state');
  const errorDesc = document.getElementById('error-desc');
  const canvas = document.getElementById('qr-canvas');

  const btnDownloadPng = document.getElementById('btn-download-png');
  const btnDownloadSvg = document.getElementById('btn-download-svg');
  const btnCopyImg = document.getElementById('btn-copy-img');
  const toastEl = document.getElementById('toast');

  let toastTimer = null;

  function showToast(message) {
    toastEl.textContent = message;
    toastEl.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2400);
  }

  function normalizeHex(raw) {
    if (!raw) return null;
    let hex = raw.trim();
    if (!hex.startsWith('#')) hex = '#' + hex;
    if (/^#[0-9a-fA-F]{3}$/.test(hex)) {
      hex = '#' + hex[1] + hex[1] + hex[2] + hex[2] + hex[3] + hex[3];
    }
    return /^#[0-9a-fA-F]{6}$/.test(hex) ? hex.toLowerCase() : null;
  }

  function hexToLuminance(hex) {
    const r = parseInt(hex.slice(1, 3), 16) / 255;
    const g = parseInt(hex.slice(3, 5), 16) / 255;
    const b = parseInt(hex.slice(5, 7), 16) / 255;
    const toLin = (c) => (c <= 0.03928 ? c / 12.92 : Math.pow((c + 0.055) / 1.055, 2.4));
    return 0.2126 * toLin(r) + 0.7152 * toLin(g) + 0.0722 * toLin(b);
  }

  function contrastRatio(hexA, hexB) {
    const l1 = hexToLuminance(hexA);
    const l2 = hexToLuminance(hexB);
    return (Math.max(l1, l2) + 0.05) / (Math.min(l1, l2) + 0.05);
  }

  function checkContrast() {
    const r1 = contrastRatio(state.fg, state.bg);
    const r2 = state.fillMode === 'gradient' ? contrastRatio(state.fg2, state.bg) : r1;
    contrastWarning.classList.toggle('hidden', Math.min(r1, r2) >= 2.8);
  }

  function looksLikeBareDomain(text) {
    if (/\s/.test(text) || /^[a-zA-Z][a-zA-Z0-9+.-]*:/.test(text)) return false;
    return /^(?:[a-zA-Z0-9-]+\.)+[a-zA-Z]{2,}(?:\/[^\s]*)?$/.test(text);
  }

  function isValidUrl(text) {
    try {
      const p = new URL(text);
      return p.protocol === 'http:' || p.protocol === 'https:';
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
    } else if (len > 1500) {
      hintBox.classList.add('hint-warn');
      hintText.textContent = t('hintWarn');
    } else if (isValidUrl(trimmed)) {
      hintBox.classList.add('hint-url');
      hintText.textContent = t('hintUrl');
    } else if (looksLikeBareDomain(trimmed)) {
      hintBox.classList.add('hint-suggest');
      hintText.textContent = t('hintSuggest');
      btnFixProtocol.classList.remove('hidden');
    } else {
      hintBox.classList.add('hint-text');
      hintText.textContent = t('hintText');
    }
  }

  function isFinderCell(r, c, N) {
    if (r < 7 && c < 7) return true;
    if (r < 7 && c >= N - 7) return true;
    if (r >= N - 7 && c < 7) return true;
    return false;
  }

  function getGradientPoints(angleDeg, x, y, w, h) {
    const rad = ((angleDeg - 90) * Math.PI) / 180;
    const cx = x + w / 2;
    const cy = y + h / 2;
    const half = Math.hypot(w, h) / 2;
    const dx = Math.cos(rad) * half;
    const dy = Math.sin(rad) * half;
    return { x1: cx - dx, y1: cy - dy, x2: cx + dx, y2: cy + dy };
  }

  function traceRoundedRect(ctx, x, y, w, h, r) {
    const radius = Math.max(0, Math.min(r, w / 2, h / 2));
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function getLogoBox(size, pad, qrArea) {
    if (!state.logoDataUri) return null;
    const boxSize = (qrArea * state.logoSize) / 100;
    const framePad = state.logoFrame ? boxSize * 0.14 : 0;
    const totalBox = boxSize + framePad * 2;
    const x = (size - boxSize) / 2;
    const y = (size - boxSize) / 2;
    return {
      x,
      y,
      w: boxSize,
      h: boxSize,
      frameX: (size - totalBox) / 2,
      frameY: (size - totalBox) / 2,
      frameW: totalBox,
      frameH: totalBox,
      framePad,
    };
  }

  function isInsideLogoBox(cx, cy, logoBox) {
    if (!logoBox) return false;
    return (
      cx >= logoBox.frameX &&
      cx <= logoBox.frameX + logoBox.frameW &&
      cy >= logoBox.frameY &&
      cy <= logoBox.frameY + logoBox.frameH
    );
  }

  function drawFinderEyeCanvas(ctx, x, y, cell, fillStyle, bgColor, eyeStyle) {
    const outer = 7 * cell;
    const inner = 5 * cell;
    const pupil = 3 * cell;

    ctx.fillStyle = fillStyle;
    if (eyeStyle === 'circle') {
      const cx = x + outer / 2;
      const cy = y + outer / 2;
      ctx.beginPath();
      ctx.arc(cx, cy, 3.5 * cell, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = bgColor;
      ctx.beginPath();
      ctx.arc(cx, cy, 2.5 * cell, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = fillStyle;
      ctx.beginPath();
      ctx.arc(cx, cy, 1.5 * cell, 0, Math.PI * 2);
      ctx.fill();
      return;
    }

    const rOuter = eyeStyle === 'rounded' ? 1.8 * cell : 0;
    const rInner = eyeStyle === 'rounded' ? 1.15 * cell : 0;
    const rPupil = eyeStyle === 'rounded' ? 0.75 * cell : 0;

    traceRoundedRect(ctx, x, y, outer, outer, rOuter);
    ctx.fill();

    ctx.fillStyle = bgColor;
    traceRoundedRect(ctx, x + cell, y + cell, inner, inner, rInner);
    ctx.fill();

    ctx.fillStyle = fillStyle;
    traceRoundedRect(ctx, x + 2 * cell, y + 2 * cell, pupil, pupil, rPupil);
    ctx.fill();
  }

  function renderQRToCanvas(qr) {
    const N = qr.modules.size;
    const size = state.size;
    const totalModules = N + state.margin * 2;
    const cell = size / totalModules;
    const pad = state.margin * cell;
    const qrArea = N * cell;
    const outerR = (size * state.outerRadius) / 100;

    canvas.width = size;
    canvas.height = size;
    const ctx = canvas.getContext('2d');
    ctx.clearRect(0, 0, size, size);

    ctx.save();
    traceRoundedRect(ctx, 0, 0, size, size, outerR);
    ctx.clip();

    // Background
    ctx.fillStyle = state.bg;
    ctx.fillRect(0, 0, size, size);

    // Foreground fill
    let fgFill = state.fg;
    if (state.fillMode === 'gradient') {
      const gp = getGradientPoints(state.gradAngle, pad, pad, qrArea, qrArea);
      const grad = ctx.createLinearGradient(gp.x1, gp.y1, gp.x2, gp.y2);
      grad.addColorStop(0, state.fg);
      grad.addColorStop(1, state.fg2);
      fgFill = grad;
    }

    const logoBox = getLogoBox(size, pad, qrArea);

    // Draw data modules (skip finder eyes & logo safe area)
    ctx.fillStyle = fgFill;
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (!qr.modules.get(r, c)) continue;
        if (isFinderCell(r, c, N)) continue;

        const x = pad + c * cell;
        const y = pad + r * cell;
        const cx = x + cell / 2;
        const cy = y + cell / 2;
        if (isInsideLogoBox(cx, cy, logoBox)) continue;

        if (state.dotStyle === 'square') {
          ctx.fillRect(x - 0.15, y - 0.15, cell + 0.3, cell + 0.3);
        } else if (state.dotStyle === 'rounded') {
          const inset = cell * 0.06;
          traceRoundedRect(ctx, x + inset, y + inset, cell - inset * 2, cell - inset * 2, cell * 0.32);
          ctx.fill();
        } else if (state.dotStyle === 'dots') {
          ctx.beginPath();
          ctx.arc(cx, cy, cell * 0.43, 0, Math.PI * 2);
          ctx.fill();
        } else if (state.dotStyle === 'diamond') {
          const rad = cell * 0.48;
          ctx.beginPath();
          ctx.moveTo(cx, cy - rad);
          ctx.lineTo(cx + rad, cy);
          ctx.lineTo(cx, cy + rad);
          ctx.lineTo(cx - rad, cy);
          ctx.closePath();
          ctx.fill();
        }
      }
    }

    // Draw 3 Finder Eyes
    const eyeFill = state.customEyeColor ? state.eyeColor : fgFill;
    drawFinderEyeCanvas(ctx, pad, pad, cell, eyeFill, state.bg, state.eyeStyle);
    drawFinderEyeCanvas(ctx, pad + (N - 7) * cell, pad, cell, eyeFill, state.bg, state.eyeStyle);
    drawFinderEyeCanvas(ctx, pad, pad + (N - 7) * cell, cell, eyeFill, state.bg, state.eyeStyle);

    // Draw Center Logo
    if (logoBox && state.logoImage) {
      const logoR = (logoBox.w * state.logoRadius) / 100;
      const frameR = (logoBox.frameW * state.logoRadius) / 100;

      if (state.logoFrame) {
        ctx.fillStyle = '#ffffff';
        traceRoundedRect(ctx, logoBox.frameX, logoBox.frameY, logoBox.frameW, logoBox.frameH, frameR);
        ctx.fill();
      }

      ctx.save();
      traceRoundedRect(ctx, logoBox.x, logoBox.y, logoBox.w, logoBox.h, logoR);
      ctx.clip();
      ctx.drawImage(state.logoImage, logoBox.x, logoBox.y, logoBox.w, logoBox.h);
      ctx.restore();
    }

    ctx.restore();
  }

  function buildStyledSvg(qr) {
    const N = qr.modules.size;
    const size = state.size;
    const totalModules = N + state.margin * 2;
    const cell = size / totalModules;
    const pad = state.margin * cell;
    const qrArea = N * cell;
    const outerR = (size * state.outerRadius) / 100;
    const f = (n) => Number(n.toFixed(2));

    const defs = [];
    defs.push(`<clipPath id="outer-clip"><rect x="0" y="0" width="${size}" height="${size}" rx="${f(outerR)}" ry="${f(outerR)}"/></clipPath>`);

    let fgRef = state.fg;
    if (state.fillMode === 'gradient') {
      const gp = getGradientPoints(state.gradAngle, pad, pad, qrArea, qrArea);
      defs.push(
        `<linearGradient id="qr-grad" gradientUnits="userSpaceOnUse" x1="${f(gp.x1)}" y1="${f(gp.y1)}" x2="${f(gp.x2)}" y2="${f(gp.y2)}">` +
          `<stop offset="0%" stop-color="${state.fg}"/>` +
          `<stop offset="100%" stop-color="${state.fg2}"/>` +
        `</linearGradient>`
      );
      fgRef = 'url(#qr-grad)';
    }

    const logoBox = getLogoBox(size, pad, qrArea);
    if (logoBox) {
      const logoR = (logoBox.w * state.logoRadius) / 100;
      defs.push(
        `<clipPath id="logo-clip"><rect x="${f(logoBox.x)}" y="${f(logoBox.y)}" width="${f(logoBox.w)}" height="${f(logoBox.h)}" rx="${f(logoR)}" ry="${f(logoR)}"/></clipPath>`
      );
    }

    const shapes = [];
    shapes.push(`<rect x="0" y="0" width="${size}" height="${size}" fill="${state.bg}"/>`);

    // Data modules
    const dotParts = [];
    for (let r = 0; r < N; r++) {
      for (let c = 0; c < N; c++) {
        if (!qr.modules.get(r, c) || isFinderCell(r, c, N)) continue;
        const x = pad + c * cell;
        const y = pad + r * cell;
        const cx = x + cell / 2;
        const cy = y + cell / 2;
        if (isInsideLogoBox(cx, cy, logoBox)) continue;

        if (state.dotStyle === 'square') {
          dotParts.push(`<rect x="${f(x)}" y="${f(y)}" width="${f(cell + 0.15)}" height="${f(cell + 0.15)}"/>`);
        } else if (state.dotStyle === 'rounded') {
          const inset = cell * 0.06;
          const w = cell - inset * 2;
          const rx = cell * 0.32;
          dotParts.push(`<rect x="${f(x + inset)}" y="${f(y + inset)}" width="${f(w)}" height="${f(w)}" rx="${f(rx)}" ry="${f(rx)}"/>`);
        } else if (state.dotStyle === 'dots') {
          dotParts.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(cell * 0.43)}"/>`);
        } else if (state.dotStyle === 'diamond') {
          const rad = cell * 0.48;
          dotParts.push(`<polygon points="${f(cx)},${f(cy - rad)} ${f(cx + rad)},${f(cy)} ${f(cx)},${f(cy + rad)} ${f(cx - rad)},${f(cy)}"/>`);
        }
      }
    }
    shapes.push(`<g fill="${fgRef}">${dotParts.join('')}</g>`);

    // Finder eyes
    const eyeRef = state.customEyeColor ? state.eyeColor : fgRef;
    const eyeOrigins = [
      [pad, pad],
      [pad + (N - 7) * cell, pad],
      [pad, pad + (N - 7) * cell],
    ];
    eyeOrigins.forEach(([ex, ey]) => {
      const outer = 7 * cell;
      if (state.eyeStyle === 'circle') {
        const cx = ex + outer / 2;
        const cy = ey + outer / 2;
        shapes.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(3.5 * cell)}" fill="${eyeRef}"/>`);
        shapes.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(2.5 * cell)}" fill="${state.bg}"/>`);
        shapes.push(`<circle cx="${f(cx)}" cy="${f(cy)}" r="${f(1.5 * cell)}" fill="${eyeRef}"/>`);
      } else {
        const rO = state.eyeStyle === 'rounded' ? 1.8 * cell : 0;
        const rI = state.eyeStyle === 'rounded' ? 1.15 * cell : 0;
        const rP = state.eyeStyle === 'rounded' ? 0.75 * cell : 0;
        shapes.push(`<rect x="${f(ex)}" y="${f(ey)}" width="${f(outer)}" height="${f(outer)}" rx="${f(rO)}" ry="${f(rO)}" fill="${eyeRef}"/>`);
        shapes.push(`<rect x="${f(ex + cell)}" y="${f(ey + cell)}" width="${f(5 * cell)}" height="${f(5 * cell)}" rx="${f(rI)}" ry="${f(rI)}" fill="${state.bg}"/>`);
        shapes.push(`<rect x="${f(ex + 2 * cell)}" y="${f(ey + 2 * cell)}" width="${f(3 * cell)}" height="${f(3 * cell)}" rx="${f(rP)}" ry="${f(rP)}" fill="${eyeRef}"/>`);
      }
    });

    // Logo
    if (logoBox && state.logoDataUri) {
      if (state.logoFrame) {
        const frameR = (logoBox.frameW * state.logoRadius) / 100;
        shapes.push(
          `<rect x="${f(logoBox.frameX)}" y="${f(logoBox.frameY)}" width="${f(logoBox.frameW)}" height="${f(logoBox.frameH)}" rx="${f(frameR)}" ry="${f(frameR)}" fill="#ffffff"/>`
        );
      }
      shapes.push(
        `<image href="${state.logoDataUri}" x="${f(logoBox.x)}" y="${f(logoBox.y)}" width="${f(logoBox.w)}" height="${f(logoBox.h)}" preserveAspectRatio="xMidYMid slice" clip-path="url(#logo-clip)"/>`
      );
    }

    return (
      `<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 ${size} ${size}" width="${size}" height="${size}">` +
      `<defs>${defs.join('')}</defs>` +
      `<g clip-path="url(#outer-clip)">${shapes.join('')}</g>` +
      `</svg>`
    );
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

  function renderQR() {
    const content = state.text.trim();
    updateMeta();
    checkContrast();

    if (!content) {
      state.qrMatrix = null;
      state.lastErrorKey = null;
      canvas.classList.add('hidden');
      errorState.classList.add('hidden');
      emptyState.classList.remove('hidden');
      setExportEnabled(false);
      return;
    }

    if (typeof window.QRCode === 'undefined' || typeof window.QRCode.create !== 'function') {
      state.qrMatrix = null;
      state.lastErrorKey = 'errLibMissing';
      canvas.classList.add('hidden');
      emptyState.classList.add('hidden');
      errorState.classList.remove('hidden');
      errorDesc.textContent = t('errLibMissing');
      setExportEnabled(false);
      return;
    }

    try {
      const qr = window.QRCode.create(content, { errorCorrectionLevel: state.ecl });
      state.qrMatrix = qr;
      state.lastErrorKey = null;
      renderQRToCanvas(qr);
      emptyState.classList.add('hidden');
      errorState.classList.add('hidden');
      canvas.classList.remove('hidden');
      setExportEnabled(true);
    } catch {
      state.qrMatrix = null;
      state.lastErrorKey = 'errCapacity';
      canvas.classList.add('hidden');
      emptyState.classList.add('hidden');
      errorState.classList.remove('hidden');
      errorDesc.textContent = t('errCapacity');
      setExportEnabled(false);
    }
  }

  // UI Sync Helpers
  function syncFillModeUI() {
    const isGrad = state.fillMode === 'gradient';
    fillButtons.forEach((b) => {
      const active = b.dataset.fill === state.fillMode;
      b.classList.toggle('active', active);
      b.setAttribute('aria-checked', String(active));
    });
    fg2Field.classList.toggle('hidden', !isGrad);
    gradientAngleWrap.classList.toggle('hidden', !isGrad);
    labelFgText.textContent = isGrad ? t('labelFgStart') : t('labelFg');
  }

  function syncColorUI() {
    optFg.value = state.fg;
    optFgHex.value = state.fg.toUpperCase();
    optFg2.value = state.fg2;
    optFg2Hex.value = state.fg2.toUpperCase();
    optBg.value = state.bg;
    optBgHex.value = state.bg.toUpperCase();
    optGradAngle.value = String(state.gradAngle);
    valGradAngle.textContent = `${state.gradAngle}°`;
    optCustomEye.checked = state.customEyeColor;
    eyeColorWrap.classList.toggle('hidden', !state.customEyeColor);
    optEyeColor.value = state.eyeColor;
    optEyeHex.value = state.eyeColor.toUpperCase();
  }

  function syncPatternUI() {
    dotButtons.forEach((b) => {
      const active = b.dataset.dot === state.dotStyle;
      b.classList.toggle('active', active);
      b.setAttribute('aria-checked', String(active));
    });
    eyeButtons.forEach((b) => {
      const active = b.dataset.eye === state.eyeStyle;
      b.classList.toggle('active', active);
      b.setAttribute('aria-checked', String(active));
    });
  }

  function syncThemeChips() {
    themeChips.forEach((chip) => {
      chip.classList.toggle('active', chip.dataset.theme === state.activeTheme);
    });
  }

  function syncSizeUI(size) {
    state.size = size;
    optSize.value = String(size);
    valSize.textContent = `${size} px`;
    sizePills.forEach((btn) => {
      btn.classList.toggle('active', Number(btn.dataset.size) === size);
    });
  }

  function syncOuterRadiusUI(r) {
    state.outerRadius = r;
    optOuterRadius.value = String(r);
    valOuterRadius.textContent = `${r}%`;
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

  function syncLogoUI() {
    const hasLogo = Boolean(state.logoDataUri);
    logoSettings.classList.toggle('hidden', !hasLogo);
    btnClearLogo.classList.toggle('hidden', !hasLogo);
    optLogoSize.value = String(state.logoSize);
    valLogoSize.textContent = `${state.logoSize}%`;
    optLogoRadius.value = String(state.logoRadius);
    valLogoRadius.textContent = `${state.logoRadius}%`;
    optLogoFrame.checked = state.logoFrame;
    logoPresetBtns.forEach((b) => {
      b.classList.toggle('active', b.dataset.logoPreset === state.logoPreset);
    });
  }

  function loadLogoDataUri(dataUri, presetName, showNotification = true) {
    const img = new Image();
    img.onload = () => {
      state.logoDataUri = dataUri;
      state.logoImage = img;
      state.logoPreset = presetName;
      if (state.ecl !== 'H') {
        syncEclUI('H');
      }
      syncLogoUI();
      renderQR();
      if (showNotification) showToast(t('toastLogoLoaded'));
    };
    img.onerror = () => {
      showToast(t('toastLogoFailed'));
    };
    img.src = dataUri;
  }

  function clearLogo(notify = true) {
    state.logoDataUri = null;
    state.logoImage = null;
    state.logoPreset = 'none';
    logoFileInput.value = '';
    syncLogoUI();
    renderQR();
    if (notify) showToast(t('toastLogoRemoved'));
  }

  function applyTheme(themeKey) {
    const th = THEMES[themeKey];
    if (!th) return;
    state.activeTheme = themeKey;
    state.fillMode = th.fillMode;
    state.fg = th.fg;
    state.fg2 = th.fg2;
    state.bg = th.bg;
    state.gradAngle = th.gradAngle;
    state.dotStyle = th.dotStyle;
    state.eyeStyle = th.eyeStyle;
    state.customEyeColor = th.customEyeColor;
    state.eyeColor = th.eyeColor;
    syncThemeChips();
    syncFillModeUI();
    syncColorUI();
    syncPatternUI();
    renderQR();
    showToast(t('toastThemeApplied')(t(th.nameKey)));
  }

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

    syncFillModeUI();
    valMargin.textContent = t('marginUnit')(state.margin);
    updateMeta();
    updateValidationHint(state.text);
    if (state.lastErrorKey) errorDesc.textContent = t(state.lastErrorKey);
  }

  function makeFilename(ext) {
    const now = new Date();
    const pad = (n) => String(n).padStart(2, '0');
    return `qrcode-${now.getFullYear()}${pad(now.getMonth() + 1)}${pad(now.getDate())}-${pad(now.getHours())}${pad(now.getMinutes())}${pad(now.getSeconds())}.${ext}`;
  }

  function triggerDownload(url, filename) {
    const link = document.createElement('a');
    link.href = url;
    link.download = filename;
    document.body.appendChild(link);
    link.click();
    document.body.removeChild(link);
  }

  // Event Listeners
  langButtons.forEach((btn) => btn.addEventListener('click', () => applyLanguage(btn.dataset.lang, true)));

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

  themeChips.forEach((chip) => chip.addEventListener('click', () => applyTheme(chip.dataset.theme)));

  fillButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.fillMode = btn.dataset.fill;
      state.activeTheme = '';
      syncThemeChips();
      syncFillModeUI();
      renderQR();
    });
  });

  function bindColorPair(colorInput, hexInput, key, exampleHex) {
    colorInput.addEventListener('input', () => {
      state[key] = colorInput.value.toLowerCase();
      state.activeTheme = '';
      syncThemeChips();
      syncColorUI();
      renderQR();
    });
    hexInput.addEventListener('change', () => {
      const valid = normalizeHex(hexInput.value);
      if (valid) {
        state[key] = valid;
        state.activeTheme = '';
        syncThemeChips();
        syncColorUI();
        renderQR();
      } else {
        hexInput.value = state[key].toUpperCase();
        showToast(t('toastInvalidHex')(exampleHex));
      }
    });
  }

  bindColorPair(optFg, optFgHex, 'fg', '#0F172A');
  bindColorPair(optFg2, optFg2Hex, 'fg2', '#06B6D4');
  bindColorPair(optBg, optBgHex, 'bg', '#FFFFFF');
  bindColorPair(optEyeColor, optEyeHex, 'eyeColor', '#1D4ED8');

  optGradAngle.addEventListener('input', () => {
    state.gradAngle = Number(optGradAngle.value);
    valGradAngle.textContent = `${state.gradAngle}°`;
    renderQR();
  });

  dotButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.dotStyle = btn.dataset.dot;
      state.activeTheme = '';
      syncThemeChips();
      syncPatternUI();
      renderQR();
    });
  });

  eyeButtons.forEach((btn) => {
    btn.addEventListener('click', () => {
      state.eyeStyle = btn.dataset.eye;
      state.activeTheme = '';
      syncThemeChips();
      syncPatternUI();
      renderQR();
    });
  });

  optCustomEye.addEventListener('change', () => {
    state.customEyeColor = optCustomEye.checked;
    syncColorUI();
    renderQR();
  });

  btnUploadLogo.addEventListener('click', () => logoFileInput.click());
  logoFileInput.addEventListener('change', () => {
    const file = logoFileInput.files && logoFileInput.files[0];
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => loadLogoDataUri(String(reader.result || ''), 'custom', true);
    reader.onerror = () => showToast(t('toastLogoFailed'));
    reader.readAsDataURL(file);
  });

  btnClearLogo.addEventListener('click', () => clearLogo(true));

  logoPresetBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const preset = btn.dataset.logoPreset;
      if (preset === 'none') {
        clearLogo(false);
      } else if (BUILTIN_LOGOS[preset]) {
        loadLogoDataUri(BUILTIN_LOGOS[preset], preset, true);
      }
    });
  });

  optLogoSize.addEventListener('input', () => {
    state.logoSize = Number(optLogoSize.value);
    valLogoSize.textContent = `${state.logoSize}%`;
    renderQR();
  });

  optLogoRadius.addEventListener('input', () => {
    state.logoRadius = Number(optLogoRadius.value);
    valLogoRadius.textContent = `${state.logoRadius}%`;
    renderQR();
  });

  optLogoFrame.addEventListener('change', () => {
    state.logoFrame = optLogoFrame.checked;
    renderQR();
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

  optOuterRadius.addEventListener('input', () => {
    syncOuterRadiusUI(Number(optOuterRadius.value));
    renderQR();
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

  btnResetOptions.addEventListener('click', () => {
    Object.assign(state, DEFAULTS);
    state.activeTheme = 'classic';
    clearLogo(false);
    syncThemeChips();
    syncFillModeUI();
    syncColorUI();
    syncPatternUI();
    syncSizeUI(DEFAULTS.size);
    syncOuterRadiusUI(DEFAULTS.outerRadius);
    syncMarginUI(DEFAULTS.margin);
    syncEclUI(DEFAULTS.ecl);
    renderQR();
    showToast(t('toastReset'));
  });

  btnDownloadPng.addEventListener('click', () => {
    if (!state.hasQR) return;
    try {
      triggerDownload(canvas.toDataURL('image/png'), makeFilename('png'));
      showToast(t('toastPngDownloaded')(state.size));
    } catch {
      showToast(t('toastPngFailed'));
    }
  });

  btnDownloadSvg.addEventListener('click', () => {
    if (!state.hasQR || !state.qrMatrix) return;
    try {
      const svgString = buildStyledSvg(state.qrMatrix);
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

  // Init
  inputEl.value = SAMPLE_URL;
  state.text = SAMPLE_URL;
  syncThemeChips();
  syncFillModeUI();
  syncColorUI();
  syncPatternUI();
  syncLogoUI();
  syncSizeUI(DEFAULTS.size);
  syncOuterRadiusUI(DEFAULTS.outerRadius);
  syncMarginUI(DEFAULTS.margin);
  syncEclUI(DEFAULTS.ecl);
  applyLanguage(state.lang, false);
  renderQR();
})();
