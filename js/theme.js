/* ==========================================================================
   Theme Engine: Pure White Light, Pure Black Dark, & IST System Auto-Switch
   ========================================================================== */

(function (global) {
  "use strict";

  var THEME_KEY = "soybean_theme_pref_v1";

  function getISTParts() {
    var now = new Date();
    var hourFmt = new Intl.DateTimeFormat("en-US", {
      timeZone: "Asia/Kolkata",
      hour: "numeric",
      hour12: false
    });
    var timeFmt = new Intl.DateTimeFormat("en-IN", {
      timeZone: "Asia/Kolkata",
      hour: "2-digit",
      minute: "2-digit",
      hour12: true
    });
    var hour = parseInt(hourFmt.format(now), 10);
    if (hour === 24) hour = 0;
    return {
      hour: hour,
      formattedTime: timeFmt.format(now)
    };
  }

  function resolveTheme(pref) {
    if (pref === "light") return "light";
    if (pref === "dark") return "dark";
    // System = Indian Standard Time (IST): 6:00 AM - 5:59 PM Light, 6:00 PM - 5:59 AM Dark
    var ist = getISTParts();
    return ist.hour >= 6 && ist.hour < 18 ? "light" : "dark";
  }

  function applyTheme(pref) {
    var activePref = pref || getPref();
    var resolved = resolveTheme(activePref);
    var root = document.documentElement;
    root.setAttribute("data-theme-pref", activePref);
    root.setAttribute("data-resolved-theme", resolved);

    var metaTheme = document.querySelector('meta[name="theme-color"]');
    if (metaTheme) {
      metaTheme.setAttribute("content", resolved === "dark" ? "#000000" : "#FFFFFF");
    }
    return {
      pref: activePref,
      resolved: resolved,
      ist: getISTParts()
    };
  }

  function getPref() {
    return localStorage.getItem(THEME_KEY) || "system";
  }

  function setPref(pref) {
    var valid = pref === "light" || pref === "dark" ? pref : "system";
    localStorage.setItem(THEME_KEY, valid);
    return applyTheme(valid);
  }

  global.AppTheme = {
    getPref: getPref,
    setPref: setPref,
    applyTheme: applyTheme,
    getISTParts: getISTParts,
    startClock: function (onTick) {
      applyTheme();
      return setInterval(function () {
        var info = applyTheme();
        if (typeof onTick === "function") onTick(info);
      }, 30000);
    }
  };
})(window);
