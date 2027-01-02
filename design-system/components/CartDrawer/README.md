# CartDrawer

Mini-panier qui glisse depuis la droite à chaque ajout, sans quitter la page.

`SimeArchives.cartDrawer({ static })`.

- Chaque ligne : vignette 88px, marque, nom, numéro d'archive et taille, prix, Retirer.
- Le panier est gardé dans le navigateur (`localStorage`, clé `sa-cart`) : il suit la cliente d'une page à l'autre, avec le code promo et l'heure de fin du délai (30 décembre). Une pièce vendue entre-temps en sort. En production, c'est le panier de Shopify.
- Pas de réservation au panier ni de compte à rebours (2 janvier) : la pièce est à la cliente quand le paiement est validé.
- Une pièce déjà dans le panier ne s'ajoute pas deux fois.
- Code promo : replié par défaut sous les lignes (« Code promo + »), pour ne pas pousser à chercher un code. Un champ souligné en mono majuscules et un bouton texte « Appliquer ». Code valide : ligne de remise au-dessus du sous-total (« SEME10 · −10 % ») et message « Code SEME10 appliqué. ». Code invalide : « Ce code n'est pas valide ou a expiré. », champ souligné en `ink`, sans rouge, annoncé aux lecteurs d'écran.
- Codes de démonstration : SEME10 (−10 %) et AMIS15 (−15 %, liste « Amis proches »). En production, les codes se créent dans Shopify (Remises) et se valident au paiement : le mini-panier ne fait que les transmettre.

Depuis le 2 janvier 2027 : `cartDrawer()` ajoute aussi les tiroirs Recherche et Favoris, pour qu'ils existent sur chaque page.
