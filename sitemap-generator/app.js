(function () {
  "use strict";

  const LANG_STORAGE_KEY = "sitemap_generator_lang";

  const I18N = {
    zh: {
      htmlLang: "zh-CN",
      pageTitle: "Sitemap 生成 · 在线 XML 站点地图工具",
      pageDesc: "简洁现代的 Sitemap.xml 在线可视化生成工具，支持单条添加与批量导入去重、自定义 lastmod/changefreq/priority、标准 XML 实时转义预览及一键导出。",
      brandTitle: "Sitemap 生成",
      brandBadge: "XML 站点地图",
      navLabel: "站点导航",
      devLink: "开发人员",
      devLinkTitle: "访问开发人员主页",
      defaultsTitle: "全局默认参数",
      loadSample: "填入示例",
      applyDefaults: "应用到全部 URL",
      lastmodLabel: "最后修改日期 (lastmod)",
      todayBtn: "今天",
      changefreqLabel: "更新频率 (changefreq)",
      priorityLabel: "优先级 (priority)",
      optOmit: "不输出",
      freqAlways: "always（持续）",
      freqHourly: "hourly（每小时）",
      freqDaily: "daily（每天）",
      freqWeekly: "weekly（每周）",
      freqMonthly: "monthly（每月）",
      freqYearly: "yearly（每年）",
      freqNever: "never（从不）",
      prioHighest: "1.0（最高）",
      prioRecommended: "0.8（推荐）",
      prioDefault: "0.5（默认）",
      prioLowest: "0.0（最低）",
      addUrlsTitle: "添加网址",
      tabSingle: "单个添加",
      tabBatch: "批量导入",
      singlePlaceholder: "请输入网址，例如 https://example.com/blog/post-1",
      addBtn: "添加",
      singleAddDescHtml: "新添加的网址将自动继承上方的全局默认参数，随后可在下方列表中单独调整。支持省略协议头（自动补全 <code>https://</code>）。",
      batchPlaceholder: "每行输入一个网址，例如：\nhttps://example.com/\nhttps://example.com/about\nexample.com/docs?lang=zh&page=1",
      autoHttps: "自动补全 https://",
      autoDedupe: "自动去重",
      clearBox: "清空文本框",
      importBtn: "导入列表",
      urlListTitle: "已收录 URL 列表",
      dedupeList: "一键去重",
      clearList: "清空列表",
      previewTitle: "sitemap.xml 实时预览",
      downloadBtn: "下载 sitemap.xml",
      copyBtn: "一键复制 XML",
      toggleCompact: "切换压缩格式",
      togglePretty: "切换格式化视图",
      footerNote: "所有 Sitemap XML 均在浏览器本地实时生成与转义，符合 sitemaps.org 0.9 标准，不上传任何数据。",
      urlCount: function (n) { return n + " 条"; },
      previewMeta: function (n, size) { return n + " 条 · " + size; },
      emptyList: "当前列表为空，请在上方添加网址，或点击「填入示例」快速查看效果。",
      emptyPreview: "暂无 XML 内容，请在左侧添加网址或点击「填入示例」。",
      deleteUrl: "删除该网址",
      ariaLoc: "页面地址",
      ariaLastmod: "最后修改日期",
      ariaChangefreq: "更新频率",
      ariaPriority: "优先级",
      reasonEmpty: "空行",
      reasonProtocol: "仅支持 http:// 或 https:// 协议",
      reasonInvalid: "URL 格式无效",
      valOk: "XML 格式合法且已自动转义特殊字符，符合 sitemaps.org 0.9 标准，可直接部署至网站根目录。",
      valEmpty: "尚未添加任何网址。您可以在左侧单个添加、批量导入，或点击「填入示例」体验。",
      valInvalidCount: function (n) { return "列表中有 " + n + " 条网址格式无效，请修正为完整的 http:// 或 https:// 地址。"; },
      valDupCount: function (n) { return "检测到 " + n + " 条重复网址，可点击列表右上角「一键去重」清理。"; },
      valMultiHost: function (n) { return "检测到 " + n + " 个不同域名。根据 Sitemap 协议，单个 sitemap.xml 建议仅包含同一站点域名下的 URL。"; },
      valMaxUrls: "URL 总数已超过单个 Sitemap 协议上限（50,000 条），建议拆分为多个文件并使用 Sitemap Index。",
      valMaxSize: "文件体积超过单个 Sitemap 协议上限（50 MB），请拆分后部署。",
      toastToday: "默认日期已设为今天",
      toastListEmpty: "当前列表为空",
      toastAppliedDefaults: function (n) { return "已将全局默认参数应用到全部 " + n + " 条网址"; },
      toastSampleLoaded: "已填入示例网址（含特殊字符自动转义演示）",
      toastEnterUrl: "请先输入网址",
      toastInvalidUrl: function (r) { return "网址无效：" + r; },
      toastUrlExists: "该网址已在列表中",
      toastUrlAdded: "已添加网址",
      toastBatchEmpty: "请先在文本框中粘贴网址（每行一条）",
      toastBatchSummary: function (added, dup, bad) {
        return "批量导入完成：成功添加 " + added + " 条" +
          (dup > 0 ? "，跳过重复 " + dup + " 条" : "") +
          (bad > 0 ? "，无效 " + bad + " 条" : "");
      },
      batchInvalidFeedback: function (count, sample, hasMore) {
        return "以下 " + count + " 条内容不是有效的 http/https 网址，已跳过：" + sample + (hasMore ? " 等" : "");
      },
      toastDeduped: function (n) { return n > 0 ? "已移除 " + n + " 条重复网址" : "列表中没有重复网址"; },
      toastClearedList: "已清空网址列表",
      toastModeCompact: "已切换为单行压缩 XML",
      toastModePretty: "已切换为缩进格式化 XML",
      toastCopied: "已复制 sitemap.xml 到剪贴板",
      toastCopyFail: "复制失败，请手动选中预览区域复制",
      toastDownloaded: "已开始下载 sitemap.xml"
    },
    en: {
      htmlLang: "en",
      pageTitle: "Sitemap Generator · Online XML Sitemap Builder",
      pageDesc: "Clean, modern visual Sitemap.xml generator supporting single & batch URL import with deduplication, lastmod/changefreq/priority, properly escaped XML preview, and one-click export.",
      brandTitle: "Sitemap Generator",
      brandBadge: "XML Sitemap",
      navLabel: "Site navigation",
      devLink: "Developer",
      devLinkTitle: "Visit developer homepage",
      defaultsTitle: "Global Defaults",
      loadSample: "Load Sample",
      applyDefaults: "Apply to All",
      lastmodLabel: "Last Modified (lastmod)",
      todayBtn: "Today",
      changefreqLabel: "Change Frequency (changefreq)",
      priorityLabel: "Priority (priority)",
      optOmit: "Omit",
      freqAlways: "always",
      freqHourly: "hourly",
      freqDaily: "daily",
      freqWeekly: "weekly",
      freqMonthly: "monthly",
      freqYearly: "yearly",
      freqNever: "never",
      prioHighest: "1.0 (Highest)",
      prioRecommended: "0.8 (Recommended)",
      prioDefault: "0.5 (Default)",
      prioLowest: "0.0 (Lowest)",
      addUrlsTitle: "Add URLs",
      tabSingle: "Single Add",
      tabBatch: "Batch Import",
      singlePlaceholder: "Enter a URL, e.g. https://example.com/blog/post-1",
      addBtn: "Add",
      singleAddDescHtml: "New URLs inherit the global defaults above and can be edited individually below. Missing protocol auto-completes to <code>https://</code>.",
      batchPlaceholder: "Enter one URL per line, e.g.:\nhttps://example.com/\nhttps://example.com/about\nexample.com/docs?lang=en&page=1",
      autoHttps: "Auto-prepend https://",
      autoDedupe: "Deduplicate",
      clearBox: "Clear Box",
      importBtn: "Import URLs",
      urlListTitle: "URL List",
      dedupeList: "Deduplicate",
      clearList: "Clear List",
      previewTitle: "sitemap.xml Live Preview",
      downloadBtn: "Download sitemap.xml",
      copyBtn: "Copy XML",
      toggleCompact: "Compact XML",
      togglePretty: "Pretty XML",
      footerNote: "All Sitemap XML is generated and escaped locally in your browser per sitemaps.org 0.9. No data is uploaded.",
      urlCount: function (n) { return n + (n === 1 ? " URL" : " URLs"); },
      previewMeta: function (n, size) { return n + (n === 1 ? " URL" : " URLs") + " · " + size; },
      emptyList: "No URLs yet. Add URLs above or click \"Load Sample\" to try it out.",
      emptyPreview: "No XML yet. Add URLs on the left or click \"Load Sample\".",
      deleteUrl: "Delete URL",
      ariaLoc: "Page URL",
      ariaLastmod: "Last modified date",
      ariaChangefreq: "Change frequency",
      ariaPriority: "Priority",
      reasonEmpty: "Empty line",
      reasonProtocol: "Only http:// and https:// URLs are supported",
      reasonInvalid: "Invalid URL format",
      valOk: "Valid XML with special characters properly escaped per sitemaps.org 0.9. Ready to deploy at your site root.",
      valEmpty: "No URLs added yet. Add URLs individually, batch import, or click \"Load Sample\" on the left.",
      valInvalidCount: function (n) { return n + (n === 1 ? " URL has" : " URLs have") + " an invalid format. Please use full http:// or https:// URLs."; },
      valDupCount: function (n) { return n + " duplicate " + (n === 1 ? "URL" : "URLs") + " detected. Click \"Deduplicate\" above to remove duplicates."; },
      valMultiHost: function (n) { return n + " different hosts detected. Per the Sitemap protocol, a single sitemap.xml should only include URLs from the same host."; },
      valMaxUrls: "Total URLs exceed the 50,000 limit for a single Sitemap file. Split into multiple files with a Sitemap Index.",
      valMaxSize: "File size exceeds the 50 MB limit for a single Sitemap file. Please split before deploying.",
      toastToday: "Default date set to today",
      toastListEmpty: "URL list is empty",
      toastAppliedDefaults: function (n) { return "Applied global defaults to all " + n + (n === 1 ? " URL" : " URLs"); },
      toastSampleLoaded: "Loaded sample URLs (including XML escaping demo)",
      toastEnterUrl: "Please enter a URL first",
      toastInvalidUrl: function (r) { return "Invalid URL: " + r; },
      toastUrlExists: "This URL is already in the list",
      toastUrlAdded: "URL added",
      toastBatchEmpty: "Please paste URLs (one per line) first",
      toastBatchSummary: function (added, dup, bad) {
        return "Import complete: added " + added +
          (dup > 0 ? ", skipped " + dup + " duplicate" : "") +
          (bad > 0 ? ", " + bad + " invalid" : "");
      },
      batchInvalidFeedback: function (count, sample, hasMore) {
        return "Skipped " + count + " invalid http/https " + (count === 1 ? "line" : "lines") + ": " + sample + (hasMore ? ", etc." : "");
      },
      toastDeduped: function (n) { return n > 0 ? "Removed " + n + " duplicate " + (n === 1 ? "URL" : "URLs") : "No duplicate URLs found"; },
      toastClearedList: "Cleared URL list",
      toastModeCompact: "Switched to compact single-line XML",
      toastModePretty: "Switched to pretty-printed XML",
      toastCopied: "Copied sitemap.xml to clipboard",
      toastCopyFail: "Copy failed. Please select and copy from the preview manually.",
      toastDownloaded: "Downloading sitemap.xml"
    }
  };

  function detectInitialLang() {
    try {
      const params = new URLSearchParams(window.location.search);
      const qLang = (params.get("lang") || "").toLowerCase();
      if (qLang === "zh" || qLang === "en") return qLang;
    } catch (e) {
      // ignore
    }
    try {
      const saved = localStorage.getItem(LANG_STORAGE_KEY);
      if (saved === "zh" || saved === "en") return saved;
    } catch (e) {
      // ignore
    }
    const navLang = (navigator.language || "").toLowerCase();
    return navLang.startsWith("zh") ? "zh" : "en";
  }

  let currentLang = detectInitialLang();

  function t(key) {
    return I18N[currentLang][key];
  }

  function getChangefreqOptions() {
    return [
      { value: "", label: t("optOmit") },
      { value: "always", label: "always" },
      { value: "hourly", label: "hourly" },
      { value: "daily", label: "daily" },
      { value: "weekly", label: "weekly" },
      { value: "monthly", label: "monthly" },
      { value: "yearly", label: "yearly" },
      { value: "never", label: "never" }
    ];
  }

  function getPriorityOptions() {
    return [
      { value: "", label: t("optOmit") },
      { value: "1.0", label: "1.0" },
      { value: "0.9", label: "0.9" },
      { value: "0.8", label: "0.8" },
      { value: "0.7", label: "0.7" },
      { value: "0.6", label: "0.6" },
      { value: "0.5", label: "0.5" },
      { value: "0.4", label: "0.4" },
      { value: "0.3", label: "0.3" },
      { value: "0.2", label: "0.2" },
      { value: "0.1", label: "0.1" },
      { value: "0.0", label: "0.0" }
    ];
  }

  let nextId = 1;
  function uid() {
    return "u_" + nextId++;
  }

  function getTodayString() {
    const now = new Date();
    const y = now.getFullYear();
    const m = String(now.getMonth() + 1).padStart(2, "0");
    const d = String(now.getDate()).padStart(2, "0");
    return y + "-" + m + "-" + d;
  }

  const state = {
    compact: false,
    urls: [],
    lastBatchInvalid: []
  };

  // DOM Elements
  const defLastmod = document.getElementById("def-lastmod");
  const defChangefreq = document.getElementById("def-changefreq");
  const defPriority = document.getElementById("def-priority");
  const btnToday = document.getElementById("btn-today");
  const btnSample = document.getElementById("btn-sample");
  const btnApplyDefaults = document.getElementById("btn-apply-defaults");

  const tabBtns = document.querySelectorAll(".tab-btn");
  const tabSingle = document.getElementById("tab-single");
  const tabBatch = document.getElementById("tab-batch");

  const singleUrlInput = document.getElementById("single-url-input");
  const singleAddDesc = document.getElementById("single-add-desc");
  const btnAddSingle = document.getElementById("btn-add-single");

  const batchUrlInput = document.getElementById("batch-url-input");
  const optAutoHttps = document.getElementById("opt-auto-https");
  const optDedupe = document.getElementById("opt-dedupe");
  const btnBatchClear = document.getElementById("btn-batch-clear");
  const btnBatchImport = document.getElementById("btn-batch-import");
  const batchFeedback = document.getElementById("batch-feedback");

  const urlCountBadge = document.getElementById("url-count-badge");
  const urlListContainer = document.getElementById("url-list-container");
  const btnDedupeList = document.getElementById("btn-dedupe-list");
  const btnClearUrls = document.getElementById("btn-clear-urls");

  const codePreview = document.getElementById("code-preview");
  const previewMeta = document.getElementById("preview-meta");
  const validationPanel = document.getElementById("validation-panel");
  const btnDownload = document.getElementById("btn-download");
  const btnCopy = document.getElementById("btn-copy");
  const btnToggleFormat = document.getElementById("btn-toggle-format");
  const formatToggleLabel = document.getElementById("format-toggle-label");
  const langBtns = document.querySelectorAll(".lang-btn");
  const headerDevLink = document.getElementById("header-dev-link");
  const siteNav = document.getElementById("site-nav");
  const toastEl = document.getElementById("toast");

  let toastTimer = null;

  function showToast(msg) {
    toastEl.textContent = msg;
    toastEl.classList.add("show");
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      toastEl.classList.remove("show");
    }, 2600);
  }

  function escapeXml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&apos;");
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
  }

  function renderBatchFeedback() {
    if (state.lastBatchInvalid.length === 0) {
      batchFeedback.classList.add("hidden");
      batchFeedback.textContent = "";
      return;
    }
    const sep = currentLang === "zh" ? "、" : ", ";
    const sampleBad = state.lastBatchInvalid.slice(0, 5).join(sep);
    batchFeedback.textContent = t("batchInvalidFeedback")(
      state.lastBatchInvalid.length,
      sampleBad,
      state.lastBatchInvalid.length > 5
    );
    batchFeedback.classList.remove("hidden");
  }

  function applyStaticTranslations() {
    document.documentElement.lang = t("htmlLang");
    document.title = t("pageTitle");
    const metaDesc = document.querySelector('meta[name="description"]');
    if (metaDesc) metaDesc.setAttribute("content", t("pageDesc"));
    if (headerDevLink) headerDevLink.setAttribute("title", t("devLinkTitle"));
    if (siteNav) siteNav.setAttribute("aria-label", t("navLabel"));

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      const key = el.getAttribute("data-i18n");
      const val = I18N[currentLang][key];
      if (typeof val === "string") {
        el.textContent = val;
      }
    });

    singleUrlInput.setAttribute("placeholder", t("singlePlaceholder"));
    batchUrlInput.setAttribute("placeholder", t("batchPlaceholder"));
    singleAddDesc.innerHTML = t("singleAddDescHtml");
    formatToggleLabel.textContent = state.compact ? t("togglePretty") : t("toggleCompact");

    langBtns.forEach(function (btn) {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });

    renderBatchFeedback();
  }

  function setLanguage(lang, persist) {
    if (lang !== "zh" && lang !== "en") return;
    currentLang = lang;
    if (persist) {
      try {
        localStorage.setItem(LANG_STORAGE_KEY, lang);
      } catch (e) {
        // ignore
      }
    }
    applyStaticTranslations();
    renderAll();
  }

  function normalizeUrl(raw, autoHttps) {
    let trimmed = String(raw || "").trim();
    if (!trimmed) return { ok: false, value: "", reason: t("reasonEmpty") };

    if (autoHttps && !/^[a-zA-Z][a-zA-Z0-9+.-]*:\/\//.test(trimmed)) {
      if (/^[^\s/]+\.[^\s/]+/.test(trimmed)) {
        trimmed = "https://" + trimmed;
      }
    }

    try {
      const parsed = new URL(trimmed);
      if (parsed.protocol !== "http:" && parsed.protocol !== "https:") {
        return { ok: false, value: trimmed, reason: t("reasonProtocol") };
      }
      parsed.hash = "";
      return { ok: true, value: parsed.href };
    } catch (e) {
      return { ok: false, value: trimmed, reason: t("reasonInvalid") };
    }
  }

  function isValidHttpUrl(str) {
    try {
      const u = new URL(String(str || "").trim());
      return u.protocol === "http:" || u.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function getDefaults() {
    return {
      lastmod: defLastmod.value || "",
      changefreq: defChangefreq.value || "",
      priority: defPriority.value || ""
    };
  }

  function generateSitemapXml() {
    const validEntries = state.urls.filter(function (u) {
      return (u.loc || "").trim() !== "";
    });

    if (validEntries.length === 0) return "";

    if (state.compact) {
      const body = validEntries
        .map(function (u) {
          let parts = "<url><loc>" + escapeXml(u.loc.trim()) + "</loc>";
          if (u.lastmod) parts += "<lastmod>" + escapeXml(u.lastmod.trim()) + "</lastmod>";
          if (u.changefreq) parts += "<changefreq>" + escapeXml(u.changefreq.trim()) + "</changefreq>";
          if (u.priority !== "") parts += "<priority>" + escapeXml(u.priority.trim()) + "</priority>";
          parts += "</url>";
          return parts;
        })
        .join("");

      return (
        '<?xml version="1.0" encoding="UTF-8"?>' +
        '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">' +
        body +
        "</urlset>"
      );
    }

    const lines = [
      '<?xml version="1.0" encoding="UTF-8"?>',
      '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">'
    ];

    validEntries.forEach(function (u) {
      lines.push("  <url>");
      lines.push("    <loc>" + escapeXml(u.loc.trim()) + "</loc>");
      if (u.lastmod) {
        lines.push("    <lastmod>" + escapeXml(u.lastmod.trim()) + "</lastmod>");
      }
      if (u.changefreq) {
        lines.push("    <changefreq>" + escapeXml(u.changefreq.trim()) + "</changefreq>");
      }
      if (u.priority !== "") {
        lines.push("    <priority>" + escapeXml(u.priority.trim()) + "</priority>");
      }
      lines.push("  </url>");
    });

    lines.push("</urlset>");
    return lines.join("\n");
  }

  function highlightXmlLine(line) {
    if (line.startsWith("<?xml")) {
      return '<span class="tok-pi">' + escapeHtml(line) + "</span>";
    }
    return escapeHtml(line).replace(
      /(&lt;\/?[a-zA-Z0-9:_-]+)([^&]*?)(&gt;)/g,
      function (_, openTag, attrs, closeTag) {
        const highlightedAttrs = attrs.replace(
          /([a-zA-Z0-9:_-]+)=(&quot;[^&]*?&quot;)/g,
          '<span class="tok-attr">$1</span>=<span class="tok-str">$2</span>'
        );
        return '<span class="tok-tag">' + openTag + "</span>" + highlightedAttrs + '<span class="tok-tag">' + closeTag + "</span>";
      }
    );
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    if (bytes < 1024 * 1024) return (bytes / 1024).toFixed(2) + " KB";
    return (bytes / (1024 * 1024)).toFixed(2) + " MB";
  }

  function validateState(byteLen) {
    const issues = [];
    if (state.urls.length === 0) {
      issues.push({
        level: "warn",
        text: t("valEmpty")
      });
      return issues;
    }

    let invalidCount = 0;
    const seen = new Set();
    let dupCount = 0;
    const hosts = new Set();

    state.urls.forEach(function (item) {
      const loc = (item.loc || "").trim();
      if (!isValidHttpUrl(loc)) {
        invalidCount++;
      } else {
        if (seen.has(loc)) dupCount++;
        seen.add(loc);
        try {
          hosts.add(new URL(loc).host);
        } catch (e) {
          // ignore
        }
      }
    });

    if (invalidCount > 0) {
      issues.push({
        level: "error",
        text: t("valInvalidCount")(invalidCount)
      });
    }

    if (dupCount > 0) {
      issues.push({
        level: "warn",
        text: t("valDupCount")(dupCount)
      });
    }

    if (hosts.size > 1) {
      issues.push({
        level: "warn",
        text: t("valMultiHost")(hosts.size)
      });
    }

    if (state.urls.length > 50000) {
      issues.push({
        level: "error",
        text: t("valMaxUrls")
      });
    }

    if (byteLen > 50 * 1024 * 1024) {
      issues.push({
        level: "error",
        text: t("valMaxSize")
      });
    }

    return issues;
  }

  function renderPreview() {
    const xml = generateSitemapXml();
    const byteLen = new TextEncoder().encode(xml).length;
    const count = state.urls.length;

    urlCountBadge.textContent = t("urlCount")(count);
    previewMeta.textContent = t("previewMeta")(count, formatBytes(byteLen));

    if (!xml) {
      codePreview.innerHTML = '<div class="code-empty">' + escapeHtml(t("emptyPreview")) + "</div>";
      btnDownload.disabled = true;
      btnCopy.disabled = true;
    } else {
      const lines = xml.split("\n");
      codePreview.innerHTML = lines
        .map(function (line, idx) {
          return (
            '<div class="code-line">' +
            '<span class="line-num">' + (idx + 1) + "</span>" +
            '<span class="line-content">' + highlightXmlLine(line) + "</span>" +
            "</div>"
          );
        })
        .join("");
      btnDownload.disabled = false;
      btnCopy.disabled = false;
    }

    const issues = validateState(byteLen);
    if (issues.length === 0) {
      validationPanel.innerHTML =
        '<div class="val-item val-ok">' +
        '<span class="val-dot" aria-hidden="true"></span>' +
        "<span>" + escapeHtml(t("valOk")) + "</span>" +
        "</div>";
    } else {
      validationPanel.innerHTML = issues
        .map(function (item) {
          const cls = item.level === "error" ? "val-error" : "val-warn";
          return (
            '<div class="val-item ' + cls + '">' +
            '<span class="val-dot" aria-hidden="true"></span>' +
            "<span>" + escapeHtml(item.text) + "</span>" +
            "</div>"
          );
        })
        .join("");
    }
  }

  function buildSelectOptions(options, selectedValue) {
    return options
      .map(function (opt) {
        const sel = opt.value === selectedValue ? " selected" : "";
        return '<option value="' + escapeHtml(opt.value) + '"' + sel + ">" + escapeHtml(opt.label) + "</option>";
      })
      .join("");
  }

  function renderUrlList() {
    if (state.urls.length === 0) {
      urlListContainer.innerHTML =
        '<div class="empty-mini">' + escapeHtml(t("emptyList")) + "</div>";
      return;
    }

    const freqOptions = getChangefreqOptions();
    const prioOptions = getPriorityOptions();

    urlListContainer.innerHTML = state.urls
      .map(function (item, idx) {
        const invalid = !isValidHttpUrl(item.loc);
        return (
          '<div class="url-item' + (invalid ? " is-invalid-item" : "") + '" data-url-id="' + item.id + '">' +
          '<div class="url-item-top">' +
          '<span class="url-index">' + (idx + 1) + "</span>" +
          '<input type="url" class="text-input' + (invalid ? " is-invalid" : "") +
          '" data-action="edit-loc" data-url-id="' + item.id + '" value="' + escapeHtml(item.loc) +
          '" placeholder="https://example.com/page" aria-label="' + escapeHtml(t("ariaLoc")) + '" spellcheck="false" />' +
          '<button type="button" class="icon-btn danger" data-action="delete-url" data-url-id="' + item.id +
          '" title="' + escapeHtml(t("deleteUrl")) + '" aria-label="' + escapeHtml(t("deleteUrl")) + '">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
          "</button>" +
          "</div>" +
          '<div class="url-item-meta">' +
          '<div class="meta-field">' +
          '<span class="meta-label">lastmod</span>' +
          '<input type="date" class="text-input" data-action="edit-lastmod" data-url-id="' + item.id +
          '" value="' + escapeHtml(item.lastmod) + '" aria-label="' + escapeHtml(t("ariaLastmod")) + '" />' +
          "</div>" +
          '<div class="meta-field">' +
          '<span class="meta-label">changefreq</span>' +
          '<select class="select-input" data-action="edit-changefreq" data-url-id="' + item.id + '" aria-label="' + escapeHtml(t("ariaChangefreq")) + '">' +
          buildSelectOptions(freqOptions, item.changefreq) +
          "</select>" +
          "</div>" +
          '<div class="meta-field">' +
          '<span class="meta-label">priority</span>' +
          '<select class="select-input" data-action="edit-priority" data-url-id="' + item.id + '" aria-label="' + escapeHtml(t("ariaPriority")) + '">' +
          buildSelectOptions(prioOptions, item.priority) +
          "</select>" +
          "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderAll() {
    renderUrlList();
    renderPreview();
  }

  function loadSampleData() {
    const today = getTodayString();
    defLastmod.value = today;
    state.urls = [
      { id: uid(), loc: "https://example.com/", lastmod: today, changefreq: "daily", priority: "1.0" },
      { id: uid(), loc: "https://example.com/about", lastmod: today, changefreq: "monthly", priority: "0.7" },
      { id: uid(), loc: "https://example.com/blog", lastmod: today, changefreq: "weekly", priority: "0.9" },
      { id: uid(), loc: "https://example.com/docs?lang=zh-CN&version=2", lastmod: today, changefreq: "weekly", priority: "0.8" }
    ];
    renderAll();
  }

  // Language Toggle
  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.dataset.lang, true);
    });
  });

  // Tabs
  tabBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const tab = btn.dataset.tab;
      tabBtns.forEach(function (b) {
        const active = b.dataset.tab === tab;
        b.classList.toggle("active", active);
        b.setAttribute("aria-selected", String(active));
      });
      tabSingle.classList.toggle("hidden", tab !== "single");
      tabBatch.classList.toggle("hidden", tab !== "batch");
    });
  });

  // Defaults
  btnToday.addEventListener("click", function () {
    defLastmod.value = getTodayString();
    showToast(t("toastToday"));
  });

  btnApplyDefaults.addEventListener("click", function () {
    if (state.urls.length === 0) {
      showToast(t("toastListEmpty"));
      return;
    }
    const defs = getDefaults();
    state.urls.forEach(function (u) {
      u.lastmod = defs.lastmod;
      u.changefreq = defs.changefreq;
      u.priority = defs.priority;
    });
    renderAll();
    showToast(t("toastAppliedDefaults")(state.urls.length));
  });

  btnSample.addEventListener("click", function () {
    loadSampleData();
    showToast(t("toastSampleLoaded"));
  });

  // Single URL Add
  function handleAddSingle() {
    const raw = singleUrlInput.value.trim();
    if (!raw) {
      showToast(t("toastEnterUrl"));
      singleUrlInput.focus();
      return;
    }
    const res = normalizeUrl(raw, true);
    if (!res.ok) {
      showToast(t("toastInvalidUrl")(res.reason));
      singleUrlInput.focus();
      return;
    }
    const exists = state.urls.some(function (u) { return u.loc === res.value; });
    if (exists) {
      showToast(t("toastUrlExists"));
      return;
    }
    const defs = getDefaults();
    state.urls.push({
      id: uid(),
      loc: res.value,
      lastmod: defs.lastmod,
      changefreq: defs.changefreq,
      priority: defs.priority
    });
    singleUrlInput.value = "";
    renderAll();
    showToast(t("toastUrlAdded"));
  }

  btnAddSingle.addEventListener("click", handleAddSingle);
  singleUrlInput.addEventListener("keydown", function (e) {
    if (e.key === "Enter") {
      e.preventDefault();
      handleAddSingle();
    }
  });

  // Batch Import
  btnBatchClear.addEventListener("click", function () {
    batchUrlInput.value = "";
    state.lastBatchInvalid = [];
    renderBatchFeedback();
  });

  btnBatchImport.addEventListener("click", function () {
    const rawText = batchUrlInput.value;
    const lines = rawText.split(/\r?\n/).map(function (l) { return l.trim(); }).filter(Boolean);
    if (lines.length === 0) {
      showToast(t("toastBatchEmpty"));
      return;
    }

    const autoHttps = optAutoHttps.checked;
    const dedupe = optDedupe.checked;
    const defs = getDefaults();
    const existingSet = new Set(state.urls.map(function (u) { return u.loc; }));

    let added = 0;
    let skippedDup = 0;
    const invalidLines = [];

    lines.forEach(function (line) {
      const res = normalizeUrl(line, autoHttps);
      if (!res.ok) {
        invalidLines.push(line);
        return;
      }
      if (dedupe && existingSet.has(res.value)) {
        skippedDup++;
        return;
      }
      existingSet.add(res.value);
      state.urls.push({
        id: uid(),
        loc: res.value,
        lastmod: defs.lastmod,
        changefreq: defs.changefreq,
        priority: defs.priority
      });
      added++;
    });

    state.lastBatchInvalid = invalidLines;
    renderAll();
    renderBatchFeedback();
    showToast(t("toastBatchSummary")(added, skippedDup, invalidLines.length));
  });

  // URL List Delegation
  urlListContainer.addEventListener("input", function (e) {
    const target = e.target;
    const action = target.dataset.action;
    if (!action) return;
    const item = state.urls.find(function (u) { return u.id === target.dataset.urlId; });
    if (!item) return;

    if (action === "edit-loc") {
      item.loc = target.value;
      const invalid = !isValidHttpUrl(item.loc);
      target.classList.toggle("is-invalid", invalid);
      const card = target.closest(".url-item");
      if (card) card.classList.toggle("is-invalid-item", invalid);
      renderPreview();
    }
  });

  urlListContainer.addEventListener("change", function (e) {
    const target = e.target;
    const action = target.dataset.action;
    if (!action) return;
    const item = state.urls.find(function (u) { return u.id === target.dataset.urlId; });
    if (!item) return;

    if (action === "edit-lastmod") {
      item.lastmod = target.value;
      renderPreview();
    } else if (action === "edit-changefreq") {
      item.changefreq = target.value;
      renderPreview();
    } else if (action === "edit-priority") {
      item.priority = target.value;
      renderPreview();
    }
  });

  urlListContainer.addEventListener("click", function (e) {
    const btn = e.target.closest('[data-action="delete-url"]');
    if (!btn) return;
    state.urls = state.urls.filter(function (u) { return u.id !== btn.dataset.urlId; });
    renderAll();
  });

  btnDedupeList.addEventListener("click", function () {
    const seen = new Set();
    const before = state.urls.length;
    state.urls = state.urls.filter(function (u) {
      const key = (u.loc || "").trim();
      if (seen.has(key)) return false;
      seen.add(key);
      return true;
    });
    const removed = before - state.urls.length;
    renderAll();
    showToast(t("toastDeduped")(removed));
  });

  btnClearUrls.addEventListener("click", function () {
    if (state.urls.length === 0) return;
    state.urls = [];
    renderAll();
    showToast(t("toastClearedList"));
  });

  // Format Toggle & Export
  btnToggleFormat.addEventListener("click", function () {
    state.compact = !state.compact;
    formatToggleLabel.textContent = state.compact ? t("togglePretty") : t("toggleCompact");
    renderPreview();
    showToast(state.compact ? t("toastModeCompact") : t("toastModePretty"));
  });

  async function copyText(text) {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
      return;
    }
    const ta = document.createElement("textarea");
    ta.value = text;
    ta.style.position = "fixed";
    ta.style.opacity = "0";
    document.body.appendChild(ta);
    ta.select();
    document.execCommand("copy");
    document.body.removeChild(ta);
  }

  btnCopy.addEventListener("click", async function () {
    const xml = generateSitemapXml();
    if (!xml) return;
    try {
      await copyText(xml);
      showToast(t("toastCopied"));
    } catch (err) {
      showToast(t("toastCopyFail"));
    }
  });

  btnDownload.addEventListener("click", function () {
    const xml = generateSitemapXml();
    if (!xml) return;
    const blob = new Blob([xml + "\n"], { type: "application/xml;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "sitemap.xml";
    document.body.appendChild(a);
    a.click();
    document.body.removeChild(a);
    setTimeout(function () {
      URL.revokeObjectURL(url);
    }, 1000);
    showToast(t("toastDownloaded"));
  });

  // Init
  applyStaticTranslations();
  loadSampleData();
})();
