/* ==========================================================================
   Offline Report Card Exporter: Print, Crisp PNG, & Pure-JS Multi-Page PDF
   ========================================================================== */

(function (global) {
  "use strict";

  var FONT_FAMILY = '"Noto Sans Devanagari", "Nirmala UI", "Segoe UI", system-ui, sans-serif';
  var PAGE_W = 1240;
  var PAGE_H = 1754; // A4 @ 150 DPI
  var MARGIN_X = 72;
  var MARGIN_TOP = 64;
  var MARGIN_BOTTOM = 78;

  function formatINR(val) {
    var num = Number(val) || 0;
    return "₹" + num.toLocaleString("en-IN");
  }

  function formatSignedINR(val) {
    var num = Number(val) || 0;
    if (num > 0) return "+₹" + num.toLocaleString("en-IN");
    if (num < 0) return "-₹" + Math.abs(num).toLocaleString("en-IN");
    return "₹0";
  }

  function getTodayPrintDate() {
    return new Intl.DateTimeFormat("en-GB", {
      timeZone: "Asia/Kolkata",
      day: "2-digit",
      month: "2-digit",
      year: "numeric"
    }).format(new Date());
  }

  function escapeHtml(str) {
    return String(str || "")
      .replace(/&/g, "&amp;")
      .replace(/</g, "&lt;")
      .replace(/>/g, "&gt;")
      .replace(/"/g, "&quot;");
  }

  function computeTotals(record) {
    var totalA = 0;
    global.AppData.EXPENSE_ITEMS.forEach(function (item) {
      if (!record.naFlags[item.id]) {
        totalA += Number(record.expenses[item.id]) || 0;
      }
    });
    (record.customExpenses || []).forEach(function (item) {
      if (!record.naFlags[item.id]) {
        totalA += Number(record.expenses[item.id]) || 0;
      }
    });

    var prod = record.production || {};
    var quintals = Number(prod.quintals) || 0;
    var rate = Number(prod.ratePerQuintal) || 0;
    var cropSaleValue = record.naFlags.production ? 0 : Math.round(quintals * rate * 100) / 100;

    var totalB = cropSaleValue;
    global.AppData.BENEFIT_ITEMS.forEach(function (item) {
      if (!record.naFlags[item.id]) {
        totalB += Number(record.expenses[item.id]) || 0;
      }
    });
    (record.customBenefits || []).forEach(function (item) {
      if (!record.naFlags[item.id]) {
        totalB += Number(record.expenses[item.id]) || 0;
      }
    });

    return {
      totalA: totalA,
      quintals: quintals,
      rate: rate,
      cropSaleValue: cropSaleValue,
      totalB: totalB,
      net: totalB - totalA
    };
  }

  function formatExpenseDisplay(record, id) {
    var i18n = global.AppI18n;
    if (record.naFlags[id]) {
      return i18n.t("naFull");
    }
    var raw = record.expenses[id];
    if (raw === "" || raw === undefined || raw === null) {
      return "₹ —";
    }
    return formatINR(raw);
  }

  function getMergedExpenseRows(record) {
    var i18n = global.AppI18n;
    var rows = [];
    var srCounter = 1;

    global.AppData.EXPENSE_ITEMS.forEach(function (item) {
      rows.push({
        id: item.id,
        sr: String(srCounter++) + ".",
        label: i18n.pick(item.label),
        val: formatExpenseDisplay(record, item.id),
        kind: "item"
      });
    });
    (record.customExpenses || []).forEach(function (c) {
      rows.push({
        id: c.id,
        sr: String(srCounter++) + ".",
        label: c.label || (i18n.getLang() === "mr" ? "इतर खर्च" : "Other Expense"),
        val: formatExpenseDisplay(record, c.id),
        kind: "item"
      });
    });

    var totals = computeTotals(record);
    rows.push({
      sr: "—",
      label: i18n.t("rowTotalA"),
      val: formatINR(totals.totalA),
      kind: "summary"
    });

    global.AppData.BENEFIT_ITEMS.forEach(function (item) {
      rows.push({
        id: item.id,
        sr: String(srCounter++) + ".",
        label: i18n.pick(item.label),
        val: formatExpenseDisplay(record, item.id),
        kind: "item"
      });
    });

    // Soybean Crop Production (Quintals × Selling Rate)
    var prod = record.production || {};
    var prodLabel = i18n.t("rowProductionTitle");
    if (!record.naFlags.production && (prod.quintals || prod.ratePerQuintal)) {
      prodLabel += " (" + i18n.t("productionFormulaHint", {
        q: prod.quintals || "0",
        r: (Number(prod.ratePerQuintal) || 0).toLocaleString("en-IN")
      }) + ")";
    }
    var prodVal = record.naFlags.production
      ? i18n.t("naFull")
      : (prod.quintals || prod.ratePerQuintal ? formatINR(totals.cropSaleValue) : "₹ —");
    rows.push({
      id: "production",
      sr: String(srCounter++) + ".",
      label: prodLabel,
      val: prodVal,
      kind: "item"
    });

    (record.customBenefits || []).forEach(function (c) {
      rows.push({
        id: c.id,
        sr: String(srCounter++) + ".",
        label: c.label || (i18n.getLang() === "mr" ? "इतर लाभ" : "Other Benefit"),
        val: formatExpenseDisplay(record, c.id),
        kind: "item"
      });
    });

    rows.push({
      sr: "—",
      label: i18n.t("rowTotalB"),
      val: formatINR(totals.totalB),
      kind: "summary"
    });
    rows.push({
      sr: "—",
      label: i18n.t("rowNetProfitLoss"),
      val: formatSignedINR(totals.net) + " (" + (totals.net >= 0 ? i18n.t("profitBadge") : i18n.t("lossBadge")) + ")",
      kind: totals.net >= 0 ? "net" : "loss"
    });
    return { rows: rows, totals: totals };
  }

  /* ------------------------------------------------------------------------
     HTML Print Renderer
     ------------------------------------------------------------------------ */
  function buildPrintHtml(record, scope) {
    var i18n = global.AppI18n;
    var f = record.farmer;
    var merged = getMergedExpenseRows(record);

    var farmerStrip =
      '<div class="print-farmer-strip">' +
      "<div><strong>" + escapeHtml(i18n.t("labelFarmerName")) + ":</strong> " + escapeHtml(f.name || "—") + "</div>" +
      "<div><strong>" + escapeHtml(i18n.t("labelMobile")) + ":</strong> " + escapeHtml(f.mobile || "—") + "</div>" +
      "<div><strong>" + escapeHtml(i18n.t("labelCropYear")) + ":</strong> " + escapeHtml(f.cropYear || "—") + " (" + escapeHtml(record.seasonTitle) + ")</div>" +
      "<div><strong>" + escapeHtml(i18n.t("labelSowingDate")) + ":</strong> " + escapeHtml(f.sowingDate || "—") + "</div>" +
      '<div style="grid-column:1/-1"><strong>' + escapeHtml(i18n.t("labelVillage")) + "/" + escapeHtml(i18n.t("labelTaluka")) + "/" + escapeHtml(i18n.t("labelDistrict")) + ":</strong> " +
      escapeHtml([f.village, f.post, f.taluka, f.district].filter(Boolean).join(", ") || "—") + "</div>" +
      '<div style="grid-column:1/-1"><strong>' + escapeHtml(i18n.t("labelFarmAddress")) + ":</strong> " + escapeHtml(f.farmAddress || "—") + "</div>" +
      "</div>";

    var expenseRowsHtml = merged.rows
      .map(function (r) {
        var cls = r.kind === "net" ? "net" : r.kind === "loss" ? "loss" : r.kind === "summary" ? "summary" : "";
        return (
          '<tr class="' + cls + '">' +
          '<td style="width:52px;text-align:center;">' + escapeHtml(r.sr) + "</td>" +
          "<td>" + escapeHtml(r.label) + "</td>" +
          '<td style="width:180px;text-align:right;">' + escapeHtml(r.val) + "</td>" +
          "</tr>"
        );
      })
      .join("");

    var receiptsHtml = global.AppData.RECEIPT_ITEMS.map(function (item) {
      var checked = Boolean(record.receipts[item.id]);
      return "<li>" + (checked ? "☑ " : "☐ ") + escapeHtml(i18n.pick(item.label)) + "</li>";
    }).join("");

    var metaSub = [i18n.t("farmerBannerTitle"), f.cropYear ? "(" + f.cropYear + ")" : "", i18n.t("appSubtitle")]
      .filter(Boolean)
      .join(" • ");
    var html =
      '<div class="print-banner">' +
      "<h1>" + escapeHtml(i18n.t("expenseBannerTitle")) + "</h1>" +
      "<p>" + escapeHtml(metaSub) + "</p>" +
      "</div>" +
      farmerStrip +
      '<table class="print-table">' +
      "<thead><tr>" +
      '<th style="width:46px;text-align:center;">' + escapeHtml(i18n.t("colSr")) + "</th>" +
      "<th>" + escapeHtml(i18n.t("colExpenseItem")) + "</th>" +
      '<th style="width:185px;text-align:right;">' + escapeHtml(i18n.t("colExpenseAmount")) + "</th>" +
      "</tr></thead><tbody>" +
      expenseRowsHtml +
      "</tbody></table>" +
      '<div class="print-signatures">' +
      '<div class="print-sig-col">' +
      '<div class="print-sig-line">' + escapeHtml(i18n.t("sigAgriOfficer")) + "</div>" +
      '<div class="print-sig-sub">' + escapeHtml(i18n.t("printDateLabel")) + ": " + escapeHtml(getTodayPrintDate()) + "</div>" +
      "</div>" +
      '<div class="print-sig-col print-sig-col--right">' +
      '<div class="print-sig-line">' + escapeHtml(i18n.t("sigFarmer")) + "</div>" +
      (f.name ? '<div class="print-sig-sub">(' + escapeHtml(f.name) + ")</div>" : "") +
      "</div>" +
      "</div>" +
      '<div class="print-page-break"></div>' +
      '<div class="print-box"><strong>' + escapeHtml(i18n.t("expenseTip")) + "</strong></div>" +
      '<div class="print-box"><strong>' + escapeHtml(i18n.t("receiptTitle")) + "</strong>" +
      '<p style="margin:4px 0 6px;">' + escapeHtml(i18n.t("receiptDesc")) + "</p>" +
      '<ul style="margin:0;padding-left:18px;list-style:none;">' + receiptsHtml + "</ul></div>" +
      '<div class="print-box print-notes-area"><strong>' + escapeHtml(i18n.t("notesTitle")) + ":</strong>" +
      '<p style="margin:6px 0 0;white-space:pre-wrap;">' + escapeHtml(record.notes || "—") + "</p></div>";

    if (scope === "full") {
      // Append Schedule Log
      var scheduleRows = global.AppData.SCHEDULE_TASKS.map(function (task) {
        var entry = record.schedule[task.id] || {};
        var status = entry.done ? "✓ " + i18n.t("doneLabel") : i18n.t("pendingLabel");
        return (
          "<tr>" +
          '<td style="text-align:center;">' + task.sr + "</td>" +
          "<td><strong>" + escapeHtml(i18n.pick(task.task)) + "</strong><br><small>" + escapeHtml(i18n.pick(task.purpose)) + "</small></td>" +
          "<td>" + escapeHtml(i18n.pick(task.duration)) + "</td>" +
          "<td>" + escapeHtml(entry.plannedDate || "—") + "</td>" +
          "<td>" + escapeHtml(entry.actionDate || "—") + "</td>" +
          "<td>" + escapeHtml(status) + "</td>" +
          "</tr>"
        );
      }).join("");

      html +=
        '<div class="print-page-break"></div>' +
        '<div class="print-banner"><h2>' + escapeHtml(i18n.t("scheduleBannerTitle")) + "</h2></div>" +
        '<table class="print-table"><thead><tr>' +
        "<th>" + escapeHtml(i18n.t("colSr")) + "</th>" +
        "<th>" + escapeHtml(i18n.t("colTask")) + "</th>" +
        "<th>" + escapeHtml(i18n.t("colDuration")) + "</th>" +
        "<th>" + escapeHtml(i18n.t("colPlannedDate")) + "</th>" +
        "<th>" + escapeHtml(i18n.t("colActionDate")) + "</th>" +
        "<th>" + escapeHtml(i18n.t("colDone")) + "</th>" +
        "</tr></thead><tbody>" + scheduleRows + "</tbody></table>";

      // Append Checklist Summary
      var stagesHtml = global.AppData.CHECKLIST_STAGES.map(function (stage) {
        var itemsList = stage.items
          .map(function (it) {
            var done = Boolean(record.checklist[it.id]);
            return "<li>" + (done ? "☑ " : "☐ ") + (it.important ? "⭐ " : "") + escapeHtml(i18n.pick(it.title)) + "</li>";
          })
          .join("");
        return '<div class="print-box"><strong>' + escapeHtml(i18n.pick(stage.title)) + '</strong><ul style="margin:6px 0 0;padding-left:14px;list-style:none;">' + itemsList + "</ul></div>";
      }).join("");

      html +=
        '<div class="print-page-break"></div>' +
        '<div class="print-banner"><h2>' + escapeHtml(i18n.t("checklistBannerTitle")) + "</h2></div>" +
        stagesHtml;
    }

    html += '<div class="print-footer">Made by Namdev Tokale</div>';
    return html;
  }

  /* ------------------------------------------------------------------------
     Canvas Graphics & Text Helpers (Pure JS, Crisp Devanagari & Vector Icons)
     ------------------------------------------------------------------------ */
  function createPageCanvas() {
    var c = document.createElement("canvas");
    c.width = PAGE_W;
    c.height = PAGE_H;
    var ctx = c.getContext("2d");
    ctx.fillStyle = "#FFFFFF";
    ctx.fillRect(0, 0, PAGE_W, PAGE_H);
    ctx.textBaseline = "top";
    return { canvas: c, ctx: ctx };
  }

  function roundRect(ctx, x, y, w, h, r) {
    ctx.beginPath();
    ctx.moveTo(x + r, y);
    ctx.lineTo(x + w - r, y);
    ctx.quadraticCurveTo(x + w, y, x + w, y + r);
    ctx.lineTo(x + w, y + h - r);
    ctx.quadraticCurveTo(x + w, y + h, x + w - r, y + h);
    ctx.lineTo(x + r, y + h);
    ctx.quadraticCurveTo(x, y + h, x, y + h - r);
    ctx.lineTo(x, y + r);
    ctx.quadraticCurveTo(x, y, x + r, y);
    ctx.closePath();
  }

  function wrapLines(ctx, text, maxWidth) {
    var paragraphs = String(text || "").split("\n");
    var allLines = [];
    paragraphs.forEach(function (para) {
      var words = para.split(/\s+/).filter(Boolean);
      if (words.length === 0) {
        allLines.push("");
        return;
      }
      var line = words[0];
      for (var i = 1; i < words.length; i++) {
        var test = line + " " + words[i];
        if (ctx.measureText(test).width <= maxWidth) {
          line = test;
        } else {
          allLines.push(line);
          line = words[i];
        }
      }
      allLines.push(line);
    });
    return allLines;
  }

  function drawBannerIcons(ctx, bannerX, bannerY, bannerW) {
    // Draw crisp white agricultural silhouettes using exact SVG Path2D geometry
    var raw = global.AppIcons.getBannerRawPaths();
    var items = [raw.wheat, raw.sprayer, raw.fertilizer, raw.tractor, raw.rupeeHand];
    var y = bannerY + 106;
    var xs = [
      bannerX + bannerW * 0.14,
      bannerX + bannerW * 0.32,
      bannerX + bannerW * 0.50,
      bannerX + bannerW * 0.68,
      bannerX + bannerW * 0.86
    ];

    items.forEach(function (ic, idx) {
      var dMatch = ic.body.match(/d="([^"]+)"/);
      if (!dMatch || typeof Path2D !== "function") return;
      var vbParts = ic.vb.split(" ");
      var vbSize = Number(vbParts[2]) || 24;
      var targetSize = 42;
      var scale = targetSize / vbSize;

      ctx.save();
      ctx.translate(xs[idx] - targetSize / 2, y);
      ctx.scale(scale, scale);
      ctx.fillStyle = "rgba(255,255,255,0.94)";
      ctx.fill(new Path2D(dMatch[1]));
      ctx.restore();
    });
  }

  function renderPagesToCanvas(record, scope) {
    var i18n = global.AppI18n;
    var f = record.farmer;
    var pages = [];
    var cur = createPageCanvas();
    var ctx = cur.ctx;
    var contentW = PAGE_W - MARGIN_X * 2;
    var y = MARGIN_TOP;

    function pushFooter(pageObj, pageNum, totalPages) {
      var pCtx = pageObj.ctx;
      pCtx.save();
      pCtx.strokeStyle = "#16A34A";
      pCtx.lineWidth = 2;
      pCtx.beginPath();
      pCtx.moveTo(MARGIN_X, PAGE_H - 54);
      pCtx.lineTo(PAGE_W - MARGIN_X, PAGE_H - 54);
      pCtx.stroke();
      pCtx.fillStyle = "#475569";
      pCtx.font = "600 18px " + FONT_FAMILY;
      pCtx.textAlign = "left";
      var footerLeft = [i18n.t("farmerBannerTitle"), f.cropYear || "", record.seasonTitle || ""].filter(Boolean).join(" • ");
      pCtx.fillText(footerLeft, MARGIN_X, PAGE_H - 42);
      pCtx.textAlign = "right";
      pCtx.fillText("Made by Namdev Tokale  |  " + pageNum + "/" + totalPages, PAGE_W - MARGIN_X, PAGE_H - 42);
      pCtx.restore();
    }

    function newPage(bannerTitle) {
      pages.push(cur);
      cur = createPageCanvas();
      ctx = cur.ctx;
      y = MARGIN_TOP;
      if (bannerTitle) {
        roundRect(ctx, MARGIN_X, y, contentW, 66, 16);
        ctx.fillStyle = "#14532D";
        ctx.fill();
        ctx.fillStyle = "#FFFFFF";
        ctx.font = "700 26px " + FONT_FAMILY;
        ctx.textAlign = "center";
        ctx.fillText(bannerTitle, PAGE_W / 2, y + 18);
        ctx.textAlign = "left";
        y += 86;
      }
    }

    function ensureSpace(needed) {
      if (y + needed > PAGE_H - MARGIN_BOTTOM) {
        newPage();
      }
    }

    // --- Page 1 Header Banner (Matching Uploaded Screenshot) ---
    var bannerH = 162;
    roundRect(ctx, MARGIN_X, y, contentW, bannerH, 24);
    ctx.fillStyle = "#14532D";
    ctx.fill();
    ctx.fillStyle = "#FFFFFF";
    ctx.font = "700 32px " + FONT_FAMILY;
    ctx.textAlign = "center";
    ctx.fillText(i18n.t("expenseBannerTitle"), PAGE_W / 2, y + 24);
    ctx.font = "500 20px " + FONT_FAMILY;
    ctx.fillStyle = "rgba(255,255,255,0.9)";
    var bannerMeta = [i18n.t("farmerBannerTitle"), f.cropYear || "", record.seasonTitle || ""].filter(Boolean).join(" • ");
    ctx.fillText(bannerMeta, PAGE_W / 2, y + 70);
    drawBannerIcons(ctx, MARGIN_X, y, contentW);
    ctx.textAlign = "left";
    y += bannerH + 20;

    // --- Farmer Strip ---
    var stripH = 92;
    roundRect(ctx, MARGIN_X, y, contentW, stripH, 10);
    ctx.fillStyle = "#F8FAFC";
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.lineWidth = 1.5;
    ctx.stroke();

    ctx.fillStyle = "#0F172A";
    ctx.font = "600 19px " + FONT_FAMILY;
    var loc = [f.village, f.post, f.taluka, f.district].filter(Boolean).join(", ") || "—";
    ctx.fillText(i18n.t("labelFarmerName") + ": " + (f.name || "—"), MARGIN_X + 16, y + 14);
    ctx.fillText(i18n.t("labelMobile") + ": " + (f.mobile || "—"), MARGIN_X + contentW * 0.52, y + 14);
    ctx.fillText(i18n.t("labelVillage") + ": " + loc, MARGIN_X + 16, y + 48);
    ctx.fillText(i18n.t("labelSowingDate") + ": " + (f.sowingDate || "—"), MARGIN_X + contentW * 0.52, y + 48);
    y += stripH + 18;

    // --- Expense Table Header ---
    var col1W = 84;
    var col3W = 240;
    var col2W = contentW - col1W - col3W;

    function drawTableHeader() {
      ctx.fillStyle = "#F1F5F9";
      ctx.fillRect(MARGIN_X, y, contentW, 44);
      ctx.strokeStyle = "#94A3B8";
      ctx.lineWidth = 1.5;
      ctx.strokeRect(MARGIN_X, y, contentW, 44);
      ctx.beginPath();
      ctx.moveTo(MARGIN_X + col1W, y);
      ctx.lineTo(MARGIN_X + col1W, y + 44);
      ctx.moveTo(MARGIN_X + col1W + col2W, y);
      ctx.lineTo(MARGIN_X + col1W + col2W, y + 44);
      ctx.stroke();

      ctx.fillStyle = "#0F172A";
      ctx.font = "700 20px " + FONT_FAMILY;
      ctx.textAlign = "center";
      ctx.fillText(i18n.t("colSr"), MARGIN_X + col1W / 2, y + 11);
      ctx.textAlign = "left";
      ctx.fillText(i18n.t("colExpenseItem"), MARGIN_X + col1W + 14, y + 11);
      ctx.textAlign = "right";
      ctx.fillText(i18n.t("colExpenseAmount"), MARGIN_X + contentW - 14, y + 11);
      ctx.textAlign = "left";
      y += 44;
    }

    drawTableHeader();

    var merged = getMergedExpenseRows(record);
    merged.rows.forEach(function (row) {
      ctx.font = (row.kind === "item" ? "500 " : "700 ") + "19px " + FONT_FAMILY;
      var lines = wrapLines(ctx, row.label, col2W - 28);
      var rowH = Math.max(40, lines.length * 26 + 14);

      if (y + rowH > PAGE_H - MARGIN_BOTTOM) {
        newPage();
        drawTableHeader();
      }

      if (row.kind === "net") {
        ctx.fillStyle = "#DCFCE7";
        ctx.fillRect(MARGIN_X, y, contentW, rowH);
      } else if (row.kind === "loss") {
        ctx.fillStyle = "#FEE2E2";
        ctx.fillRect(MARGIN_X, y, contentW, rowH);
      } else if (row.kind === "summary") {
        ctx.fillStyle = "#F1F5F9";
        ctx.fillRect(MARGIN_X, y, contentW, rowH);
      } else {
        ctx.fillStyle = "#FFFFFF";
        ctx.fillRect(MARGIN_X, y, contentW, rowH);
      }

      ctx.strokeStyle = "#CBD5E1";
      ctx.lineWidth = 1.2;
      ctx.strokeRect(MARGIN_X, y, contentW, rowH);
      ctx.beginPath();
      ctx.moveTo(MARGIN_X + col1W, y);
      ctx.lineTo(MARGIN_X + col1W, y + rowH);
      ctx.moveTo(MARGIN_X + col1W + col2W, y);
      ctx.lineTo(MARGIN_X + col1W + col2W, y + rowH);
      ctx.stroke();

      ctx.fillStyle = row.kind === "net" ? "#14532D" : row.kind === "loss" ? "#B91C1C" : "#0F172A";
      ctx.textAlign = "center";
      ctx.fillText(row.sr, MARGIN_X + col1W / 2, y + 10);

      ctx.textAlign = "left";
      lines.forEach(function (ln, li) {
        ctx.fillText(ln, MARGIN_X + col1W + 14, y + 10 + li * 26);
      });

      ctx.textAlign = "right";
      ctx.fillText(row.val, MARGIN_X + contentW - 14, y + 10);
      ctx.textAlign = "left";
      y += rowH;
    });

    y += 18;

    // --- Signature Block (Left: Agri Officer/Assistant + Print Date, Right: Farmer) ---
    var sigH = 104;
    ensureSpace(sigH + 12);
    var sigLineY = y + 48;
    var sigW = 330;
    ctx.strokeStyle = "#334155";
    ctx.lineWidth = 1.5;
    ctx.beginPath();
    ctx.moveTo(MARGIN_X, sigLineY);
    ctx.lineTo(MARGIN_X + sigW, sigLineY);
    ctx.moveTo(PAGE_W - MARGIN_X - sigW, sigLineY);
    ctx.lineTo(PAGE_W - MARGIN_X, sigLineY);
    ctx.stroke();

    ctx.fillStyle = "#0F172A";
    ctx.font = "700 18px " + FONT_FAMILY;
    ctx.textAlign = "left";
    ctx.fillText(i18n.t("sigAgriOfficer"), MARGIN_X, sigLineY + 8);
    ctx.textAlign = "right";
    ctx.fillText(i18n.t("sigFarmer"), PAGE_W - MARGIN_X, sigLineY + 8);

    ctx.fillStyle = "#475569";
    ctx.font = "500 16px " + FONT_FAMILY;
    ctx.textAlign = "left";
    ctx.fillText(i18n.t("printDateLabel") + ": " + getTodayPrintDate(), MARGIN_X, sigLineY + 36);
    if (f.name) {
      ctx.textAlign = "right";
      ctx.fillText("(" + f.name + ")", PAGE_W - MARGIN_X, sigLineY + 36);
    }
    ctx.textAlign = "left";
    y += sigH + 10;

    // --- Tip Box ---
    ctx.font = "600 18px " + FONT_FAMILY;
    var tipLines = wrapLines(ctx, i18n.t("expenseTip"), contentW - 36);
    var tipH = tipLines.length * 25 + 24;
    ensureSpace(tipH + 14);
    roundRect(ctx, MARGIN_X, y, contentW, tipH, 10);
    ctx.fillStyle = "#F8FAFC";
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.stroke();
    ctx.fillStyle = "#334155";
    tipLines.forEach(function (ln, idx) {
      ctx.fillText(ln, MARGIN_X + 18, y + 12 + idx * 25);
    });
    y += tipH + 16;

    // --- Receipt Checklist ---
    ctx.font = "500 18px " + FONT_FAMILY;
    var recH = 44 + global.AppData.RECEIPT_ITEMS.length * 28 + 16;
    ensureSpace(recH + 14);
    roundRect(ctx, MARGIN_X, y, contentW, recH, 10);
    ctx.fillStyle = "#FFFFFF";
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.stroke();
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 19px " + FONT_FAMILY;
    ctx.fillText(i18n.t("receiptTitle"), MARGIN_X + 18, y + 14);
    ctx.font = "500 18px " + FONT_FAMILY;
    global.AppData.RECEIPT_ITEMS.forEach(function (item, idx) {
      var mark = record.receipts[item.id] ? "☑ " : "☐ ";
      ctx.fillText(mark + i18n.pick(item.label), MARGIN_X + 24, y + 48 + idx * 28);
    });
    y += recH + 16;

    // --- Season Notes ---
    ctx.font = "500 18px " + FONT_FAMILY;
    var noteLines = wrapLines(ctx, record.notes || "—", contentW - 36);
    var notesH = Math.max(96, 46 + noteLines.length * 26 + 18);
    ensureSpace(notesH + 10);
    roundRect(ctx, MARGIN_X, y, contentW, notesH, 10);
    ctx.fillStyle = "#F8FAFC";
    ctx.fill();
    ctx.strokeStyle = "#CBD5E1";
    ctx.stroke();
    ctx.fillStyle = "#0F172A";
    ctx.font = "700 19px " + FONT_FAMILY;
    ctx.fillText(i18n.t("notesTitle"), MARGIN_X + 18, y + 14);
    ctx.font = "500 18px " + FONT_FAMILY;
    ctx.fillStyle = "#334155";
    noteLines.forEach(function (ln, idx) {
      ctx.fillText(ln, MARGIN_X + 18, y + 46 + idx * 26);
    });

    // --- Optional Full Report Card Extra Sections ---
    if (scope === "full") {
      newPage(i18n.t("scheduleBannerTitle"));
      var sCol1 = 60;
      var sCol2 = 420;
      var sCol3 = 230;
      var sCol4 = 185;
      var sCol5 = contentW - sCol1 - sCol2 - sCol3 - sCol4;

      function drawSchedHeader() {
        ctx.fillStyle = "#F1F5F9";
        ctx.fillRect(MARGIN_X, y, contentW, 42);
        ctx.strokeStyle = "#94A3B8";
        ctx.strokeRect(MARGIN_X, y, contentW, 42);
        ctx.fillStyle = "#0F172A";
        ctx.font = "700 17px " + FONT_FAMILY;
        ctx.fillText(i18n.t("colSr"), MARGIN_X + 12, y + 11);
        ctx.fillText(i18n.t("colTask"), MARGIN_X + sCol1 + 10, y + 11);
        ctx.fillText(i18n.t("colDuration"), MARGIN_X + sCol1 + sCol2 + 10, y + 11);
        ctx.fillText(i18n.t("colPlannedDate"), MARGIN_X + sCol1 + sCol2 + sCol3 + 10, y + 11);
        ctx.fillText(i18n.t("colActionDate"), MARGIN_X + sCol1 + sCol2 + sCol3 + sCol4 + 10, y + 11);
        y += 42;
      }

      drawSchedHeader();
      global.AppData.SCHEDULE_TASKS.forEach(function (t) {
        var ent = record.schedule[t.id] || {};
        ctx.font = "600 17px " + FONT_FAMILY;
        var tLines = wrapLines(ctx, i18n.pick(t.task), sCol2 - 16);
        ctx.font = "400 15px " + FONT_FAMILY;
        var pLines = wrapLines(ctx, i18n.pick(t.purpose), sCol2 - 16);
        var rH = Math.max(48, (tLines.length + pLines.length) * 22 + 16);
        if (y + rH > PAGE_H - MARGIN_BOTTOM) {
          newPage(i18n.t("scheduleBannerTitle"));
          drawSchedHeader();
        }
        ctx.strokeStyle = "#CBD5E1";
        ctx.strokeRect(MARGIN_X, y, contentW, rH);
        ctx.fillStyle = "#0F172A";
        ctx.font = "600 17px " + FONT_FAMILY;
        ctx.fillText(String(t.sr), MARGIN_X + 18, y + 10);
        tLines.forEach(function (ln, i) {
          ctx.fillText(ln, MARGIN_X + sCol1 + 10, y + 10 + i * 22);
        });
        ctx.font = "400 15px " + FONT_FAMILY;
        ctx.fillStyle = "#475569";
        pLines.forEach(function (ln, i) {
          ctx.fillText(ln, MARGIN_X + sCol1 + 10, y + 10 + tLines.length * 22 + i * 20);
        });
        ctx.fillStyle = "#0F172A";
        ctx.font = "500 16px " + FONT_FAMILY;
        ctx.fillText(i18n.pick(t.duration), MARGIN_X + sCol1 + sCol2 + 10, y + 10);
        ctx.fillText(ent.plannedDate || "—", MARGIN_X + sCol1 + sCol2 + sCol3 + 10, y + 10);
        ctx.fillText((ent.actionDate || "—") + (ent.done ? " ✓" : ""), MARGIN_X + sCol1 + sCol2 + sCol3 + sCol4 + 10, y + 10);
        y += rH;
      });

      // Checklist stages
      newPage(i18n.t("checklistBannerTitle"));
      global.AppData.CHECKLIST_STAGES.forEach(function (st) {
        var needed = 40 + st.items.length * 30;
        if (y + needed > PAGE_H - MARGIN_BOTTOM) {
          newPage(i18n.t("checklistBannerTitle"));
        }
        ctx.fillStyle = "#14532D";
        ctx.font = "700 20px " + FONT_FAMILY;
        ctx.fillText(i18n.pick(st.title), MARGIN_X, y);
        y += 32;
        ctx.font = "500 17px " + FONT_FAMILY;
        ctx.fillStyle = "#0F172A";
        st.items.forEach(function (it) {
          var mark = record.checklist[it.id] ? "☑ " : "☐ ";
          var star = it.important ? "⭐ " : "";
          ctx.fillText(mark + star + i18n.pick(it.title), MARGIN_X + 14, y);
          y += 28;
        });
        y += 14;
      });
    }

    pages.push(cur);
    for (var pi = 0; pi < pages.length; pi++) {
      pushFooter(pages[pi], pi + 1, pages.length);
    }
    return pages;
  }

  /* ------------------------------------------------------------------------
     Pure-JS Multi-Page PDF 1.4 Generator (Zero External Libraries)
     ------------------------------------------------------------------------ */
  function dataUrlToUint8(dataUrl) {
    var base64 = dataUrl.split(",")[1];
    var bin = atob(base64);
    var arr = new Uint8Array(bin.length);
    for (var i = 0; i < bin.length; i++) {
      arr[i] = bin.charCodeAt(i);
    }
    return arr;
  }

  function buildPdfBlobFromCanvases(pageObjs) {
    var encoder = new TextEncoder();
    var chunks = [];
    var offsets = [0];
    var byteLen = 0;

    function pushStr(str) {
      var bytes = encoder.encode(str);
      chunks.push(bytes);
      byteLen += bytes.length;
    }

    function pushBytes(bytes) {
      chunks.push(bytes);
      byteLen += bytes.length;
    }

    function startObj(id) {
      offsets[id] = byteLen;
      pushStr(id + " 0 obj\n");
    }

    pushStr("%PDF-1.4\n%\xFF\xFF\xFF\xFF\n");

    var pageCount = pageObjs.length;
    // Object ID layout:
    // 1: Catalog, 2: Pages
    // For each page i (0..pageCount-1):
    //   pageId = 3 + i*3
    //   contentId = 4 + i*3
    //   imgId = 5 + i*3
    var pageIds = [];
    for (var i = 0; i < pageCount; i++) {
      pageIds.push((3 + i * 3) + " 0 R");
    }

    startObj(1);
    pushStr("<< /Type /Catalog /Pages 2 0 R >>\nendobj\n");

    startObj(2);
    pushStr("<< /Type /Pages /Kids [ " + pageIds.join(" ") + " ] /Count " + pageCount + " >>\nendobj\n");

    var pdfW = 595.28;
    var pdfH = 841.89;

    for (var p = 0; p < pageCount; p++) {
      var pageId = 3 + p * 3;
      var contentId = 4 + p * 3;
      var imgId = 5 + p * 3;
      var canvas = pageObjs[p].canvas;
      var jpegData = dataUrlToUint8(canvas.toDataURL("image/jpeg", 0.92));
      var streamCmd = "q\n" + pdfW + " 0 0 " + pdfH + " 0 0 cm\n/Im1 Do\nQ\n";

      startObj(pageId);
      pushStr(
        "<< /Type /Page /Parent 2 0 R /MediaBox [0 0 " + pdfW + " " + pdfH + "] " +
        "/Resources << /XObject << /Im1 " + imgId + " 0 R >> >> " +
        "/Contents " + contentId + " 0 R >>\nendobj\n"
      );

      startObj(contentId);
      pushStr("<< /Length " + streamCmd.length + " >>\nstream\n" + streamCmd + "endstream\nendobj\n");

      startObj(imgId);
      pushStr(
        "<< /Type /XObject /Subtype /Image /Width " + canvas.width + " /Height " + canvas.height + " " +
        "/ColorSpace /DeviceRGB /BitsPerComponent 8 /Filter /DCTDecode /Length " + jpegData.length + " >>\nstream\n"
      );
      pushBytes(jpegData);
      pushStr("\nendstream\nendobj\n");
    }

    var xrefOffset = byteLen;
    var totalObjs = 3 + pageCount * 3;
    pushStr("xref\n0 " + totalObjs + "\n");
    pushStr("0000000000 65535 f \n");
    for (var oid = 1; oid < totalObjs; oid++) {
      var offStr = String(offsets[oid]).padStart(10, "0");
      pushStr(offStr + " 00000 n \n");
    }
    pushStr("trailer\n<< /Size " + totalObjs + " /Root 1 0 R >>\nstartxref\n" + xrefOffset + "\n%%EOF");

    return new Blob(chunks, { type: "application/pdf" });
  }

  function triggerDownload(blob, filename) {
    var url = URL.createObjectURL(blob);
    var a = document.createElement("a");
    a.href = url;
    a.download = filename;
    document.body.appendChild(a);
    a.click();
    setTimeout(function () {
      document.body.removeChild(a);
      URL.revokeObjectURL(url);
    }, 500);
  }

  function safeFilename(record, ext) {
    var base = (record.seasonTitle || "soybean-report-card")
      .replace(/[^\w\u0900-\u097F-]+/g, "_")
      .replace(/^_+|_+$/g, "");
    return (base || "soybean_report_card") + "." + ext;
  }

  global.AppExport = {
    computeTotals: computeTotals,
    formatINR: formatINR,
    formatSignedINR: formatSignedINR,

    printReport: function (record, scope) {
      var container = document.getElementById("print-area");
      if (!container) return;
      container.innerHTML = buildPrintHtml(record, scope || "expense");
      window.print();
    },

    downloadPNG: function (record, scope) {
      var pages = renderPagesToCanvas(record, scope || "expense");
      var targetCanvas;
      if (pages.length === 1) {
        targetCanvas = pages[0].canvas;
      } else {
        var gap = 24;
        targetCanvas = document.createElement("canvas");
        targetCanvas.width = PAGE_W;
        targetCanvas.height = pages.length * PAGE_H + (pages.length - 1) * gap;
        var tCtx = targetCanvas.getContext("2d");
        tCtx.fillStyle = "#E2E8F0";
        tCtx.fillRect(0, 0, targetCanvas.width, targetCanvas.height);
        pages.forEach(function (p, idx) {
          tCtx.drawImage(p.canvas, 0, idx * (PAGE_H + gap));
        });
      }
      targetCanvas.toBlob(function (blob) {
        if (blob) {
          triggerDownload(blob, safeFilename(record, "png"));
        }
      }, "image/png");
    },

    downloadPDF: function (record, scope) {
      var pages = renderPagesToCanvas(record, scope || "expense");
      var pdfBlob = buildPdfBlobFromCanvases(pages);
      triggerDownload(pdfBlob, safeFilename(record, "pdf"));
    }
  };
})(window);
