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
      sumSavedLabel: '总节省空间',
      countUnit: ' 张',
      btnDownloadAll: '全部下载',
      btnClearAll: '清空全部',
      emptyTitle: '暂未添加图片',
      emptyDesc: '在上方拖入或选择 JPG / PNG / WebP 图片，压缩结果将实时显示在这里。',
      modalTitle: '画质对比预览',
      modalTitlePrefix: '画质对比 · ',
      cmpOriginal: '原图',
      cmpCompressed: '压缩后',
      cardCompareTitle: '点击查看原图与压缩后对比',
      cardCompareHint: '点击对比画质',
      metricSize: '体积变化',
      metricDims: '分辨率',
      btnDownloadImg: '下载图片',
      btnRemoveImg: '移除',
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
      toastDownloadingAll: function (n) { return '正在依次下载 ' + n + ' 张压缩图片'; }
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
      sumSavedLabel: 'Total Saved',
      countUnit: '',
      btnDownloadAll: 'Download All',
      btnClearAll: 'Clear All',
      emptyTitle: 'No images added yet',
      emptyDesc: 'Drop or select JPG / PNG / WebP images above to see live compression results here.',
      modalTitle: 'Quality Comparison',
      modalTitlePrefix: 'Compare · ',
      cmpOriginal: 'Original',
      cmpCompressed: 'Compressed',
      cardCompareTitle: 'Click to compare original and compressed image',
      cardCompareHint: 'Click to compare',
      metricSize: 'File Size',
      metricDims: 'Dimensions',
      btnDownloadImg: 'Download',
      btnRemoveImg: 'Remove',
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
      toastDownloadingAll: function (n) { return 'Downloading ' + n + (n === 1 ? ' image' : ' images'); }
    }
  };

  var currentLang = 'zh';
  var activeCompareItemId = null;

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
    sumCount: document.getElementById('sum-count'),
    sumOriginal: document.getElementById('sum-original'),
    sumCompressed: document.getElementById('sum-compressed'),
    sumRatio: document.getElementById('sum-ratio'),
    btnDownloadAll: document.getElementById('btn-download-all'),
    btnClearAll: document.getElementById('btn-clear-all'),
    emptyList: document.getElementById('empty-list'),
    imageGrid: document.getElementById('image-grid'),
    modal: document.getElementById('compare-modal'),
    modalTitle: document.getElementById('modal-title'),
    btnCloseModal: document.getElementById('btn-close-modal'),
    cmpOrigMeta: document.getElementById('cmp-orig-meta'),
    cmpCompMeta: document.getElementById('cmp-comp-meta'),
    cmpOrigImg: document.getElementById('cmp-orig-img'),
    cmpCompImg: document.getElementById('cmp-comp-img'),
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

  function openCompareModal(item) {
    if (!item || !item.compressedBlob) return;
    activeCompareItemId = item.id;
    els.modalTitle.textContent = t('modalTitlePrefix') + item.file.name;
    els.cmpOrigMeta.textContent = formatBytes(item.file.size) + ' · ' + item.origWidth + '×' + item.origHeight;
    els.cmpCompMeta.textContent = formatBytes(item.compressedBlob.size) + ' · ' + item.outWidth + '×' + item.outHeight + ' · ' + mimeToLabel(item.outMime);
    els.cmpOrigImg.src = item.origUrl;
    els.cmpCompImg.src = item.compressedUrl;
    els.modal.classList.remove('hidden');
  }

  function closeCompareModal() {
    activeCompareItemId = null;
    els.modal.classList.add('hidden');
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

    els.sumCount.textContent = count + t('countUnit');
    els.sumOriginal.textContent = formatBytes(totalOrig);
    els.sumCompressed.textContent = formatBytes(totalComp);

    if (diff >= 0) {
      els.sumRatio.textContent = '-' + pct.toFixed(1) + '% (' + formatBytes(diff) + ')';
      els.sumRatio.className = 'ratio-good';
    } else {
      els.sumRatio.textContent = '+' + Math.abs(pct).toFixed(1) + '%';
      els.sumRatio.className = 'ratio-warn';
    }
  }

  function renderCards() {
    els.imageGrid.innerHTML = '';

    state.items.forEach(function (item) {
      var origSize = item.file.size;
      var compSize = item.compressedBlob ? item.compressedBlob.size : origSize;
      var savedRatio = origSize > 0 ? ((origSize - compSize) / origSize) * 100 : 0;
      var isSaved = savedRatio >= 0;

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

      var btnRm = document.createElement('button');
      btnRm.type = 'button';
      btnRm.className = 'btn btn-danger-ghost btn-sm';
      btnRm.textContent = t('btnRemoveImg');
      btnRm.addEventListener('click', function () {
        removeItem(item.id);
      });

      actions.appendChild(btnDl);
      actions.appendChild(btnRm);

      body.appendChild(title);
      body.appendChild(metrics);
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

    els.btnCloseModal.addEventListener('click', closeCompareModal);
    els.modal.querySelector('[data-close-modal]').addEventListener('click', closeCompareModal);
    document.addEventListener('keydown', function (e) {
      if (e.key === 'Escape' && !els.modal.classList.contains('hidden')) {
        closeCompareModal();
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
