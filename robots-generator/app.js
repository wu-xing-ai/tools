(function () {
  "use strict";

  const LANG_STORAGE_KEY = "robots_generator_lang";

  const I18N = {
    zh: {
      htmlLang: "zh-CN",
      pageTitle: "Robots.txt 生成 · 在线 SEO 爬虫规则工具",
      pageDesc: "简洁现代的 Robots.txt 在线可视化生成工具，支持常用 SEO 与 AI 爬虫屏蔽预设、多 User-agent 规则组管理、语法高亮预览、规则校验及一键导出。",
      brandTitle: "Robots.txt 生成",
      brandBadge: "SEO 爬虫规则",
      navLabel: "站点导航",
      devLink: "开发人员",
      devLinkTitle: "访问开发人员主页",
      presetsTitle: "快捷场景预设",
      resetDefault: "重置默认",
      presetAllowAllName: "允许全部抓取",
      presetAllowAllDesc: "开放所有搜索引擎索引全站",
      presetDisallowAllName: "禁止全部抓取",
      presetDisallowAllDesc: "适用于测试站或私有站点",
      presetBlogAdminName: "常见博客与后台屏蔽",
      presetBlogAdminDesc: "屏蔽后台、接口与私密路径",
      presetBlockAiName: "AI 爬虫屏蔽",
      presetBlockAiDesc: "允许搜索引擎，屏蔽常见 AI 爬虫",
      groupsTitle: "User-agent 规则组",
      addGroup: "添加规则组",
      sitemapsTitle: "Sitemap 站点地图",
      addSitemap: "添加 Sitemap",
      includeComment: "在文件顶部附加说明注释",
      previewTitle: "robots.txt 实时预览",
      downloadBtn: "下载 robots.txt",
      copyBtn: "一键复制",
      clearAllBtn: "清空规则",
      footerNote: "所有规则均在浏览器本地实时生成与校验，不上传任何网站配置数据。",
      commentLine1: "# robots.txt - 由 Robots.txt 在线工具生成",
      commentLine2: "# 请将本文件放置于网站根目录（例如 https://example.com/robots.txt）",
      groupCount: function (n) { return n + " 组"; },
      sitemapCount: function (n) { return n + " 条"; },
      previewMeta: function (lines, size) { return lines + " 行 · " + size; },
      emptyPreview: "暂无生成内容，请在左侧添加规则组或选择预设模板。",
      emptyGroups: "暂无 User-agent 规则组，点击右上角「添加规则组」开始配置。",
      emptyRules: "暂无路径规则（将自动输出空 Disallow: 允许抓取）",
      emptySitemaps: "暂无 Sitemap 地址，点击右上角「添加 Sitemap」可声明站点地图。",
      groupLabel: function (i) { return "规则组 #" + i; },
      moveUp: "上移规则组",
      moveDown: "下移规则组",
      duplicateGroup: "复制规则组",
      deleteGroup: "删除规则组",
      uaLabel: "User-agent（爬虫名称）",
      uaPlaceholder: "例如 * 或 Googlebot",
      delayLabel: "Crawl-delay（秒）",
      delayPlaceholder: "可选",
      rulesLabel: "路径规则（Allow / Disallow）",
      addRule: "+ 添加路径",
      ruleTypeAria: "规则类型",
      rulePathPlaceholder: "例如 /admin/ 或留空表示允许全部",
      rulePathAria: "规则路径",
      deleteRule: "删除此条规则",
      quickBlock: "快捷屏蔽：",
      sitemapUrlAria: "Sitemap 地址",
      deleteSitemap: "删除 Sitemap",
      valOkHtml: "规则格式规范，可直接保存并放置于网站根目录 <code>/robots.txt</code>。",
      valEmpty: "当前没有任何规则组或 Sitemap，请先添加规则或选择上方预设模板。",
      valEmptyUa: function (g) { return g + " 的 User-agent 为空（预览已临时回退为 *），请填写具体爬虫名称或 *。"; },
      valDupUa: function (ua) { return "存在重复的 User-agent「" + ua + "」，建议合并到同一规则组以避免搜索引擎解析歧义。"; },
      valSpaceUa: function (g, ua) { return g + " 的 User-agent「" + ua + "」包含空格，爬虫标识不能含有空格。"; },
      valPathSlash: function (g, p) { return g + " 中路径「" + p + "」未以 / 开头，建议改为 /" + p + "。"; },
      valPathSpace: function (g, p) { return g + " 中路径「" + p + "」包含空格，请使用 %20 转义或移除空格。"; },
      valBlockAll: "已对 User-agent: * 设置 Disallow: /，这将阻止所有遵守规范的搜索引擎抓取全站。",
      valConflict: function (g, p) { return g + " 同时对路径「" + p + "」设置了 Allow 与 Disallow，可能产生规则冲突。"; },
      valInvalidDelay: function (g, d) { return g + " 的 Crawl-delay「" + d + "」不是有效的非负数字。"; },
      valDelayNote: "提示：Googlebot 会忽略 Crawl-delay 指令，该指令主要对 Bingbot、Yandex 等爬虫生效。",
      valInvalidSitemap: function (idx, url) { return "Sitemap #" + idx + " 地址「" + url + "」格式无效，必须为完整的 http:// 或 https:// 绝对地址。"; },
      toastPresetApplied: function (name) { return "已应用预设：" + name; },
      toastQuickPathExists: function (p) { return "该规则组中已存在 Disallow: " + p; },
      toastDuplicated: "已复制规则组",
      toastReset: "已重置为默认配置",
      toastCleared: "已清空所有规则",
      toastCopied: "已复制 robots.txt 内容到剪贴板",
      toastCopyFail: "复制失败，请手动选中预览区域复制",
      toastDownloaded: "已开始下载 robots.txt"
    },
    en: {
      htmlLang: "en",
      pageTitle: "Robots.txt Generator · Online SEO Crawler Rules Builder",
      pageDesc: "Clean, modern visual Robots.txt generator with SEO & AI bot presets, multi User-agent rule groups, syntax-highlighted preview, validation, and one-click export.",
      brandTitle: "Robots.txt Generator",
      brandBadge: "SEO Crawler Rules",
      navLabel: "Site navigation",
      devLink: "Developer",
      devLinkTitle: "Visit developer homepage",
      presetsTitle: "Quick Presets",
      resetDefault: "Reset Default",
      presetAllowAllName: "Allow All",
      presetAllowAllDesc: "Allow all search engines to crawl everything",
      presetDisallowAllName: "Disallow All",
      presetDisallowAllDesc: "Block all crawlers (staging or private sites)",
      presetBlogAdminName: "Blog & Admin Block",
      presetBlogAdminDesc: "Block admin panels, APIs, and private paths",
      presetBlockAiName: "Block AI Bots",
      presetBlockAiDesc: "Allow search engines, block common AI crawlers",
      groupsTitle: "User-agent Rule Groups",
      addGroup: "Add Group",
      sitemapsTitle: "Sitemap URLs",
      addSitemap: "Add Sitemap",
      includeComment: "Include header comment in file",
      previewTitle: "robots.txt Live Preview",
      downloadBtn: "Download robots.txt",
      copyBtn: "Copy",
      clearAllBtn: "Clear Rules",
      footerNote: "All rules are generated and validated locally in your browser. No site configuration is uploaded.",
      commentLine1: "# robots.txt - Generated by Robots.txt Generator",
      commentLine2: "# Place this file at your website root (e.g. https://example.com/robots.txt)",
      groupCount: function (n) { return n + (n === 1 ? " group" : " groups"); },
      sitemapCount: function (n) { return n + (n === 1 ? " URL" : " URLs"); },
      previewMeta: function (lines, size) { return lines + (lines === 1 ? " line" : " lines") + " · " + size; },
      emptyPreview: "No content yet. Add a rule group or select a preset on the left.",
      emptyGroups: "No User-agent rule groups yet. Click \"Add Group\" above to start.",
      emptyRules: "No path rules (outputs empty Disallow: to allow crawling)",
      emptySitemaps: "No Sitemap URLs yet. Click \"Add Sitemap\" above to declare one.",
      groupLabel: function (i) { return "Group #" + i; },
      moveUp: "Move group up",
      moveDown: "Move group down",
      duplicateGroup: "Duplicate group",
      deleteGroup: "Delete group",
      uaLabel: "User-agent (Crawler)",
      uaPlaceholder: "e.g. * or Googlebot",
      delayLabel: "Crawl-delay (sec)",
      delayPlaceholder: "Optional",
      rulesLabel: "Path Rules (Allow / Disallow)",
      addRule: "+ Add Path",
      ruleTypeAria: "Rule directive",
      rulePathPlaceholder: "e.g. /admin/ or leave empty to allow all",
      rulePathAria: "Rule path",
      deleteRule: "Delete rule",
      quickBlock: "Quick block:",
      sitemapUrlAria: "Sitemap URL",
      deleteSitemap: "Delete Sitemap",
      valOkHtml: "Valid syntax. Ready to save and place at your site root <code>/robots.txt</code>.",
      valEmpty: "No rule groups or Sitemaps configured yet. Add a group or choose a preset above.",
      valEmptyUa: function (g) { return g + " has an empty User-agent (preview falls back to *). Please enter a crawler name or *."; },
      valDupUa: function (ua) { return "Duplicate User-agent \"" + ua + "\" detected. Consider merging into one group to avoid parser ambiguity."; },
      valSpaceUa: function (g, ua) { return g + " User-agent \"" + ua + "\" contains whitespace, which is not allowed."; },
      valPathSlash: function (g, p) { return g + " path \"" + p + "\" does not start with /. Consider changing it to /" + p + "."; },
      valPathSpace: function (g, p) { return g + " path \"" + p + "\" contains spaces. Encode with %20 or remove spaces."; },
      valBlockAll: "User-agent: * has Disallow: /, which blocks all compliant search engines from crawling the entire site.",
      valConflict: function (g, p) { return g + " has both Allow and Disallow for path \"" + p + "\", which may conflict."; },
      valInvalidDelay: function (g, d) { return g + " Crawl-delay \"" + d + "\" is not a valid non-negative number."; },
      valDelayNote: "Note: Googlebot ignores Crawl-delay; it mainly applies to crawlers like Bingbot and Yandex.",
      valInvalidSitemap: function (idx, url) { return "Sitemap #" + idx + " URL \"" + url + "\" is invalid. Must be a full http:// or https:// URL."; },
      toastPresetApplied: function (name) { return "Applied preset: " + name; },
      toastQuickPathExists: function (p) { return "Disallow: " + p + " already exists in this group"; },
      toastDuplicated: "Rule group duplicated",
      toastReset: "Reset to default configuration",
      toastCleared: "Cleared all rules",
      toastCopied: "Copied robots.txt to clipboard",
      toastCopyFail: "Copy failed. Please select and copy from the preview manually.",
      toastDownloaded: "Downloading robots.txt"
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

  const COMMON_AGENTS = [
    "*",
    "Googlebot",
    "Baiduspider",
    "Bingbot",
    "GPTBot",
    "ClaudeBot",
    "Bytespider"
  ];

  const COMMON_PATHS = [
    "/admin/",
    "/api/",
    "/private/",
    "/search",
    "/*.pdf$"
  ];

  let nextId = 1;
  function uid() {
    return "id_" + nextId++;
  }

  const PRESETS = {
    "allow-all": {
      labelKey: "presetAllowAllName",
      groups: [
        {
          userAgent: "*",
          crawlDelay: "",
          rules: [{ type: "Allow", path: "/" }]
        }
      ],
      sitemaps: ["https://example.com/sitemap.xml"]
    },
    "disallow-all": {
      labelKey: "presetDisallowAllName",
      groups: [
        {
          userAgent: "*",
          crawlDelay: "",
          rules: [{ type: "Disallow", path: "/" }]
        }
      ],
      sitemaps: []
    },
    "blog-admin": {
      labelKey: "presetBlogAdminName",
      groups: [
        {
          userAgent: "*",
          crawlDelay: "",
          rules: [
            { type: "Disallow", path: "/admin/" },
            { type: "Disallow", path: "/wp-admin/" },
            { type: "Disallow", path: "/login" },
            { type: "Disallow", path: "/api/" },
            { type: "Disallow", path: "/private/" },
            { type: "Allow", path: "/" }
          ]
        }
      ],
      sitemaps: ["https://example.com/sitemap.xml"]
    },
    "block-ai": {
      labelKey: "presetBlockAiName",
      groups: [
        {
          userAgent: "*",
          crawlDelay: "",
          rules: [
            { type: "Disallow", path: "/admin/" },
            { type: "Allow", path: "/" }
          ]
        },
        {
          userAgent: "GPTBot",
          crawlDelay: "",
          rules: [{ type: "Disallow", path: "/" }]
        },
        {
          userAgent: "ChatGPT-User",
          crawlDelay: "",
          rules: [{ type: "Disallow", path: "/" }]
        },
        {
          userAgent: "ClaudeBot",
          crawlDelay: "",
          rules: [{ type: "Disallow", path: "/" }]
        },
        {
          userAgent: "CCBot",
          crawlDelay: "",
          rules: [{ type: "Disallow", path: "/" }]
        },
        {
          userAgent: "Google-Extended",
          crawlDelay: "",
          rules: [{ type: "Disallow", path: "/" }]
        },
        {
          userAgent: "Bytespider",
          crawlDelay: "",
          rules: [{ type: "Disallow", path: "/" }]
        }
      ],
      sitemaps: ["https://example.com/sitemap.xml"]
    }
  };

  const state = {
    activePreset: "blog-admin",
    includeComment: true,
    groups: [],
    sitemaps: []
  };

  // DOM Elements
  const groupsContainer = document.getElementById("groups-container");
  const sitemapsContainer = document.getElementById("sitemaps-container");
  const groupCountBadge = document.getElementById("group-count-badge");
  const sitemapCountBadge = document.getElementById("sitemap-count-badge");
  const codePreview = document.getElementById("code-preview");
  const previewMeta = document.getElementById("preview-meta");
  const validationPanel = document.getElementById("validation-panel");
  const optIncludeComment = document.getElementById("opt-include-comment");
  const btnAddGroup = document.getElementById("btn-add-group");
  const btnAddSitemap = document.getElementById("btn-add-sitemap");
  const btnReset = document.getElementById("btn-reset");
  const btnDownload = document.getElementById("btn-download");
  const btnCopy = document.getElementById("btn-copy");
  const btnClearAll = document.getElementById("btn-clear-all");
  const presetBtns = document.querySelectorAll(".preset-btn");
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
    }, 2400);
  }

  function escapeHtml(str) {
    return String(str)
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;")
      .replace(/'/g, "&#39;");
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

    langBtns.forEach(function (btn) {
      const active = btn.dataset.lang === currentLang;
      btn.classList.toggle("active", active);
      btn.setAttribute("aria-pressed", String(active));
    });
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

  function clonePreset(presetKey) {
    const preset = PRESETS[presetKey];
    if (!preset) return;
    state.activePreset = presetKey;
    state.groups = preset.groups.map(function (g) {
      return {
        id: uid(),
        userAgent: g.userAgent,
        crawlDelay: g.crawlDelay || "",
        rules: g.rules.map(function (r) {
          return { id: uid(), type: r.type, path: r.path };
        })
      };
    });
    state.sitemaps = preset.sitemaps.map(function (url) {
      return { id: uid(), url: url };
    });
    syncPresetButtons();
    renderAll();
  }

  function syncPresetButtons() {
    presetBtns.forEach(function (btn) {
      btn.classList.toggle("active", btn.dataset.preset === state.activePreset);
    });
  }

  function clearActivePreset() {
    if (state.activePreset !== null) {
      state.activePreset = null;
      syncPresetButtons();
    }
  }

  function generateRobotsText() {
    const lines = [];

    if (state.includeComment) {
      lines.push(t("commentLine1"));
      lines.push(t("commentLine2"));
      lines.push("");
    }

    state.groups.forEach(function (group, idx) {
      const ua = (group.userAgent || "").trim();
      lines.push("User-agent: " + (ua || "*"));

      if (group.rules.length === 0) {
        lines.push("Disallow:");
      } else {
        group.rules.forEach(function (rule) {
          const directive = rule.type === "Allow" ? "Allow" : "Disallow";
          const path = (rule.path || "").trim();
          lines.push(path ? directive + ": " + path : directive + ":");
        });
      }

      const delay = String(group.crawlDelay || "").trim();
      if (delay !== "") {
        lines.push("Crawl-delay: " + delay);
      }

      if (idx < state.groups.length - 1) {
        lines.push("");
      }
    });

    const validSitemaps = state.sitemaps
      .map(function (s) {
        return (s.url || "").trim();
      })
      .filter(Boolean);

    if (validSitemaps.length > 0) {
      if (lines.length > 0 && lines[lines.length - 1] !== "") {
        lines.push("");
      }
      validSitemaps.forEach(function (url) {
        lines.push("Sitemap: " + url);
      });
    }

    while (lines.length > 0 && lines[lines.length - 1] === "") {
      lines.pop();
    }

    return lines.join("\n");
  }

  function isValidHttpUrl(str) {
    try {
      const u = new URL(str);
      return u.protocol === "http:" || u.protocol === "https:";
    } catch (e) {
      return false;
    }
  }

  function validateState() {
    const issues = [];

    if (state.groups.length === 0 && state.sitemaps.every(function (s) { return !s.url.trim(); })) {
      issues.push({
        level: "warn",
        text: t("valEmpty")
      });
      return issues;
    }

    const seenAgents = new Set();
    let hasCrawlDelay = false;

    state.groups.forEach(function (g, index) {
      const groupLabel = t("groupLabel")(index + 1);
      const ua = (g.userAgent || "").trim();

      if (!ua) {
        issues.push({
          level: "error",
          text: t("valEmptyUa")(groupLabel)
        });
      } else {
        const lowerUa = ua.toLowerCase();
        if (seenAgents.has(lowerUa)) {
          issues.push({
            level: "warn",
            text: t("valDupUa")(ua)
          });
        }
        seenAgents.add(lowerUa);
      }

      if (/\s/.test(ua)) {
        issues.push({
          level: "error",
          text: t("valSpaceUa")(groupLabel, ua)
        });
      }

      const allowSet = new Set();
      const disallowSet = new Set();

      g.rules.forEach(function (r) {
        const path = (r.path || "").trim();
        if (path && !path.startsWith("/") && !path.startsWith("*")) {
          issues.push({
            level: "warn",
            text: t("valPathSlash")(groupLabel, path)
          });
        }
        if (/\s/.test(path)) {
          issues.push({
            level: "error",
            text: t("valPathSpace")(groupLabel, path)
          });
        }
        if (r.type === "Allow" && path) allowSet.add(path);
        if (r.type === "Disallow" && path) disallowSet.add(path);

        if (ua === "*" && r.type === "Disallow" && path === "/") {
          issues.push({
            level: "warn",
            text: t("valBlockAll")
          });
        }
      });

      allowSet.forEach(function (p) {
        if (disallowSet.has(p)) {
          issues.push({
            level: "warn",
            text: t("valConflict")(groupLabel, p)
          });
        }
      });

      const delay = String(g.crawlDelay || "").trim();
      if (delay !== "") {
        hasCrawlDelay = true;
        const num = Number(delay);
        if (!Number.isFinite(num) || num < 0) {
          issues.push({
            level: "error",
            text: t("valInvalidDelay")(groupLabel, delay)
          });
        }
      }
    });

    if (hasCrawlDelay) {
      issues.push({
        level: "warn",
        text: t("valDelayNote")
      });
    }

    state.sitemaps.forEach(function (s, idx) {
      const url = (s.url || "").trim();
      if (!url) return;
      if (!isValidHttpUrl(url)) {
        issues.push({
          level: "error",
          text: t("valInvalidSitemap")(idx + 1, url)
        });
      }
    });

    return issues;
  }

  function highlightLine(line) {
    if (line === "") return "";
    if (line.startsWith("#")) {
      return '<span class="tok-comment">' + escapeHtml(line) + "</span>";
    }
    const colonIdx = line.indexOf(":");
    if (colonIdx === -1) {
      return '<span class="tok-val">' + escapeHtml(line) + "</span>";
    }
    const key = line.slice(0, colonIdx);
    const val = line.slice(colonIdx + 1);
    let cls = "tok-val";
    const lowerKey = key.toLowerCase();
    if (lowerKey === "user-agent") cls = "tok-ua";
    else if (lowerKey === "allow") cls = "tok-allow";
    else if (lowerKey === "disallow") cls = "tok-disallow";
    else if (lowerKey === "crawl-delay") cls = "tok-delay";
    else if (lowerKey === "sitemap") cls = "tok-sitemap";

    return (
      '<span class="' + cls + '">' + escapeHtml(key) + "</span>" +
      '<span class="tok-sep">:</span>' +
      '<span class="tok-val">' + escapeHtml(val) + "</span>"
    );
  }

  function formatBytes(bytes) {
    if (bytes < 1024) return bytes + " B";
    return (bytes / 1024).toFixed(2) + " KB";
  }

  function renderPreview() {
    const text = generateRobotsText();
    const byteLen = new TextEncoder().encode(text).length;

    if (!text) {
      codePreview.innerHTML = '<div class="code-empty">' + escapeHtml(t("emptyPreview")) + "</div>";
      previewMeta.textContent = t("previewMeta")(0, "0 B");
      btnDownload.disabled = true;
      btnCopy.disabled = true;
    } else {
      const lines = text.split("\n");
      const html = lines
        .map(function (line, idx) {
          return (
            '<div class="code-line">' +
            '<span class="line-num">' + (idx + 1) + "</span>" +
            '<span class="line-content">' + highlightLine(line) + "</span>" +
            "</div>"
          );
        })
        .join("");
      codePreview.innerHTML = html;
      previewMeta.textContent = t("previewMeta")(lines.length, formatBytes(byteLen));
      btnDownload.disabled = false;
      btnCopy.disabled = false;
    }

    renderValidation();
  }

  function renderValidation() {
    const issues = validateState();
    if (issues.length === 0) {
      validationPanel.innerHTML =
        '<div class="val-item val-ok">' +
        '<span class="val-dot" aria-hidden="true"></span>' +
        "<span>" + t("valOkHtml") + "</span>" +
        "</div>";
      return;
    }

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

  function renderGroups() {
    groupCountBadge.textContent = t("groupCount")(state.groups.length);

    if (state.groups.length === 0) {
      groupsContainer.innerHTML =
        '<div class="empty-mini">' + escapeHtml(t("emptyGroups")) + "</div>";
      return;
    }

    groupsContainer.innerHTML = state.groups
      .map(function (group, gIdx) {
        const chipsHtml = COMMON_AGENTS.map(function (agent) {
          const isActive = group.userAgent.trim() === agent ? " active" : "";
          return (
            '<button type="button" class="chip-btn' + isActive + '" data-action="pick-agent" data-group-id="' +
            group.id + '" data-agent="' + escapeHtml(agent) + '">' + escapeHtml(agent) + "</button>"
          );
        }).join("");

        const rulesHtml = group.rules.length
          ? group.rules
              .map(function (rule) {
                const isDisallow = rule.type !== "Allow";
                return (
                  '<div class="rule-row" data-rule-id="' + rule.id + '">' +
                  '<select class="select-input directive-select ' + (isDisallow ? "is-disallow" : "is-allow") +
                  '" data-action="rule-type" data-group-id="' + group.id + '" data-rule-id="' + rule.id + '" aria-label="' + escapeHtml(t("ruleTypeAria")) + '">' +
                  '<option value="Disallow"' + (isDisallow ? " selected" : "") + ">Disallow</option>" +
                  '<option value="Allow"' + (!isDisallow ? " selected" : "") + ">Allow</option>" +
                  "</select>" +
                  '<input type="text" class="text-input" data-action="rule-path" data-group-id="' +
                  group.id + '" data-rule-id="' + rule.id + '" value="' + escapeHtml(rule.path) +
                  '" placeholder="' + escapeHtml(t("rulePathPlaceholder")) + '" aria-label="' + escapeHtml(t("rulePathAria")) + '" spellcheck="false" />' +
                  '<button type="button" class="icon-btn danger" data-action="delete-rule" data-group-id="' +
                  group.id + '" data-rule-id="' + rule.id + '" title="' + escapeHtml(t("deleteRule")) + '" aria-label="' + escapeHtml(t("deleteRule")) + '">' +
                  '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
                  "</button>" +
                  "</div>"
                );
              })
              .join("")
          : '<div class="empty-mini">' + escapeHtml(t("emptyRules")) + "</div>";

        const quickPathsHtml = COMMON_PATHS.map(function (p) {
          return (
            '<button type="button" class="chip-btn" data-action="quick-path" data-group-id="' +
            group.id + '" data-path="' + escapeHtml(p) + '">+ ' + escapeHtml(p) + "</button>"
          );
        }).join("");

        return (
          '<div class="group-card" data-group-id="' + group.id + '">' +
          '<div class="group-header">' +
          '<span class="group-index">' + escapeHtml(t("groupLabel")(gIdx + 1)) + "</span>" +
          '<div class="group-actions">' +
          '<button type="button" class="icon-btn" data-action="move-up" data-group-id="' + group.id + '"' +
          (gIdx === 0 ? " disabled" : "") + ' title="' + escapeHtml(t("moveUp")) + '" aria-label="' + escapeHtml(t("moveUp")) + '">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="18 15 12 9 6 15"></polyline></svg>' +
          "</button>" +
          '<button type="button" class="icon-btn" data-action="move-down" data-group-id="' + group.id + '"' +
          (gIdx === state.groups.length - 1 ? " disabled" : "") + ' title="' + escapeHtml(t("moveDown")) + '" aria-label="' + escapeHtml(t("moveDown")) + '">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="6 9 12 15 18 9"></polyline></svg>' +
          "</button>" +
          '<button type="button" class="icon-btn" data-action="duplicate-group" data-group-id="' + group.id + '" title="' + escapeHtml(t("duplicateGroup")) + '" aria-label="' + escapeHtml(t("duplicateGroup")) + '">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><rect x="9" y="9" width="13" height="13" rx="2" ry="2"></rect><path d="M5 15H4a2 2 0 0 1-2-2V4a2 2 0 0 1 2-2h9a2 2 0 0 1 2 2v1"></path></svg>' +
          "</button>" +
          '<button type="button" class="icon-btn danger" data-action="delete-group" data-group-id="' + group.id + '" title="' + escapeHtml(t("deleteGroup")) + '" aria-label="' + escapeHtml(t("deleteGroup")) + '">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><polyline points="3 6 5 6 21 6"></polyline><path d="M19 6l-1 14a2 2 0 0 1-2 2H8a2 2 0 0 1-2-2L5 6"></path></svg>' +
          "</button>" +
          "</div>" +
          "</div>" +

          '<div class="field-row">' +
          '<div class="field-group">' +
          '<label class="field-label">' + escapeHtml(t("uaLabel")) + "</label>" +
          '<input type="text" class="text-input' + (!group.userAgent.trim() ? " is-invalid" : "") +
          '" data-action="group-ua" data-group-id="' + group.id + '" value="' + escapeHtml(group.userAgent) +
          '" placeholder="' + escapeHtml(t("uaPlaceholder")) + '" spellcheck="false" />' +
          "</div>" +
          '<div class="field-group">' +
          '<label class="field-label">' + escapeHtml(t("delayLabel")) + "</label>" +
          '<input type="number" min="0" step="1" class="text-input" data-action="group-delay" data-group-id="' +
          group.id + '" value="' + escapeHtml(group.crawlDelay) + '" placeholder="' + escapeHtml(t("delayPlaceholder")) + '" />' +
          "</div>" +
          "</div>" +

          '<div class="chip-row">' + chipsHtml + "</div>" +

          '<div class="rules-section">' +
          '<div class="rules-header">' +
          '<span class="field-label">' + escapeHtml(t("rulesLabel")) + "</span>" +
          '<button type="button" class="btn-link" data-action="add-rule" data-group-id="' + group.id + '">' + escapeHtml(t("addRule")) + "</button>" +
          "</div>" +
          rulesHtml +
          '<div class="quick-paths"><span class="quick-label">' + escapeHtml(t("quickBlock")) + "</span>" + quickPathsHtml + "</div>" +
          "</div>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderSitemaps() {
    const activeCount = state.sitemaps.filter(function (s) { return s.url.trim(); }).length;
    sitemapCountBadge.textContent = t("sitemapCount")(activeCount);

    if (state.sitemaps.length === 0) {
      sitemapsContainer.innerHTML =
        '<div class="empty-mini">' + escapeHtml(t("emptySitemaps")) + "</div>";
      return;
    }

    sitemapsContainer.innerHTML = state.sitemaps
      .map(function (s) {
        const trimmed = s.url.trim();
        const invalid = trimmed !== "" && !isValidHttpUrl(trimmed);
        return (
          '<div class="sitemap-row" data-sitemap-id="' + s.id + '">' +
          '<input type="url" class="text-input' + (invalid ? " is-invalid" : "") +
          '" data-action="sitemap-url" data-sitemap-id="' + s.id + '" value="' + escapeHtml(s.url) +
          '" placeholder="https://example.com/sitemap.xml" aria-label="' + escapeHtml(t("sitemapUrlAria")) + '" spellcheck="false" />' +
          '<button type="button" class="icon-btn danger" data-action="delete-sitemap" data-sitemap-id="' +
          s.id + '" title="' + escapeHtml(t("deleteSitemap")) + '" aria-label="' + escapeHtml(t("deleteSitemap")) + '">' +
          '<svg viewBox="0 0 24 24" width="15" height="15" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" stroke-linejoin="round"><line x1="18" y1="6" x2="6" y2="18"></line><line x1="6" y1="6" x2="18" y2="18"></line></svg>' +
          "</button>" +
          "</div>"
        );
      })
      .join("");
  }

  function renderAll() {
    renderGroups();
    renderSitemaps();
    renderPreview();
  }

  function findGroup(groupId) {
    return state.groups.find(function (g) { return g.id === groupId; });
  }

  // Language Toggle
  langBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      setLanguage(btn.dataset.lang, true);
    });
  });

  // Event Delegation: Groups
  groupsContainer.addEventListener("input", function (e) {
    const target = e.target;
    const action = target.dataset.action;
    if (!action) return;

    const group = findGroup(target.dataset.groupId);
    if (!group) return;

    clearActivePreset();

    if (action === "group-ua") {
      group.userAgent = target.value;
      target.classList.toggle("is-invalid", !target.value.trim());
      const card = target.closest(".group-card");
      if (card) {
        card.querySelectorAll('[data-action="pick-agent"]').forEach(function (chip) {
          chip.classList.toggle("active", chip.dataset.agent === target.value.trim());
        });
      }
      renderPreview();
    } else if (action === "group-delay") {
      group.crawlDelay = target.value;
      renderPreview();
    } else if (action === "rule-path") {
      const rule = group.rules.find(function (r) { return r.id === target.dataset.ruleId; });
      if (rule) {
        rule.path = target.value;
        renderPreview();
      }
    }
  });

  groupsContainer.addEventListener("change", function (e) {
    const target = e.target;
    if (target.dataset.action !== "rule-type") return;
    const group = findGroup(target.dataset.groupId);
    if (!group) return;
    const rule = group.rules.find(function (r) { return r.id === target.dataset.ruleId; });
    if (!rule) return;

    clearActivePreset();
    rule.type = target.value === "Allow" ? "Allow" : "Disallow";
    target.classList.toggle("is-disallow", rule.type === "Disallow");
    target.classList.toggle("is-allow", rule.type === "Allow");
    renderPreview();
  });

  groupsContainer.addEventListener("click", function (e) {
    const btn = e.target.closest("[data-action]");
    if (!btn) return;
    const action = btn.dataset.action;
    const groupId = btn.dataset.groupId;
    const gIdx = state.groups.findIndex(function (g) { return g.id === groupId; });
    if (gIdx === -1) return;
    const group = state.groups[gIdx];

    if (action === "pick-agent") {
      clearActivePreset();
      group.userAgent = btn.dataset.agent;
      renderGroups();
      renderPreview();
    } else if (action === "add-rule") {
      clearActivePreset();
      group.rules.push({ id: uid(), type: "Disallow", path: "/" });
      renderGroups();
      renderPreview();
    } else if (action === "quick-path") {
      clearActivePreset();
      const path = btn.dataset.path;
      const exists = group.rules.some(function (r) {
        return r.type === "Disallow" && r.path.trim() === path;
      });
      if (exists) {
        showToast(t("toastQuickPathExists")(path));
        return;
      }
      group.rules.push({ id: uid(), type: "Disallow", path: path });
      renderGroups();
      renderPreview();
    } else if (action === "delete-rule") {
      clearActivePreset();
      group.rules = group.rules.filter(function (r) { return r.id !== btn.dataset.ruleId; });
      renderGroups();
      renderPreview();
    } else if (action === "move-up" && gIdx > 0) {
      clearActivePreset();
      const tmp = state.groups[gIdx - 1];
      state.groups[gIdx - 1] = state.groups[gIdx];
      state.groups[gIdx] = tmp;
      renderGroups();
      renderPreview();
    } else if (action === "move-down" && gIdx < state.groups.length - 1) {
      clearActivePreset();
      const tmp = state.groups[gIdx + 1];
      state.groups[gIdx + 1] = state.groups[gIdx];
      state.groups[gIdx] = tmp;
      renderGroups();
      renderPreview();
    } else if (action === "duplicate-group") {
      clearActivePreset();
      const copy = {
        id: uid(),
        userAgent: group.userAgent,
        crawlDelay: group.crawlDelay,
        rules: group.rules.map(function (r) {
          return { id: uid(), type: r.type, path: r.path };
        })
      };
      state.groups.splice(gIdx + 1, 0, copy);
      renderGroups();
      renderPreview();
      showToast(t("toastDuplicated"));
    } else if (action === "delete-group") {
      clearActivePreset();
      state.groups.splice(gIdx, 1);
      renderGroups();
      renderPreview();
    }
  });

  // Event Delegation: Sitemaps
  sitemapsContainer.addEventListener("input", function (e) {
    const target = e.target;
    if (target.dataset.action !== "sitemap-url") return;
    const item = state.sitemaps.find(function (s) { return s.id === target.dataset.sitemapId; });
    if (!item) return;

    clearActivePreset();
    item.url = target.value;
    const trimmed = item.url.trim();
    target.classList.toggle("is-invalid", trimmed !== "" && !isValidHttpUrl(trimmed));
    const activeCount = state.sitemaps.filter(function (s) { return s.url.trim(); }).length;
    sitemapCountBadge.textContent = t("sitemapCount")(activeCount);
    renderPreview();
  });

  sitemapsContainer.addEventListener("click", function (e) {
    const btn = e.target.closest('[data-action="delete-sitemap"]');
    if (!btn) return;
    clearActivePreset();
    state.sitemaps = state.sitemaps.filter(function (s) { return s.id !== btn.dataset.sitemapId; });
    renderSitemaps();
    renderPreview();
  });

  // Top-level Controls
  presetBtns.forEach(function (btn) {
    btn.addEventListener("click", function () {
      const key = btn.dataset.preset;
      clonePreset(key);
      showToast(t("toastPresetApplied")(t(PRESETS[key].labelKey)));
    });
  });

  btnAddGroup.addEventListener("click", function () {
    clearActivePreset();
    state.groups.push({
      id: uid(),
      userAgent: "Googlebot",
      crawlDelay: "",
      rules: [{ type: "Disallow", path: "/private/", id: uid() }]
    });
    renderGroups();
    renderPreview();
  });

  btnAddSitemap.addEventListener("click", function () {
    clearActivePreset();
    state.sitemaps.push({ id: uid(), url: "" });
    renderSitemaps();
    renderPreview();
    const inputs = sitemapsContainer.querySelectorAll('input[data-action="sitemap-url"]');
    if (inputs.length > 0) {
      inputs[inputs.length - 1].focus();
    }
  });

  optIncludeComment.addEventListener("change", function () {
    state.includeComment = optIncludeComment.checked;
    renderPreview();
  });

  btnReset.addEventListener("click", function () {
    state.includeComment = true;
    optIncludeComment.checked = true;
    clonePreset("blog-admin");
    showToast(t("toastReset"));
  });

  btnClearAll.addEventListener("click", function () {
    clearActivePreset();
    state.groups = [];
    state.sitemaps = [];
    renderAll();
    showToast(t("toastCleared"));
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
    const text = generateRobotsText();
    if (!text) return;
    try {
      await copyText(text);
      showToast(t("toastCopied"));
    } catch (err) {
      showToast(t("toastCopyFail"));
    }
  });

  btnDownload.addEventListener("click", function () {
    const text = generateRobotsText();
    if (!text) return;
    const blob = new Blob([text + "\n"], { type: "text/plain;charset=utf-8" });
    const url = URL.createObjectURL(blob);
    const a = document.createElement("a");
    a.href = url;
    a.download = "robots.txt";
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
  clonePreset("blog-admin");
})();
