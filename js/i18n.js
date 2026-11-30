/* ==========================================================================
   Internationalization (i18n): Marathi (Default) & English
   ========================================================================== */

(function (global) {
  "use strict";

  var DICT = {
    mr: {
      appTitle: "सोयाबीन पीक वार्षिक उत्पन्न रिपोर्ट कार्ड",
      appSubtitle: "खरीप हंगाम (जून – ऑक्टोबर)",
      welcomeSubtitle: "महाराष्ट्रातील शेतकऱ्यांसाठी खरीप सोयाबीन व्यवस्थापन, खर्च आणि वार्षिक उत्पन्न नोंदवही",
      welcomeFeature1: "चेकलिस्ट",
      welcomeFeature2: "वेळापत्रक",
      welcomeFeature3: "खर्च व उत्पन्न",
      welcomeFeature4: "जोखीम मार्गदर्शन",
      welcomeStartBtn: "रिपोर्ट कार्ड सुरू करा",
      homeBtnTooltip: "मुख्य स्वागत पृष्ठावर जा",
      selectSeason: "हंगाम / शेत निवडा",
      quickSummary: "हंगाम सारांश",
      savedLabel: "स्वयंचलित जतन",
      checklistProgress: "चेकलिस्ट प्रगती",
      totalExpenseA: "एकूण खर्च (A)",
      totalBenefitB: "एकूण उत्पन्न व लाभ (B)",
      netProfitLoss: "निव्वळ नफा / तोटा (B – A)",
      backupBtnLabel: "बॅकअप",
      sidebarCollapse: "मेनू लपवा",
      sidebarExpand: "मेनू उघडा",

      // Nav tabs
      navFarmer: "शेतकरी तपशील",
      navFarmerShort: "शेतकरी",
      navChecklist: "व्यवस्थापन चेकलिस्ट",
      navChecklistShort: "चेकलिस्ट",
      navSchedule: "वेळापत्रक व नोंद",
      navScheduleShort: "वेळापत्रक",
      navExpense: "खर्च रिपोर्ट कार्ड",
      navExpenseShort: "खर्च कार्ड",
      navRisk: "जोखीम व कृती",
      navRiskShort: "जोखीम",

      // Theme labels
      themeSystem: "सिस्टम",
      themeLight: "प्रकाश",
      themeDark: "गडद",

      // Module 1: Farmer
      farmerBannerTitle: "सोयाबीन पीक वार्षिक उत्पन्न रिपोर्ट कार्ड",
      farmerBannerSub: "[ जून – ऑक्टोबर ] • महाराष्ट्रातील शेतकऱ्यांसाठी पीक व्यवस्थापन व खर्च प्रगती पुस्तक",
      farmerIntro:
        "हे रिपोर्ट कार्ड (प्रगती पुस्तक) विशेषतः महाराष्ट्रातील शेतकऱ्यांसाठी तयार केले आहे, जेणेकरून त्यांना उत्पादन खर्च आणि पीक व्यवस्थापनाच्या कामांची नोंद ठेवता येईल. यात खरीप हंगामातील—विशेषतः मुख्य कडधान्ये व गळीत धान्यांच्या (तेलबिया) लागवडीतील—सहसा दुर्लक्षित राहणाऱ्या सूक्ष्म बाबींवर प्रकाश टाकला आहे, ज्यामुळे पुढील हंगामात उत्पादन आणि कार्यक्षमता वाढवण्यासाठी उपयुक्त मार्गदर्शन मिळते.",
      farmerCardTitle: "शेतकऱ्याचा तपशील",
      labelSeasonTitle: "हंगाम / प्लॉटचे नाव",
      labelCropYear: "सोयाबीन पीक वर्ष",
      phCropYear: "उदा. २०२६-२७",
      labelSowingDate: "पेरणी तारीख (वेळापत्रकासाठी)",
      hintSowingDate: "पेरणी तारीख टाकल्यास वेळापत्रकातील नियोजित तारखा आपोआप तयार होतात.",
      labelFarmerName: "शेतकऱ्याचे नाव",
      labelMobile: "शेतकऱ्याचा मोबाईल क्र.",
      labelVillage: "गाव",
      labelPost: "पोस्ट",
      labelTaluka: "तालुका",
      labelDistrict: "जिल्हा",
      labelFarmAddress: "शेतीचा पत्ता / जमिनीचा तपशील (गट क्र., क्षेत्रफळ इ.)",
      phFarmerName: "उदा. नामदेव टोकाळे",
      phMobile: "उदा. 98XXXXXXXX",
      phFarmAddress: "उदा. गट क्र. १२४, क्षेत्र ४ एकर, काळी कसदार जमीन",
      quickJumpChecklist: "चेकलिस्ट भरा →",
      quickJumpExpense: "खर्च नोंदवा →",

      // Module 2: Checklist
      checklistBannerTitle: "सोयाबीन पीक व्यवस्थापन व उत्पादन वाढ चेकलिस्ट",
      checklistBannerSub: "जीवनचक्रानुसार व उत्पादन वाढीच्या संवेदनशील टप्प्यांनुसार ९ विभाग",
      checklistIntro:
        "खालील चेकलिस्ट सोयाबीन पिकाच्या जीवनचक्रानुसार आणि उत्पादन वाढीच्या संवेदनशील टप्प्यांनुसार तयार केली आहे. ज्या बाबी थेट उत्पादनावर मोठा परिणाम करतात, त्यांच्यापुढे ⭐ (महत्त्वाची कृती) अशी खूण केली आहे.",
      filterAll: "सर्व बाबी",
      filterPending: "बाकी राहिलेल्या",
      filterImportant: "⭐ महत्त्वाच्या कृती",
      importantBadge: "महत्त्वाची कृती",
      statTotalDone: "पूर्ण झालेल्या कृती",
      statImportantDone: "महत्त्वाच्या (⭐) पूर्ण",
      statCompletion: "एकूण पूर्णता",

      // Module 3: Schedule
      scheduleBannerTitle: "सोयाबीन पीक व्यवस्थापन वेळापत्रक व कृती नोंद तक्ता",
      scheduleBannerSub: "पेरणीपासून काढणी व मळणीपर्यंत १० प्रमुख टप्प्यांची अचूक नोंद",
      btnAutoFillDates: "पेरणी तारखेवरून नियोजित तारखा भरा",
      sowingDateNeeded: "कृपया आधी 'शेतकरी तपशील' मध्ये पेरणी तारीख निवडा किंवा येथे भरा:",
      colSr: "अ. क्र.",
      colTask: "कामाचे स्वरूप / कृती",
      colDuration: "पिकाचा कालावधी (पेरणी नंतरचे दिवस)",
      colBestTime: "योग्य वेळ व उद्देश",
      colPlannedDate: "नियोजित तारीख",
      colActionDate: "प्रत्यक्ष केलेली तारीख",
      colDone: "स्थिती",
      doneLabel: "पूर्ण",
      pendingLabel: "बाकी",

      // Module 4: Expense Report Card
      expenseBannerTitle: "खरीप हंगामामध्ये झालेला एकूण खर्च पुढीलप्रमाणे:",
      expenseBannerSub: "सोयाबीन पीक खर्च (A), उत्पादन विक्री व अनुदान उत्पन्न (B) आणि निव्वळ नफा / तोटा (B – A)",
      exportScopeLabel: "एक्सपोर्ट प्रकार:",
      scopeExpense: "फक्त खर्च रिपोर्ट कार्ड",
      scopeFull: "संपूर्ण रिपोर्ट कार्ड",
      btnPrint: "प्रिंट करा",
      btnDownloadPdf: "PDF डाउनलोड",
      btnDownloadPng: "PNG डाउनलोड",
      colExpenseItem: "तपशील / कामाचे स्वरूप",
      colExpenseAmount: "रक्कम (₹)",
      naShort: "लागू नाही",
      naFull: "लागू नाही (—)",
      rowTotalA: "हंगामातील एकूण खर्च (A)",
      rowProductionTitle: "सोयाबीन पीक उत्पादन व विक्री उत्पन्न",
      labelQuintals: "एकूण उत्पादन (क्विंटल)",
      labelRatePerQuintal: "विक्री दर (₹ / क्विंटल)",
      productionFormulaHint: "{q} क्विंटल × ₹{r} / क्विंटल",
      rowTotalB: "एकूण उत्पन्न व लाभ (B) (पीक विक्री + अनुदान/विमा)",
      rowNetProfitLoss: "निव्वळ नफा / तोटा (B – A)",
      profitBadge: "नफा",
      lossBadge: "तोटा / शिल्लक खर्च",
      addCustomExpense: "इतर खर्च जोडा",
      addCustomBenefit: "इतर लाभ / अनुदान जोडा",
      customItemPlaceholder: "इतर बाबीचे नाव लिहा...",
      expenseTip:
        "टीप: ज्या कामावर किंवा बाबीवर तुमचा काहीही खर्च झालेला नसेल, त्या रकान्यात \"लागू नाही\" (NA / निरंक) निवडावे किंवा '—' अशी खूण करावी.",
      receiptTitle: "खर्चाचे पुरावे / पावत्या जोडणे (आवश्यकतेनुसार):",
      receiptDesc:
        "तुम्ही या अहवालासोबत बियाणे व खत खरेदीच्या पावत्या, पीक विमा भरलेली पावती, शासकीय खरेदी केंद्रावरील (उदा. नाफेड / हमीभाव केंद्र) शेतमाल विक्री पावती किंवा इतर कोणत्याही खर्चाची बिले जोडू शकता.",
      notesTitle: "हंगामातील विशेष अनुभव व नोंदी",
      notesDesc: "(हंगामातील एखादा विशेष अनुभव, झालेली चूक, हवामानाचा फटका किंवा पुढील वर्षासाठी करायचा बदल येथे लिहू शकता)",
      notesPlaceholder: "उदा. बीबीएफ पद्धतीने पेरणी केल्यामुळे पावसाच्या खंडातही पीक तग धरून राहिले...",
      sigAgriOfficer: "कृषी अधिकारी / सहाय्यक स्वाक्षरी",
      sigFarmer: "शेतकऱ्याची स्वाक्षरी",
      printDateLabel: "प्रिंट दिनांक",

      // Module 5: Risk Guide
      riskBannerTitle: "सोयाबीन परिस्थिती-आधारित जोखीम व तात्काळ कृती तक्ता",
      riskBannerSub: "शेतातील बदलत्या हवामानात येणाऱ्या मुख्य अडचणी आणि त्यावर शेतकऱ्याने काय करावे?",
      possibleRiskLabel: "संभाव्य धोका:",
      immediateActionLabel: "शेतकऱ्याने घ्यायची तात्काळ कृती",
      pollQuestion: "तुमच्या भागात गेल्या २–३ वर्षांत कोणत्या परिस्थितीमुळे जास्त नुकसान झाले आहे?",
      pollOption1: "पावसाचा मोठा खंड पडल्यामुळे",
      pollOption2: "काढणीच्या वेळी झालेल्या परतीच्या पावसामुळे",

      // Season Manager & Backup Modals
      manageSeasonsTitle: "हंगाम व शेत नोंदी व्यवस्थापन",
      manageRegistriesTooltip: "पीक नोंदी जोडा / हटवा",
      newSeasonNameLabel: "नवीन हंगाम / प्लॉटचे नाव",
      newSeasonNamePh: "उदा. खरीप हंगाम - नदीकाठ शेत",
      btnAddSeason: "नवीन नोंद तयार करा",
      btnDuplicate: "प्रत बनवा",
      btnDelete: "हटवा",
      activeTag: "सक्रिय",
      backupTitle: "डेटा बॅकअप (JSON)",
      backupModalDesc: "तुमच्या सर्व सोयाबीन हंगाम नोंदींची (एकूण {count} नोंदी) सुरक्षित प्रत डाउनलोड करा किंवा जुना बॅकअप पुन्हा लोड करा.",
      btnExportJson: "बॅकअप डाउनलोड (JSON)",
      btnImportJson: "बॅकअप अपलोड (JSON)",
      confirmDeleteTitle: "पीक नोंद हटवायची का?",
      confirmDeleteMsg: "तुम्हाला \"{name}\" ही नोंद कायमची हटवायची आहे का? ही कृती पूर्ववत करता येणार नाही.",
      btnConfirmDelete: "होय, हटवा",
      btnCancel: "रद्द करा",

      // Toasts
      toastSaved: "माहिती जतन केली",
      toastDatesUpdated: "पेरणी तारखेनुसार नियोजित तारखा भरल्या आहेत",
      toastPdfReady: "PDF रिपोर्ट कार्ड डाउनलोड झाले",
      toastPngReady: "PNG रिपोर्ट कार्ड डाउनलोड झाले",
      toastSeasonAdded: "नवीन पीक नोंद तयार झाली",
      toastSeasonDeleted: "पीक नोंद हटवली",
      toastBackupExported: "JSON बॅकअप डाउनलोड झाले",
      toastBackupImported: "बॅकअप यशस्वीरित्या लोड झाले",
      toastInvalidJson: "अवैध बॅकअप फाइल"
    },
    en: {
      appTitle: "Soybean Annual Crop Income Report Card",
      appSubtitle: "Kharif Season (June – October)",
      welcomeSubtitle: "Kharif Soybean Management, Expense & Annual Income Record Book for Farmers",
      welcomeFeature1: "Checklist",
      welcomeFeature2: "Schedule",
      welcomeFeature3: "Expenses & Income",
      welcomeFeature4: "Risk Guide",
      welcomeStartBtn: "Open Report Card",
      homeBtnTooltip: "Back to Welcome Page",
      selectSeason: "Select Season / Plot",
      quickSummary: "Season Summary",
      savedLabel: "Auto-Saved",
      checklistProgress: "Checklist Progress",
      totalExpenseA: "Total Expense (A)",
      totalBenefitB: "Total Income & Benefit (B)",
      netProfitLoss: "Net Profit / Loss (B – A)",
      backupBtnLabel: "Backup",
      sidebarCollapse: "Collapse menu",
      sidebarExpand: "Expand menu",

      // Nav tabs
      navFarmer: "Farmer Details",
      navFarmerShort: "Farmer",
      navChecklist: "Management Checklist",
      navChecklistShort: "Checklist",
      navSchedule: "Schedule & Log",
      navScheduleShort: "Schedule",
      navExpense: "Expense Report Card",
      navExpenseShort: "Expenses",
      navRisk: "Risk & Action Guide",
      navRiskShort: "Risk Guide",

      // Theme labels
      themeSystem: "System",
      themeLight: "Light",
      themeDark: "Dark",

      // Module 1: Farmer
      farmerBannerTitle: "Soybean Annual Crop Income Report Card",
      farmerBannerSub: "[ June – October ] • Crop Management & Expense Progress Book for Farmers",
      farmerIntro:
        "This report card (progress book) is specially designed for farmers in Maharashtra to record production expenses and crop management tasks. It highlights often-overlooked micro-practices in Kharif cultivation—especially pulses and oilseeds—providing actionable guidance to improve yield and efficiency next season.",
      farmerCardTitle: "Farmer & Farm Details",
      labelSeasonTitle: "Season / Plot Name",
      labelCropYear: "Soybean Crop Year",
      phCropYear: "e.g. 2026-27",
      labelSowingDate: "Sowing Date (for Schedule)",
      hintSowingDate: "Setting the sowing date automatically calculates planned dates in the Schedule tab.",
      labelFarmerName: "Farmer Name",
      labelMobile: "Mobile Number",
      labelVillage: "Village",
      labelPost: "Post Office",
      labelTaluka: "Taluka",
      labelDistrict: "District",
      labelFarmAddress: "Farm Address / Land Details (Gat No., Area, Soil Type)",
      phFarmerName: "e.g. Namdev Tokale",
      phMobile: "e.g. 98XXXXXXXX",
      phFarmAddress: "e.g. Gat No. 124, Area 4 Acres, Deep Black Soil",
      quickJumpChecklist: "Go to Checklist →",
      quickJumpExpense: "Go to Expenses →",

      // Module 2: Checklist
      checklistBannerTitle: "Soybean Crop Management & Yield Improvement Checklist",
      checklistBannerSub: "9 Lifecycle Stages Focused on Yield-Critical Practices",
      checklistIntro:
        "This checklist follows the Soybean crop lifecycle and sensitive yield stages. Practices that have a direct major impact on yield are marked with ⭐ (Important Action).",
      filterAll: "All Items",
      filterPending: "Pending Only",
      filterImportant: "⭐ Important Only",
      importantBadge: "Important Action",
      statTotalDone: "Tasks Completed",
      statImportantDone: "Important (⭐) Done",
      statCompletion: "Completion",

      // Module 3: Schedule
      scheduleBannerTitle: "Soybean Crop Management Schedule & Action Log",
      scheduleBannerSub: "10 Key Stages from Sowing to Harvesting & Threshing",
      btnAutoFillDates: "Auto-fill Planned Dates from Sowing Date",
      sowingDateNeeded: "Enter or update Sowing Date to auto-calculate planned dates:",
      colSr: "Sr.",
      colTask: "Activity / Task",
      colDuration: "Crop Stage (Days After Sowing)",
      colBestTime: "Optimal Timing & Purpose",
      colPlannedDate: "Planned Date",
      colActionDate: "Actual Action Date",
      colDone: "Status",
      doneLabel: "Done",
      pendingLabel: "Pending",

      // Module 4: Expense Report Card
      expenseBannerTitle: "Total Kharif Season Expenses As Follows:",
      expenseBannerSub: "Soybean Production Cost (A), Crop Yield Revenue & Subsidies (B), and Net Profit / Loss (B – A)",
      exportScopeLabel: "Export Scope:",
      scopeExpense: "Expense Report Card Only",
      scopeFull: "Full Report Card",
      btnPrint: "Print",
      btnDownloadPdf: "Download PDF",
      btnDownloadPng: "Download PNG",
      colExpenseItem: "Particulars / Nature of Work",
      colExpenseAmount: "Amount (₹)",
      naShort: "N/A",
      naFull: "N/A (—)",
      rowTotalA: "Total Season Expense (A)",
      rowProductionTitle: "Soybean Crop Production & Sale Income",
      labelQuintals: "Production (Quintals)",
      labelRatePerQuintal: "Selling Rate (₹ / Quintal)",
      productionFormulaHint: "{q} Quintal × ₹{r} / Quintal",
      rowTotalB: "Total Income & Benefit (B) (Crop Sale + Subsidy/Claim)",
      rowNetProfitLoss: "Net Profit / Loss (B – A)",
      profitBadge: "Profit",
      lossBadge: "Loss / Net Cost",
      addCustomExpense: "Add Custom Expense",
      addCustomBenefit: "Add Custom Benefit / Subsidy",
      customItemPlaceholder: "Enter custom item name...",
      expenseTip:
        "Tip: For any task or item with zero expense, toggle \"N/A\" so it is recorded as N/A (—) on the report card.",
      receiptTitle: "Attach Expense Proofs / Receipts (As Applicable):",
      receiptDesc:
        "You may attach seed & fertilizer purchase bills, crop insurance payment receipt, Govt procurement center (e.g. NAFED / MSP) sale receipt, or other expense bills with this report.",
      notesTitle: "Season Experience & Reflections",
      notesDesc: "(Record any special experience, mistake made, weather impact, or change planned for next year)",
      notesPlaceholder: "e.g. BBF sowing helped preserve moisture during the 15-day dry spell...",
      sigAgriOfficer: "Agri Officer / Assistant Signature",
      sigFarmer: "Farmer Signature",
      printDateLabel: "Date of Printout",

      // Module 5: Risk Guide
      riskBannerTitle: "Soybean Situation-Based Risk & Immediate Action Guide",
      riskBannerSub: "Key weather & pest challenges in changing conditions and what farmers should do immediately",
      possibleRiskLabel: "Possible Risk:",
      immediateActionLabel: "Immediate Actions for Farmer",
      pollQuestion: "Which situation caused the most crop loss in your area over the last 2–3 years?",
      pollOption1: "Long dry spell / break in monsoon rain",
      pollOption2: "Return / unseasonal rain during harvest",

      // Season Manager & Backup Modals
      manageSeasonsTitle: "Manage Crop Registries",
      manageRegistriesTooltip: "Add or Delete Crop Registries",
      newSeasonNameLabel: "New Season / Plot Name",
      newSeasonNamePh: "e.g. Kharif Season - Riverside Plot",
      btnAddSeason: "Create Registry",
      btnDuplicate: "Duplicate",
      btnDelete: "Delete",
      activeTag: "Active",
      backupTitle: "Data Backup (JSON)",
      backupModalDesc: "Download a safe JSON backup of all your Soybean crop registries ({count} records) or restore from a saved backup file.",
      btnExportJson: "Download Backup (JSON)",
      btnImportJson: "Restore Backup (JSON)",
      confirmDeleteTitle: "Delete Crop Registry?",
      confirmDeleteMsg: "Are you sure you want to permanently delete \"{name}\"? This action cannot be undone.",
      btnConfirmDelete: "Yes, Delete",
      btnCancel: "Cancel",

      // Toasts
      toastSaved: "Saved locally",
      toastDatesUpdated: "Planned dates calculated from sowing date",
      toastPdfReady: "PDF report card downloaded",
      toastPngReady: "PNG report card downloaded",
      toastSeasonAdded: "New crop registry added",
      toastSeasonDeleted: "Crop registry deleted",
      toastBackupExported: "JSON backup downloaded",
      toastBackupImported: "Backup restored successfully",
      toastInvalidJson: "Invalid JSON backup file"
    }
  };

  global.AppI18n = {
    getLang: function () {
      return localStorage.getItem("soybean_lang_v1") || "mr";
    },
    setLang: function (lang) {
      var valid = lang === "en" ? "en" : "mr";
      localStorage.setItem("soybean_lang_v1", valid);
      document.documentElement.lang = valid;
      return valid;
    },
    t: function (key, vars) {
      var lang = this.getLang();
      var str = (DICT[lang] && DICT[lang][key]) || DICT.mr[key] || key;
      if (vars) {
        Object.keys(vars).forEach(function (k) {
          str = str.replace("{" + k + "}", vars[k]);
        });
      }
      return str;
    },
    pick: function (obj) {
      if (!obj) return "";
      var lang = this.getLang();
      return obj[lang] || obj.mr || obj.en || "";
    }
  };
})(window);
