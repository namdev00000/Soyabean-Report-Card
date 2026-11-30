/* ==========================================================================
   Main Application Controller: Reactive Rendering & Farmer Record Tracking
   ========================================================================== */

(function (global) {
  "use strict";

  var store = global.AppStorage.loadStore();
  var activeView = "farmer";
  var checklistFilter = "all"; // all | pending | important
  var exportScope = "expense"; // expense | full
  var toastTimer = null;

  var NAV_ITEMS = [
    { id: "farmer", icon: "farmer", labelKey: "navFarmer", shortKey: "navFarmerShort" },
    { id: "checklist", icon: "checklist", labelKey: "navChecklist", shortKey: "navChecklistShort" },
    { id: "schedule", icon: "calendar", labelKey: "navSchedule", shortKey: "navScheduleShort" },
    { id: "expense", icon: "rupeeCard", labelKey: "navExpense", shortKey: "navExpenseShort" },
    { id: "risk", icon: "alertTriangle", labelKey: "navRisk", shortKey: "navRiskShort" }
  ];

  function activeRecord() {
    return global.AppStorage.getActiveRecord(store);
  }

  function persist(showSaveToast) {
    var rec = activeRecord();
    rec.updatedAt = new Date().toISOString();
    global.AppStorage.saveStore(store);
    updateSidebarSummary();
    if (showSaveToast) {
      showToast(global.AppI18n.t("toastSaved"));
    }
  }

  function showToast(msg) {
    var el = document.getElementById("toast");
    if (!el) return;
    el.textContent = msg;
    el.hidden = false;
    clearTimeout(toastTimer);
    toastTimer = setTimeout(function () {
      el.hidden = true;
    }, 2400);
  }

  function esc(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function addDaysToISO(isoDate, days) {
    if (!isoDate) return "";
    var parts = isoDate.split("-");
    if (parts.length !== 3) return "";
    var d = new Date(Number(parts[0]), Number(parts[1]) - 1, Number(parts[2]));
    if (isNaN(d.getTime())) return "";
    d.setDate(d.getDate() + days);
    var yyyy = d.getFullYear();
    var mm = String(d.getMonth() + 1).padStart(2, "0");
    var dd = String(d.getDate()).padStart(2, "0");
    return yyyy + "-" + mm + "-" + dd;
  }

  function autoFillPlannedDates(rec, overwriteExisting) {
    if (!rec.farmer.sowingDate) return false;
    global.AppData.SCHEDULE_TASKS.forEach(function (t) {
      if (!rec.schedule[t.id]) rec.schedule[t.id] = {};
      if (overwriteExisting || !rec.schedule[t.id].plannedDate) {
        rec.schedule[t.id].plannedDate = addDaysToISO(rec.farmer.sowingDate, t.offsetDays);
      }
    });
    return true;
  }

  /* ------------------------------------------------------------------------
     Header, Theme, Language & Navigation Sync
     ------------------------------------------------------------------------ */
  function updateHeaderAndThemeUI(themeInfo) {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var info = themeInfo || global.AppTheme.applyTheme();

    document.getElementById("brand-icon-slot").innerHTML = icons.get("soybean", "icon-lg");
    var welcomeEmblem = document.getElementById("welcome-emblem-slot");
    if (welcomeEmblem) {
      welcomeEmblem.innerHTML = icons.get("soybean", "icon-lg");
    }
    var goWelcomeBtn = document.getElementById("go-welcome-btn");
    if (goWelcomeBtn) {
      goWelcomeBtn.title = i18n.t("homeBtnTooltip");
    }
    var welcomeFeatures = document.getElementById("welcome-features");
    if (welcomeFeatures) {
      welcomeFeatures.innerHTML = [
        { icon: "checklist", key: "welcomeFeature1" },
        { icon: "calendar", key: "welcomeFeature2" },
        { icon: "rupeeCard", key: "welcomeFeature3" },
        { icon: "alertTriangle", key: "welcomeFeature4" }
      ]
        .map(function (item) {
          return '<span class="welcome-pill">' + icons.get(item.icon) + "<span>" + esc(i18n.t(item.key)) + "</span></span>";
        })
        .join("");
    }

    var seasonsBtn = document.getElementById("open-seasons-btn");
    if (seasonsBtn) {
      seasonsBtn.innerHTML = icons.get("folder");
      seasonsBtn.title = i18n.t("manageRegistriesTooltip");
      seasonsBtn.setAttribute("aria-label", i18n.t("manageRegistriesTooltip"));
    }
    var backupBtn = document.getElementById("open-backup-btn");
    if (backupBtn) {
      backupBtn.innerHTML = icons.get("backup") + "<span>" + esc(i18n.t("backupBtnLabel")) + "</span>";
    }

    syncSidebarToggleUI();

    var themePairs = [
      ["theme-btn-system", "welcome-theme-system", "clockIst", "themeSystem"],
      ["theme-btn-light", "welcome-theme-light", "sun", "themeLight"],
      ["theme-btn-dark", "welcome-theme-dark", "moon", "themeDark"]
    ];
    themePairs.forEach(function (pair) {
      var html = icons.get(pair[2]) + "<span>" + i18n.t(pair[3]) + "</span>";
      var b1 = document.getElementById(pair[0]);
      var b2 = document.getElementById(pair[1]);
      if (b1) b1.innerHTML = html;
      if (b2) b2.innerHTML = html;
    });

    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-theme-btn") === info.pref);
    });

    var lang = i18n.getLang();
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.classList.toggle("active", btn.getAttribute("data-lang-btn") === lang);
    });

    document.querySelectorAll("[data-i18n]").forEach(function (el) {
      var key = el.getAttribute("data-i18n");
      el.textContent = i18n.t(key);
    });
  }

  function renderSeasonDropdown() {
    var sel = document.getElementById("season-select");
    if (!sel) return;
    sel.innerHTML = store.records
      .map(function (r) {
        var selected = r.id === store.activeRecordId ? " selected" : "";
        return '<option value="' + esc(r.id) + '"' + selected + ">" + esc(r.seasonTitle) + "</option>";
      })
      .join("");
  }

  function renderNavigation() {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;

    var sidebarNav = document.getElementById("sidebar-nav");
    var bottomNav = document.getElementById("bottom-nav");

    sidebarNav.innerHTML = NAV_ITEMS.map(function (item) {
      var cls = "nav-item" + (activeView === item.id ? " active" : "");
      var lbl = i18n.t(item.labelKey);
      return (
        '<button type="button" class="' + cls + '" data-nav-target="' + item.id + '" title="' + esc(lbl) + '">' +
        icons.get(item.icon) +
        "<span>" + esc(lbl) + "</span>" +
        "</button>"
      );
    }).join("");

    bottomNav.innerHTML = NAV_ITEMS.map(function (item) {
      var cls = "bottom-nav-btn" + (activeView === item.id ? " active" : "");
      return (
        '<button type="button" class="' + cls + '" data-nav-target="' + item.id + '">' +
        icons.get(item.icon) +
        "<span>" + esc(i18n.t(item.shortKey)) + "</span>" +
        "</button>"
      );
    }).join("");
  }

  function updateSidebarSummary() {
    var rec = activeRecord();
    var totalItems = 0;
    var doneItems = 0;
    global.AppData.CHECKLIST_STAGES.forEach(function (st) {
      st.items.forEach(function (it) {
        totalItems++;
        if (rec.checklist[it.id]) doneItems++;
      });
    });

    var totals = global.AppExport.computeTotals(rec);
    document.getElementById("sidebar-checklist-stat").textContent = doneItems + " / " + totalItems;
    document.getElementById("sidebar-expense-a").textContent = global.AppExport.formatINR(totals.totalA);
    document.getElementById("sidebar-benefit-b").textContent = global.AppExport.formatINR(totals.totalB);
    var sidebarNet = document.getElementById("sidebar-net-expense");
    sidebarNet.textContent = global.AppExport.formatSignedINR(totals.net);
    sidebarNet.className = "summary-metric__val " + (totals.net >= 0 ? "text-success" : "text-danger");
  }

  function switchView(viewId) {
    activeView = viewId;
    document.querySelectorAll(".view-panel").forEach(function (panel) {
      panel.classList.toggle("active", panel.getAttribute("data-view") === viewId);
    });
    renderNavigation();
    renderActiveView();
    window.scrollTo({ top: 0, behavior: "smooth" });
  }

  /* ------------------------------------------------------------------------
     Module 1: Farmer & Farm Details
     ------------------------------------------------------------------------ */
  function renderFarmerView() {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var rec = activeRecord();
    var f = rec.farmer;
    var panel = document.getElementById("view-farmer");

    panel.innerHTML =
      '<div class="report-banner">' +
      '<div class="report-banner__top"><div>' +
      '<h2 class="report-banner__title">' + esc(i18n.t("farmerBannerTitle")) + "</h2>" +
      '<p class="report-banner__sub">' + esc(i18n.t("farmerBannerSub")) + "</p>" +
      "</div>" + icons.get("soybean", "icon-lg") + "</div>" +
      '<div class="report-banner__icons">' +
      '<span class="banner-icon-chip">' + icons.get("tractor") + "</span>" +
      '<span class="banner-icon-chip">' + icons.get("sprayer") + "</span>" +
      '<span class="banner-icon-chip">' + icons.get("fertilizer") + "</span>" +
      '<span class="banner-icon-chip">' + icons.get("wheat") + "</span>" +
      '<span class="banner-icon-chip">' + icons.get("rupeeHand") + "</span>" +
      "</div>" +
      "</div>" +
      '<div class="intro-callout">' + icons.get("bulb", "icon-lg") + "<div>" + esc(i18n.t("farmerIntro")) + "</div></div>" +
      '<div class="card">' +
      '<div class="card__header"><h3 class="card__title">' + icons.get("farmer") + esc(i18n.t("farmerCardTitle")) + "</h3></div>" +
      '<div class="form-grid">' +
      fieldInput("seasonTitle", i18n.t("labelSeasonTitle"), rec.seasonTitle, "text", "", "") +
      fieldInput("cropYear", i18n.t("labelCropYear"), f.cropYear, "text", i18n.t("phCropYear"), "") +
      fieldInput("name", i18n.t("labelFarmerName"), f.name, "text", i18n.t("phFarmerName"), "") +
      fieldInput("mobile", i18n.t("labelMobile"), f.mobile, "tel", i18n.t("phMobile"), "") +
      '<div class="field"><label class="field__label" for="f-sowingDate">' + icons.get("calendar") + esc(i18n.t("labelSowingDate")) + "</label>" +
      '<input id="f-sowingDate" class="field__input" type="date" data-farmer-field="sowingDate" value="' + esc(f.sowingDate) + '">' +
      '<span class="field__hint">' + esc(i18n.t("hintSowingDate")) + "</span></div>" +
      fieldInput("village", i18n.t("labelVillage"), f.village, "text", "", "") +
      fieldInput("post", i18n.t("labelPost"), f.post, "text", "", "") +
      fieldInput("taluka", i18n.t("labelTaluka"), f.taluka, "text", "", "") +
      fieldInput("district", i18n.t("labelDistrict"), f.district, "text", "", "") +
      '<div class="field full-span"><label class="field__label" for="f-farmAddress">' + esc(i18n.t("labelFarmAddress")) + "</label>" +
      '<textarea id="f-farmAddress" class="field__textarea" data-farmer-field="farmAddress" placeholder="' + esc(i18n.t("phFarmAddress")) + '">' + esc(f.farmAddress) + "</textarea></div>" +
      "</div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;margin-top:16px;">' +
      '<button type="button" class="btn btn-primary" data-nav-target="checklist">' + esc(i18n.t("quickJumpChecklist")) + "</button>" +
      '<button type="button" class="btn" data-nav-target="expense">' + esc(i18n.t("quickJumpExpense")) + "</button>" +
      "</div>" +
      "</div>";
  }

  function fieldInput(key, label, val, type, ph, extraCls) {
    return (
      '<div class="field ' + extraCls + '">' +
      '<label class="field__label" for="f-' + key + '">' + esc(label) + "</label>" +
      '<input id="f-' + key + '" class="field__input" type="' + type + '" data-farmer-field="' + key + '" value="' + esc(val) + '" placeholder="' + esc(ph) + '">' +
      "</div>"
    );
  }

  /* ------------------------------------------------------------------------
     Module 2: Management Checklist
     ------------------------------------------------------------------------ */
  function renderChecklistView() {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var rec = activeRecord();
    var panel = document.getElementById("view-checklist");

    var total = 0;
    var done = 0;
    var impTotal = 0;
    var impDone = 0;

    global.AppData.CHECKLIST_STAGES.forEach(function (st) {
      st.items.forEach(function (it) {
        total++;
        if (rec.checklist[it.id]) done++;
        if (it.important) {
          impTotal++;
          if (rec.checklist[it.id]) impDone++;
        }
      });
    });

    var pct = total ? Math.round((done / total) * 100) : 0;

    var stagesHtml = global.AppData.CHECKLIST_STAGES.map(function (st) {
      var stageDone = st.items.filter(function (it) { return rec.checklist[it.id]; }).length;
      var filtered = st.items.filter(function (it) {
        if (checklistFilter === "pending") return !rec.checklist[it.id];
        if (checklistFilter === "important") return it.important;
        return true;
      });
      if (filtered.length === 0) return "";

      var itemsHtml = filtered
        .map(function (it) {
          var isDone = Boolean(rec.checklist[it.id]);
          var badge = it.important
            ? '<span class="star-badge">⭐ ' + esc(i18n.t("importantBadge")) + "</span>"
            : "";
          return (
            '<label class="check-item' + (isDone ? " checked" : "") + '">' +
            '<input type="checkbox" data-check-id="' + it.id + '"' + (isDone ? " checked" : "") + ">" +
            '<div class="check-item__body">' +
            '<div class="check-item__title">' + esc(i18n.pick(it.title)) + badge + "</div>" +
            '<p class="check-item__desc">' + esc(i18n.pick(it.desc)) + "</p>" +
            "</div></label>"
          );
        })
        .join("");

      return (
        '<div class="card">' +
        '<div class="card__header"><h3 class="card__title">' + esc(i18n.pick(st.title)) + "</h3>" +
        '<span class="save-badge">' + stageDone + " / " + st.items.length + "</span></div>" +
        '<div class="progress-track"><div class="progress-fill" style="width:' + Math.round((stageDone / st.items.length) * 100) + '%"></div></div>' +
        itemsHtml +
        "</div>"
      );
    }).join("");

    panel.innerHTML =
      '<div class="report-banner"><div class="report-banner__top"><div>' +
      '<h2 class="report-banner__title">' + esc(i18n.t("checklistBannerTitle")) + "</h2>" +
      '<p class="report-banner__sub">' + esc(i18n.t("checklistBannerSub")) + "</p>" +
      "</div>" + icons.get("checklist", "icon-lg") + "</div></div>" +
      '<div class="intro-callout">' + icons.get("star", "icon-lg") + "<div>" + esc(i18n.t("checklistIntro")) + "</div></div>" +
      '<div class="stats-row">' +
      '<div class="stat-card"><span class="stat-card__label">' + esc(i18n.t("statTotalDone")) + '</span><strong class="stat-card__value">' + done + " / " + total + "</strong></div>" +
      '<div class="stat-card"><span class="stat-card__label">' + esc(i18n.t("statImportantDone")) + '</span><strong class="stat-card__value">' + impDone + " / " + impTotal + "</strong></div>" +
      '<div class="stat-card stat-card--accent"><span class="stat-card__label">' + esc(i18n.t("statCompletion")) + '</span><strong class="stat-card__value">' + pct + "%</strong></div>" +
      "</div>" +
      '<div class="filter-bar"><div class="filter-chips">' +
      '<button type="button" class="chip' + (checklistFilter === "all" ? " active" : "") + '" data-check-filter="all">' + esc(i18n.t("filterAll")) + "</button>" +
      '<button type="button" class="chip' + (checklistFilter === "pending" ? " active" : "") + '" data-check-filter="pending">' + esc(i18n.t("filterPending")) + "</button>" +
      '<button type="button" class="chip' + (checklistFilter === "important" ? " active" : "") + '" data-check-filter="important">' + esc(i18n.t("filterImportant")) + "</button>" +
      "</div></div>" +
      '<div class="checklist-grid">' + stagesHtml + "</div>";
  }

  /* ------------------------------------------------------------------------
     Module 3: Schedule & Action Log
     ------------------------------------------------------------------------ */
  function renderScheduleView() {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var rec = activeRecord();
    var panel = document.getElementById("view-schedule");

    var rowsHtml = global.AppData.SCHEDULE_TASKS.map(function (task) {
      var ent = rec.schedule[task.id] || {};
      return (
        "<tr>" +
        '<td class="col-sr">' + task.sr + "</td>" +
        "<td><strong>" + esc(i18n.pick(task.task)) + '</strong><div class="field__hint">' + esc(i18n.pick(task.purpose)) + "</div></td>" +
        "<td>" + esc(i18n.pick(task.duration)) + "</td>" +
        '<td><input type="date" class="field__input" data-sch-id="' + task.id + '" data-sch-field="plannedDate" value="' + esc(ent.plannedDate || "") + '"></td>' +
        '<td><input type="date" class="field__input" data-sch-id="' + task.id + '" data-sch-field="actionDate" value="' + esc(ent.actionDate || "") + '"></td>' +
        '<td style="text-align:center;"><label style="display:inline-flex;align-items:center;gap:6px;cursor:pointer;font-weight:600;">' +
        '<input type="checkbox" style="width:18px;height:18px;accent-color:var(--accent);" data-sch-done="' + task.id + '"' + (ent.done ? " checked" : "") + ">" +
        "<span>" + esc(ent.done ? i18n.t("doneLabel") : i18n.t("pendingLabel")) + "</span>" +
        "</label></td>" +
        "</tr>"
      );
    }).join("");

    panel.innerHTML =
      '<div class="report-banner"><div class="report-banner__top"><div>' +
      '<h2 class="report-banner__title">' + esc(i18n.t("scheduleBannerTitle")) + "</h2>" +
      '<p class="report-banner__sub">' + esc(i18n.t("scheduleBannerSub")) + "</p>" +
      "</div>" + icons.get("calendar", "icon-lg") + "</div></div>" +
      '<div class="export-toolbar">' +
      '<div style="display:flex;align-items:center;gap:10px;flex-wrap:wrap;flex:1;">' +
      '<span class="field__label">' + esc(i18n.t("sowingDateNeeded")) + "</span>" +
      '<input type="date" id="schedule-sowing-date" class="field__input" style="width:auto;min-height:38px;" value="' + esc(rec.farmer.sowingDate || "") + '">' +
      "</div>" +
      '<button type="button" class="btn btn-primary" id="auto-fill-schedule-btn">' + icons.get("calendar") + esc(i18n.t("btnAutoFillDates")) + "</button>" +
      "</div>" +
      '<div class="table-wrap"><table class="report-table schedule-table">' +
      "<thead><tr>" +
      '<th class="col-sr">' + esc(i18n.t("colSr")) + "</th>" +
      "<th>" + esc(i18n.t("colTask")) + "</th>" +
      "<th>" + esc(i18n.t("colDuration")) + "</th>" +
      "<th>" + esc(i18n.t("colPlannedDate")) + "</th>" +
      "<th>" + esc(i18n.t("colActionDate")) + "</th>" +
      "<th>" + esc(i18n.t("colDone")) + "</th>" +
      "</tr></thead><tbody>" + rowsHtml + "</tbody></table></div>";
  }

  /* ------------------------------------------------------------------------
     Module 4: Expense Report Card (Print, PDF, PNG)
     ------------------------------------------------------------------------ */
  function renderExpenseRow(id, srText, label, rec, isCustom, customType) {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var isNA = Boolean(rec.naFlags[id]);
    var val = rec.expenses[id] !== undefined ? rec.expenses[id] : "";

    var labelHtml = isCustom
      ? '<div style="display:flex;align-items:center;gap:8px;width:100%;">' +
        '<input type="text" class="field__input" style="min-height:36px;" data-custom-label="' + id + '" data-custom-type="' + customType + '" value="' + esc(label) + '" placeholder="' + esc(i18n.t("customItemPlaceholder")) + '">' +
        '<button type="button" class="icon-btn btn-danger" data-remove-custom="' + id + '" data-custom-type="' + customType + '" title="Remove">' + icons.get("trash") + "</button>" +
        "</div>"
      : esc(label);

    return (
      "<tr>" +
      '<td class="col-sr">' + esc(srText) + "</td>" +
      "<td>" + labelHtml + "</td>" +
      '<td class="col-amount"><div class="amount-cell">' +
      '<div class="rupee-box"><span class="rupee-prefix">₹</span>' +
      '<input type="number" min="0" step="any" inputmode="decimal" class="rupee-input" data-exp-id="' + id + '" value="' + (isNA ? "" : esc(val)) + '" placeholder="' + (isNA ? "—" : "0") + '"' + (isNA ? " disabled" : "") + ">" +
      "</div>" +
      '<button type="button" class="na-toggle' + (isNA ? " active" : "") + '" data-na-id="' + id + '">' + esc(i18n.t("naShort")) + "</button>" +
      "</div></td>" +
      "</tr>"
    );
  }

  function syncSidebarToggleUI() {
    var shell = document.querySelector(".app-shell");
    var btn = document.getElementById("sidebar-toggle-btn");
    var iconSlot = document.getElementById("sidebar-toggle-icon");
    if (!shell || !btn || !iconSlot) return;

    var collapsed = localStorage.getItem("soybean_sidebar_collapsed_v1") === "true";
    shell.setAttribute("data-sidebar-collapsed", collapsed ? "true" : "false");
    btn.setAttribute("aria-expanded", collapsed ? "false" : "true");

    var labelKey = collapsed ? "sidebarExpand" : "sidebarCollapse";
    var labelText = global.AppI18n.t(labelKey);
    btn.title = labelText;
    iconSlot.innerHTML = global.AppIcons.get(collapsed ? "panelOpen" : "panelClose");
    var lblEl = btn.querySelector(".sidebar-toggle-label");
    if (lblEl) lblEl.textContent = labelText;
  }

  function renderExpenseView() {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var rec = activeRecord();
    var panel = document.getElementById("view-expense");
    var totals = global.AppExport.computeTotals(rec);

    var srCounter = 1;

    var expRows = global.AppData.EXPENSE_ITEMS.map(function (it) {
      return renderExpenseRow(it.id, (srCounter++) + ".", i18n.pick(it.label), rec, false);
    }).join("");

    var customExpRows = (rec.customExpenses || []).map(function (c) {
      return renderExpenseRow(c.id, (srCounter++) + ".", c.label, rec, true, "expense");
    }).join("");

    var benRows = global.AppData.BENEFIT_ITEMS.map(function (it) {
      return renderExpenseRow(it.id, (srCounter++) + ".", i18n.pick(it.label), rec, false);
    }).join("");

    var prodSr = srCounter++;

    var customBenRows = (rec.customBenefits || []).map(function (c) {
      return renderExpenseRow(c.id, (srCounter++) + ".", c.label, rec, true, "benefit");
    }).join("");

    var prod = rec.production || { quintals: "", ratePerQuintal: "" };
    var prodNA = Boolean(rec.naFlags.production);
    var prodValText = prodNA
      ? i18n.t("naFull")
      : (prod.quintals || prod.ratePerQuintal ? global.AppExport.formatINR(totals.cropSaleValue) : "₹0");

    var productionRowHtml =
      "<tr>" +
      '<td class="col-sr">' + prodSr + ".</td>" +
      '<td class="prod-cell">' +
      "<strong>" + esc(i18n.t("rowProductionTitle")) + "</strong>" +
      '<div class="production-inputs">' +
      '<div class="prod-mini-field">' +
      '<label for="prod-quintals">' + esc(i18n.t("labelQuintals")) + "</label>" +
      '<input id="prod-quintals" type="number" min="0" step="0.01" inputmode="decimal" class="field__input" data-prod-field="quintals" value="' + (prodNA ? "" : esc(prod.quintals)) + '" placeholder="0"' + (prodNA ? " disabled" : "") + ">" +
      "</div>" +
      '<span class="prod-mul-sign">×</span>' +
      '<div class="prod-mini-field">' +
      '<label for="prod-rate">' + esc(i18n.t("labelRatePerQuintal")) + "</label>" +
      '<input id="prod-rate" type="number" min="0" step="any" inputmode="decimal" class="field__input" data-prod-field="ratePerQuintal" value="' + (prodNA ? "" : esc(prod.ratePerQuintal)) + '" placeholder="0"' + (prodNA ? " disabled" : "") + ">" +
      "</div>" +
      "</div>" +
      "</td>" +
      '<td class="col-amount"><div class="amount-cell">' +
      '<strong id="prod-sale-total" style="flex:1;font-variant-numeric:tabular-nums;">' + esc(prodValText) + "</strong>" +
      '<button type="button" class="na-toggle' + (prodNA ? " active" : "") + '" data-na-id="production">' + esc(i18n.t("naShort")) + "</button>" +
      "</div></td>" +
      "</tr>";

    var netLabelSuffix = totals.net >= 0 ? i18n.t("profitBadge") : i18n.t("lossBadge");
    var netSummaryRowClass = totals.net >= 0 ? "summary-row summary-row--net" : "summary-row summary-row--loss";

    var receiptsHtml = global.AppData.RECEIPT_ITEMS.map(function (it) {
      var checked = Boolean(rec.receipts[it.id]);
      return (
        '<label class="check-item' + (checked ? " checked" : "") + '">' +
        '<input type="checkbox" data-receipt-id="' + it.id + '"' + (checked ? " checked" : "") + ">" +
        '<div class="check-item__body"><span class="check-item__title">' + esc(i18n.pick(it.label)) + "</span></div>" +
        "</label>"
      );
    }).join("");

    panel.innerHTML =
      '<div class="report-banner">' +
      '<div class="report-banner__top"><div>' +
      '<h2 class="report-banner__title">' + esc(i18n.t("expenseBannerTitle")) + "</h2>" +
      '<p class="report-banner__sub">' + esc(i18n.t("expenseBannerSub")) + "</p>" +
      "</div>" + icons.get("rupeeCard", "icon-lg") + "</div>" +
      '<div class="report-banner__icons">' +
      '<span class="banner-icon-chip">' + icons.get("wheat") + "</span>" +
      '<span class="banner-icon-chip">' + icons.get("sprayer") + "</span>" +
      '<span class="banner-icon-chip">' + icons.get("fertilizer") + "</span>" +
      '<span class="banner-icon-chip">' + icons.get("tractor") + "</span>" +
      '<span class="banner-icon-chip">' + icons.get("rupeeHand") + "</span>" +
      "</div></div>" +
      '<div class="export-toolbar">' +
      '<div style="display:flex;align-items:center;gap:8px;flex-wrap:wrap;">' +
      '<span class="field__label">' + esc(i18n.t("exportScopeLabel")) + "</span>" +
      '<select id="export-scope-select" class="control-select">' +
      '<option value="expense"' + (exportScope === "expense" ? " selected" : "") + ">" + esc(i18n.t("scopeExpense")) + "</option>" +
      '<option value="full"' + (exportScope === "full" ? " selected" : "") + ">" + esc(i18n.t("scopeFull")) + "</option>" +
      "</select></div>" +
      '<div class="export-actions">' +
      '<button type="button" class="btn" id="btn-print-report">' + icons.get("printer") + esc(i18n.t("btnPrint")) + "</button>" +
      '<button type="button" class="btn btn-primary" id="btn-pdf-report">' + icons.get("filePdf") + esc(i18n.t("btnDownloadPdf")) + "</button>" +
      '<button type="button" class="btn" id="btn-png-report">' + icons.get("imagePng") + esc(i18n.t("btnDownloadPng")) + "</button>" +
      "</div></div>" +
      '<div class="stats-row">' +
      '<div class="stat-card"><span class="stat-card__label">' + esc(i18n.t("totalExpenseA")) + '</span><strong class="stat-card__value" id="exp-stat-a">' + global.AppExport.formatINR(totals.totalA) + "</strong></div>" +
      '<div class="stat-card"><span class="stat-card__label">' + esc(i18n.t("totalBenefitB")) + '</span><strong class="stat-card__value text-success" id="exp-stat-b">' + global.AppExport.formatINR(totals.totalB) + "</strong></div>" +
      '<div class="stat-card ' + (totals.net >= 0 ? "stat-card--accent" : "") + '" id="exp-stat-net-card"><span class="stat-card__label">' + esc(i18n.t("netProfitLoss")) + '</span><strong class="stat-card__value ' + (totals.net >= 0 ? "text-success" : "text-danger") + '" id="exp-stat-net">' + global.AppExport.formatSignedINR(totals.net) + "</strong></div>" +
      "</div>" +
      '<div class="table-wrap"><table class="report-table expense-table">' +
      "<thead><tr>" +
      '<th class="col-sr">' + esc(i18n.t("colSr")) + "</th>" +
      "<th>" + esc(i18n.t("colExpenseItem")) + "</th>" +
      '<th class="col-amount">' + esc(i18n.t("colExpenseAmount")) + "</th>" +
      "</tr></thead><tbody>" +
      expRows + customExpRows +
      '<tr><td colspan="3" style="padding:10px 12px;"><button type="button" class="btn btn-sm" id="add-custom-expense-btn">' + icons.get("plus") + esc(i18n.t("addCustomExpense")) + "</button></td></tr>" +
      '<tr class="summary-row"><td class="col-sr">—</td><td>' + esc(i18n.t("rowTotalA")) + '</td><td class="col-amount" id="table-total-a">' + global.AppExport.formatINR(totals.totalA) + "</td></tr>" +
      benRows + productionRowHtml + customBenRows +
      '<tr><td colspan="3" style="padding:10px 12px;"><button type="button" class="btn btn-sm" id="add-custom-benefit-btn">' + icons.get("plus") + esc(i18n.t("addCustomBenefit")) + "</button></td></tr>" +
      '<tr class="summary-row"><td class="col-sr">—</td><td>' + esc(i18n.t("rowTotalB")) + '</td><td class="col-amount text-success" id="table-total-b">' + global.AppExport.formatINR(totals.totalB) + "</td></tr>" +
      '<tr class="' + netSummaryRowClass + '" id="table-net-row"><td class="col-sr">—</td><td>' + esc(i18n.t("rowNetProfitLoss")) + '</td><td class="col-amount" id="table-net-ab">' + global.AppExport.formatSignedINR(totals.net) + " (" + esc(netLabelSuffix) + ")</td></tr>" +
      "</tbody></table></div>" +
      '<div class="tip-box"><strong>' + esc(i18n.t("expenseTip")) + "</strong></div>" +
      '<div class="card" style="margin-top:18px;">' +
      '<div class="card__header"><h3 class="card__title">' + icons.get("checklist") + esc(i18n.t("receiptTitle")) + "</h3></div>" +
      '<p class="check-item__desc" style="margin-bottom:12px;">' + esc(i18n.t("receiptDesc")) + "</p>" +
      receiptsHtml +
      "</div>" +
      '<div class="card">' +
      '<div class="card__header"><h3 class="card__title">' + icons.get("bulb") + esc(i18n.t("notesTitle")) + "</h3></div>" +
      '<p class="check-item__desc" style="margin-bottom:10px;">' + esc(i18n.t("notesDesc")) + "</p>" +
      '<textarea id="season-notes-input" class="field__textarea" placeholder="' + esc(i18n.t("notesPlaceholder")) + '">' + esc(rec.notes || "") + "</textarea>" +
      "</div>";
  }

  function updateExpenseTotalsInPlace() {
    var rec = activeRecord();
    var i18n = global.AppI18n;
    var totals = global.AppExport.computeTotals(rec);
    var fmt = global.AppExport.formatINR;
    var fmtSigned = global.AppExport.formatSignedINR;
    var suffix = totals.net >= 0 ? i18n.t("profitBadge") : i18n.t("lossBadge");

    var prodEl = document.getElementById("prod-sale-total");
    if (prodEl) {
      prodEl.textContent = rec.naFlags.production ? i18n.t("naFull") : fmt(totals.cropSaleValue);
    }

    var map = {
      "exp-stat-a": fmt(totals.totalA),
      "exp-stat-b": fmt(totals.totalB),
      "exp-stat-net": fmtSigned(totals.net),
      "table-total-a": fmt(totals.totalA),
      "table-total-b": fmt(totals.totalB),
      "table-net-ab": fmtSigned(totals.net) + " (" + suffix + ")"
    };
    Object.keys(map).forEach(function (id) {
      var el = document.getElementById(id);
      if (el) el.textContent = map[id];
    });

    var netStat = document.getElementById("exp-stat-net");
    if (netStat) {
      netStat.className = "stat-card__value " + (totals.net >= 0 ? "text-success" : "text-danger");
    }
    var netCard = document.getElementById("exp-stat-net-card");
    if (netCard) {
      netCard.className = "stat-card " + (totals.net >= 0 ? "stat-card--accent" : "");
    }
    var netRow = document.getElementById("table-net-row");
    if (netRow) {
      netRow.className = totals.net >= 0 ? "summary-row summary-row--net" : "summary-row summary-row--loss";
    }
  }

  /* ------------------------------------------------------------------------
     Module 5: Situation-Based Risk & Immediate Action Guide
     ------------------------------------------------------------------------ */
  function renderRiskView() {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var rec = activeRecord();
    var panel = document.getElementById("view-risk");

    var cardsHtml = global.AppData.RISK_SCENARIOS.map(function (sc) {
      var tagsHtml = sc.symptoms
        .map(function (sym) { return '<span class="risk-tag">' + esc(i18n.pick(sym)) + "</span>"; })
        .join("");

      var actionsHtml = sc.actions
        .map(function (act) {
          var checked = Boolean(rec.riskChecks[act.id]);
          return (
            '<label class="check-item' + (checked ? " checked" : "") + '">' +
            '<input type="checkbox" data-risk-check="' + act.id + '"' + (checked ? " checked" : "") + ">" +
            '<div class="check-item__body"><span class="check-item__title">' + esc(i18n.pick(act.text)) + "</span></div>" +
            "</label>"
          );
        })
        .join("");

      return (
        '<article class="risk-card">' +
        '<div class="risk-card__header">' +
        '<div style="display:flex;align-items:center;gap:12px;">' +
        '<span class="risk-num">' + sc.num + "</span>" +
        '<div><h3 style="margin:0;font-size:1.02rem;">' + esc(i18n.pick(sc.title)) + "</h3>" +
        '<span class="field__hint">' + esc(i18n.pick(sc.subtitle)) + "</span></div>" +
        "</div>" + icons.get(sc.icon, "icon-lg") +
        "</div>" +
        '<div class="risk-card__body">' +
        '<div class="risk-tags">' + tagsHtml + "</div>" +
        '<div class="danger-callout"><strong>' + esc(i18n.t("possibleRiskLabel")) + "</strong> " + esc(i18n.pick(sc.risk)) + "</div>" +
        '<div><strong style="display:block;margin-bottom:8px;">' + esc(i18n.t("immediateActionLabel")) + "</strong>" + actionsHtml + "</div>" +
        "</div></article>"
      );
    }).join("");

    var opt1Active = rec.regionalLossCause === "drought";
    var opt2Active = rec.regionalLossCause === "harvest_rain";

    panel.innerHTML =
      '<div class="report-banner"><div class="report-banner__top"><div>' +
      '<h2 class="report-banner__title">' + esc(i18n.t("riskBannerTitle")) + "</h2>" +
      '<p class="report-banner__sub">' + esc(i18n.t("riskBannerSub")) + "</p>" +
      "</div>" + icons.get("alertTriangle", "icon-lg") + "</div></div>" +
      cardsHtml +
      '<div class="card">' +
      '<div class="card__header"><h3 class="card__title">' + icons.get("bulb") + esc(i18n.t("pollQuestion")) + "</h3></div>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      '<button type="button" class="btn' + (opt1Active ? " btn-primary" : "") + '" data-loss-cause="drought">' + icons.get("sun") + esc(i18n.t("pollOption1")) + "</button>" +
      '<button type="button" class="btn' + (opt2Active ? " btn-primary" : "") + '" data-loss-cause="harvest_rain">' + icons.get("cloudRain") + esc(i18n.t("pollOption2")) + "</button>" +
      "</div></div>";
  }

  function renderActiveView() {
    if (activeView === "farmer") renderFarmerView();
    else if (activeView === "checklist") renderChecklistView();
    else if (activeView === "schedule") renderScheduleView();
    else if (activeView === "expense") renderExpenseView();
    else if (activeView === "risk") renderRiskView();
  }

  /* ------------------------------------------------------------------------
     Crop Registry Manager, Data Backup, & Delete Confirmation Popups
     ------------------------------------------------------------------------ */
  var pendingDeleteId = null;

  function openSeasonModal() {
    var modal = document.getElementById("season-modal");
    renderSeasonModalBody();
    modal.hidden = false;
  }

  function closeSeasonModal() {
    document.getElementById("season-modal").hidden = true;
  }

  function openBackupModal() {
    var modal = document.getElementById("backup-modal");
    renderBackupModalBody();
    modal.hidden = false;
  }

  function closeBackupModal() {
    document.getElementById("backup-modal").hidden = true;
  }

  function openDeleteConfirmModal(recordId) {
    var rec = store.records.find(function (r) { return r.id === recordId; });
    if (!rec) return;
    pendingDeleteId = recordId;
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var body = document.getElementById("confirm-modal-body");
    body.innerHTML =
      '<p style="margin:0 0 18px;color:var(--text-secondary);">' +
      esc(i18n.t("confirmDeleteMsg", { name: rec.seasonTitle })) +
      "</p>" +
      '<div style="display:flex;justify-content:flex-end;gap:10px;flex-wrap:wrap;">' +
      '<button type="button" class="btn" id="cancel-delete-btn">' + esc(i18n.t("btnCancel")) + "</button>" +
      '<button type="button" class="btn btn-danger" id="confirm-delete-btn">' + icons.get("trash") + esc(i18n.t("btnConfirmDelete")) + "</button>" +
      "</div>";
    document.getElementById("confirm-modal").hidden = false;
  }

  function closeDeleteConfirmModal() {
    pendingDeleteId = null;
    document.getElementById("confirm-modal").hidden = true;
  }

  function renderSeasonModalBody() {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var body = document.getElementById("season-modal-body");

    var listHtml = store.records
      .map(function (r) {
        var isAct = r.id === store.activeRecordId;
        return (
          '<div class="season-list-item' + (isAct ? " active" : "") + '">' +
          '<div style="min-width:0;flex:1;cursor:pointer;" data-switch-season="' + r.id + '">' +
          "<strong>" + esc(r.seasonTitle) + "</strong>" +
          (isAct ? ' <span class="save-badge">' + esc(i18n.t("activeTag")) + "</span>" : "") +
          '<div class="field__hint">' + esc(r.farmer.name || "—") + " • " + esc(r.farmer.cropYear || "—") + "</div>" +
          "</div>" +
          '<div style="display:flex;gap:6px;">' +
          '<button type="button" class="btn btn-sm" data-dup-season="' + r.id + '">' + esc(i18n.t("btnDuplicate")) + "</button>" +
          (store.records.length > 1
            ? '<button type="button" class="btn btn-sm btn-danger" data-del-season="' + r.id + '" title="' + esc(i18n.t("btnDelete")) + '">' + icons.get("trash") + "</button>"
            : "") +
          "</div></div>"
        );
      })
      .join("");

    body.innerHTML =
      '<div class="field" style="margin-bottom:14px;">' +
      '<label class="field__label" for="new-season-name">' + esc(i18n.t("newSeasonNameLabel")) + "</label>" +
      '<div style="display:flex;gap:8px;flex-wrap:wrap;">' +
      '<input id="new-season-name" class="field__input" style="flex:1;min-width:180px;" type="text" placeholder="' + esc(i18n.t("newSeasonNamePh")) + '">' +
      '<button type="button" class="btn btn-primary" id="create-season-btn">' + icons.get("plus") + esc(i18n.t("btnAddSeason")) + "</button>" +
      "</div></div>" +
      "<div>" + listHtml + "</div>";
  }

  function renderBackupModalBody() {
    var i18n = global.AppI18n;
    var icons = global.AppIcons;
    var body = document.getElementById("backup-modal-body");
    body.innerHTML =
      '<p style="margin:0 0 16px;color:var(--text-secondary);font-size:0.92rem;">' +
      esc(i18n.t("backupModalDesc", { count: store.records.length })) +
      "</p>" +
      '<div style="display:flex;gap:10px;flex-wrap:wrap;">' +
      '<button type="button" class="btn btn-primary" id="export-json-btn">' + icons.get("download") + esc(i18n.t("btnExportJson")) + "</button>" +
      '<label class="btn" style="cursor:pointer;">' + icons.get("upload") + esc(i18n.t("btnImportJson")) +
      '<input type="file" id="import-json-input" accept=".json,application/json" hidden></label>' +
      "</div>";
  }

  /* ------------------------------------------------------------------------
     Event Delegation
     ------------------------------------------------------------------------ */
  function bindEvents() {
    // Welcome screen entry & return handlers
    var welcomeScreen = document.getElementById("welcome-screen");
    var appShell = document.getElementById("app-shell");
    var startBtn = document.getElementById("welcome-start-btn");
    var goWelcomeBtn = document.getElementById("go-welcome-btn");

    if (startBtn && welcomeScreen && appShell) {
      startBtn.addEventListener("click", function () {
        welcomeScreen.hidden = true;
        appShell.hidden = false;
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }

    if (goWelcomeBtn && welcomeScreen && appShell) {
      goWelcomeBtn.addEventListener("click", function () {
        appShell.hidden = true;
        welcomeScreen.hidden = false;
        window.scrollTo({ top: 0, behavior: "instant" });
      });
    }

    // Theme buttons
    document.querySelectorAll("[data-theme-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        var info = global.AppTheme.setPref(btn.getAttribute("data-theme-btn"));
        updateHeaderAndThemeUI(info);
      });
    });

    // Language buttons
    document.querySelectorAll("[data-lang-btn]").forEach(function (btn) {
      btn.addEventListener("click", function () {
        global.AppI18n.setLang(btn.getAttribute("data-lang-btn"));
        updateHeaderAndThemeUI();
        renderNavigation();
        renderActiveView();
      });
    });

    // Season dropdown
    document.getElementById("season-select").addEventListener("change", function (e) {
      store.activeRecordId = e.target.value;
      global.AppStorage.saveStore(store);
      updateSidebarSummary();
      renderActiveView();
    });

    // Sidebar smooth expand/collapse toggle
    var sidebarToggleBtn = document.getElementById("sidebar-toggle-btn");
    if (sidebarToggleBtn) {
      sidebarToggleBtn.addEventListener("click", function () {
        var cur = localStorage.getItem("soybean_sidebar_collapsed_v1") === "true";
        localStorage.setItem("soybean_sidebar_collapsed_v1", cur ? "false" : "true");
        syncSidebarToggleUI();
      });
    }

    // Modal controls (Registry Manager, Data Backup, & Delete Confirmation)
    document.getElementById("open-seasons-btn").addEventListener("click", openSeasonModal);
    document.getElementById("close-season-modal").addEventListener("click", closeSeasonModal);
    document.getElementById("season-modal").addEventListener("click", function (e) {
      if (e.target.id === "season-modal") closeSeasonModal();
    });

    document.getElementById("open-backup-btn").addEventListener("click", openBackupModal);
    document.getElementById("close-backup-modal").addEventListener("click", closeBackupModal);
    document.getElementById("backup-modal").addEventListener("click", function (e) {
      if (e.target.id === "backup-modal") closeBackupModal();
    });

    document.getElementById("close-confirm-modal").addEventListener("click", closeDeleteConfirmModal);
    document.getElementById("confirm-modal").addEventListener("click", function (e) {
      if (e.target.id === "confirm-modal") closeDeleteConfirmModal();
    });

    document.getElementById("season-modal-body").addEventListener("click", function (e) {
      var createBtn = e.target.closest("#create-season-btn");
      if (createBtn) {
        var inp = document.getElementById("new-season-name");
        var name = inp.value.trim() || "खरीप हंगाम • नवीन प्लॉट";
        global.AppStorage.addRecord(store, name);
        renderSeasonDropdown();
        updateSidebarSummary();
        renderSeasonModalBody();
        renderActiveView();
        showToast(global.AppI18n.t("toastSeasonAdded"));
        return;
      }

      var switchTarget = e.target.closest("[data-switch-season]");
      if (switchTarget) {
        store.activeRecordId = switchTarget.getAttribute("data-switch-season");
        global.AppStorage.saveStore(store);
        renderSeasonDropdown();
        updateSidebarSummary();
        renderActiveView();
        closeSeasonModal();
        return;
      }

      var dupBtn = e.target.closest("[data-dup-season]");
      if (dupBtn) {
        global.AppStorage.duplicateRecord(store, dupBtn.getAttribute("data-dup-season"));
        renderSeasonDropdown();
        updateSidebarSummary();
        renderSeasonModalBody();
        renderActiveView();
        showToast(global.AppI18n.t("toastSeasonAdded"));
        return;
      }

      var delBtn = e.target.closest("[data-del-season]");
      if (delBtn) {
        openDeleteConfirmModal(delBtn.getAttribute("data-del-season"));
      }
    });

    document.getElementById("confirm-modal-body").addEventListener("click", function (e) {
      if (e.target.closest("#cancel-delete-btn")) {
        closeDeleteConfirmModal();
        return;
      }
      if (e.target.closest("#confirm-delete-btn") && pendingDeleteId) {
        global.AppStorage.deleteRecord(store, pendingDeleteId);
        closeDeleteConfirmModal();
        renderSeasonDropdown();
        updateSidebarSummary();
        renderSeasonModalBody();
        renderActiveView();
        showToast(global.AppI18n.t("toastSeasonDeleted"));
      }
    });

    document.getElementById("backup-modal-body").addEventListener("click", function (e) {
      var expJsonBtn = e.target.closest("#export-json-btn");
      if (expJsonBtn) {
        var blob = new Blob([JSON.stringify(store, null, 2)], { type: "application/json" });
        var url = URL.createObjectURL(blob);
        var a = document.createElement("a");
        a.href = url;
        a.download = "soybean_crop_backup.json";
        a.click();
        URL.revokeObjectURL(url);
        showToast(global.AppI18n.t("toastBackupExported"));
      }
    });

    document.getElementById("backup-modal-body").addEventListener("change", function (e) {
      if (e.target.id === "import-json-input" && e.target.files[0]) {
        var reader = new FileReader();
        reader.onload = function (ev) {
          try {
            var parsed = JSON.parse(ev.target.result);
            if (parsed && Array.isArray(parsed.records) && parsed.records.length > 0) {
              parsed.records.forEach(function (r) {
                if (!r.production) r.production = { quintals: "", ratePerQuintal: "" };
              });
              store = parsed;
              global.AppStorage.saveStore(store);
              renderSeasonDropdown();
              updateSidebarSummary();
              renderBackupModalBody();
              renderActiveView();
              showToast(global.AppI18n.t("toastBackupImported"));
            } else {
              showToast(global.AppI18n.t("toastInvalidJson"));
            }
          } catch (_err) {
            showToast(global.AppI18n.t("toastInvalidJson"));
          }
        };
        reader.readAsText(e.target.files[0]);
      }
    });

    // Global nav delegation
    document.addEventListener("click", function (e) {
      var navBtn = e.target.closest("[data-nav-target]");
      if (navBtn) {
        switchView(navBtn.getAttribute("data-nav-target"));
      }
    });

    // Main content interactions (delegated)
    var main = document.getElementById("main-content");

    main.addEventListener("input", function (e) {
      var rec = activeRecord();

      var farmerField = e.target.getAttribute("data-farmer-field");
      if (farmerField) {
        if (farmerField === "seasonTitle") {
          rec.seasonTitle = e.target.value;
          renderSeasonDropdown();
        } else {
          rec.farmer[farmerField] = e.target.value;
          if (farmerField === "sowingDate" && e.target.value) {
            autoFillPlannedDates(rec, false);
          }
        }
        persist(false);
        return;
      }

      if (e.target.id === "schedule-sowing-date") {
        rec.farmer.sowingDate = e.target.value;
        if (e.target.value) {
          autoFillPlannedDates(rec, true);
          persist(false);
          renderScheduleView();
        } else {
          persist(false);
        }
        return;
      }

      var schId = e.target.getAttribute("data-sch-id");
      if (schId) {
        var schField = e.target.getAttribute("data-sch-field");
        if (!rec.schedule[schId]) rec.schedule[schId] = {};
        rec.schedule[schId][schField] = e.target.value;
        persist(false);
        return;
      }

      var expId = e.target.getAttribute("data-exp-id");
      if (expId) {
        rec.expenses[expId] = e.target.value;
        persist(false);
        updateExpenseTotalsInPlace();
        return;
      }

      var prodField = e.target.getAttribute("data-prod-field");
      if (prodField) {
        if (!rec.production) rec.production = { quintals: "", ratePerQuintal: "" };
        rec.production[prodField] = e.target.value;
        persist(false);
        updateExpenseTotalsInPlace();
        return;
      }

      var customLabelId = e.target.getAttribute("data-custom-label");
      if (customLabelId) {
        var list = e.target.getAttribute("data-custom-type") === "benefit" ? rec.customBenefits : rec.customExpenses;
        var found = list.find(function (c) { return c.id === customLabelId; });
        if (found) found.label = e.target.value;
        persist(false);
        return;
      }

      if (e.target.id === "season-notes-input") {
        rec.notes = e.target.value;
        persist(false);
      }
    });

    main.addEventListener("change", function (e) {
      var rec = activeRecord();

      var checkId = e.target.getAttribute("data-check-id");
      if (checkId) {
        rec.checklist[checkId] = e.target.checked;
        persist(true);
        renderChecklistView();
        return;
      }

      var schDone = e.target.getAttribute("data-sch-done");
      if (schDone) {
        if (!rec.schedule[schDone]) rec.schedule[schDone] = {};
        rec.schedule[schDone].done = e.target.checked;
        persist(true);
        renderScheduleView();
        return;
      }

      var receiptId = e.target.getAttribute("data-receipt-id");
      if (receiptId) {
        rec.receipts[receiptId] = e.target.checked;
        persist(true);
        renderExpenseView();
        return;
      }

      var riskCheck = e.target.getAttribute("data-risk-check");
      if (riskCheck) {
        rec.riskChecks[riskCheck] = e.target.checked;
        persist(true);
        renderRiskView();
        return;
      }

      if (e.target.id === "export-scope-select") {
        exportScope = e.target.value;
      }
    });

    main.addEventListener("click", function (e) {
      var rec = activeRecord();

      var filterBtn = e.target.closest("[data-check-filter]");
      if (filterBtn) {
        checklistFilter = filterBtn.getAttribute("data-check-filter");
        renderChecklistView();
        return;
      }

      if (e.target.closest("#auto-fill-schedule-btn")) {
        if (autoFillPlannedDates(rec, true)) {
          persist(false);
          renderScheduleView();
          showToast(global.AppI18n.t("toastDatesUpdated"));
        } else {
          document.getElementById("schedule-sowing-date").focus();
        }
        return;
      }

      var naBtn = e.target.closest("[data-na-id]");
      if (naBtn) {
        var id = naBtn.getAttribute("data-na-id");
        rec.naFlags[id] = !rec.naFlags[id];
        persist(true);
        renderExpenseView();
        return;
      }

      if (e.target.closest("#add-custom-expense-btn")) {
        rec.customExpenses = rec.customExpenses || [];
        rec.customExpenses.push({ id: global.AppStorage.generateId("cexp"), label: "" });
        persist(false);
        renderExpenseView();
        return;
      }

      if (e.target.closest("#add-custom-benefit-btn")) {
        rec.customBenefits = rec.customBenefits || [];
        rec.customBenefits.push({ id: global.AppStorage.generateId("cben"), label: "" });
        persist(false);
        renderExpenseView();
        return;
      }

      var remBtn = e.target.closest("[data-remove-custom]");
      if (remBtn) {
        var cid = remBtn.getAttribute("data-remove-custom");
        var ctype = remBtn.getAttribute("data-custom-type");
        if (ctype === "benefit") {
          rec.customBenefits = (rec.customBenefits || []).filter(function (c) { return c.id !== cid; });
        } else {
          rec.customExpenses = (rec.customExpenses || []).filter(function (c) { return c.id !== cid; });
        }
        delete rec.expenses[cid];
        delete rec.naFlags[cid];
        persist(true);
        renderExpenseView();
        return;
      }

      var lossBtn = e.target.closest("[data-loss-cause]");
      if (lossBtn) {
        rec.regionalLossCause = lossBtn.getAttribute("data-loss-cause");
        persist(true);
        renderRiskView();
        return;
      }

      if (e.target.closest("#btn-print-report")) {
        global.AppExport.printReport(rec, exportScope);
        return;
      }

      if (e.target.closest("#btn-pdf-report")) {
        global.AppExport.downloadPDF(rec, exportScope);
        showToast(global.AppI18n.t("toastPdfReady"));
        return;
      }

      if (e.target.closest("#btn-png-report")) {
        global.AppExport.downloadPNG(rec, exportScope);
        showToast(global.AppI18n.t("toastPngReady"));
      }
    });
  }

  /* ------------------------------------------------------------------------
     Bootstrap
     ------------------------------------------------------------------------ */
  function init() {
    global.AppI18n.setLang(global.AppI18n.getLang());
    var themeInfo = global.AppTheme.applyTheme();
    global.AppTheme.startClock(function (info) {
      updateHeaderAndThemeUI(info);
    });

    updateHeaderAndThemeUI(themeInfo);
    renderSeasonDropdown();
    renderNavigation();
    updateSidebarSummary();
    renderActiveView();
    bindEvents();
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})(window);
