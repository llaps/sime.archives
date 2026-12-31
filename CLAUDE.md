# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

# Simé Archives

Site de vente et de location de pièces d'archive et contemporaines, par récoltes mensuelles. Ce dépôt contient la maquette validée (exportée de Claude Design), à transformer en site (cible : Shopify). Il n'y a ni dépendances, ni étape de build, ni tests : du HTML, du CSS et du JavaScript statiques.

L'utilisatrice est designer et travaille souvent depuis son téléphone : répondre en français, sans jargon, et vérifier soi-même le rendu plutôt que de lui demander de tester.

## Contenu

- `design-system/` : le design system. Lire d'abord `README.md` (posture, ton, lexique, règles visuelles, décisions), puis `workflow.md` (parcours W, L, B et décisions datées) et `benchmark.md`.
  - `tokens.css` / `tokens.json` : couleurs, typo, espacements.
  - `components/bundle.js` + `bundle.css` : tous les composants (`window.SimeArchives`), les données d'exemple (`products`, `looks`) et la logique (compte à rebours, horloges, filtres).
  - `components/<Nom>/preview.html` : une page ou un composant par dossier. Versions retenues : HomePage, DropPage, ShopPage, ProductPageB, ArchiveSheetB, LocationPageB2. Les `README.md` des composants documentent les décisions : les mettre à jour quand on change un comportement.
  - Les sections « generated — do not edit » de `design-system/README.md` renvoient à des fichiers `api/…` propres à Claude Design, absents de ce dépôt.
- `prototype/` : le prototype navigable, publié en ligne. `proto.js` relie les pages.
- `tools/` : scripts qui ont généré le prototype à partir du design system (voir plus bas).

## Architecture

Tout passe par `window.SimeArchives` (`bundle.js`, un seul IIFE) :
- des fonctions qui renvoient des chaînes HTML (`header()`, `productCard(p)`, `footer()`, `cartDrawer()`, `dropCountdown()`…) ;
- `init(root)`, qui branche les comportements sur le HTML injecté via des attributs `data-sa="…"` (horloges `data-sa='clocks'`, compte à rebours, tiroirs, filtres, header masqué au défilement) ;
- les données d'exemple et les helpers (`find("SA-001")`, `shopProducts`, `photos`, `nextRecolte()`).

Chaque page suit le même schéma : `<div class="sa-page" id="r">`, puis un script qui assemble `S.announcementBar() + S.header() + … + S.footer() + S.cartDrawer()` dans `#r`, puis `S.init(document)`. Le `<body>` doit porter la classe `sa`. Les liens des composants restent en `href="#"` ; `prototype/proto.js` les redirige vers la bonne page d'après leur libellé (table `MAP`).

### Deux copies du bundle

`design-system/components/bundle.{js,css}` et `prototype/bundle.{js,css}` ne sont pas identiques : dans la copie du prototype, les URL d'images `/_blob/<hash>` de Claude Design sont remplacées par `photos/<nom>.jpg` (correspondance dans `tools/blobmap.json`). Les aperçus de `design-system/` n'affichent donc pas les photos hors de Claude Design.

**Toute modification d'un composant partagé se fait dans les deux copies** (même remplacement dans chaque fichier), sinon le site en ligne et le design system divergent. Même chose pour `tokens.css`.

### Les scripts de `tools/`

Ils ne tournent pas en l'état : ils attendent l'arborescence d'export de Claude Design (`tools/ds/project/…`) et écrivent dans `tools/proto/`. `gen_lc.py` s'exécute depuis `tools/` (chemins relatifs) et génère les variantes LocationPage à partir de `lc_parts.py`. `recolte.py` remplace « drop » par « récolte » avec les accords. Tant qu'ils ne sont pas adaptés, modifier directement les fichiers de `prototype/` (et reporter dans `design-system/`).

Correspondance des pages : `index.html` ← HomePage, `drop.html` ← DropPage, `shop.html` ← ShopPage, `piece.html` ← ProductPageB (pièce choisie par l’ancre, `piece.html#SA-004` ; sous 900px, mise en page mobile à part, fonction `mobilePage()`), `location.html` ← LocationPageB2, `archives.html` ← ArchivesPage (vitrine de la location ; sous 900px, sommaire d'archive à part, fonctions `mobilePage()` et `mobileInit()`, arrivée sur les looks avec `#looks`) ; `apropos.html` et `aide.html` (Questions fréquentes, ancres `#q-…`) sont écrites dans `build_proto.py`. `mangrove.html` (Mangrove Librairie, livres à emprunter ou à acheter, 21 décembre) est écrite à la main, avec ses images dans `prototype/herbier/` (planches Blossfeldt, domaine public, voir `SOURCES.md`). Les couvertures des livres (`prototype/livres/<n°>.jpg`) sont les images des libraires (Cahier Central, Byline, Calypso), publiées avec l'accord de Laury le 23 décembre en attendant ses propres photos : les remplacer par ses photos dès qu'elle les envoie. `prototype/radio.js` (bouton Radio Simé, lecteur Spotify) est chargé sur chaque page après `i18n-en.js` : l'ajouter à toute nouvelle page. Au premier clic sur la radio, la page devient une coquille et le site s'affiche dans un cadre plein écran, pour que la musique continue d'une page à l'autre. Lecture aléatoire : `prototype/radio-tracks.json`, mis à jour chaque nuit par `.github/workflows/radio.yml` avec le compte Spotify de Laury (secrets `SPOTIFY_CLIENT_ID`, `SPOTIFY_CLIENT_SECRET`, `SPOTIFY_REFRESH_TOKEN`, jeton obtenu avec `prototype/outils/radio-spotify.html`). Liste vide : la playlist joue dans son ordre. Il n'y a plus de page d'archive séparée (`journal.html`, supprimée le 17 novembre) : la fiche d'archive se lit en bas de la fiche produit ; `build_proto.py` la génère encore.

### Changer de récolte

Le numéro et le titre de la récolte en cours et de la prochaine se règlent une fois par mois dans `RECOLTE`, en haut des composants de `bundle.js` (les deux copies). La barre d'annonce, les menus, l'accueil et `drop.html` le lisent ; la date se calcule seule. Un nouveau titre de récolte s'ajoute au dictionnaire anglais.

## Commandes

Servir le prototype en local :

```bash
cd prototype && python3 -m http.server 8765
```

Vérifier un changement : charger les pages avec Playwright (préinstallé) et contrôler les erreurs JS (`pageerror`), les réponses 4xx et les images cassées, sur ordinateur et sur mobile (`devices['iPhone 13']`, et 320px de large). Faire une capture du header ou de la zone modifiée.

## Publication

Le dépôt est public. `.github/workflows/pages.yml` publie `prototype/` sur GitHub Pages à chaque push sur `main` : https://llaps.github.io/sime.archives/. À la publication, le workflow ajoute `?v=<commit>` aux liens vers `tokens.css`, `bundle.css`, `bundle.js`, `proto.js`, `i18n-en.js` et `radio.js` pour contourner le cache des navigateurs ; ne pas versionner ces liens à la main. La session cloud ne peut pas ouvrir `github.io` : vérifier le statut du déploiement via l'API GitHub Actions.

Version anglaise : `prototype/i18n-en.js`, chargé sur chaque page après `proto.js` (l'ajouter à toute nouvelle page). Un clic sur « EN » dans l'en-tête ou le menu mobile traduit la page affichée à partir d'un dictionnaire français → anglais et de règles pour les textes variables (prix, dates, tailles) ; le choix est gardé dans le navigateur (`localStorage` « sa-lang », ou `?lang=en`). Tout nouveau texte visible doit être ajouté au dictionnaire, sinon il reste en français : en mode EN, `window.__saMissing` liste les textes non traduits. « Récolte » se dit « Harvest ».

Mesure d'audience : Cloudflare Web Analytics (sans cookie), depuis le 18 novembre. Chaque page de `prototype/` porte le script `static.cloudflareinsights.com/beacon.min.js` juste avant `</body>` : l'ajouter à toute nouvelle page. La session cloud ne joint pas Cloudflare (la requête échoue ici, c'est normal) ; les visites se lisent dans le tableau de bord Cloudflare de Laury.

## Règles à respecter

- Français, vouvoiement, phrases courtes, pas de superlatifs ni de tirets cadratins. Simé parle de « Simé », jamais « on » ni « la maison ».
- « Récolte » à la place de « drop » dans tout le texte visible. Une récolte par mois, le premier jeudi à 19 h (Paris), accès anticipé à 18 h.
- Vente : pièces uniques, envoi dans toute la France, Outre-mer compris. Les pièces du fonds Archives (`tier: "Archive"`) ne se vendent pas, elles se louent.
- Location : Paris uniquement (retrait à l'atelier ou coursier). Tout le monde loue des looks complets, et toute pièce d'au moins 100 € de valeur à l'unité, au Shop comme aux Archives (en dessous, dans son look seulement). Prix : un forfait par location plus un pourcentage de la valeur, 20 € + 10 % pour 3 jours, 25 € + 20 % pour une semaine, 30 € + 30 % pour deux semaines (même calcul pour un look ou des pièces). Minimum de 30 € par location. Une location ne dépasse pas la moitié de la valeur des pièces (le minimum l'emporte). Louer puis acheter : pour une pièce du Shop seulement, le prix de la location est déduit si la cliente l'achète ensuite. Un look dont une pièce est vendue sort de la location. Les pros ont la formule Shoot pro : trois forfaits (vestiaire clip, lookbook, campagne), sur devis après un appel de 15 minutes, jamais par paiement en ligne. Leurs prix ne s'affichent jamais sur le site : il pousse à prendre contact.
- Numéro d'archive `SA-###`, jamais réutilisé, sert de SKU.
- Filet plein entre sections, filet pointillé pour les séparations internes à un bloc et pour les champs de saisie.
- Les citations et phrases d'intention vont dans le Journaling, pas sur les pages de vente.
- Un seul accent de couleur par vue ; `photocopy` ne porte jamais de texte. Mobile d'abord (trafic Instagram).
