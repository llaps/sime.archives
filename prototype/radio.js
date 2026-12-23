/* Radio Simé · barre de lecture (21 décembre 2026).
   La playlist « Radio Simé » de Simé sur Spotify, jouée dans le lecteur officiel de Spotify, affiché tel quel :
   les conditions de Spotify interdisent de le modifier ou de le masquer (https://developer.spotify.com/documentation/embeds/terms).
   La barre noire de Simé ouvre et replie ce lecteur. La musique ne démarre jamais seule.
   Sans compte Spotify connecté, Spotify peut ne jouer que des extraits de moins de 30 secondes
   (https://developer.spotify.com/documentation/embeds/tutorials/troubleshooting).
   La lecture continue d'une page à l'autre (voir « coquille » plus bas). Le lecteur se replie au clic à l'extérieur ou avec Échap.
   Pour changer de bande-son : remplacer RADIO.playlist par l'identifiant d'une autre playlist Spotify (open.spotify.com/playlist/<identifiant>). */
(function () {
  var RADIO = {
    playlist: "1jCam13p6jtAfz4LarXaDy",
    titre: { fr: "Radio Simé · la bande-son de Simé", en: "Radio Simé · Simé's soundtrack" }
  };
  /* Lecture continue d'une page à l'autre (21 déc., demande de Laury, « comme sur SoundCloud »).
     Au premier clic sur la radio, la page courante devient une « coquille » : le site s'affiche dans un cadre plein écran
     et la navigation se fait dans ce cadre, pendant que le lecteur reste dans la coquille et continue de jouer.
     L'adresse et le titre de l'onglet suivent la page affichée. Sans clic sur la radio, rien ne change.
     Cette partie-ci tourne dans la page affichée dans le cadre : elle ne crée pas de second bouton
     et transmet à la coquille l'adresse, le titre et l'état des tiroirs. */
  var shellHost = null;
  try { if (window.parent !== window && window.parent.__saRadioShell) shellHost = window.parent.__saRadioShell; } catch (e) {}
  if (shellHost) {
    var queued = false;
    var sync = function () {
      queued = false;
      shellHost.sync(location.href, document.title, {
        hide: !!document.querySelector(".lt-d:not([hidden]), .sa-drawer.is-open"),
        lb: !!document.querySelector(".lb-bar"),
        head: !!document.querySelector("[data-action='radio']")
      });
    };
    var later = function () { if (!queued) { queued = true; requestAnimationFrame(sync); } };
    new MutationObserver(later).observe(document.documentElement, { subtree: true, childList: true, attributes: true, attributeFilter: ["class", "hidden"] });
    window.addEventListener("hashchange", later);
    document.addEventListener("pointerdown", function (e) { if (!e.target.closest("[data-action='radio']")) shellHost.fold(); }, true);
    /* Fiche produit sur mobile : l'icône de l'en-tête pilote le lecteur de la coquille */
    document.addEventListener("click", function (e) { if (e.target.closest("[data-action='radio']")) shellHost.toggle(); });
    document.addEventListener("keydown", function (e) { if (e.key === "Escape") shellHost.fold(); });
    sync();
    return;
  }

  var KEY = "sa-radio";
  var en = false; try { en = (localStorage.getItem("sa-lang") || "fr") === "en" || /[?&]lang=en\b/.test(location.search); } catch (e) {}
  var T = en
    ? { radio: "Radio Simé", open: "Open Radio Simé", close: "Fold the radio", fold: "Fold", play: "Listen", next: "Next track", listen: "Listen on Spotify", tab: "new tab" }
    : { radio: "Radio Simé", open: "Ouvrir la Radio Simé", close: "Replier la radio", fold: "Replier", play: "Écouter", next: "Morceau suivant", listen: "Écouter sur Spotify", tab: "nouvel onglet" };
  var url = "https://open.spotify.com/playlist/" + RADIO.playlist;
  var embed = "https://open.spotify.com/embed/playlist/" + RADIO.playlist + "?utm_source=generator&theme=0";

  var st = { open: false };
  /* 21 déc. : le lecteur s'ouvre toujours replié à l'arrivée sur une page (Laury : il ne doit pas rester ouvert) */
  try { localStorage.removeItem(KEY); } catch (e) {}
  function save() {}

  /* L'épi d'orge de l'herbier Simé (Karl Blossfeldt, domaine public), passé en blanc sur la barre noire */
  var EPI = "<img class='sr-epi' src='herbier/hordeum.png' alt=''>";
  var PLAY = "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M8 5.5v13l10.5-6.5z' fill='currentColor' stroke='none'/></svg>";

  var css = document.createElement("style");
  /* 21 déc. : bouton noir fixe en bas à gauche, au format du bouton « Plan du prototype » (demande de Laury).
     Sélecteurs en « .sr .sr-… » : « .sr button{background:none} » effaçait le fond noir. */
  css.textContent =
    ".sr{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:58;font-family:var(--font-sans);color:var(--on-ink)}" +
    ".sr svg{width:12px;height:12px}" +
    ".sr button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;display:inline-flex;align-items:center}" +
    ".sr button:focus-visible,.sr a:focus-visible{outline:2px solid var(--focus);outline-offset:2px}" +
    ".sr-epi{height:16px;width:auto;filter:invert(1) brightness(1.1);display:block}" +
    ".sr .sr-tab{height:34px;padding:0 12px 0 10px;gap:8px;background:var(--ink);font:600 10px/1 var(--font-sans);letter-spacing:.14em;text-transform:uppercase}" +
    ".sr .sr-tab,.sr .sr-tab *{text-decoration:none}" +
    ".sr-lab{display:flex;align-items:center;gap:8px}" +
    ".sr-act{display:inline-flex;align-items:center}" +
    ".sr-act .sr-off{display:none}.sr.is-open .sr-act .sr-on{display:none}.sr.is-open .sr-act .sr-off{display:inline}" +
    /* Lecteur ouvert : au-dessus du bouton */
    ".sr .sr-panel{position:absolute;left:0;bottom:100%;margin-bottom:8px;background:var(--ink);width:min(420px,calc(100vw - 24px));box-sizing:border-box;padding:10px;display:flex;flex-direction:column;gap:8px}" +
    ".sr:not(.is-open) .sr-panel{left:-9999px;width:1px;height:1px;overflow:hidden;padding:0}" +
    ".sr-frame{display:block;width:100%;height:152px;border:0;border-radius:12px;background:#121212}" +
    ".sr-foot{display:flex;justify-content:space-between;align-items:baseline;gap:12px}.sr-foot .sr-src{align-self:auto}" +
    ".sr .sr-next{display:none;font:400 11px/1 var(--font-mono);color:var(--on-ink);padding:0;text-decoration:underline;text-underline-offset:3px}.sr.is-shuffle .sr-next{display:inline-flex}" +
    ".sr-src{font:400 11px/1 var(--font-mono);color:var(--photocopy);text-decoration:underline;text-underline-offset:3px;align-self:flex-start}" +
    /* Au-dessus de la barre de réservation de la location, comme le bouton du plan ; masqué quand un tiroir est ouvert */
    "body:has(.lb-bar) .sr{bottom:calc(84px + env(safe-area-inset-bottom,0px))}" +
    "@media (max-width:900px){body:has(.lb-bar) .sr{bottom:calc(132px + env(safe-area-inset-bottom,0px))}}" +
    "body:has(.lt-d:not([hidden])) .sr,body:has(.sa-drawer.is-open) .sr{visibility:hidden}" +
    /* Fiche produit mobile : pas de bouton flottant, le lecteur s'ouvre sous l'en-tête */
    "html.sr-head .sr .sr-tab{display:none}html.sr-head .sr{top:100px;bottom:auto}html.sr-head .sr.is-open .sr-panel{position:static;margin:0}" +
    /* Coquille de lecture continue */
    ".sr-shell{position:fixed;inset:0;width:100%;height:100%;border:0;z-index:1;background:var(--paper);visibility:hidden}" +
    "html.sr-on .sr-shell{visibility:visible}html.sr-on body>*:not(.sr):not(.sr-shell){display:none!important}" +
    "html.sr-hide .sr{visibility:hidden}html.sr-lb .sr{bottom:calc(84px + env(safe-area-inset-bottom,0px))}" +
    "@media (max-width:900px){html.sr-lb .sr{bottom:calc(132px + env(safe-area-inset-bottom,0px))}}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.className = "sr"; box.setAttribute("data-sa-lang", ""); box.setAttribute("role", "region"); box.setAttribute("aria-label", T.radio);
  box.innerHTML =
    "<div class='sr-panel'><div class='sr-slot'></div>" +
      "<div class='sr-foot'><a class='sr-src' href='" + url + "' target='_blank' rel='noopener' aria-label='" + T.listen + " (" + T.tab + ")'>" + T.listen + " ↗</a>" +
      "<button class='sr-next' type='button'>" + T.next + " →</button></div></div>" +
    "<button class='sr-tab' type='button' aria-label='" + T.open + "' aria-expanded='false'><span class='sr-lab'>" + EPI + T.radio + "</span>" +
      "<span class='sr-act'><span class='sr-on'>" + PLAY + "</span><span class='sr-off'>—</span></span></button>";
  document.body.appendChild(box);

  var tab = box.querySelector(".sr-tab");
  /* Lecture au clic sur le bouton (21 déc., demande de Laury) : le lecteur est piloté par l'API iFrame de Spotify
     (https://developer.spotify.com/documentation/embeds/references/iframe-api), qui permet play().
     Le lecteur se prépare dès que la souris approche du bouton, pour que la musique parte au clic.
     Spotify prévient que play() peut être bloqué par certains navigateurs (Safari sans geste de la cliente) :
     dans ce cas le lecteur s'ouvre et il suffit de cliquer sur sa propre touche lecture. */
  var ctrl = null, ready = false, wantPlay = false, started = false;
  function styleFrame() { var f = box.querySelector(".sr-slot iframe"); if (f) { f.className = "sr-frame"; f.title = RADIO.titre[en ? "en" : "fr"]; } }
  function plain() {
    if (box.querySelector(".sr-slot iframe")) return;
    var f = document.createElement("iframe");
    f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    f.src = embed; box.querySelector(".sr-slot").appendChild(f); styleFrame();
  }
  /* Lecture aléatoire (21 déc., demande de Laury) : le lecteur de Spotify n'a pas de mode aléatoire.
     radio-tracks.json contient les morceaux de la playlist, mis à jour chaque nuit par .github/workflows/radio.yml.
     Simé tire les morceaux dans un ordre au hasard, sans répétition avant d'avoir tout passé, et enchaîne à la fin de chacun.
     Sans liste (fichier vide ou absent), le lecteur joue la playlist dans son ordre. */
  var queue = [], qi = -1, paused = true, endedFor = null, list = null;
  function shuffle(a) { a = a.slice(); for (var i = a.length - 1; i > 0; i--) { var j = Math.floor(Math.random() * (i + 1)), t = a[i]; a[i] = a[j]; a[j] = t; } return a; }
  function nextId() { qi++; if (qi >= queue.length) { var last = queue[queue.length - 1]; queue = shuffle(list); if (queue.length > 1 && queue[0] === last) queue.push(queue.shift()); qi = 0; } return queue[qi]; }
  /* Enchaînement (23 déc., retour de Laury : un seul titre puis arrêt). Trois garde-fous :
     la fin se repère aussi quand Spotify s'arrête et revient à zéro (ses mises à jour peuvent sauter les dernières secondes),
     une minuterie prend le relais si aucune mise à jour n'arrive,
     et play() est relancé quelques fois après loadUri(), qui recharge le lecteur et ignore un play() trop rapide.
     Sur iPhone et iPad, Safari refuse de lancer un son sans un geste de la cliente : la page ne peut pas passer au morceau
     suivant elle-même. Le lecteur y joue donc la playlist entière, et c'est Spotify qui enchaîne (dans l'ordre de la playlist). */
  var iOS = /iP(hone|ad|od)/.test(navigator.userAgent) || (navigator.platform === "MacIntel" && navigator.maxTouchPoints > 1);
  var lastU = null, lastPos = 0, lastDur = 0, endTimer = 0, want = null, tries = [];
  function clearTries() { tries.forEach(clearTimeout); tries = []; }
  function next() {
    if (!ctrl || !list) return;
    clearTimeout(endTimer); clearTries(); endedFor = null; lastU = null; lastPos = 0; lastDur = 0;
    want = "spotify:track:" + nextId(); ctrl.loadUri(want); ctrl.play();
    [400, 1200, 2500, 4500].forEach(function (t) { tries.push(setTimeout(function () { if (want && ctrl) ctrl.play(); }, t)); });
  }
  function ended(u) { if (endedFor === u) return; endedFor = u; clearTimeout(endTimer); setTimeout(next, 300); }
  function onUpdate(d) {
    var u = d.playingURI, pos = d.position || 0, dur = d.duration || 0;
    paused = !!d.isPaused;
    if (want && !paused && (!u || u === want)) { want = null; clearTries(); }
    if (!list) return;
    if (u !== lastU) { lastU = u; lastPos = 0; lastDur = 0; }
    if (dur > 0 && pos >= dur - 1500) { ended(u); return; }
    if (paused && lastDur > 0 && lastPos >= lastDur - 4000 && pos < 1500) { ended(u); return; }
    lastPos = pos; lastDur = dur;
    clearTimeout(endTimer);
    if (!paused && dur > 0) endTimer = setTimeout(function () { if (lastU === u && !paused) ended(u); }, dur - pos + 2500);
  }
  function load() {
    if (started) return; started = true;
    var host = document.createElement("div"); box.querySelector(".sr-slot").appendChild(host);
    function make(API) {
      var uri = list ? "spotify:track:" + nextId() : "spotify:playlist:" + RADIO.playlist;
      API.createController(host, { uri: uri, width: "100%", height: 152 }, function (c) {
        ctrl = c; styleFrame();
        c.addListener("ready", function () { ready = true; styleFrame(); if (wantPlay) { wantPlay = false; c.play(); } });
        c.addListener("playback_update", function (e) { onUpdate((e && e.data) || {}); });
      });
    }
    var api = null, gotList = false;
    function go() { if (api && gotList) make(api); }
    window.onSpotifyIframeApiReady = function (API) { api = API; go(); };
    fetch("radio-tracks.json", { cache: "no-cache" }).then(function (r) { return r.ok ? r.json() : null; }).catch(function () { return null; }).then(function (j) {
      var t = j && j.tracks; if (t && t.length > 1 && !iOS) { list = t; queue = shuffle(t); box.classList.add("is-shuffle"); }
      gotList = true; go();
    });
    var sc = document.createElement("script"); sc.src = "https://open.spotify.com/embed/iframe-api/v1"; sc.async = true;
    sc.onerror = function () { if (host.parentNode) host.parentNode.removeChild(host); plain(); };
    document.head.appendChild(sc);
  }
  var shell = null;
  window.__saRadioShell = {
    sync: function (href, title, f) {
      try { if (href !== location.href) history.replaceState(null, "", href); } catch (e) {}
      document.title = title;
      document.documentElement.classList.toggle("sr-hide", !!f.hide);
      document.documentElement.classList.toggle("sr-lb", !!f.lb);
      document.documentElement.classList.toggle("sr-head", !!f.head);
    },
    toggle: function () { tab.click(); },
    fold: function () { fold(); }
  };
  function enterShell() {
    if (shell) return;
    var page = document.querySelector(".sa-page"), y = page ? page.scrollTop : 0;
    shell = document.createElement("iframe");
    shell.className = "sr-shell"; shell.title = document.title;
    shell.addEventListener("load", function first() {
      shell.removeEventListener("load", first);
      try { var p = shell.contentDocument.querySelector(".sa-page"); if (p) p.scrollTop = y; } catch (e) {}
      document.documentElement.classList.add("sr-on");
    });
    shell.src = location.href;
    document.body.appendChild(shell);
  }
  function play() { if (ctrl && ready) { if (paused) ctrl.play(); } else wantPlay = true; }
  function ui() {
    box.classList.toggle("is-open", st.open);
    tab.setAttribute("aria-expanded", st.open ? "true" : "false"); tab.setAttribute("aria-label", st.open ? T.close : T.open);
  }
  /* Un clic ouvre ou replie le lecteur. Replier ne coupe pas la musique : le lecteur sort de l'écran mais continue de jouer */
  box.querySelector(".sr-next").addEventListener("click", function () { next(); });
  tab.addEventListener("pointerenter", load);
  tab.addEventListener("focus", load);
  tab.addEventListener("click", function () { st.open = !st.open; save(); if (st.open) { load(); play(); enterShell(); } ui(); });
  /* Un clic hors du lecteur, ou la touche Échap, le replie (la musique continue) */
  function fold() { if (!st.open) return; st.open = false; ui(); }
  document.addEventListener("pointerdown", function (e) { if (!box.contains(e.target) && !e.target.closest("[data-action='radio']")) fold(); }, true);
  /* 23 déc. : sur la fiche produit mobile, une icône dans l'en-tête remplace le bouton flottant, qui couvrait le texte.
     Le lecteur s'ouvre alors sous l'en-tête. */
  var headBtn = document.querySelector("[data-action='radio']");
  if (headBtn) document.documentElement.classList.add("sr-head");
  document.addEventListener("click", function (e) { if (e.target.closest("[data-action='radio']")) tab.click(); });
  document.addEventListener("keydown", function (e) { if (e.key === "Escape" && st.open) { fold(); tab.focus(); } });
  if (st.open) load();
  ui();
  window.__saRadio = { config: RADIO, state: st };
})();
