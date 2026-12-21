/* Radio Simé · barre de lecture (21 décembre 2026).
   La playlist « Radio Simé » de Simé sur Spotify, jouée dans le lecteur officiel de Spotify, affiché tel quel :
   les conditions de Spotify interdisent de le modifier ou de le masquer (https://developer.spotify.com/documentation/embeds/terms).
   La barre noire de Simé ouvre et replie ce lecteur. La musique ne démarre jamais seule.
   Sans compte Spotify connecté, Spotify peut ne jouer que des extraits de moins de 30 secondes
   (https://developer.spotify.com/documentation/embeds/tutorials/troubleshooting).
   Chaque page du site est une page à part : la lecture s'arrête au changement de page, la barre reste ouverte (localStorage « sa-radio »).
   Pour changer de bande-son : remplacer RADIO.playlist par l'identifiant d'une autre playlist Spotify (open.spotify.com/playlist/<identifiant>). */
(function () {
  var RADIO = {
    playlist: "1jCam13p6jtAfz4LarXaDy",
    titre: { fr: "Radio Simé · la bande-son de Simé", en: "Radio Simé · Simé's soundtrack" }
  };
  var KEY = "sa-radio";
  var en = false; try { en = (localStorage.getItem("sa-lang") || "fr") === "en" || /[?&]lang=en\b/.test(location.search); } catch (e) {}
  var T = en
    ? { radio: "Radio Simé", open: "Open Radio Simé", close: "Fold the radio", fold: "Fold", play: "Listen", listen: "Listen on Spotify", tab: "new tab" }
    : { radio: "Radio Simé", open: "Ouvrir la Radio Simé", close: "Replier la radio", fold: "Replier", play: "Écouter", listen: "Écouter sur Spotify", tab: "nouvel onglet" };
  var url = "https://open.spotify.com/playlist/" + RADIO.playlist;
  var embed = "https://open.spotify.com/embed/playlist/" + RADIO.playlist + "?utm_source=generator&theme=0";

  var st = { open: false };
  try { var s = JSON.parse(localStorage.getItem(KEY) || "{}"); st.open = !!s.open; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  /* L'épi d'orge de l'herbier Simé (Karl Blossfeldt, domaine public), passé en blanc sur la barre noire */
  var EPI = "<img class='sr-epi' src='herbier/hordeum.png' alt=''>";
  var PLAY = "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M8 5.5v13l10.5-6.5z' fill='currentColor' stroke='none'/></svg>";

  var css = document.createElement("style");
  /* 21 déc. : barre noire fixe de 40 px, en bas de toutes les pages, sur toute la largeur (demande de Laury).
     Sélecteurs en « .sr .sr-… » : « .sr button{background:none} » effaçait le fond noir de l'ancien onglet. */
  css.textContent =
    ".sr{position:fixed;left:0;right:0;bottom:0;z-index:58;font-family:var(--font-sans);color:var(--on-ink)}" +
    ".sr svg{width:14px;height:14px}" +
    ".sr button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;display:inline-flex;align-items:center}" +
    ".sr button:focus-visible,.sr a:focus-visible{outline:2px solid var(--focus);outline-offset:2px}" +
    ".sr-epi{height:18px;width:auto;filter:invert(1) brightness(1.1);display:block}" +
    ".sr .sr-tab{width:100%;height:calc(40px + env(safe-area-inset-bottom,0px));box-sizing:border-box;padding:0 max(16px,env(safe-area-inset-right,0px)) env(safe-area-inset-bottom,0px) max(16px,env(safe-area-inset-left,0px));background:var(--ink);justify-content:space-between;gap:12px;border-top:1px solid var(--ink)}" +
    ".sr-lab{display:flex;align-items:center;gap:10px;font:600 10px/1 var(--font-sans);letter-spacing:.14em;text-transform:uppercase}" +
    ".sr-act{display:inline-flex;align-items:center;gap:6px;font:400 11px/1 var(--font-mono)}" +
    ".sr-act .sr-off{display:none}.sr.is-open .sr-act .sr-on{display:none}.sr.is-open .sr-act .sr-off{display:inline}" +
    /* Lecteur ouvert : au-dessus de la barre, à gauche ; pleine largeur sur téléphone */
    ".sr .sr-panel{position:absolute;left:max(12px,env(safe-area-inset-left,0px));bottom:100%;margin-bottom:8px;background:var(--ink);width:min(420px,calc(100vw - 24px));box-sizing:border-box;padding:10px;display:flex;flex-direction:column;gap:8px}" +
    ".sr:not(.is-open) .sr-panel{left:-9999px;width:1px;height:1px;overflow:hidden;padding:0}" +
    ".sr-frame{display:block;width:100%;height:152px;border:0;border-radius:12px;background:#121212}" +
    ".sr-src{font:400 11px/1 var(--font-mono);color:var(--photocopy);text-decoration:underline;text-underline-offset:3px;align-self:flex-start}" +
    /* Place pour la barre : le bas des pages, le bouton du plan, la barre de réservation de la location */
    ".sr-space{height:40px}" +
    ".pt-pill{bottom:calc(52px + env(safe-area-inset-bottom,0px))!important}" +
    ".lb-bar{bottom:calc(40px + env(safe-area-inset-bottom,0px))!important}" +
    "body:has(.lb-bar) .pt-pill{bottom:calc(124px + env(safe-area-inset-bottom,0px))!important}" +
    "@media (max-width:900px){body:has(.lb-bar) .pt-pill{bottom:calc(172px + env(safe-area-inset-bottom,0px))!important}}" +
    "body:has(.sr.is-open) .pt-pill{bottom:calc(272px + env(safe-area-inset-bottom,0px))!important}" +
    ".sr .sr-tab,.sr .sr-tab *{text-decoration:none}" +
    "body:has(.lt-d:not([hidden])) .sr,body:has(.sa-drawer.is-open) .sr{visibility:hidden}" +
    "@media (max-width:640px){.sr .sr-panel{left:0;width:100%;margin-bottom:0}}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.className = "sr"; box.setAttribute("data-sa-lang", ""); box.setAttribute("role", "region"); box.setAttribute("aria-label", T.radio);
  box.innerHTML =
    "<div class='sr-panel'><div class='sr-slot'></div>" +
      "<a class='sr-src' href='" + url + "' target='_blank' rel='noopener' aria-label='" + T.listen + " (" + T.tab + ")'>" + T.listen + " ↗</a></div>" +
    "<button class='sr-tab' type='button' aria-label='" + T.open + "' aria-expanded='false'><span class='sr-lab'>" + EPI + T.radio + "</span>" +
      "<span class='sr-act'><span class='sr-on'>( " + T.play + " </span>" + "<span class='sr-on'>" + PLAY + "</span><span class='sr-on'> )</span><span class='sr-off'>( " + T.fold + " — )</span></span></button>";
  document.body.appendChild(box);
  var page = document.querySelector(".sa-page");
  if (page) { var sp = document.createElement("div"); sp.className = "sr-space"; sp.setAttribute("aria-hidden", "true"); page.appendChild(sp); }

  var tab = box.querySelector(".sr-tab");
  /* Le lecteur Spotify n'est chargé qu'à la première ouverture : aucune requête vers Spotify tant que la cliente n'a rien demandé */
  function load() {
    if (box.querySelector(".sr-frame")) return;
    var f = document.createElement("iframe");
    f.className = "sr-frame"; f.title = RADIO.titre[en ? "en" : "fr"]; f.loading = "lazy";
    f.allow = "autoplay; clipboard-write; encrypted-media; fullscreen; picture-in-picture";
    f.src = embed;
    box.querySelector(".sr-slot").appendChild(f);
  }
  function ui() {
    box.classList.toggle("is-open", st.open);
    tab.setAttribute("aria-expanded", st.open ? "true" : "false"); tab.setAttribute("aria-label", st.open ? T.close : T.open);
  }
  /* Un clic ouvre ou replie le lecteur. Replier ne coupe pas la musique : le lecteur sort de l'écran mais continue de jouer */
  tab.addEventListener("click", function () { st.open = !st.open; save(); if (st.open) load(); ui(); });
  if (st.open) load();
  ui();
  window.__saRadio = { config: RADIO, state: st };
})();
