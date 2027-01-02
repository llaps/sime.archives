# Header

En-tête collant : trois entrées seulement (Shop, Location & RP, À propos) à gauche, logotype au centre, outils à droite (langue, recherche, compte, favoris, panier). Le sélecteur FR / EN bascule le site en anglais (prototype : `prototype/i18n-en.js` ; la langue choisie est gardée d'une page à l'autre).

`SimeArchives.header({ active })` où `active` vaut `shop`, `location` ou `about`. Fournir aussi `cartDrawer()` dans la page pour que l'icône panier ouvre le tiroir.

- Survol de **Shop** ou **Location & RP** : méga-menu pleine largeur avec une vignette éditoriale, voile `ink` à 28 % sur la page. Shop : trois colonnes seulement, Le Shop, Par marque, Par époque (le type se filtre dans la page Shop) ; les listes et leurs compteurs viennent des fiches produit, comme les filtres (« Sans marque » et « À identifier » n'apparaissent pas). La colonne Par marque reste masquée tant qu'aucune marque n'est renseignée.
- Location & RP : deux entrées, Archives à louer (la vitrine : looks et pièces du fonds Archives) et Tarifs et options (le tunnel). Décidé le 16 novembre. Pas de rubrique Pros : les pros passent par le bloc Pros de ces pages. Le Journaling n'a plus d'entrée : l'histoire de chaque pièce se lit en bas de sa fiche produit.
- Shop et Location & RP restent deux entrées séparées, comme dans le cahier des charges.
- Au défilement vers le bas, la barre se masque (glisse vers le haut) dès qu'elle est sortie de l'écran ; au moindre défilement vers le haut, elle revient, en version compacte (56px, sans la ligne des horloges). Comme la barre de menus masquée sur Mac. Elle ne se masque jamais quand le méga-menu est ouvert ou qu'un élément du header a le focus clavier. La barre d'outils du Shop remonte avec elle.
- Sous 900px : burger, logotype réduit, seuls recherche et panier restent. Le burger ouvre un tiroir à gauche avec les trois mêmes entrées dépliables (Shop, Location & RP, À propos) ; Échap ou la croix le ferment.
- L'en-tête, le menu mobile et le pied de page partagent les mêmes entrées : une modification sur l'un se reporte sur les deux autres.
- Le compteur du panier est le seul élément rond du système (`radius-round`).
- Sous le logotype : deux horloges en direct, « PARIS 14:47:12 · GUADELOUPE / MARTINIQUE 09:47:12 » (fuseaux Europe/Paris et America/Guadeloupe, même heure qu'en Martinique, secondes qui défilent, chiffres à chasse fixe pour que la ligne ne bouge pas), à la place de « PARIS · EST. 2026 ». Masquées en version compacte. Sous 900px, elles restent affichées en plus petit, avec « GPE / MQ » à la place de « GUADELOUPE / MARTINIQUE » pour tenir sur la largeur d'un téléphone (l'intitulé complet reste lu par les lecteurs d'écran).
- Menu mobile ouvert : même en-tête que la page (croix à la place du bouton de menu, logo, FR / EN). Espacement entre les liens (12px, compris dans leur zone tactile) plus réduit qu'entre le titre et eux (16px).

Depuis le 2 janvier 2027 : la loupe ouvre la recherche (nom, matière, année), le cœur ouvre les favoris gardés sur l'appareil. Plus d'icône compte, faute de compte client. Sur mobile, les favoris sont en bas du menu.
