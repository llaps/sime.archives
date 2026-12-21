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
    ? { radio: "Radio Simé", open: "Open Radio Simé", close: "Fold the radio", fold: "Fold", listen: "Listen on Spotify", tab: "new tab" }
    : { radio: "Radio Simé", open: "Ouvrir la Radio Simé", close: "Replier la radio", fold: "Replier", listen: "Écouter sur Spotify", tab: "nouvel onglet" };
  var url = "https://open.spotify.com/playlist/" + RADIO.playlist;
  var embed = "https://open.spotify.com/embed/playlist/" + RADIO.playlist + "?utm_source=generator&theme=0";

  var st = { open: false };
  try { var s = JSON.parse(localStorage.getItem(KEY) || "{}"); st.open = !!s.open; } catch (e) {}
  function save() { try { localStorage.setItem(KEY, JSON.stringify(st)); } catch (e) {} }

  /* L'épi d'orge de l'herbier Simé (Karl Blossfeldt, domaine public), passé en blanc sur la barre noire */
  var EPI = "<img class='sr-epi' src='herbier/hordeum.png' alt=''>";
  var PLAY = "<svg viewBox='0 0 24 24' aria-hidden='true'><path d='M8 5.5v13l10.5-6.5z' fill='currentColor' stroke='none'/></svg>";

  var css = document.createElement("style");
  css.textContent =
    ".sr{position:fixed;left:max(12px,env(safe-area-inset-left,0px));bottom:calc(12px + env(safe-area-inset-bottom,0px));z-index:58;font-family:var(--font-sans);color:var(--on-ink)}" +
    ".sr svg{width:16px;height:16px}" +
    ".sr button{font:inherit;color:inherit;background:none;border:0;cursor:pointer;display:inline-flex;align-items:center;justify-content:center}" +
    ".sr button:focus-visible,.sr a:focus-visible{outline:2px solid var(--focus);outline-offset:2px}" +
    ".sr-epi{height:18px;width:auto;filter:invert(1) brightness(1.1);display:block}" +
    /* Onglet replié */
    ".sr-tab{height:34px;padding:0 12px 0 10px;gap:8px;background:var(--ink);font:600 10px/1 var(--font-sans)!important;letter-spacing:.14em;text-transform:uppercase}" +
    ".sr.is-open .sr-tab{display:none}" +
    /* Panneau ouvert : la barre de Simé autour du lecteur Spotify */
    ".sr-panel{background:var(--ink);width:min(420px,calc(100vw - 24px));box-sizing:border-box;padding:8px 10px 10px;display:flex;flex-direction:column;gap:8px}" +
    ".sr:not(.is-open) .sr-panel{position:absolute;left:-9999px;width:1px;height:1px;overflow:hidden}" +
    ".sr-head{display:flex;align-items:center;justify-content:space-between;gap:12px}" +
    ".sr-lab{display:flex;align-items:center;gap:8px;font:600 10px/1 var(--font-sans);letter-spacing:.14em;text-transform:uppercase}" +
    ".sr-fold{font:400 11px/1 var(--font-mono)!important;height:32px;padding:0 4px}" +
    ".sr-frame{display:block;width:100%;height:152px;border:0;border-radius:12px;background:#121212}" +
    ".sr-src{font:400 11px/1 var(--font-mono);color:var(--photocopy);text-decoration:underline;text-underline-offset:3px;align-self:flex-start}" +
    /* Cohabitation avec la barre de réservation de la location, les tiroirs et le bouton du plan */
    "body:has(.lb-bar) .sr{bottom:calc(84px + env(safe-area-inset-bottom,0px))}" +
    "@media (max-width:900px){body:has(.lb-bar) .sr{bottom:calc(132px + env(safe-area-inset-bottom,0px))}}" +
    "body:has(.lt-d:not([hidden])) .sr,body:has(.sa-drawer.is-open) .sr{visibility:hidden}" +
    "@media (max-width:640px){.sr.is-open{left:0;right:0;bottom:0}.sr.is-open .sr-panel{width:100%;padding-bottom:calc(10px + env(safe-area-inset-bottom,0px))}" +
    "body:has(.sr.is-open) .pt-pill{bottom:calc(240px + env(safe-area-inset-bottom,0px))}body:has(.lb-bar) .sr.is-open{bottom:calc(120px + env(safe-area-inset-bottom,0px))}}";
  document.head.appendChild(css);

  var box = document.createElement("div");
  box.className = "sr"; box.setAttribute("data-sa-lang", ""); box.setAttribute("role", "region"); box.setAttribute("aria-label", T.radio);
  box.innerHTML =
    "<button class='sr-tab' type='button' aria-label='" + T.open + "' aria-expanded='false'>" + EPI + "<span>" + T.radio + "</span>" + PLAY + "</button>" +
    "<div class='sr-panel'>" +
      "<div class='sr-head'><span class='sr-lab'>" + EPI + T.radio + "</span><button class='sr-fold' type='button' aria-label='" + T.close + "'>" + T.fold + " —</button></div>" +
      "<div class='sr-slot'></div>" +
      "<a class='sr-src' href='" + url + "' target='_blank' rel='noopener' aria-label='" + T.listen + " (" + T.tab + ")'>" + T.listen + " ↗</a>" +
    "</div>";
  document.body.appendChild(box);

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
    tab.setAttribute("aria-expanded", st.open ? "true" : "false");
  }
  tab.addEventListener("click", function () { st.open = true; save(); load(); ui(); var b = box.querySelector(".sr-fold"); if (b) b.focus(); });
  /* Replier ne coupe pas la musique : le lecteur sort de l'écran mais continue de jouer */
  box.querySelector(".sr-fold").addEventListener("click", function () { st.open = false; save(); ui(); tab.focus(); });

  if (st.open) load();
  ui();
  window.__saRadio = { config: RADIO, state: st };
})();
