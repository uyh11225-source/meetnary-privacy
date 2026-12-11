(function () {
  const PREFERENCE_KEY = "meetnary-legal-lang-preference";
  const CONTENT_LANGS = ["ko", "en", "ja", "zh"];

  function detectBrowserContentLang() {
    const tags =
      typeof navigator !== "undefined" && navigator.languages?.length
        ? navigator.languages
        : [navigator.language || "en"];

    for (const tag of tags) {
      const primary = String(tag).trim().replaceAll("_", "-").toLowerCase().split("-")[0];

      if (primary === "ko") {
        return "ko";
      }

      if (primary === "ja") {
        return "ja";
      }

      if (primary === "zh") {
        return "zh";
      }

      if (primary === "en") {
        return "en";
      }
    }

    return "en";
  }

  function resolvePreference(stored) {
    if (stored === "auto") {
      return "auto";
    }

    if (CONTENT_LANGS.includes(stored)) {
      return stored;
    }

    return "auto";
  }

  function getEffectiveContentLang(preference) {
    if (preference === "auto") {
      return detectBrowserContentLang();
    }

    return CONTENT_LANGS.includes(preference) ? preference : "en";
  }

  function setPreference(preference) {
    const resolved = resolvePreference(preference);
    const contentLang = getEffectiveContentLang(resolved);

    document.documentElement.lang = contentLang;
    localStorage.setItem(PREFERENCE_KEY, resolved);

    document.querySelectorAll("[lang-panel]").forEach((panel) => {
      panel.classList.toggle(
        "active",
        panel.getAttribute("lang-panel") === contentLang,
      );
    });

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.classList.toggle(
        "active",
        btn.getAttribute("data-lang-btn") === resolved,
      );
    });
  }

  function init() {
    const params = new URLSearchParams(window.location.search);
    const queryPref = params.get("lang");

    if (queryPref === "auto" || CONTENT_LANGS.includes(queryPref)) {
      setPreference(queryPref);
    } else {
      const stored = localStorage.getItem(PREFERENCE_KEY);
      setPreference(stored ?? "auto");
    }

    document.querySelectorAll("[data-lang-btn]").forEach((btn) => {
      btn.addEventListener("click", () => {
        setPreference(btn.getAttribute("data-lang-btn"));
      });
    });
  }

  if (document.readyState === "loading") {
    document.addEventListener("DOMContentLoaded", init);
  } else {
    init();
  }
})();