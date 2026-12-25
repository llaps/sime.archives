/* Habillage botanique : pose les arbres sur l'accueil, la page récolte, À propos, Location et la FAQ.
   À charger après le script de la page. Ne pas l'ajouter au Shop, à la fiche produit, aux Archives
   ni à la Librairie. Voir design-system/components/Habillage/README.md */
(function () {
  var base = document.currentScript.src.replace(/[^\/]*$/, "") + "palmes/";
  var ARBRES = {
    "palmier-eventail": [276, 800], "cocotier-de-mer": [429, 760], "rotin": [246, 800],
    "dattier": [282, 620], "doum": [883, 860]
  };
  function arbre(nom, classe) {
    var t = ARBRES[nom];
    return '<img class="gv ' + classe + '" src="' + base + nom + '.png" width="' + t[0] + '" height="' + t[1] + '" alt="" loading="lazy">';
  }
  function poser(cible, html, position) {
    var e = document.querySelector(cible);
    if (e) e.insertAdjacentHTML(position || "beforeend", html);
  }

  poser(".hm-up", arbre("rotin", "gv-next"));
  poser(".sa-drop__panel", arbre("dattier", "gv-drop"));
  poser(".dp-open__txt", arbre("dattier", "gv-drop"));
  poser(".ap-txt > div", arbre("doum", "gv-doum"));
  poser(".lc-faq > div", arbre("cocotier-de-mer", "gv-loc"));
  /* FAQ : dans l'en-tête sur téléphone, en fin de page sur ordinateur (le CSS n'en montre qu'un) */
  poser(".ai__side", arbre("palmier-eventail", "gv-faq"));
  poser(".ai__more", arbre("palmier-eventail", "gv-faq"));
  /* Pied de page : gv-d = masqué sur téléphone */
  poser(".sa-footer__grid", '<div class="gv-rang" aria-hidden="true">' +
    arbre("palmier-eventail", "") + arbre("cocotier-de-mer", "gv-84") + arbre("rotin", "") +
    arbre("dattier", "gv-84 gv-d") + arbre("doum", "gv-74 gv-d") + '</div>', "afterend");
})();
