(function () {
  var root = document.querySelector("[data-setup-cta]");
  if (!root) return;

  var link = root.querySelector("[data-setup-link]") || root;
  var verEl = root.querySelector("[data-setup-version]");
  var lang = (document.documentElement.lang || "en").toLowerCase();

  function versionPrefix() {
    if (lang.indexOf("pt") === 0) return "Versão: ";
    if (lang.indexOf("es") === 0) return "Versión: ";
    if (lang.indexOf("fr") === 0) return "Version : ";
    if (lang.indexOf("zh") === 0) return "版本：";
    return "Version: ";
  }

  function apply(version, setupUrl) {
    var v = String(version || "").replace(/^v/i, "").trim();
    if (!v) return false;
    if (verEl) verEl.textContent = versionPrefix() + v;
    if (setupUrl && link && link.setAttribute) link.setAttribute("href", setupUrl);
    return true;
  }

  apply(link.getAttribute("data-fallback-version"), link.getAttribute("data-fallback-setup"));

  fetch("latest.json?ts=" + Date.now(), { cache: "no-store" })
    .then(function (res) {
      if (!res.ok) throw new Error("local " + res.status);
      return res.json();
    })
    .then(function (data) {
      apply(data.version, data.setup);
    })
    .catch(function () {
      return fetch("https://api.github.com/repos/renatotuller/droidguardian-releases/releases/latest")
        .then(function (res) {
          if (!res.ok) throw new Error("api " + res.status);
          return res.json();
        })
        .then(function (data) {
          var tag = (data.tag_name || "").replace(/^v/i, "").trim();
          var assets = data.assets || [];
          var setupUrl = null;
          for (var i = 0; i < assets.length; i++) {
            var name = assets[i].name || "";
            if (/\.exe$/i.test(name)) {
              setupUrl = assets[i].browser_download_url || null;
              break;
            }
          }
          apply(tag, setupUrl);
        });
    })
    .catch(function () {
      /* mantém o texto e o link já escritos na página */
    });
})();
