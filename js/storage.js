/* ==========================================================================
   Multi-Season/Plot Storage Engine (localStorage + JSON Backup)
   ========================================================================== */

(function (global) {
  "use strict";

  var STORE_KEY = "soybean_report_cards_v1";

  function generateId(prefix) {
    return (prefix || "rec") + "_" + Date.now().toString(36) + "_" + Math.random().toString(36).slice(2, 6);
  }

  function createEmptyRecord(title) {
    return {
      id: generateId("season"),
      seasonTitle: title || "खरीप हंगाम • मुख्य शेत",
      updatedAt: new Date().toISOString(),
      farmer: {
        cropYear: "",
        sowingDate: "",
        name: "",
        mobile: "",
        village: "",
        post: "",
        taluka: "",
        district: "",
        farmAddress: ""
      },
      checklist: {},
      schedule: {},
      expenses: {},
      naFlags: {},
      production: {
        quintals: "",
        ratePerQuintal: ""
      },
      customExpenses: [],
      customBenefits: [],
      receipts: {},
      notes: "",
      riskChecks: {},
      regionalLossCause: ""
    };
  }

  function loadStore() {
    try {
      var raw = localStorage.getItem(STORE_KEY);
      if (raw) {
        var parsed = JSON.parse(raw);
        if (parsed && Array.isArray(parsed.records) && parsed.records.length > 0) {
          parsed.records.forEach(function (r) {
            if (!r.production) {
              r.production = { quintals: "", ratePerQuintal: "" };
            }
          });
          return parsed;
        }
      }
    } catch (err) {
      console.warn("Could not load saved records:", err);
    }
    var initial = createEmptyRecord("खरीप हंगाम • मुख्य शेत");
    var store = { activeRecordId: initial.id, records: [initial] };
    saveStore(store);
    return store;
  }

  function saveStore(store) {
    try {
      localStorage.setItem(STORE_KEY, JSON.stringify(store));
    } catch (err) {
      console.warn("Could not persist records:", err);
    }
  }

  global.AppStorage = {
    loadStore: loadStore,
    saveStore: saveStore,
    createEmptyRecord: createEmptyRecord,
    generateId: generateId,

    getActiveRecord: function (store) {
      var found = store.records.find(function (r) {
        return r.id === store.activeRecordId;
      });
      if (!found) {
        found = store.records[0];
        store.activeRecordId = found.id;
      }
      return found;
    },

    addRecord: function (store, title) {
      var rec = createEmptyRecord(title);
      store.records.unshift(rec);
      store.activeRecordId = rec.id;
      saveStore(store);
      return rec;
    },

    duplicateRecord: function (store, sourceId, newTitle) {
      var src = store.records.find(function (r) { return r.id === sourceId; });
      if (!src) return null;
      var copy = JSON.parse(JSON.stringify(src));
      copy.id = generateId("season");
      copy.seasonTitle = newTitle || (src.seasonTitle + " (Copy)");
      copy.updatedAt = new Date().toISOString();
      store.records.unshift(copy);
      store.activeRecordId = copy.id;
      saveStore(store);
      return copy;
    },

    deleteRecord: function (store, recordId) {
      if (store.records.length <= 1) return false;
      store.records = store.records.filter(function (r) { return r.id !== recordId; });
      if (store.activeRecordId === recordId) {
        store.activeRecordId = store.records[0].id;
      }
      saveStore(store);
      return true;
    }
  };
})(window);
