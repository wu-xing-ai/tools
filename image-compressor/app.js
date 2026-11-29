(function () {
  'use strict';

  var ACCEPTED_TYPES = ['image/jpeg', 'image/png', 'image/webp'];
  var LANG_STORAGE_KEY = 'img_compressor_lang_v1';

  var DEFAULT_SETTINGS = {
    format: 'original',
    quality: 80,
    maxWidth: '',
    maxHeight: ''
  };

  var I18N = {
    zh: {
      htmlLang: 'zh-CN',
      pageTitle: '图片压缩 · 本地隐私批量压缩工具',
      brandTitle: '图片压缩',
      brandBadge: '本地 Canvas 处理',
      devLink: '开发人员',
      devTitle: '访问开发人员主页',
      privacyPrefix: '隐私保护：',
      privacyBody: '图片完全在本地浏览器处理，不上传服务器，断网离线亦可正常使用。',
      uploadCardTitle: '选择或拖入图片',
      uploadCardSub: '支持 JPG / PNG / WebP，可批量上传',
      dropzoneLead: '拖拽图片到此处，或 ',
      dropzoneCta: '点击选择文件',
      dropzoneDesc: '支持一次选择多张图片，也支持直接 Ctrl+V 粘贴剪贴板图片',
      settingsTitle: '压缩参数',
      btnReset: '重置默认',
      labelFormat: '输出格式',
      fmtOriginal: '保持原格式',
      labelQuality: '压缩质量',
      pngTip: '提示：PNG 为无损格式，调节质量参数对体积影响有限，建议切换为 WebP / JPEG 或限制尺寸。',
      labelResize: '最大尺寸限制（可选，等比缩放）',
      resizeHint: '留空则保持原分辨率',
      labelMaxWidth: '最大宽度 (px)',
      labelMaxHeight: '最大高度 (px)',
      noLimitPlaceholder: '不限制',
      sumCountLabel: '图片数量',
      sumOrigLabel: '原始总大小',
      sumCompLabel: '压缩后总大小',
      countUnit: ' 张',
      savedBytesLabel: function (bytes) { return '共节省 ' + bytes; },
      grewBytesLabel: function (bytes) { return '体积增加 ' + bytes; },
      barLeftCompressed: function (pct) { return '压缩后占原体积 ' + pct + '%'; },
      barRightSaved: function (pct) { return '已节省 ' + pct + '%'; },
      barRightGrew: function (pct) { return '增加 ' + pct + '%'; },
      btnShareCard: '生成效果分享图',
      btnShareCardShort: '分享图',
      btnDownloadAll: '全部下载',
      btnClearAll: '清空全部',
      emptyTitle: '暂未添加图片',
      emptyDesc: '在上方拖入或选择 JPG / PNG / WebP 图片，压缩结果将实时显示在这里。',
      modalTitle: '画质对比预览',
      modalTitlePrefix: '画质对比 · ',
      cmpOriginal: '原图',
      cmpCompressed: '压缩后',
      splitHint: '左右拖动滑块对比原图与压缩后画质细节',
      cardCompareTitle: '点击打开滑动对比预览',
      cardCompareHint: '滑动对比画质',
      metricSize: '体积变化',
      metricDims: '分辨率',
      btnCompare: '对比',
      btnDownloadImg: '下载',
      btnRemoveImg: '移除',
      shareModalTitle: '压缩效果分享图',
      btnShareDownload: '下载分享图 (PNG)',
      btnShareCopy: '复制图片到剪贴板',
      shareCardBadge: '本地纯前端图片压缩',
      shareCardTitleSingle: '图片压缩效果对比',
      shareCardTitleBatch: function (n) { return '批量压缩效果报告 · 共 ' + n + ' 张'; },
      shareCardSavedPrefix: '体积减少',
      shareCardGrewPrefix: '体积变化',
      shareCardOrigLabel: '压缩前',
      shareCardCompLabel: '压缩后',
      shareCardSavedBytes: function (b) { return '节省 ' + b; },
      shareCardFormatLabel: '输出格式',
      shareCardDimsLabel: '输出分辨率',
      shareCardFooter: 'img.wuxinw.dpdns.org  ·  开发人员 resume.wujiaxin.xyz',
      footerNote: '图片完全在本地浏览器处理，不上传服务器，保障您的数据隐私安全。',
      errReadPrefix: '无法读取图片文件：',
      errCanvas: '浏览器不支持 Canvas 2D',
      errCompress: '图片压缩失败',
      toastOnlySupported: '仅支持 JPG、PNG、WebP 格式的图片',
      toastIgnoredUnsupported: '已忽略不支持的文件，仅处理 JPG/PNG/WebP 图片',
      toastDoneCount: function (n) { return '已完成 ' + n + ' 张图片压缩'; },
      toastPartialFail: '部分图片处理失败',
      toastRecompressErr: '重新压缩时发生错误',
      toastClearedAll: '已清空全部图片',
      toastDownloadingOne: function (name) { return '已开始下载 ' + name; },
      toastResetDone: '已恢复默认压缩参数',
      toastDownloadingAll: function (n) { return '正在依次下载 ' + n + ' 张压缩图片'; },
      toastShareDownloaded: '已下载效果分享图 PNG',
      toastShareCopied: '已复制分享图到剪贴板',
      toastShareCopyUnsupported: '当前浏览器不支持复制图片，请点击下载 PNG'
    },
    en: {
      htmlLang: 'en',
      pageTitle: 'Image Compressor · Local Private Batch Tool',
      brandTitle: 'Image Compressor',
      brandBadge: 'Local Canvas Engine',
      devLink: 'Developer',
      devTitle: 'Visit developer homepage',
      privacyPrefix: 'Privacy First: ',
      privacyBody: 'All images are processed locally in your browser. Nothing is uploaded to any server — works 100% offline.',
      uploadCardTitle: 'Select or Drop Images',
      uploadCardSub: 'Supports JPG / PNG / WebP, batch upload',
      dropzoneLead: 'Drag & drop images here, or ',
      dropzoneCta: 'browse files',
      dropzoneDesc: 'Upload multiple images at once, or press Ctrl+V to paste from clipboard',
      settingsTitle: 'Compression Settings',
      btnReset: 'Reset',
      labelFormat: 'Output Format',
      fmtOriginal: 'Original',
      labelQuality: 'Quality',
      pngTip: 'Tip: PNG is lossless so quality has minimal effect on file size. Switch to WebP / JPEG or set max dimensions for smaller files.',
      labelResize: 'Max Dimensions (optional, keeps aspect ratio)',
      resizeHint: 'Leave blank for original size',
      labelMaxWidth: 'Max Width (px)',
      labelMaxHeight: 'Max Height (px)',
      noLimitPlaceholder: 'No limit',
      sumCountLabel: 'Images',
      sumOrigLabel: 'Original Total',
      sumCompLabel: 'Compressed Total',
      countUnit: '',
      savedBytesLabel: function (bytes) { return 'Saved ' + bytes; },
      grewBytesLabel: function (bytes) { return 'Increased ' + bytes; },
      barLeftCompressed: function (pct) { return 'Compressed: ' + pct + '% of original'; },
      barRightSaved: function (pct) { return 'Saved ' + pct + '%'; },
      barRightGrew: function (pct) { return 'Increased ' + pct + '%'; },
      btnShareCard: 'Export Share Card',
      btnShareCardShort: 'Share',
      btnDownloadAll: 'Download All',
      btnClearAll: 'Clear All',
      emptyTitle: 'No images added yet',
      emptyDesc: 'Drop or select JPG / PNG / WebP images above to see live compression results here.',
      modalTitle: 'Quality Comparison',
      modalTitlePrefix: 'Compare · ',
      cmpOriginal: 'Original',
      cmpCompressed: 'Compressed',
      splitHint: 'Drag the slider left or right to inspect Original vs Compressed quality',
      cardCompareTitle: 'Click to open interactive Before/After slider',
      cardCompareHint: 'Slide to compare',
      metricSize: 'File Size',
      metricDims: 'Dimensions',
      btnCompare: 'Compare',
      btnDownloadImg: 'Download',
      btnRemoveImg: 'Remove',
      shareModalTitle: 'Compression Result Share Card',
      btnShareDownload: 'Download PNG',
      btnShareCopy: 'Copy Image',
      shareCardBadge: 'LOCAL CLIENT-SIDE IMAGE COMPRESSOR',
      shareCardTitleSingle: 'Image Compression Result',
      shareCardTitleBatch: function (n) { return 'Batch Compression Report · ' + n + (n === 1 ? ' Image' : ' Images'); },
      shareCardSavedPrefix: 'Size Reduced',
      shareCardGrewPrefix: 'Size Change',
      shareCardOrigLabel: 'Original',
      shareCardCompLabel: 'Compressed',
      shareCardSavedBytes: function (b) { return 'Saved ' + b; },
      shareCardFormatLabel: 'Format',
      shareCardDimsLabel: 'Dimensions',
      shareCardFooter: 'img.wuxinw.dpdns.org  ·  Developer resume.wujiaxin.xyz',
      footerNote: 'All images are processed locally in your browser without uploading to any server.',
      errReadPrefix: 'Failed to read image: ',
      errCanvas: 'Canvas 2D is not supported in this browser',
      errCompress: 'Image compression failed',
      toastOnlySupported: 'Only JPG, PNG, and WebP images are supported',
      toastIgnoredUnsupported: 'Unsupported files skipped; processing JPG/PNG/WebP only',
      toastDoneCount: function (n) { return 'Compressed ' + n + (n === 1 ? ' image' : ' images'); },
      toastPartialFail: 'Some images failed to process',
      toastRecompressErr: 'Error re-compressing images',
      toastClearedAll: 'Cleared all images',
      toastDownloadingOne: function (name) { return 'Downloading ' + name; },
      toastResetDone: 'Settings reset to defaults',
      toastDownloadingAll: function (n) { return 'Downloading ' + n + (n === 1 ? ' image' : ' images'); },
      toastShareDownloaded: 'Share card PNG downloaded',
      toastShareCopied: 'Share card copied to clipboard',
      toastShareCopyUnsupported: 'Clipboard image copy not supported; click Download PNG instead'
    }
  };

  var currentLang = 'zh';
  var activeCompareItemId = null;
  var activeShareContext = null; // { mode: 'single', itemId } | { mode: 'batch' }

  var state = {
    settings: Object.assign({}, DEFAULT_SETTINGS),
    items: [],
    nextId: 1
  };

  var els = {
    dropzone: document.getElementById('dropzone'),
    fileInput: document.getElementById('file-input'),
    formatBtns: document.querySelectorAll('.seg-btn'),
    valFormat: document.getElementById('val-format'),
    optQuality: document.getElementById('opt-quality'),
    valQuality: document.getElementById('val-quality'),
    qualityPills: document.querySelectorAll('.pill-btn'),
    pngTip: document.getElementById('png-tip'),
    optMaxWidth: document.getElementById('opt-max-width'),
    optMaxHeight: document.getElementById('opt-max-height'),
    btnReset: document.getElementById('btn-reset-settings'),
    summaryBar: document.getElementById('summary-bar'),
    sumRatioPill: document.getElementById('sum-ratio-pill'),
    sumSavedBytes: document.getElementById('sum-saved-bytes'),
    sumCount: document.getElementById('sum-count'),
    sumOriginal: document.getElementById('sum-original'),
    sumCompressed: document.getElementById('sum-compressed'),
    sumBarLeft: document.getElementById('sum-bar-left'),
    sumBarRight: document.getElementById('sum-bar-right'),
    sumProgressTrack: document.getElementById('sum-progress-track'),
    sumProgressFill: document.getElementById('sum-progress-fill'),
    btnShareSummary: document.getElementById('btn-share-summary'),
    btnDownloadAll: document.getElementById('btn-download-all'),
    btnClearAll: document.getElementById('btn-clear-all'),
    emptyList: document.getElementById('empty-list'),
    imageGrid: document.getElementById('image-grid'),
    modal: document.getElementById('compare-modal'),
    modalTitle: document.getElementById('modal-title'),
    btnCompareToShare: document.getElementById('btn-compare-to-share'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    cmpOrigMeta: document.getElementById('cmp-orig-meta'),
    cmpCompMeta: document.getElementById('cmp-comp-meta'),
    cmpSavedBadge: document.getElementById('cmp-saved-badge'),
    cmpOrigImg: document.getElementById('cmp-orig-img'),
    cmpCompImg: document.getElementById('cmp-comp-img'),
    splitStage: document.getElementById('split-stage'),
    splitRange: document.getElementById('split-range'),
    shareModal: document.getElementById('share-modal'),
    btnCloseShare: document.getElementById('btn-close-share'),
    shareCanvas: document.getElementById('share-canvas'),
    btnShareDownload: document.getElementById('btn-share-download'),
    btnShareCopy: document.getElementById('btn-share-copy'),
    toast: document.getElementById('toast'),
    langBtns: document.querySelectorAll('.lang-btn')
  };

  var toastTimer = null;
  var recompressTimer = null;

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

    syncSettingsUI();
    renderAll();

    if (activeCompareItemId !== null && !els.modal.classList.contains('hidden')) {
      var activeItem = state.items.find(function (it) { return it.id === activeCompareItemId; });
      if (activeItem) openCompareModal(activeItem);
    }

    if (activeShareContext && !els.shareModal.classList.contains('hidden')) {
      renderShareCardCanvas(activeShareContext);
    }
  }

  function showToast(message) {
    els.toast.textContent = message;
    els.toast.classList.add('show');
    if (toastTimer) clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      els.toast.classList.remove('show');
    }, 2400);
  }

  function formatBytes(bytes) {
    if (!Number.isFinite(bytes) || bytes < 0) return '0 B';
    if (bytes < 1024) return bytes + ' B';
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(1) + ' KB';
    return (bytes / (1024 * 1024)).toFixed(2) + ' MB';
  }

  function mimeToExt(mime) {
    if (mime === 'image/jpeg') return 'jpg';
    if (mime === 'image/webp') return 'webp';
    if (mime === 'image/png') return 'png';
    return 'jpg';
  }

  function mimeToLabel(mime) {
    if (mime === 'image/jpeg') return 'JPEG';
    if (mime === 'image/webp') return 'WebP';
    if (mime === 'image/png') return 'PNG';
    return t('fmtOriginal');
  }

  function resolveOutputMime(origMime) {
    if (state.settings.format !== 'original') {
      return state.settings.format;
    }
    if (ACCEPTED_TYPES.indexOf(origMime) !== -1) {
      return origMime;
    }
    return 'image/jpeg';
  }

  function buildOutputName(originalName, outputMime) {
    var base = String(originalName || 'image').replace(/\.[^.]+$/, '');
    var ext = mimeToExt(outputMime);
    return base + '-compressed.' + ext;
  }

  function computeTargetSize(origW, origH, maxW, maxH) {
    var scale = 1;
    var parsedW = parseInt(maxW, 10);
    var parsedH = parseInt(maxH, 10);

    if (Number.isFinite(parsedW) && parsedW >= 16 && origW > parsedW) {
      scale = Math.min(scale, parsedW / origW);
    }
    if (Number.isFinite(parsedH) && parsedH >= 16 && origH > parsedH) {
      scale = Math.min(scale, parsedH / origH);
    }

    return {
      width: Math.max(1, Math.round(origW * scale)),
      height: Math.max(1, Math.round(origH * scale))
    };
  }

  function loadImageFromFile(file) {
    return new Promise(function (resolve, reject) {
      var url = URL.createObjectURL(file);
      var img = new Image();
      img.onload = function () {
        resolve({ img: img, url: url });
      };
      img.onerror = function () {
        URL.revokeObjectURL(url);
        reject(new Error(t('errReadPrefix') + file.name));
      };
      img.src = url;
    });
  }

  function compressItem(item) {
    return new Promise(function (resolve, reject) {
      var outputMime = resolveOutputMime(item.file.type);
      var quality = Math.min(1, Math.max(0.1, state.settings.quality / 100));
      var target = computeTargetSize(
        item.origWidth,
        item.origHeight,
        state.settings.maxWidth,
        state.settings.maxHeight
      );

      var canvas = document.createElement('canvas');
      canvas.width = target.width;
      canvas.height = target.height;
      var ctx = canvas.getContext('2d');

      if (!ctx) {
        reject(new Error(t('errCanvas')));
        return;
      }

      if (outputMime === 'image/jpeg') {
        ctx.fillStyle = '#ffffff';
        ctx.fillRect(0, 0, target.width, target.height);
      } else {
        ctx.clearRect(0, 0, target.width, target.height);
      }

      ctx.imageSmoothingEnabled = true;
      ctx.imageSmoothingQuality = 'high';
      ctx.drawImage(item.imgElement, 0, 0, target.width, target.height);

      canvas.toBlob(
        function (blob) {
          if (!blob) {
            reject(new Error(t('errCompress')));
            return;
          }
          if (item.compressedUrl) {
            URL.revokeObjectURL(item.compressedUrl);
          }
          item.compressedBlob = blob;
          item.compressedUrl = URL.createObjectURL(blob);
          item.outWidth = target.width;
          item.outHeight = target.height;
          item.outMime = outputMime;
          item.outName = buildOutputName(item.file.name, outputMime);
          resolve(item);
        },
        outputMime,
        outputMime === 'image/png' ? undefined : quality
      );
    });
  }

  function handleFiles(fileList) {
    var files = Array.prototype.slice.call(fileList || []);
    if (files.length === 0) return;

    var validFiles = files.filter(function (f) {
      return ACCEPTED_TYPES.indexOf(f.type) !== -1;
    });

    if (validFiles.length === 0) {
      showToast(t('toastOnlySupported'));
      return;
    }

    if (validFiles.length < files.length) {
      showToast(t('toastIgnoredUnsupported'));
    }

    var tasks = validFiles.map(function (file) {
      return loadImageFromFile(file).then(function (loaded) {
        var item = {
          id: state.nextId++,
          file: file,
          imgElement: loaded.img,
          origUrl: loaded.url,
          origWidth: loaded.img.naturalWidth || loaded.img.width,
          origHeight: loaded.img.naturalHeight || loaded.img.height,
          compressedBlob: null,
          compressedUrl: null,
          outWidth: 0,
          outHeight: 0,
          outMime: '',
          outName: ''
        };
        return compressItem(item).then(function () {
          state.items.push(item);
        });
      });
    });

    Promise.all(tasks)
      .then(function () {
        renderAll();
        showToast(t('toastDoneCount')(validFiles.length));
      })
      .catch(function (err) {
        renderAll();
        showToast(err && err.message ? err.message : t('toastPartialFail'));
      });
  }

  function recompressAll() {
    if (state.items.length === 0) return;
    Promise.all(state.items.map(compressItem))
      .then(function () {
        renderAll();
      })
      .catch(function () {
        showToast(t('toastRecompressErr'));
      });
  }

  function scheduleRecompress() {
    if (recompressTimer) clearTimeout(recompressTimer);
    recompressTimer = setTimeout(recompressAll, 140);
  }

  function downloadItem(item) {
    if (!item || !item.compressedUrl) return;
    var a = document.createElement('a');
    a.href = item.compressedUrl;
    a.download = item.outName;
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
  }

  function removeItem(id) {
    var idx = state.items.findIndex(function (it) { return it.id === id; });
    if (idx === -1) return;
    var item = state.items[idx];
    if (item.origUrl) URL.revokeObjectURL(item.origUrl);
    if (item.compressedUrl) URL.revokeObjectURL(item.compressedUrl);
    state.items.splice(idx, 1);
    renderAll();
  }

  function clearAll() {
    state.items.forEach(function (item) {
      if (item.origUrl) URL.revokeObjectURL(item.origUrl);
      if (item.compressedUrl) URL.revokeObjectURL(item.compressedUrl);
    });
    state.items = [];
    renderAll();
    showToast(t('toastClearedAll'));
  }

  function setSplitPos(percent) {
    var clamped = Math.max(0, Math.min(100, Number(percent)));
    els.splitStage.style.setProperty('--split-pos', clamped + '%');
    els.splitRange.value = String(clamped);
  }

  function openCompareModal(item) {
    if (!item || !item.compressedBlob) return;
    activeCompareItemId = item.id;
    var origSize = item.file.size;
    var compSize = item.compressedBlob.size;
    var savedRatio = origSize > 0 ? ((origSize - compSize) / origSize) * 100 : 0;
    var isSaved = savedRatio >= 0;

    els.modalTitle.textContent = t('modalTitlePrefix') + item.file.name;
    els.cmpOrigMeta.textContent = formatBytes(origSize) + ' · ' + item.origWidth + '×' + item.origHeight;
    els.cmpCompMeta.textContent = formatBytes(compSize) + ' · ' + item.outWidth + '×' + item.outHeight + ' · ' + mimeToLabel(item.outMime);
    els.cmpSavedBadge.textContent = isSaved
      ? '-' + savedRatio.toFixed(1) + '%'
      : '+' + Math.abs(savedRatio).toFixed(1) + '%';
    els.cmpSavedBadge.className = 'compare-meta-saved' + (isSaved ? '' : ' grew');
    els.cmpOrigImg.src = item.origUrl;
    els.cmpCompImg.src = item.compressedUrl;
    setSplitPos(50);
    els.modal.classList.remove('hidden');
  }

  function closeCompareModal() {
    activeCompareItemId = null;
    els.modal.classList.add('hidden');
  }

  /* ---- Share Card Canvas Renderer ---- */
  function drawRoundRect(ctx, x, y, w, h, r) {
    var radius = Math.min(r, w / 2, h / 2);
    ctx.beginPath();
    ctx.moveTo(x + radius, y);
    ctx.arcTo(x + w, y, x + w, y + h, radius);
    ctx.arcTo(x + w, y + h, x, y + h, radius);
    ctx.arcTo(x, y + h, x, y, radius);
    ctx.arcTo(x, y, x + w, y, radius);
    ctx.closePath();
  }

  function truncateText(ctx, text, maxWidth) {
    if (ctx.measureText(text).width <= maxWidth) return text;
    var str = String(text);
    while (str.length > 1 && ctx.measureText(str + '…').width > maxWidth) {
      str = str.slice(0, -1);
    }
    return str + '…';
  }

  function renderShareCardCanvas(context) {
    var canvas = els.shareCanvas;
    var ctx = canvas.getContext('2d');
    if (!ctx) return;

    var W = 1200;
    var H = 630;
    canvas.width = W;
    canvas.height = H;

    var isBatch = context.mode === 'batch' && state.items.length > 1;
    var item = null;
    if (context.mode === 'single') {
      item = state.items.find(function (it) { return it.id === context.itemId; }) || state.items[0];
    } else {
      item = state.items[0];
    }
    if (!item) return;

    var totalOrig = 0;
    var totalComp = 0;
    if (isBatch) {
      state.items.forEach(function (it) {
        totalOrig += it.file.size;
        totalComp += it.compressedBlob ? it.compressedBlob.size : it.file.size;
      });
    } else {
      totalOrig = item.file.size;
      totalComp = item.compressedBlob ? item.compressedBlob.size : item.file.size;
    }

    var diff = totalOrig - totalComp;
    var pct = totalOrig > 0 ? (diff / totalOrig) * 100 : 0;
    var isSaved = diff >= 0;
    var remainPct = totalOrig > 0 ? Math.min(100, Math.max(4, (totalComp / totalOrig) * 100)) : 100;

    // 1. Background gradient
    var bgGrad = ctx.createLinearGradient(0, 0, W, H);
    bgGrad.addColorStop(0, '#eef2ff');
    bgGrad.addColorStop(0.5, '#f8fafc');
    bgGrad.addColorStop(1, '#ecfdf5');
    ctx.fillStyle = bgGrad;
    ctx.fillRect(0, 0, W, H);

    // Subtle decorative glows
    var glow1 = ctx.createRadialGradient(140, 80, 20, 140, 80, 340);
    glow1.addColorStop(0, 'rgba(37, 99, 235, 0.14)');
    glow1.addColorStop(1, 'rgba(37, 99, 235, 0)');
    ctx.fillStyle = glow1;
    ctx.fillRect(0, 0, W, H);

    var glow2 = ctx.createRadialGradient(1060, 540, 20, 1060, 540, 340);
    glow2.addColorStop(0, 'rgba(5, 150, 105, 0.16)');
    glow2.addColorStop(1, 'rgba(5, 150, 105, 0)');
    ctx.fillStyle = glow2;
    ctx.fillRect(0, 0, W, H);

    // 2. Main elevated white card
    ctx.save();
    ctx.shadowColor = 'rgba(15, 23, 42, 0.09)';
    ctx.shadowBlur = 32;
    ctx.shadowOffsetY = 12;
    drawRoundRect(ctx, 40, 36, W - 80, H - 72, 26);
    ctx.fillStyle = '#ffffff';
    ctx.fill();
    ctx.restore();

    drawRoundRect(ctx, 40, 36, W - 80, H - 72, 26);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.stroke();

    var fontSans = '-apple-system, BlinkMacSystemFont, "Segoe UI", "PingFang SC", "Microsoft YaHei", sans-serif';
    var fontMono = 'ui-monospace, SFMono-Regular, Menlo, Consolas, monospace';

    // 3. Header badge & title
    ctx.font = '700 15px ' + fontSans;
    var badgeText = t('shareCardBadge');
    var badgeW = ctx.measureText(badgeText).width + 28;
    drawRoundRect(ctx, 80, 72, badgeW, 32, 16);
    ctx.fillStyle = '#eff6ff';
    ctx.fill();
    ctx.fillStyle = '#2563eb';
    ctx.textBaseline = 'middle';
    ctx.fillText(badgeText, 94, 88);

    ctx.font = '800 32px ' + fontSans;
    ctx.fillStyle = '#0f172a';
    var headerTitle = isBatch ? t('shareCardTitleBatch')(state.items.length) : t('shareCardTitleSingle');
    ctx.fillText(headerTitle, 80, 134);

    // 4. Left Thumbnail Frame
    var frameX = 80;
    var frameY = 172;
    var frameW = 450;
    var frameH = 340;

    drawRoundRect(ctx, frameX, frameY, frameW, frameH, 18);
    ctx.fillStyle = '#f1f5f9';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 2;
    ctx.stroke();

    // Draw image contained inside thumbnail frame
    var imgEl = item.imgElement;
    if (imgEl && imgEl.naturalWidth > 0) {
      var pad = 16;
      var boxW = frameW - pad * 2;
      var boxH = frameH - pad * 2;
      var scale = Math.min(boxW / imgEl.naturalWidth, boxH / imgEl.naturalHeight);
      var drawW = imgEl.naturalWidth * scale;
      var drawH = imgEl.naturalHeight * scale;
      var drawX = frameX + (frameW - drawW) / 2;
      var drawY = frameY + (frameH - drawH) / 2;

      ctx.save();
      drawRoundRect(ctx, frameX + 4, frameY + 4, frameW - 8, frameH - 8, 14);
      ctx.clip();
      ctx.drawImage(imgEl, drawX, drawY, drawW, drawH);
      ctx.restore();
    }

    // Filename caption overlay at bottom of thumbnail
    drawRoundRect(ctx, frameX + 14, frameY + frameH - 44, frameW - 28, 30, 10);
    ctx.fillStyle = 'rgba(15, 23, 42, 0.72)';
    ctx.fill();
    ctx.font = '500 14px ' + fontMono;
    ctx.fillStyle = '#ffffff';
    ctx.fillText(truncateText(ctx, item.file.name, frameW - 56), frameX + 26, frameY + frameH - 29);

    // 5. Right Side: Hero Metrics
    var rightX = 576;
    var rightW = 544;

    // Big Highlight Savings Card
    drawRoundRect(ctx, rightX, 172, rightW, 136, 18);
    ctx.fillStyle = isSaved ? '#ecfdf5' : '#fffbeb';
    ctx.fill();
    ctx.strokeStyle = isSaved ? 'rgba(5, 150, 105, 0.28)' : 'rgba(180, 83, 9, 0.28)';
    ctx.lineWidth = 2;
    ctx.stroke();

    ctx.font = '600 18px ' + fontSans;
    ctx.fillStyle = isSaved ? '#065f46' : '#92400e';
    ctx.fillText(isSaved ? t('shareCardSavedPrefix') : t('shareCardGrewPrefix'), rightX + 28, 206);

    ctx.font = '800 58px ' + fontMono;
    ctx.fillStyle = isSaved ? '#059669' : '#b45309';
    var bigPctText = (isSaved ? '-' : '+') + Math.abs(pct).toFixed(1) + '%';
    ctx.fillText(bigPctText, rightX + 26, 264);

    if (isSaved) {
      var savedChip = t('shareCardSavedBytes')(formatBytes(diff));
      ctx.font = '700 18px ' + fontMono;
      var chipW = ctx.measureText(savedChip).width + 28;
      drawRoundRect(ctx, rightX + rightW - chipW - 24, 244, chipW, 38, 19);
      ctx.fillStyle = '#059669';
      ctx.fill();
      ctx.fillStyle = '#ffffff';
      ctx.fillText(savedChip, rightX + rightW - chipW - 10, 263);
    }

    // Before -> After Size Cards
    var boxGap = 16;
    var halfW = (rightW - boxGap) / 2;
    var row2Y = 328;

    // Original box
    drawRoundRect(ctx, rightX, row2Y, halfW, 92, 14);
    ctx.fillStyle = '#f8fafc';
    ctx.fill();
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = '600 15px ' + fontSans;
    ctx.fillStyle = '#64748b';
    ctx.fillText(t('shareCardOrigLabel'), rightX + 20, row2Y + 28);
    ctx.font = '700 26px ' + fontMono;
    ctx.fillStyle = '#0f172a';
    ctx.fillText(formatBytes(totalOrig), rightX + 20, row2Y + 64);

    // Compressed box
    var box2X = rightX + halfW + boxGap;
    drawRoundRect(ctx, box2X, row2Y, halfW, 92, 14);
    ctx.fillStyle = '#eff6ff';
    ctx.fill();
    ctx.strokeStyle = 'rgba(37, 99, 235, 0.25)';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = '600 15px ' + fontSans;
    ctx.fillStyle = '#2563eb';
    ctx.fillText(t('shareCardCompLabel'), box2X + 20, row2Y + 28);
    ctx.font = '700 26px ' + fontMono;
    ctx.fillStyle = '#1d4ed8';
    ctx.fillText(formatBytes(totalComp), box2X + 20, row2Y + 64);

    // Progress Bar
    var barY = 442;
    drawRoundRect(ctx, rightX, barY, rightW, 14, 7);
    ctx.fillStyle = isSaved ? 'rgba(5, 150, 105, 0.2)' : 'rgba(180, 83, 9, 0.2)';
    ctx.fill();

    var fillW = Math.max(14, Math.round((rightW * remainPct) / 100));
    drawRoundRect(ctx, rightX, barY, fillW, 14, 7);
    var fillGrad = ctx.createLinearGradient(rightX, barY, rightX + fillW, barY);
    fillGrad.addColorStop(0, '#2563eb');
    fillGrad.addColorStop(1, '#4f46e5');
    ctx.fillStyle = fillGrad;
    ctx.fill();

    // Format & Dimensions metadata line
    ctx.font = '600 16px ' + fontSans;
    ctx.fillStyle = '#475569';
    var metaLine =
      t('shareCardFormatLabel') + ': ' + mimeToLabel(item.outMime) +
      '   ·   ' +
      t('shareCardDimsLabel') + ': ' + item.outWidth + '×' + item.outHeight;
    ctx.fillText(metaLine, rightX, 492);

    // 6. Footer Branding Divider & Line
    ctx.beginPath();
    ctx.moveTo(80, 538);
    ctx.lineTo(W - 80, 538);
    ctx.strokeStyle = '#e2e8f0';
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.font = '600 16px ' + fontMono;
    ctx.fillStyle = '#64748b';
    ctx.fillText(t('shareCardFooter'), 80, 566);
  }

  function openShareModal(context) {
    if (state.items.length === 0) return;
    activeShareContext = context;
    renderShareCardCanvas(context);
    els.shareModal.classList.remove('hidden');
  }

  function closeShareModal() {
    activeShareContext = null;
    els.shareModal.classList.add('hidden');
  }

  function downloadShareCard() {
    els.shareCanvas.toBlob(function (blob) {
      if (!blob) return;
      var url = URL.createObjectURL(blob);
      var a = document.createElement('a');
      a.href = url;
      a.download = 'compression-result-card.png';
      document.body.appendChild(a);
      a.click();
      document.body.removeChild(a);
      setTimeout(function () { URL.revokeObjectURL(url); }, 1000);
      showToast(t('toastShareDownloaded'));
    }, 'image/png');
  }

  function copyShareCard() {
    if (!navigator.clipboard || typeof ClipboardItem === 'undefined') {
      showToast(t('toastShareCopyUnsupported'));
      return;
    }
    els.shareCanvas.toBlob(function (blob) {
      if (!blob) {
        showToast(t('toastShareCopyUnsupported'));
        return;
      }
      var item = new ClipboardItem({ 'image/png': blob });
      navigator.clipboard.write([item]).then(
        function () { showToast(t('toastShareCopied')); },
        function () { showToast(t('toastShareCopyUnsupported')); }
      );
    }, 'image/png');
  }

  function updateSummary() {
    var count = state.items.length;
    if (count === 0) {
      els.summaryBar.classList.add('hidden');
      els.emptyList.classList.remove('hidden');
      els.imageGrid.classList.add('hidden');
      return;
    }

    els.summaryBar.classList.remove('hidden');
    els.emptyList.classList.add('hidden');
    els.imageGrid.classList.remove('hidden');

    var totalOrig = 0;
    var totalComp = 0;
    state.items.forEach(function (it) {
      totalOrig += it.file.size;
      totalComp += it.compressedBlob ? it.compressedBlob.size : it.file.size;
    });

    var diff = totalOrig - totalComp;
    var pct = totalOrig > 0 ? (diff / totalOrig) * 100 : 0;
    var isSaved = diff >= 0;
    var compPct = totalOrig > 0 ? Math.min(100, Math.max(0, (totalComp / totalOrig) * 100)) : 100;

    els.sumCount.textContent = count + t('countUnit');
    els.sumOriginal.textContent = formatBytes(totalOrig);
    els.sumCompressed.textContent = formatBytes(totalComp);

    if (isSaved) {
      els.sumRatioPill.textContent = '-' + pct.toFixed(1) + '%';
      els.sumRatioPill.className = 'hero-saved-pill saved';
      els.sumSavedBytes.textContent = t('savedBytesLabel')(formatBytes(diff));
      els.sumBarLeft.textContent = t('barLeftCompressed')(compPct.toFixed(1));
      els.sumBarRight.textContent = t('barRightSaved')(pct.toFixed(1));
      els.sumProgressFill.className = 'savings-fill';
      els.sumProgressFill.style.width = Math.max(3, compPct).toFixed(1) + '%';
      els.sumProgressTrack.setAttribute('aria-valuenow', String(Math.round(pct)));
    } else {
      els.sumRatioPill.textContent = '+' + Math.abs(pct).toFixed(1) + '%';
      els.sumRatioPill.className = 'hero-saved-pill grew';
      els.sumSavedBytes.textContent = t('grewBytesLabel')(formatBytes(Math.abs(diff)));
      els.sumBarLeft.textContent = t('barLeftCompressed')(compPct.toFixed(1));
      els.sumBarRight.textContent = t('barRightGrew')(Math.abs(pct).toFixed(1));
      els.sumProgressFill.className = 'savings-fill grew';
      els.sumProgressFill.style.width = '100%';
      els.sumProgressTrack.setAttribute('aria-valuenow', '0');
    }
  }

  function renderCards() {
    els.imageGrid.innerHTML = '';

    state.items.forEach(function (item) {
      var origSize = item.file.size;
      var compSize = item.compressedBlob ? item.compressedBlob.size : origSize;
      var savedRatio = origSize > 0 ? ((origSize - compSize) / origSize) * 100 : 0;
      var isSaved = savedRatio >= 0;
      var remainPct = origSize > 0 ? Math.min(100, Math.max(3, (compSize / origSize) * 100)) : 100;

      var card = document.createElement('article');
      card.className = 'img-card';

      var thumbWrap = document.createElement('div');
      thumbWrap.className = 'img-thumb-wrap';
      thumbWrap.title = t('cardCompareTitle');
      thumbWrap.addEventListener('click', function () {
        openCompareModal(item);
      });

      var img = document.createElement('img');
      img.className = 'img-thumb';
      img.src = item.compressedUrl;
      img.alt = item.file.name;

      var fmtBadge = document.createElement('span');
      fmtBadge.className = 'img-format-badge';
      fmtBadge.textContent = mimeToLabel(item.outMime);

      var ratioBadge = document.createElement('span');
      ratioBadge.className = 'img-ratio-badge ' + (isSaved ? 'saved' : 'grew');
      ratioBadge.textContent = isSaved
        ? '-' + savedRatio.toFixed(1) + '%'
        : '+' + Math.abs(savedRatio).toFixed(1) + '%';

      var cmpHint = document.createElement('span');
      cmpHint.className = 'img-compare-hint';
      cmpHint.textContent = t('cardCompareHint');

      thumbWrap.appendChild(img);
      thumbWrap.appendChild(fmtBadge);
      thumbWrap.appendChild(ratioBadge);
      thumbWrap.appendChild(cmpHint);

      var body = document.createElement('div');
      body.className = 'img-card-body';

      var title = document.createElement('h3');
      title.className = 'img-name';
      title.textContent = item.file.name;
      title.title = item.file.name;

      var metrics = document.createElement('div');
      metrics.className = 'img-metrics';

      var sizeCell = document.createElement('div');
      sizeCell.className = 'metric-cell';
      var sizeLabel = document.createElement('span');
      sizeLabel.className = 'metric-label';
      sizeLabel.textContent = t('metricSize');
      var sizeVal = document.createElement('span');
      sizeVal.className = 'metric-val';
      sizeVal.textContent = formatBytes(origSize) + ' → ' + formatBytes(compSize);
      sizeCell.appendChild(sizeLabel);
      sizeCell.appendChild(sizeVal);

      var dimCell = document.createElement('div');
      dimCell.className = 'metric-cell';
      var dimLabel = document.createElement('span');
      dimLabel.className = 'metric-label';
      dimLabel.textContent = t('metricDims');
      var dimVal = document.createElement('span');
      dimVal.className = 'metric-val';
      dimVal.textContent = item.origWidth === item.outWidth && item.origHeight === item.outHeight
        ? item.outWidth + '×' + item.outHeight
        : item.origWidth + '×' + item.origHeight + ' → ' + item.outWidth + '×' + item.outHeight;
      dimCell.appendChild(dimLabel);
      dimCell.appendChild(dimVal);

      metrics.appendChild(sizeCell);
      metrics.appendChild(dimCell);

      // Mini visual savings bar
      var miniBar = document.createElement('div');
      miniBar.className = 'card-savings-bar';
      var miniFill = document.createElement('div');
      miniFill.className = 'card-savings-fill' + (isSaved ? '' : ' grew');
      miniFill.style.width = (isSaved ? remainPct.toFixed(1) : '100') + '%';
      miniBar.appendChild(miniFill);

      var actions = document.createElement('div');
      actions.className = 'img-card-actions';

      var btnDl = document.createElement('button');
      btnDl.type = 'button';
      btnDl.className = 'btn btn-primary btn-sm';
      btnDl.textContent = t('btnDownloadImg');
      btnDl.addEventListener('click', function () {
        downloadItem(item);
        showToast(t('toastDownloadingOne')(item.outName));
      });

      var btnCmp = document.createElement('button');
      btnCmp.type = 'button';
      btnCmp.className = 'btn btn-secondary btn-sm';
      btnCmp.textContent = t('btnCompare');
      btnCmp.addEventListener('click', function () {
        openCompareModal(item);
      });

      var btnShare = document.createElement('button');
      btnShare.type = 'button';
      btnShare.className = 'btn btn-accent btn-sm';
      btnShare.textContent = t('btnShareCardShort');
      btnShare.addEventListener('click', function () {
        openShareModal({ mode: 'single', itemId: item.id });
      });

      var btnRm = document.createElement('button');
      btnRm.type = 'button';
      btnRm.className = 'btn btn-danger-ghost btn-sm';
      btnRm.textContent = t('btnRemoveImg');
      btnRm.addEventListener('click', function () {
        removeItem(item.id);
      });

      actions.appendChild(btnDl);
      actions.appendChild(btnCmp);
      actions.appendChild(btnShare);
      actions.appendChild(btnRm);

      body.appendChild(title);
      body.appendChild(metrics);
      body.appendChild(miniBar);
      body.appendChild(actions);

      card.appendChild(thumbWrap);
      card.appendChild(body);
      els.imageGrid.appendChild(card);
    });
  }

  function renderAll() {
    updateSummary();
    renderCards();
  }

  function syncSettingsUI() {
    els.valFormat.textContent = mimeToLabel(state.settings.format);
    els.formatBtns.forEach(function (btn) {
      var active = btn.getAttribute('data-format') === state.settings.format;
      btn.classList.toggle('active', active);
      btn.setAttribute('aria-checked', active ? 'true' : 'false');
    });

    els.optQuality.value = String(state.settings.quality);
    els.valQuality.textContent = state.settings.quality + '%';
    els.qualityPills.forEach(function (pill) {
      var active = Number(pill.getAttribute('data-quality')) === state.settings.quality;
      pill.classList.toggle('active', active);
    });

    els.pngTip.classList.toggle('hidden', state.settings.format !== 'image/png');
    els.optMaxWidth.value = state.settings.maxWidth;
    els.optMaxHeight.value = state.settings.maxHeight;
  }

  function bindEvents() {
    els.langBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        var lang = btn.getAttribute('data-lang');
        if (lang !== currentLang) {
          applyLanguage(lang, true);
        }
      });
    });

    els.dropzone.addEventListener('click', function () {
      els.fileInput.click();
    });

    els.dropzone.addEventListener('keydown', function (e) {
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        els.fileInput.click();
      }
    });

    els.fileInput.addEventListener('change', function () {
      handleFiles(els.fileInput.files);
      els.fileInput.value = '';
    });

    ['dragenter', 'dragover'].forEach(function (evtName) {
      els.dropzone.addEventListener(evtName, function (e) {
        e.preventDefault();
        e.stopPropagation();
        els.dropzone.classList.add('drag-over');
      });
    });

    ['dragleave', 'drop'].forEach(function (evtName) {
      els.dropzone.addEventListener(evtName, function (e) {
        e.preventDefault();
        e.stopPropagation();
        els.dropzone.classList.remove('drag-over');
      });
    });

    els.dropzone.addEventListener('drop', function (e) {
      if (e.dataTransfer && e.dataTransfer.files) {
        handleFiles(e.dataTransfer.files);
      }
    });

    document.addEventListener('paste', function (e) {
      var items = e.clipboardData && e.clipboardData.items;
      if (!items) return;
      var files = [];
      for (var i = 0; i < items.length; i++) {
        if (items[i].kind === 'file' && ACCEPTED_TYPES.indexOf(items[i].type) !== -1) {
          var f = items[i].getAsFile();
          if (f) files.push(f);
        }
      }
      if (files.length > 0) {
        handleFiles(files);
      }
    });

    els.formatBtns.forEach(function (btn) {
      btn.addEventListener('click', function () {
        state.settings.format = btn.getAttribute('data-format');
        syncSettingsUI();
        recompressAll();
      });
    });

    els.optQuality.addEventListener('input', function () {
      state.settings.quality = Number(els.optQuality.value);
      syncSettingsUI();
      scheduleRecompress();
    });

    els.qualityPills.forEach(function (pill) {
      pill.addEventListener('click', function () {
        state.settings.quality = Number(pill.getAttribute('data-quality'));
        syncSettingsUI();
        recompressAll();
      });
    });

    els.optMaxWidth.addEventListener('input', function () {
      state.settings.maxWidth = els.optMaxWidth.value.trim();
      scheduleRecompress();
    });

    els.optMaxHeight.addEventListener('input', function () {
      state.settings.maxHeight = els.optMaxHeight.value.trim();
      scheduleRecompress();
    });

    els.btnReset.addEventListener('click', function () {
      state.settings = Object.assign({}, DEFAULT_SETTINGS);
      syncSettingsUI();
      recompressAll();
      showToast(t('toastResetDone'));
    });

    els.btnShareSummary.addEventListener('click', function () {
      openShareModal({ mode: 'batch' });
    });

    els.btnDownloadAll.addEventListener('click', function () {
      if (state.items.length === 0) return;
      state.items.forEach(function (item, idx) {
        setTimeout(function () {
          downloadItem(item);
        }, idx * 180);
      });
      showToast(t('toastDownloadingAll')(state.items.length));
    });

    els.btnClearAll.addEventListener('click', clearAll);

    // Interactive Split Slider events
    els.splitRange.addEventListener('input', function () {
      setSplitPos(els.splitRange.value);
    });

    els.btnCompareToShare.addEventListener('click', function () {
      var id = activeCompareItemId;
      closeCompareModal();
      if (id !== null) {
        openShareModal({ mode: 'single', itemId: id });
      }
    });

    els.btnCloseModal.addEventListener('click', closeCompareModal);
    els.modal.querySelector('[data-close-modal="compare"]').addEventListener('click', closeCompareModal);

    els.btnCloseShare.addEventListener('click', closeShareModal);
    els.shareModal.querySelector('[data-close-modal="share"]').addEventListener('click', closeShareModal);
    els.btnShareDownload.addEventListener('click', downloadShareCard);
    els.btnShareCopy.addEventListener('click', copyShareCard);

    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape') {
        if (!els.shareModal.classList.contains('hidden')) {
          closeShareModal();
        } else if (!els.modal.classList.contains('hidden')) {
          closeCompareModal();
        }
      }
    });
  }

  function init() {
    currentLang = detectInitialLang();
    bindEvents();
    applyLanguage(currentLang, false);
  }

  init();
})();
