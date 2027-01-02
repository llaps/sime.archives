/* Simé Archives · version anglaise du prototype (22 novembre).
   Un clic sur « EN » dans l'en-tête ou le menu mobile traduit la page ; le choix est gardé (localStorage « sa-lang »).
   Le site reste écrit en français : ce script traduit le texte affiché, après coup, avec un dictionnaire (D)
   et des règles pour les textes qui changent (prix, dates, tailles, noms des pièces).
   Un texte absent du dictionnaire reste en français : en mode EN, window.__saMissing liste ceux qui manquent. */
(function () {
  var KEY = "sa-lang";
  var lang = "fr";
  try { var q = (location.search.match(/[?&]lang=(en|fr)\b/) || [])[1]; if (q) localStorage.setItem(KEY, q); lang = localStorage.getItem(KEY) || "fr"; } catch (e) {}

  /* ── Bascule FR / EN : un clic sur « FR / EN » change de langue et recharge la page ── */
  function markSwitch() {
    document.querySelectorAll(".sa-tools__lang, .sa-menu__lang").forEach(function (el) {
      if (!/FR\s*\/\s*EN/.test(el.textContent)) return;
      el.innerHTML = lang === "en" ? "<button type='button' data-lang='fr' lang='fr'>FR</button> / <b>EN</b>" : "<b>FR</b> / <button type='button' data-lang='en' lang='en'>EN</button>";
      el.setAttribute("data-sa-lang", "");
    });
  }
  document.addEventListener("click", function (e) {
    var b = e.target.closest("[data-lang]"); if (!b) return;
    e.preventDefault(); e.stopPropagation();
    try { localStorage.setItem(KEY, b.dataset.lang); } catch (err) {}
    location.reload();
  }, true);
  var css = document.createElement("style");
  css.textContent = "[data-sa-lang] button{font:inherit;color:inherit;letter-spacing:inherit;background:none;border:0;padding:0;cursor:pointer;text-decoration:underline;text-underline-offset:3px}";
  document.head.appendChild(css);

  if (lang !== "en") { markSwitch(); new MutationObserver(function () { if (document.querySelector(".sa-tools__lang:not([data-sa-lang])")) markSwitch(); }).observe(document.body, { childList: true, subtree: true }); return; }

  /* ── Dictionnaire : clés en minuscules, apostrophes droites ── */
  var D = {
    // Navigation, en-tête, pied de page
    "shop": "Shop", "archives à louer": "Archives to rent", "location & rp": "Rental & PR", "à propos": "About", "tarifs et options": "Rates and options",
    "récoltes passées": "Past harvests", "toutes les pièces": "All pieces", "par marque": "By brand", "par époque": "By era", "menu": "Menu", "panier": "Bag",
    "le shop": "The Shop", "accueil": "Home", "contact": "Contact", "fermer": "Close", "fermer le menu": "Close menu", "principale": "Main", "rechercher": "Search", "compte": "Account", "favoris": "Favourites",
    "simé archives, accueil": "Simé Archives, home", "heure à paris, en guadeloupe et en martinique": "Time in Paris, Guadeloupe and Martinique",
    "récolte en cours": "Current harvest", "toutes les questions": "All questions", "questions fréquentes": "FAQ", "faq": "FAQ",
    "quand a lieu la prochaine récolte ?": "When is the next harvest?", "comment choisir ma taille ?": "How do I choose my size?",
    "puis-je retourner une pièce ?": "Can I return a piece?", "que peut-on louer ?": "What can I rent?",
    "ce qui a été semé revient autrement.": "What was sown, worn again.", "simé : « semé », en créole.": "Simé means “sown” in Creole.",
    "la lettre des récoltes": "The harvest letter", "votre e-mail": "Your email", "e-mail": "Email", "ok": "OK",
    "mèsi. à": "Mèsi (thank you). See you", ", 18 h.": ", 6 pm.", "cgv · mentions légales · confidentialité": "Terms · Legal notice · Privacy",
    "© 2026 simé archives · paris": "© 2026 Simé Archives · Paris", "instagram de simé, @sime.archives": "Simé on Instagram, @sime.archives",
    "jardin créole": "Jardin Créole", "simé archives": "Simé Archives", "l'histoire de simé": "Simé's story", "annonces": "Announcements",
    "pièces uniques, chinées partout dans le monde": "One-of-a-kind pieces, sourced all over the world", "envoi dans toute la france et les outre-mer": "Shipping across France and its overseas territories",
    "accès anticipé 18 h": "early access 6 pm", "en cours": "now open", "bon état": "Good condition",
    "gilet zippé en nylon gris, porté": "Grey zip-up nylon vest, worn", "journal · sa-001": "Journal · SA-001", "le nylon qui voulait être une fourrure": "The nylon that wanted to be a fur",
    "technique et légère": "Technical and light", "technique": "Technical", "et": "and", "légère": "light",
    // Panier
    "votre panier est vide.": "Your bag is empty.", "code promo": "Promo code", "votre code": "Your code",
    "appliquer": "Apply", "sous-total": "Subtotal", "expédition calculée à l'étape suivante.": "Shipping calculated at the next step.", "passer commande": "Check out", "total": "Total",
    // Plan du prototype
    "plan du prototype": "Prototype map", "prototype simé archives": "Simé Archives prototype", "maquette navigable. les paiements, réservations et e-mails ne partent pas.": "Clickable mock-up. No payment, booking or email is sent.",
    "grande image, en deux mots, la récolte en cours, acheter ou louer": "Large image, in two words, the current harvest, buy or rent", "page récolte": "Harvest page",
    "deux statuts : avant la récolte, récolte ouverte": "Two states: before the harvest, harvest open", "filtres, tri, colonnes, ajout rapide au panier": "Filters, sorting, columns, quick add to bag",
    "fiche produit": "Product page", "photos, mesures, panier, fiche d'archive, recommandations": "Photos, measurements, bag, archive sheet, recommendations",
    "les looks et les pièces à louer seules, à paris": "Looks, and pieces to rent on their own, in Paris", "le tunnel de réservation, de la formule au récapitulatif": "The booking flow, from the plan to the summary",
    "récoltes, achat, tailles, état, livraison, retours, location, pros": "Harvests, buying, sizes, condition, shipping, returns, rental, professionals",
    // Accueil
    "simé archives · paris": "Simé Archives · Paris", "1 jour": "1 day", "tu": "OS", "ouverte": "open", "instagram": "Instagram",
    "choisissez un autre jour de début": "Choose another start day", "ou un autre look à l'étape 02": "or another look at step 02", "ou un autre look à l'étape 02.": "or another look at step 02.",
    "choisissez un autre jour de début, ou un autre look à l'étape 02.": "Choose another start day, or another look at step 02.",
    "lime": "lime", "kaki": "khaki", "crème": "cream", "semelle caoutchouc": "rubber sole", "textile technique": "technical fabric", "semelle vibram": "Vibram sole", "semelle bulle": "bubble sole",
    "mesh technique": "technical mesh", "bride gros-grain": "grosgrain strap", "bout animal": "Animal toe", "cuir noir": "black leather", "anses bois": "wooden handles", "artisan de guadeloupe": "made by a Guadeloupe artisan",
    "mohair écossais rouge": "red tartan mohair", "cuir brun et feutre vert": "brown leather and green felt", "semelle crantée": "lug sole", "poches plaquées": "patch pockets", "denim brut": "raw denim",
    "carreaux jaune et vert": "yellow and green check", "col tweed rapporté": "added tweed collar", "sergé de coton": "Cotton twill", "col en tweed": "tweed collar", "voile crème superposé": "layered cream voile",
    "cuir brun": "brown leather", "noir et crème": "black and cream", "portée sous le denim": "worn under the denim", "une récolte mensuelle de ce qui a été semé.": "A monthly harvest of what was sown.",
    "pièces de seconde main, d'archive et contemporaines, chinées une à une, à acheter ou à louer.": "Second-hand pieces, archive and contemporary, sourced one by one, to buy or to rent.",
    "la récolte en cours": "The current harvest", "louer un look": "Rent a look", "à venir": "Coming up", "la prochaine récolte": "The next harvest",
    "les pièces sont présentées sur": "The pieces are shown on", "avant l'ouverture.": "before the opening.", "accès anticipé": "Early access",
    "entrez une heure avant tout le monde.": "Get in one hour before everyone else.", "recevoir mon accès": "Get my access",
    "recevoir aussi la lettre des récoltes : 1 à 2 e-mails par mois, désinscription en un clic.": "Also receive the harvest letter: 1 to 2 emails a month, unsubscribe in one click.", "1 à 2 e-mails par mois. désinscription en un clic.": "1 to 2 emails a month. Unsubscribe in one click.",
    "mèsi. votre lien d'accès arrivera": "Mèsi (thank you). Your access link will arrive", "à 18 h.": "at 6 pm.", "ouverture à tous": "Open to all",
    "en ce moment": "Right now", "récolte ouverte": "harvest open", "toute la récolte →": "The whole harvest →", "nos services": "Our services", "acheter ou louer": "Buy or rent",
    "acheter": "Buy", "pièces uniques. envoi dans toute la france, outre-mer compris.": "One-of-a-kind pieces. Shipping across France, overseas territories included.", "entrer →": "Enter →",
    "louer": "Rent", "looks et pièces à la journée, à paris. retrait ou coursier.": "Looks and pieces by the day, in Paris. Pick-up or courier.", "réserver →": "Book →",
    "nos éditos": "Our editorials", "suivre @sime.archives": "Follow @sime.archives", "jours": "Days", "heures": "Hours", "min": "Min", "sec": "Sec",
    "look simé : gilet nylon, jupe voile et sac filet anis, assise contre une grille parisienne": "Simé look: nylon vest, voile skirt and anise net bag, seated against a Paris gate",
    "temps avant l'ouverture de la prochaine récolte": "Time until the next harvest opens", "look du shop : blazer beige et panier paille": "Shop look: beige blazer and straw basket",
    "look de location : gilet peau lainée, mini-jupe sequins": "Rental look: shearling vest, sequin mini skirt",
    // Page récolte
    "maquette · statut de la page": "Mock-up · page state", "1 · avant la récolte": "1 · Before the harvest", "2 · récolte ouverte": "2 · Harvest open",
    "récolte 02 ouverte · une pièce, une seule fois": "Harvest 02 open · one piece, only once",
    "des pièces uniques, réactivées en looks par laury.": "One-of-a-kind pieces, brought back to life in looks by Laury.",
    "accès anticipé · une heure avant": "Early access · one hour before", "tout le shop": "The whole Shop",
    "encore disponibles": "Still available",
    "la récolte est ouverte. chaque pièce n'existe qu'en un exemplaire : quand elle part, elle rejoint les récoltes passées.": "The harvest is open. Each piece exists only once: when it goes, it joins the past harvests.",
    "uniquement les pièces de cette récolte": "Only the pieces from this harvest", "les pièces de la récolte": "The pieces of the harvest", "statut de la page (maquette)": "Page state (mock-up)",
    "temps avant l'ouverture de la récolte": "Time until the harvest opens", "la récolte en images": "The harvest in pictures", "note d'archiviste": "Archivist's note",
    "« technique en haut, voile en bas. l'hybridation, sans costume. »": "“Technical on top, voile below. Hybrid, without the costume.”",
    "look simé : gilet nylon gris, jupe voile et sac filet anis": "Simé look: grey nylon vest, voile skirt and anise net bag",
    "récolte 02 : gilet nylon gris, jupe voile et sac filet anis": "Harvest 02: grey nylon vest, voile skirt and anise net bag",
    // Shop
    "chaque pièce est unique : nettoyée, mesurée à plat, photographiée défauts compris. ce qui part ne revient pas.": "Each piece is unique: cleaned, measured flat, photographed flaws included. What goes does not come back.",
    "filtrer": "Filter", "trier": "Sort", "nouveautés": "New in", "prix croissant": "Price, low to high", "prix décroissant": "Price, high to low", "type de pièce": "Type of piece",
    "marque": "Brand", "époque": "Era", "matière": "Material", "disponibilité": "Availability", "masquer les pièces vendues": "Hide sold pieces", "voir les pièces": "See the pieces",
    "tout effacer": "Clear all", "colonnes": "Columns", "2 colonnes": "2 columns", "3 colonnes": "3 columns", "4 colonnes": "4 columns", "filtres": "Filters", "disponibles": "Available",
    "ajouter au panier": "Add to bag", "pièce unique": "One-of-a-kind", "vendue": "Sold", "récoltée": "Harvested", "fil d'ariane": "Breadcrumb", "précédent": "Previous", "suivant": "Next",
    // Vocabulaire des pièces
    "sans marque": "Unbranded", "à identifier": "To be identified", "marque inconnue": "Unknown brand", "marque en cours d'identification": "Brand being identified",
    "contemporaine": "contemporary", "années 90": "1990s", "années 60": "1960s", "y2k": "Y2K", "automne-hiver 1999": "Autumn-Winter 1999",
    "très bon": "very good", "bon": "good", "très bon état": "Very good condition", "état": "Condition", "taille unique": "One size", "taille": "Size", "type": "Type", "provenance": "Origin",
    "haut": "Top", "jupe": "Skirt", "veste": "Jacket", "robe": "Dress", "chaussures": "Shoes", "accessoire": "Accessory",
    "jupes": "skirts", "vestes": "jackets", "hauts": "tops", "robes": "dresses", "accessoires": "accessories",
    "nylon": "Nylon", "voile": "Voile", "fibre tressée": "Woven fibre", "textile technique, semelle vibram": "Technical fabric, Vibram sole", "daim, mesh technique, bride gros-grain, semelle caoutchouc": "Suede, technical mesh, grosgrain strap, rubber sole",
    "sequins sur tulle": "Sequins on tulle", "coton et peau lainée": "Cotton and shearling", "polyester plissé": "Pleated polyester", "cuir": "Leather", "paille et bois": "Straw and wood", "filet": "Net",
    "mohair et laine": "Mohair and wool", "coton": "Cotton", "cuir et feutre de laine": "Leather and wool felt", "cuir, semelle caoutchouc": "Leather, rubber sole", "lin": "Linen", "denim de coton": "Cotton denim",
    "laine feutrée": "Felted wool", "caoutchouc": "Rubber", "coton madras": "Madras cotton", "sergé de coton, col en tweed": "Cotton twill, tweed collar", "voile et tulle": "Voile and tulle", "daim": "Suede",
    "paris": "Paris", "marseille": "Marseille", "lyon": "Lyon", "bordeaux": "Bordeaux", "anvers": "Antwerp", "guadeloupe": "Guadeloupe",
    "gilet zippé sans manches, nylon gris": "Sleeveless zip-up vest, grey nylon", "gilet zippé sans manches": "sleeveless zip-up vest",
    "jupe voile blanche": "White voile skirt", "sac filet tressé anis": "Anise woven net bag",
    "chaussures à orteils séparés fivefingers v-aqua, lime": "FiveFingers V-Aqua toe shoes, lime", "chaussures à orteils séparés fivefingers v-aqua": "FiveFingers V-Aqua toe shoes",
    "mary jane bout carré, semelle bulle, kaki": "Square-toe Mary Janes, bubble sole, khaki", "mary jane bout carré": "square-toe Mary Janes",
    "mini-jupe sequins grise": "Grey sequin mini skirt", "gilet peau lainée sans manches": "Sleeveless shearling vest", "veste plissée vert d'eau": "Sea-green pleated jacket",
    "bottes pirate à boucles, bout animal, cuir noir": "Buckled Pirate boots, Animal toe, black leather", "bottes pirate à boucles": "buckled Pirate boots",
    "panier paille, anses bois, artisan de guadeloupe": "Straw basket, wooden handles, made by a Guadeloupe artisan", "panier paille": "straw basket",
    "jupe filet bleue": "Blue net skirt", "robe courte sans manches, mohair écossais rouge": "Short sleeveless dress, red tartan mohair", "robe courte sans manches": "short sleeveless dress",
    "foulard carré vichy gris et blanc": "Grey and white gingham square scarf", "sac ceinture, cuir brun et feutre vert": "Belt bag, brown leather and green felt", "sac ceinture": "belt bag",
    "bottes hautes en cuir brun, semelle crantée": "Tall brown leather boots, lug sole", "bottes hautes en cuir brun": "tall brown leather boots",
    "veste courte en lin à carreaux bleus, poches plaquées": "Cropped blue check linen jacket, patch pockets", "veste courte en lin à carreaux bleus": "cropped blue check linen jacket",
    "jupe longue évasée, denim brut": "Long flared skirt, raw denim", "jupe longue évasée": "long flared skirt",
    "cabas en laine feutrée, carreaux jaune et vert": "Felted wool tote, yellow and green check", "cabas en laine feutrée": "felted wool tote",
    "sandales tabi à talon sculpté, crème": "Sculpted-heel tabi sandals, cream", "sandales tabi à talon sculpté": "sculpted-heel tabi sandals",
    "jupe longue en madras, portée sous le denim": "Long madras skirt, worn under the denim", "jupe longue en madras": "long madras skirt",
    "veste courte à pressions, col tweed rapporté": "Cropped snap jacket, added tweed collar", "veste courte à pressions": "cropped snap jacket",
    "top court froncé, voile crème superposé": "Cropped gathered top, layered cream voile", "top court froncé": "cropped gathered top",
    "jupe courte en daim brun": "Short brown suede skirt", "ceinture à pochette, cuir brun": "Pouch belt, brown leather", "ceinture à pochette": "pouch belt",
    "tongs à talon carré, noir et crème": "Square-heel flip-flops, black and cream", "tongs à talon carré": "square-heel flip-flops",
    // Looks
    "nylon et voile": "Nylon and voile", "peau lainée et sequins": "Shearling and sequins", "mary jane kaki": "Khaki Mary Janes", "plissé vert d'eau": "Sea-green pleats",
    "paille et daim": "Straw and suede", "mohair et vichy": "Mohair and gingham", "lin et denim": "Linen and denim",
    // Fiche produit
    "la pièce": "The piece", "détail": "Detail", "le look": "The look", "portée": "worn", "lire la fiche d'archive": "Read the archive sheet", "mesures à plat": "Flat measurements",
    "aisselles 46 cm · longueur 58 cm": "Armpit to armpit 46 cm · Length 58 cm", "aisselles 46 cm · taille 44 cm · longueur 58 cm": "Armpit to armpit 46 cm · Waist 44 cm · Length 58 cm",
    "très bon état. légère trace sur le zip, visible en photo 02. une patine d'usage, rien qui ne se voie porté.": "Very good condition. Slight mark on the zip, visible in photo 02. A worn patina, nothing that shows when worn.",
    "livraison et retours": "Shipping and returns", "envoi soigné dans toute la france, outre-mer compris, papier de soie et tampon au monogramme. 14 jours pour changer d'avis.": "Careful shipping across France, overseas territories included, in tissue paper with a monogram stamp. 14 days to change your mind.",
    "photo précédente": "Previous photo", "photo suivante": "Next photo", "toutes les photos": "All photos", "sommaire de la fiche": "Sheet contents", "pièce · simé archives": "Piece · Simé Archives",
    "tva sur marge": "VAT on margin", "pièce unique · une taille, une seule fois": "One-of-a-kind · one size, only once",
    "louée, puis adoptée ? le prix de la location est déduit de son prix.": "Rented it, then fell for it? The rental price is taken off its price.",
    "fonds archives": "Archive collection", "location uniquement": "Rental only", "pièce d'archive · elle ne se vend pas, elle se loue": "Archive piece · not for sale, for rent",
    "un nylon gris qui froisse comme une enveloppe. col montant zippé, cordon à la taille, emmanchures nettes.": "A grey nylon that rustles like an envelope. Zipped high collar, drawstring waist, clean armholes.",
    "gilet sans manches, col montant. nylon, zip court, cordon de serrage à la taille.": "Sleeveless vest, high collar. Nylon, short zip, drawstring waist.",
    "la pièce : (.+)": "", "son histoire": "Its story", "la touche simé": "The Simé touch", "pour aller plus loin": "Going further", "par": "By", "lecture 3 min": "3 min read",
    "· paris, 12 novembre 2026 ·": "· Paris, 12 November 2026 ·", "ce que vous avez entre les mains": "What you are holding", "la marque, l'époque, le contexte": "The brand, the era, the context",
    "comment la porter aujourd'hui": "How to wear it today", "sources et liens": "Sources and links",
    "le premier détail, c'est le son. un nylon gris, presque papier, qui froisse comme une enveloppe. col montant, zip court, emmanchures nettes : un vêtement de pluie qui a perdu ses manches et gagné la ville.": "The first detail is the sound. A grey nylon, almost paper, that rustles like an envelope. High collar, short zip, clean armholes: a rain garment that lost its sleeves and found the city.",
    "gilet sans manches, col montant zippé": "Sleeveless vest, zipped high collar", "nylon, cordon de serrage à la taille": "Nylon, drawstring waist", "s · largeur aisselles 46 cm à plat": "S · 46 cm armpit to armpit, flat",
    "très bon. légère trace sur le zip, photographiée.": "Very good. Slight mark on the zip, photographed.",
    "au tournant des années 2000, les vêtements techniques quittent la montagne pour la ville : nylon, zips, cordons. les maisons italiennes en font un vestiaire urbain, les friperies en héritent vingt ans plus tard.": "Around 2000, technical clothing leaves the mountains for the city: nylon, zips, drawstrings. Italian houses turn it into an urban wardrobe; thrift shops inherit it twenty years later.",
    "technique en haut, voile en bas : laury a conçu ce look avec deux jupes superposées, la voile blanche paloma wool sa-002 et le filet bleu sa-013, le sac filet sa-003 et les fivefingers vibram sa-004. l'hybridation, sans costume.": "Technical on top, voile below: Laury built this look with two layered skirts, the white Paloma Wool voile SA-002 and the blue net SA-013, the net bag SA-003 and the Vibram FiveFingers SA-004. Hybrid, without the costume.",
    "photos tirées des posts @sime.archives de la pièce. cliquez pour ouvrir le post.": "Photos taken from the piece's @sime.archives posts. Click to open the post.",
    "le défilé": "The runway show", "le lookbook": "The lookbook", "une interview": "An interview", "texte d'exemple, à réécrire et sourcer par l'auteure. images : photos simé uniquement.": "Sample text, to be rewritten and sourced by the author. Images: Simé photos only.",
    "voir le post": "See the post", "louer le look complet →": "Rent the full look →", "le look de laury": "Laury's look",
    // Archives à louer
    "fonds archives · location à paris": "Archive collection · rental in Paris", "archives à louer · simé archives": "Archives to rent · Simé Archives",
    "des looks composés par laury et des pièces d'archive, seules, à porter le temps d'un événement. retrait à l'atelier ou coursier dans paris.": "Looks put together by Laury and archive pieces on their own, to wear for an event. Pick-up at the studio or courier in Paris.",
    "looks": "Looks", "pièces": "Pieces", "réserver ce look": "Book this look", "les 3 jours": "for 3 days",
    "toutes les pièces d'au moins 100 € se louent seules. celles du fonds archives ne se vendent pas ; celles du shop peuvent aussi s'acheter, et la location est alors déduite.": "Every piece worth at least €100 can be rented on its own. Archive pieces are not for sale; Shop pieces can also be bought, and the rental is then taken off.",
    "comment ça marche": "How it works", "réserver": "Book", "choisissez un look ou une pièce, et vos dates. trois jours minimum, nettoyage inclus.": "Choose a look or a piece, and your dates. Three days minimum, cleaning included.",
    "l'accès anticipé par e-mail n'est pas encore ouvert. écrivez à simé sur instagram :": "Early access by e-mail is not open yet. Write to Simé on Instagram:", "l'accès anticipé par e-mail n'est pas encore ouvert.": "Early access by e-mail is not open yet.", "écrivez à simé sur instagram :": "Write to Simé on Instagram:", "la lettre n'est pas encore ouverte. suivez les récoltes sur instagram :": "The newsletter is not open yet. Follow the harvests on Instagram:", "la lettre n'est pas encore ouverte.": "The newsletter is not open yet.", "suivez les récoltes sur instagram :": "Follow the harvests on Instagram:", "ce formulaire n'envoie pas encore de demande. écrivez à simé sur instagram avec votre projet et vos dates :": "This form does not send requests yet. Write to Simé on Instagram with your project and dates:", "ce formulaire n'envoie pas encore de demande.": "This form does not send requests yet.", "écrivez à simé sur instagram avec votre projet et vos dates :": "Write to Simé on Instagram with your project and dates:", "( acheter · prix à venir )": "( Buy · price to come )", "acheter · prix à venir )": "Buy · price to come )", "prix à venir )": "price to come )", "pour emprunter, écrivez à simé sur instagram.": "To borrow, write to Simé on Instagram.", "nom, matière, année": "Name, material, year", "rechercher une pièce": "Search for a piece", "essayez un nom, une matière ou une année.": "Try a name, a material or a year.", "aucun favori. touchez le cœur d'une pièce pour la garder ici.": "No favourites yet. Tap the heart on a piece to keep it here.", "aucun favori.": "No favourites yet.", "touchez le cœur d'une pièce pour la garder ici.": "Tap the heart on a piece to keep it here.", "vos favoris restent sur cet appareil.": "Your favourites stay on this device.", "la pièce ne correspond pas à la fiche. que faire ?": "The piece does not match its page. What should I do?", "la pièce ne correspond pas à la fiche.": "The piece does not match its page.", "que faire ?": "What should I do?", "écrivez à simé dès que possible, avec des photos : taille, couleur, défaut non signalé.": "Write to Simé as soon as possible, with photos: size, colour, unmentioned flaw.", "simé vous envoie une étiquette de retour et vous rembourse entièrement.": "Simé sends you a return label and refunds you in full.", "la garantie légale de conformité s'applique pendant 2 ans.": "The legal guarantee of conformity applies for 2 years.", 
    "retirer": "Remove", "récupérer": "Pick up", "à l'atelier, ou par coursier dans paris.": "At the studio, or by courier in Paris.", "rendre": "Return", "le jour prévu, au même endroit. simé s'occupe du reste.": "On the agreed day, at the same place. Simé takes care of the rest.",
    "pros · stylistes, marques, artistes": "Professionals · stylists, brands, artists", "un shoot, un clip, une campagne ?": "A shoot, a music video, a campaign?",
    "formule shoot pro : looks et pièces d'archive à la journée, plusieurs pièces à la fois, sur devis. réponse sous 48 h.": "Pro shoot plan: looks and archive pieces by the day, several pieces at once, on quote. Reply within 48 hours.",
    "pros · demande de devis": "Professionals · request a quote",
    "formule shoot pro : trois forfaits, vestiaire clip, lookbook ou campagne. parlez-nous de votre projet : un appel de 15 minutes, puis un devis sous 48 h.": "Pro shoot plan: three packages, music video wardrobe, lookbook or campaign. Tell us about your project: a 15-minute call, then a quote within 48 hours.",
    "la formule shoot pro : trois forfaits, vestiaire clip, lookbook ou campagne. parlez-nous de votre projet : un appel de 15 minutes, puis un devis sous 48 h.": "The Pro shoot plan: three packages, music video wardrobe, lookbook or campaign. Tell us about your project: a 15-minute call, then a quote within 48 hours.",
    "vestiaire clip, lookbook ou campagne, en forfait.": "Music video wardrobe, lookbook or campaign, as a package.", "sélection, essayage et stylisme par laury": "Selection, fitting and styling by Laury", "un appel de 15 min avant le devis": "A 15-minute call before the quote",
    "forfait": "Package", "demander un appel": "Request a call", "hors réservation en ligne · un appel, puis un devis": "Not booked online · a call, then a quote",
    "pros · artistes, productions, marques": "Professionals · artists, productions, brands",
    "pour les artistes, productions et marques qui ont besoin d'un vestiaire d'archives, livré clé en main.": "For artists, productions and brands who need an archive wardrobe, delivered ready to wear.",
    "vestiaire clip": "Music video wardrobe", "3 à 5 looks, essayage, stylisme sur le tournage": "3 to 5 looks, fitting, styling on set", "lookbook": "Lookbook", "sélection et stylisme d'une série, sur une journée": "Selection and styling of a series, over one day", "vestiaire et stylisme sur deux jours": "Wardrobe and styling over two days",
    "parlez-nous de votre projet : simé vous rappelle pour un échange de 15 minutes, puis vous envoie un devis sous 48 h.": "Tell us about your project: Simé calls you back for a 15-minute talk, then sends a quote within 48 hours.",
    "autre projet": "Other project", "dates du projet": "Project dates", "vos disponibilités pour l'appel": "When you are free for the call", "ex. mardi après 14 h": "e.g. Tuesday after 2 pm",
    "mèsi. simé vous propose un créneau d'appel sous 48 h.": "Mèsi. Simé will suggest a call slot within 48 hours.",
    // Location (tunnel)
    "louer un look simé": "Rent a Simé look", "le vestiaire de nos shoots, le temps d'une soirée. tout se passe sur cette page : chaque étape s'ouvre sous la précédente, et le prix se calcule en direct.": "The wardrobe of our shoots, for an evening. Everything happens on this page: each step opens below the previous one, and the price is calculated live.",
    "votre formule": "Your plan", "lisez les formules, comparez, choisissez. rien n'est réservé tant que vous n'avez pas validé.": "Read the plans, compare, choose. Nothing is booked until you confirm.",
    "dès 3 jours": "From 3 days", "à partir de": "From", "à la journée": "By the day", "tarif": "Rate", "sur devis": "On quote", "sélectionner": "Select", "formule sélectionnée": "Plan selected",
    "la location": "The rental", "location + stylisme": "Rental + styling", "soirée complète": "Full evening", "shoot pro": "Pro shoot",
    "pour un vernissage, un mariage, un voyage.": "For an opening, a wedding, a trip.", "un look composé par laury, ou des pièces seules": "A look put together by Laury, or pieces on their own",
    "nettoyage inclus": "Cleaning included", "retrait à l'atelier ou coursier dans paris": "Pick-up at the studio or courier in Paris", "laury compose le look avec vous.": "Laury builds the look with you.",
    "le look ou les pièces": "The look or the pieces", "séance de stylisme avec laury": "Styling session with Laury", "retouches d'ajustement": "Fitting alterations", "le plus complet": "The most complete",
    "la location, le stylisme et laury photographie votre soirée.": "The rental, the styling, and Laury photographs your evening.", "stylisme avec laury": "Styling with Laury",
    "photo par laury, 2 à 3 h": "Photos by Laury, 2 to 3 hours", "8 photos retouchées": "8 retouched photos", "stylistes, marques": "Stylists, brands",
    "pour un éditorial, une campagne, un clip.": "For an editorial, a campaign, a music video.", "looks et pièces seules, à la journée": "Looks and single pieces, by the day", "devis possible pour plusieurs jours": "Quote available for several days",
    "ce que vous portez": "What you wear", "vos dates": "Your dates", "les à-côtés": "The extras", "votre location": "Your rental",
    "un look complet, tel que laury l'a composé pour le shoot, ou des pièces seules (celles d'au moins 100 € de valeur).": "A full look, as Laury put it together for the shoot, or single pieces (those worth at least €100).",
    "un look complet": "A full look", "des pièces seules": "Single pieces", "type de location": "Type of rental",
    "la durée, puis le jour où vous passez la prendre. simé vérifie la disponibilité tout de suite.": "The length, then the day you pick it up. Simé checks availability right away.",
    "début de la location": "Rental start", "3 jours": "3 days", "1 semaine": "1 week", "2 semaines": "2 weeks", "shoot pro · 1 jour": "Pro shoot · 1 day", "shoot, clip, campagne": "shoot, video, campaign",
    "minimum": "minimum", "vacances": "holidays", "durée": "Length", "aucun": "None",
    "ce que votre formule inclut est déjà coché. ajoutez ce que vous voulez.": "What your plan includes is already ticked. Add what you like.",
    "une séance pour composer et ajuster le look.": "A session to build and fit the look.", "photo de la soirée par laury": "Evening photos by Laury",
    "2 à 3 h, 8 photos retouchées. simé garde les droits et peut publier.": "2 to 3 hours, 8 retouched photos. Simé keeps the rights and may publish them.",
    "une journée de plus": "One more day", "24 h de plus.": "24 more hours.", "retrait ou coursier": "Pick-up or courier", "paris uniquement": "Paris only",
    "pour l'instant, la location se fait à paris : retrait à l'atelier ou coursier.": "For now, rentals are in Paris only: pick-up at the studio or courier.",
    "retrait à l'atelier, paris": "Pick-up at the studio, Paris", "essayage possible sur rendez-vous.": "Fitting possible by appointment.", "coursier dans paris": "Courier in Paris",
    "livraison et reprise le jour choisi.": "Delivery and collection on the day you choose.", "à confirmer": "to be confirmed", "offert": "Free", "inclus": "Included",
    "relisez : chaque partie au-dessus reste modifiable.": "Check it over: each part above can still be changed.", "tout est prêt pour une bèl soirée.": "Everything is ready for a bèl evening.",
    "bèl, « belle » en créole.": "Bèl means “beautiful” in Creole.",
    "le nettoyage est inclus. la caution est une empreinte bancaire, sans débit. un rappel part la veille du retour.": "Cleaning is included. The deposit is a card hold, not charged. A reminder goes out the day before the return.",
    "comment le total est calculé": "How the total is calculated", "dates": "Dates", "formule": "Plan", "formules": "Plans", "votre sélection": "Your selection", "retrait à l'atelier": "Pick-up at the studio",
    "voir le détail": "See details", "masquer le détail": "Hide details", "à compléter": "To complete", "à choisir": "to choose", "rien de choisi": "Nothing chosen", "formule à choisir": "Plan to choose",
    "total après le choix du look": "Total once the look is chosen", "choisissez une formule": "Choose a plan", "cliquez sur une carte pour la sélectionner.": "Click a card to select it.",
    "continuer vers les dates": "Continue to dates", "continuer avec cette formule": "Continue with this plan", "continuer vers les à-côtés": "Continue to extras", "voir le récapitulatif": "See the summary",
    "les formules restent affichées : vous pouvez changer d'avis à tout moment.": "The plans stay on screen: you can change your mind at any time.",
    "sélectionnez au moins un look ou une pièce.": "Select at least one look or piece.", "demander un devis": "Request a quote", "votre pièce est libre": "Your piece is available",
    "pris à ces dates": "Taken on these dates", "location shoot pro · 1 jour": "Pro shoot rental · 1 day",
    "exemple : le look « mary jane kaki » est pris du 20 au 22 novembre.": "Example: the “Khaki Mary Janes” look is taken from 20 to 22 November.",
    "vous êtes pro ?": "Are you a professional?", "hors réservation en ligne · demande sur devis": "Not booked online · on quote", "pros · stylistes, artistes, marques": "Professionals · stylists, artists, brands",
    "racontez-nous le projet, les dates et les silhouettes qui vous parlent. réponse sous 48 h.": "Tell us about the project, the dates and the silhouettes you like. Reply within 48 hours.",
    "nom": "Name", "projet": "Project", "éditorial": "Editorial", "campagne": "Campaign", "clip, scène": "Music video, stage", "événement de marque": "Brand event", "autre": "Other",
    "looks ou pièces souhaités": "Looks or pieces wanted", "envoyer la demande": "Send the request", "mèsi. simé revient vers vous sous 48 h.": "Mèsi (thank you). Simé will get back to you within 48 hours.",
    "questions": "Questions", "avant de réserver": "Before booking", "peut-on louer une seule pièce ?": "Can I rent a single piece?",
    "oui, toute pièce d'au moins 100 € de valeur, au shop comme aux archives. en dessous, elle se loue dans son look, ou s'achète. une pièce du shop louée puis achetée : le prix de la location est déduit.": "Yes, any piece worth at least €100, from the Shop or the Archives. Below that, it is rented within its look, or bought. A Shop piece rented then bought: the rental price is taken off.",
    "comment est calculé le prix ?": "How is the price calculated?",
    "un forfait par location (nettoyage et préparation), plus un pourcentage de la valeur des pièces : 20 € + 10 % pour 3 jours, 25 € + 20 % pour une semaine, 30 € + 30 % pour deux semaines. le forfait est compté une fois, quel que soit le nombre de pièces. une location coûte au moins 30 €, et ne dépasse pas la moitié de la valeur des pièces. shoot pro : sur devis, après un appel de 15 minutes.": "A flat fee per rental (cleaning and preparation), plus a share of the pieces' value: €20 + 10% for 3 days, €25 + 20% for a week, €30 + 30% for two weeks. The fee is counted once, whatever the number of pieces. A rental costs at least €30 and never more than half the pieces' value. Pro shoot: on quote, after a 15-minute call.",
    "la caution": "The deposit", "une empreinte bancaire du montant de la valeur, sans débit. elle est libérée sous 48 h après le contrôle de la pièce.": "A card hold for the value, not charged. It is released within 48 hours after the piece is checked.",
    "nettoyage et petits accrocs": "Cleaning and small snags", "le nettoyage est inclus. en cas de dommage, un devis de réparation est fait avant toute retenue.": "Cleaning is included. If there is damage, a repair quote is made before anything is kept.",
    "les photos de la soirée": "The evening photos", "8 photos retouchées livrées. simé garde les droits et peut les publier.": "8 retouched photos delivered. Simé keeps the rights and may publish them.",
    "look de location : gilet peau lainée et mini-jupe sequins": "Rental look: shearling vest and sequin mini skirt", "ex. 3 et 4 décembre": "e.g. 3 and 4 December", "ex. nylon et voile, sa-007": "e.g. Nylon and voile, SA-007",
    "location & rp · simé archives": "Rental & PR · Simé Archives", "réserver": "Book", "étape": "Step",
    // À propos
    "l'histoire de simé": "Simé's story",
    "simé est l'initiative de deux femmes originaires de la caraïbe, passionnées de mode chacune à sa façon. laury la regarde à travers l'objectif et la compose en silhouettes, vanina la déniche là où personne ne pense à chercher.": "Simé is the project of two women from the Caribbean, each passionate about fashion in her own way. Laury looks at it through the lens and composes it into silhouettes, Vanina finds it where no one thinks to look.",
    "simé veut dire « semé » en créole. c'est le titre du premier livre photo de laury, sorti en 2023 avec l'exposition qui a lancé jardin créole. le livre était la graine, simé archives en est la récolte : ce qui se garde, se transmet et se porte à nouveau.": "Simé means “sown” in Creole. It is the title of Laury's first photo book, released in 2023 with the exhibition that launched Jardin Créole. The book was the seed, Simé Archives is its harvest: what is kept, passed on and worn again.",
    "simé chine des pièces d'archive et les mêle à des pièces contemporaines, choisies parce qu'elles dialoguent avec l'archive. de cette hybridation naissent les looks : technique et fourrure, sport et élégance, tradition et futur. une récolte par mois, des pièces uniques, et un vestiaire à louer pour les soirées, les shoots et les scènes.": "Simé sources archive pieces and mixes them with contemporary ones, chosen because they speak to the archive. From this hybrid come the looks: technical and fur, sport and elegance, tradition and future. One harvest a month, one-of-a-kind pieces, and a wardrobe to rent for evenings, shoots and stages.",
    "direction artistique, photo": "Art direction, photography", "direction artistique, stylisme, photo": "Art direction, styling, photography", "stylisme": "Styling", "sourcing": "Sourcing", "lookbook simé, paris": "Simé lookbook, Paris",
    "instagram de laury, @kahlory_ (nouvel onglet)": "Laury on Instagram, @kahlory_ (new tab)",
    "instagram de vanina, @giochinini (nouvel onglet)": "Vanina on Instagram, @giochinini (new tab)", "à propos · simé archives": "About · Simé Archives",
    // FAQ
    "thèmes": "Topics", "questions fréquentes · simé archives": "FAQ · Simé Archives", "les récoltes": "Harvests", "tailles et mesures": "Sizes and measurements", "état et authenticité": "Condition and authenticity",
    "livraison": "Shipping", "retours et remboursements": "Returns and refunds", "location": "Rental", "pros": "Professionals", "codes promo": "Promo codes", "une autre question": "Another question",
    "une récolte par mois, le premier jeudi à 19 h, heure de paris. la prochaine :": "One harvest a month, on the first Thursday at 7 pm, Paris time. The next one:",
    ". les pièces se dévoilent d'abord sur instagram, @sime.archives.": ". The pieces are revealed first on Instagram, @sime.archives.",
    "comment avoir l'accès anticipé ?": "How do I get early access?",
    "inscrivez votre e-mail sur la page récolte ou en bas de chaque page. le lien d'accès arrive le jour de la récolte à 18 h, une heure avant tout le monde.": "Sign up with your email on the harvest page or at the bottom of any page. The access link arrives on harvest day at 6 pm, one hour before everyone else.",
    "une pièce dans mon panier est-elle réservée ?": "Is a piece in my bag reserved?",
    "non. chaque pièce est unique : elle est à vous quand le paiement est validé. pendant une récolte, passez commande sans attendre.": "No. Each piece is unique: it is yours once payment goes through. During a harvest, check out without waiting.",
    "que deviennent les pièces après la récolte ?": "What happens to the pieces after the harvest?", "celles qui restent passent dans le shop jusqu'à leur vente. une pièce vendue ne revient pas.": "Those left move to the Shop until they sell. A sold piece does not come back.",
    "les pièces existent-elles en plusieurs tailles ?": "Do the pieces come in several sizes?",
    "non. chaque pièce est unique : une taille, une seule fois. le numéro d'archive sa-### qui l'accompagne n'est jamais réutilisé.": "No. Each piece is unique: one size, only once. Its archive number, SA-###, is never reused.",
    "quels moyens de paiement acceptez-vous ?": "Which payment methods do you accept?", "carte bancaire, apple pay, google pay et paypal. le paiement en plusieurs fois est possible à partir de 150 €.": "Bank card, Apple Pay, Google Pay and PayPal. Paying in instalments is possible from €150.",
    "faut-il créer un compte ?": "Do I need an account?", "non. vous pouvez commander sans compte. un compte garde vos favoris et l'historique de vos commandes et locations.": "No. You can order without an account. An account keeps your favourites and the history of your orders and rentals.",
    "comment le prix d'une pièce est-il fixé ?": "How is a piece's price set?", "selon sa marque, son époque, sa rareté et son état. le prix est le même pour tout le monde, pendant et après la récolte.": "By its brand, era, rarity and condition. The price is the same for everyone, during and after the harvest.",
    "pouvez-vous mettre une pièce de côté ?": "Can you hold a piece for me?", "non, pour que chaque pièce reste accessible à tout le monde au même moment.": "No, so that every piece stays available to everyone at the same time.",
    "une pièce vintage ne suit pas les tailles d'aujourd'hui, et l'étiquette d'origine peut tromper. les mesures à plat arrivent pièce par pièce. si une fiche ne les donne pas encore, demandez-les à simé sur instagram : aisselles, taille, longueur, en centimètres.": "A vintage piece does not follow today's sizes, and the original label can mislead. Flat measurements are being added piece by piece. If a page does not give them yet, ask Simé for them on Instagram: armpit to armpit, waist, length, in centimetres.",
    "posez à plat un vêtement à vous qui tombe bien, mesurez-le de la même façon et comparez.": "Lay flat a piece of yours that fits well, measure it the same way and compare.",
    "qui porte les pièces sur les photos ?": "Who wears the pieces in the photos?", "la ligne sous la taille indique le prénom et la taille du mannequin, et la taille qu'elle porte.": "The line under the size gives the model's first name, her height and the size she wears.",
    "une mesure vous fait hésiter ?": "Unsure about a measurement?", "écrivez à simé sur instagram avec le numéro de la pièce. simé reprend la mesure et vous répond sous 48 h.": "Message Simé on Instagram with the piece number. Simé measures it again and replies within 48 hours.",
    "dans quel état sont les pièces ?": "What condition are the pieces in?", "chaque pièce est nettoyée, mesurée et photographiée défauts compris. l'état est décrit précisément sur la fiche, et chaque défaut est montré en photo.": "Each piece is cleaned, measured and photographed flaws included. The condition is described precisely on its page, and each flaw is shown in a photo.",
    "les pièces sont-elles lavées ?": "Are the pieces washed?", "oui. chaque pièce est nettoyée selon sa matière avant d'être photographiée : lavage, nettoyage à sec ou défroissage à la vapeur. les chaussures sont nettoyées et désinfectées à l'intérieur. elles arrivent sans odeur de stock.": "Yes. Each piece is cleaned according to its material before it is photographed: washing, dry cleaning or steaming. Shoes are cleaned and disinfected inside. They arrive with no storage smell.",
    "les pièces de créateur sont-elles authentiques ?": "Are designer pieces authentic?", "vanina vérifie chaque pièce avant sa mise en ligne : étiquettes, coutures, matières, provenance. quand une marque n'est pas certaine, la pièce est présentée « sans marque » ou « à identifier ».": "Vanina checks every piece before it goes online: labels, seams, materials, origin. When a brand is not certain, the piece is listed as “Unbranded” or “To be identified”.",
    "qu'est-ce que la fiche d'archive ?": "What is the archive sheet?", "l'histoire de la pièce : sa marque, son époque, la façon dont simé la porte aujourd'hui. elle se lit sur le site et par la carte glissée dans le colis.": "The piece's story: its brand, its era, the way Simé wears it today. You can read it on the site and through the card slipped into the parcel.",
    "où livrez-vous ?": "Where do you ship?", "dans toute la france, outre-mer compris : guadeloupe, martinique, guyane, la réunion, mayotte. la location se fait à paris uniquement.": "Across France, overseas territories included: Guadeloupe, Martinique, French Guiana, Réunion, Mayotte. Rentals are in Paris only.",
    "quand ma commande part-elle ?": "When does my order ship?", "sous 48 h, dans du papier de soie, avec un tampon au monogramme et une carte qui renvoie à la fiche d'archive. un lien de suivi vous est envoyé par e-mail.": "Within 48 hours, in tissue paper, with a monogram stamp and a card that links to the archive sheet. A tracking link is sent to you by email.",
    "combien coûte la livraison ?": "How much is shipping?", "le prix réel de l'envoi : coursier dans paris, la poste partout ailleurs en france et en outre-mer. les frais s'affichent dans le panier, avant le paiement.": "The actual cost of shipping: courier in Paris, La Poste everywhere else in France and overseas. The cost shows in the bag, before payment.",
    "y a-t-il des taxes pour l'outre-mer ?": "Are there taxes for overseas territories?", "oui, parfois. en guadeloupe, martinique, guyane, à la réunion et à mayotte, l'octroi de mer et la tva locale peuvent être demandés à la réception du colis. ils ne sont pas compris dans le prix payé à simé.": "Yes, sometimes. In Guadeloupe, Martinique, French Guiana, Réunion and Mayotte, the octroi de mer and local VAT may be charged when the parcel arrives. They are not included in the price paid to Simé.",
    "oui. vous avez 14 jours après la réception pour changer d'avis. la pièce revient non portée, dans l'état où elle est partie, étiquette simé comprise.": "Yes. You have 14 days after delivery to change your mind. The piece comes back unworn, in the condition it left, Simé label included.",
    "quand le remboursement arrive-t-il ?": "When does the refund arrive?", "sous 14 jours après votre demande, livraison standard comprise, sur le moyen de paiement utilisé. simé peut attendre d'avoir reçu la pièce ou la preuve de son envoi.": "Within 14 days of your request, standard delivery included, to the payment method you used. Simé may wait until the piece, or proof that you sent it, has arrived.",
    "qui paie le retour ?": "Who pays for the return?", "si vous changez d'avis, le retour est à votre charge. si la pièce ne correspond pas à sa fiche, simé le prend en charge.": "If you change your mind, the return is at your cost. If the piece does not match its page, Simé covers it.",
    "des looks complets, stylés par laury, et toute pièce d'au moins 100 € de valeur, seule, au shop comme aux archives. en dessous de 100 €, une pièce se loue dans son look, ou s'achète.": "Full looks, styled by Laury, and any piece worth at least €100 on its own, from the Shop or the Archives. Below €100, a piece is rented within its look, or bought.",
    "des looks complets, composés par laury, et toute pièce d'au moins 100 € de valeur, seule, au shop comme aux archives. en dessous de 100 €, une pièce se loue dans son look, ou s'achète.": "Full looks, put together by Laury, and any piece worth at least €100 on its own, from the Shop or the Archives. Below €100, a piece is rented within its look, or bought.",
    "je l'ai louée, je veux l'acheter.": "I rented it and want to buy it.", "c'est possible pour les pièces du shop, tant qu'elles ne sont pas vendues : le prix de la location est déduit de leur prix. les pièces du fonds archives, elles, ne se vendent pas.": "That works for Shop pieces, as long as they are not sold: the rental price is taken off their price. Archive pieces are not for sale.",
    "où se fait la location ?": "Where are rentals available?", "à paris uniquement : retrait à l'atelier ou par coursier. l'envoi en france et aux antilles pourra venir plus tard.": "In Paris only: pick-up at the studio or by courier. Shipping to the rest of France and the French Caribbean may come later.",
    "combien coûte une location ?": "How much does a rental cost?",
    "un forfait par location (nettoyage et préparation), plus un pourcentage de la valeur des pièces : 20 € + 10 % pour 3 jours, 25 € + 20 % pour une semaine, 30 € + 30 % pour deux semaines. le forfait est compté une fois, quel que soit le nombre de pièces. une location coûte au moins 30 €, et ne dépasse pas la moitié de la valeur des pièces.": "A flat fee per rental (cleaning and preparation), plus a share of the pieces' value: €20 + 10% for 3 days, €25 + 20% for a week, €30 + 30% for two weeks. The fee is counted once, whatever the number of pieces. A rental costs at least €30 and never more than half the pieces' value.",
    "comment fonctionne la caution ?": "How does the deposit work?", "une empreinte bancaire du montant de la valeur, sans débit. elle est libérée sous 48 h après le retour et le contrôle des pièces.": "A card hold for the value, not charged. It is released within 48 hours after the return and the check of the pieces.",
    "et si le look ne me va pas ?": "What if the look doesn't fit?", "au retrait à l'atelier, vous essayez avant de partir. avec la formule stylisme, laury fait les retouches d'ajustement.": "When you pick up at the studio, you try it on before leaving. With the styling plan, Laury makes the fitting alterations.",
    "que se passe-t-il si je rends en retard ?": "What if I return it late?", "un rappel part la veille du retour. chaque jour de retard est facturé comme une journée en plus, 5 % de la valeur. prévenez simé dès que possible : si personne n'a réservé ensuite, la location peut être prolongée.": "A reminder goes out the day before the return. Each late day is charged as an extra day, 5% of the value. Let Simé know as soon as possible: if no one has booked next, the rental can be extended.",
    "et en cas d'accroc ou de tache ?": "And if there is a snag or a stain?", "le nettoyage est inclus, les petites traces d'usage aussi. en cas de dommage, simé fait faire un devis de réparation et vous le montre avant toute retenue sur la caution.": "Cleaning is included, and so are small signs of wear. If there is damage, Simé gets a repair quote and shows it to you before keeping anything from the deposit.",
    "comment louer pour un shoot, un clip ou une campagne ?": "How do I rent for a shoot, a music video or a campaign?", "la formule shoot pro : looks et pièces d'archive à la journée, plusieurs pièces à la fois, sur devis. réponse sous 48 h.": "The Pro shoot plan: looks and archive pieces by the day, several pieces at once, on quote. Reply within 48 hours.",
    "comment créditer simé ?": "How do I credit Simé?", "« rp : @sime.archives » sur vos publications, et en légende sur instagram.": "“PR: @sime.archives” on your publications, and in the caption on Instagram.",
    "où saisir un code promo ?": "Where do I enter a promo code?", "dans le panier, rubrique code promo, avant le paiement. les codes arrivent avec la lettre des récoltes et la liste « amis proches » sur instagram.": "In the bag, under Promo code, before payment. Codes come with the harvest letter and the “Close friends” list on Instagram.",
    "les codes se cumulent-ils ?": "Can codes be combined?", "non. un code par commande.": "No. One code per order.", "comment joindre simé ?": "How do I reach Simé?",
    "en message privé sur instagram, @sime.archives. réponse sous 48 h.": "By direct message on Instagram, @sime.archives. Reply within 48 hours.", "écrivez à simé en message privé sur instagram, @sime.archives. réponse sous 48 h.": "Message Simé directly on Instagram, @sime.archives. Reply within 48 hours.",
    "aide": "Help", "conditions de location": "Rental terms", "guide des mesures": "Measurement guide", "shop · simé archives": "Shop · Simé Archives", "récolte 02 · simé archives": "Harvest 02 · Simé Archives",
    "simé archives · récolte 02": "Simé Archives · Harvest 02", "vanina": "Vanina", "laury": "Laury", "laury": "Laury"
    ,
    // Radio Simé (déjà en anglais dans radio.js : entrées identiques pour ne pas les signaler)
    "radio simé": "Radio Simé", "open radio simé": "Open Radio Simé", "fold the radio": "Fold the radio", "listen on spotify (new tab)": "Listen on Spotify (new tab)", "simé's soundtrack": "Simé's soundtrack",
    // Sommaire d'archive, mobile (23 décembre)
    "photos de la pièce, à faire défiler": "Photos of the piece, swipe to see more", "sommaire": "Contents", "à louer": "to rent", "voir la pièce": "See the piece", "composé par laury": "Put together by Laury", "chaussures à orteils séparés": "Toe shoes",
    // Mangrove Librairie (21 décembre) : le nom reste en français
    "mangrove librairie": "Mangrove Librairie", "librairie": "Bookshop", "semé, au sens de semence : la graine mise en terre pour une récolte à venir.": "Sown, as in seed: the seed put in the ground for a harvest to come.", "ouverture de mangrove librairie": "Opening of Mangrove Librairie", "vol. 01": "Vol. 01",
    "des livres à emprunter ou à acheter": "Books to borrow or to buy", "prêt à paris": "Lending in Paris", "prêt": "Lending",
    "photographie": "Photography", "jardins": "Gardens", "mode et archives": "Fashion and archives", "table": "Table", "poésie": "Poetry", "essais": "Essays", "toutes les essences": "All essences",
    "photographie, jardins, mode et archives, table, poésie, essais": "Photography, gardens, fashion and archives, table, poetry, essays",
    "forêt des rivages, entre terre et mer, où les racines se croisent et abritent les graines.": "A shoreline forest, between land and sea, where roots cross and shelter seeds.",
    "chez simé : des livres à emprunter, ou à acheter.": "At Simé: books to borrow, or to buy.",
    "trois semaines, retrait et retour à l'atelier.": "Three weeks, pick-up and return at the studio.",
    "vous l'empruntez et il vous plaît ?": "You borrowed it and you like it?", "achetez-le : le prêt est déduit du prix.": "Buy it: the loan is deducted from the price.",
    "( emprunter )": "( Borrow )", "acheter": "Buy", "[prix] )": "[PRICE] )", "éditeur": "Publisher",
    "simé prête aussi des livres, comme on prête des graines :": "Simé also lends books, the way one lends seeds:",
    "réunit les livres qui nourrissent les récoltes, à emprunter trois semaines à paris ou à acheter.": "brings together the books that feed the harvests, to borrow for three weeks in Paris or to buy."
  };
  /* Fiche produit mobile (23 décembre) */
  Object.assign(D, {
    "composition, mesures et état": "Composition, measurements and condition", "composition": "Composition", "fibre à préciser": "fibre to be confirmed", "livraison, location et tva": "Delivery, rental and VAT", "location": "Rental",
    "à mesurer": "to be measured", "hanches": "Hips", "largeur taille": "Waist width", "aisselles": "Armpit to armpit", "manches": "Sleeves", "semelle": "Sole", "largeur": "Width", "hauteur": "Height", "longueur": "Length",
    "numéro": "Number", "inconnue": "Unknown", "en cours d'identification": "Being identified", "taille unique": "One size", "pièce d'archive": "Archive piece",
    "envoi dans toute la france, outre-mer compris. 14 jours pour changer d'avis.": "Delivery throughout France, overseas territories included. 14 days to change your mind.",
    "fiche d'archive": "Archive sheet", "ouvrir la radio simé": "Open Radio Simé",
    "location à paris.": "Rental in Paris.", "louée, puis adoptée ?": "Rented, then adopted?", "le prix de la location est déduit de son prix.": "The rental price is deducted from its price.",
    "cette pièce d'archive ne se vend pas, elle se loue à paris.": "This archive piece is not for sale, it is rented in Paris.", "retrait à l'atelier ou coursier.": "Pick-up at the studio or courier."
  });
  var PLURAL_EN = { "jupes": "skirts", "vestes": "jackets", "hauts": "tops", "robes": "dresses", "accessoires": "accessories", "chaussures": "shoes" };
  var DAYS = { lundi: "Monday", mardi: "Tuesday", mercredi: "Wednesday", jeudi: "Thursday", vendredi: "Friday", samedi: "Saturday", dimanche: "Sunday" };
  var MONTHS = { janvier: "January", "février": "February", mars: "March", avril: "April", mai: "May", juin: "June", juillet: "July", "août": "August", septembre: "September", octobre: "October", novembre: "November", "décembre": "December",
    "janv.": "Jan.", "févr.": "Feb.", "avr.": "Apr.", "juil.": "Jul.", "sept.": "Sept.", "oct.": "Oct.", "nov.": "Nov.", "déc.": "Dec." };

  function norm(s) { return s.replace(/[’‘]/g, "'").replace(/ /g, " ").replace(/\s+/g, " ").trim().toLowerCase(); }
  var DN = {}; Object.keys(D).forEach(function (k) { DN[norm(k)] = D[k]; });
  function fixCase(src, out) {
    var c = src.charAt(0);
    if (c && c !== c.toLowerCase()) return out.charAt(0).toUpperCase() + out.slice(1);
    if (c && c !== c.toUpperCase() && /^[a-zà-ÿ]/.test(out)) return out.charAt(0).toLowerCase() + out.slice(1);
    return out;
  }
  function dates(s) {
    return s.replace(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b/gi, function (w) { return DAYS[w.toLowerCase()]; })
      .replace(/(janv\.|févr\.|avr\.|juil\.|sept\.|oct\.|nov\.|déc\.)|\b(janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre)\b/gi, function (w) { return MONTHS[w.toLowerCase()] || w; })
      .replace(/\b19 h\b/g, "7 pm").replace(/\b18 h\b/g, "6 pm");
  }
  function money(s) { return s.replace(/(−|-)?(\d{1,3}(?:[  ]\d{3})+|\d+)(?:,(\d{2}))? €/g, function (m, neg, a, b) { return (neg ? "−" : "") + "€" + a.replace(/[  ]/g, ",") + (b ? "." + b : ""); }).replace(/(\d+) h\b/g, function (m, n) { return n === "18" ? "6 pm" : n === "19" ? "7 pm" : n + " hours"; }).replace(/(\d+) %/g, "$1%"); }
  var name = function (s) { var r = DN[norm(s)]; return r ? fixCase(s, r) : s; };

  var RULES = [
    [/^Tailles (.+)$/, function (m) { return "Sizes " + m[1].replace(/\bTU\b/g, "one size"); }],
    [/^TU$/, function () { return "one size"; }],
    [/^\( ([^()]+)$/, function (m) { return "( " + t(m[1]); }],
    [/^(.+), gros plan sur la pièce$/, function (m) { return t(m[1]) + ", close-up of the piece"; }],
    [/^(.+), portée dans le look complet$/, function (m) { return t(m[1]) + ", worn in the full look"; }],
    [/^Ajouter (.+) aux favoris$/, function (m) { return "Add " + t(m[1]) + " to favourites"; }],
    [/^(.+), (la pièce|portée|le look) : voir le post sur Instagram \(nouvel onglet\)$/, function (m) { return t(m[1]) + ", " + t(m[2]).toLowerCase() + ": see the post on Instagram (new tab)"; }],
    [/^(.+), la pièce$/, function (m) { return t(m[1]) + ", the piece"; }],
    [/^(.+), le look · (.+)$/i, function (m) { return t(m[1]) + ", the look · " + t(m[2]); }],
    [/^(.+), le look porté$/, function (m) { return t(m[1]) + ", the look worn"; }],
    [/^Réserver le look (.+)$/, function (m) { return "Book the " + t(m[1]) + " look"; }],
    [/^Photo (\d+) : (.+)$/, function (m) { return "Photo " + m[1] + ": " + t(m[2]); }],
    [/^le look · (.+)$/i, function (m) { return "The look · " + t(m[1]); }],
    [/^Le look de Laury · (.+)$/, function (m) { return "Laury's look · " + t(m[1]); }],
    /* Fiche produit mobile (23 décembre) */
    [/^(.+), détail$/, function (m) { return t(m[1]) + ", detail"; }],
    [/^(.+?), (\d,\d+) m$/, function (m) { return m[1] + ", " + m[2].replace(",", ".") + " m"; }],
    [/^(.+?), (\d,\d+) m, porte (habituellement )?du (.+)$/, function (m) { return m[1] + ", " + m[2].replace(",", ".") + " m, " + (m[3] ? "usually wears" : "wears") + " size " + m[4]; }],
    [/^Louer le look, dès (.+)$/, function (m) { return "Rent the look, from " + m[1]; }],
    [/^Louer cette pièce, dès (.+)$/, function (m) { return "Rent this piece, from " + m[1]; }],
    [/^Laury l'a stylée dans le look « ([^»]+) »\.$/, function (m) { return "Laury styled it in the “" + t(m[1]) + "” look."; }],
    [/^Louer le look · dès (.+)$/, function (m) { return "Rent the look · from " + m[1]; }],
    [/^Louer cette pièce · dès (.+)$/, function (m) { return "Rent this piece · from " + m[1]; }],
    [/^louer cette pièce$/i, function () { return "Rent this piece"; }],
    [/^dès (.+)$/, function (m) { return "from " + m[1]; }],
    [/^Valeur de votre sélection : (.+?)\. La location coûte un forfait de (.+?) \(nettoyage et préparation\), compté une fois, plus (\d+) % de cette valeur pour (.+?)\. Elle coûte au moins 30 €, et ne dépasse pas la moitié de la valeur\.(.*)$/, function (m) {
      return "Value of your selection: " + m[1] + ". The rental costs a flat fee of " + m[2] + " (cleaning and preparation), counted once, plus " + m[3] + "% of this value for " + t(m[4]) + ". It costs at least €30 and never more than half the value." + (m[5] ? " Extra day: 5% of the value." : ""); }],
    [/^Valeur (.+)$/, function (m) { return "Value " + m[1]; }],
    [/^Taille TU$/i, function () { return "One size"; }],
    [/^Taille (.+)$/, function (m) { return "Size " + m[1]; }],
    [/^État : (.+)$/i, function (m) { return "Condition: " + t(m[1]).toLowerCase(); }],
    [/^(\d+) pièces? sur (\d+)$/i, function (m) { return m[1] + " of " + m[2] + " pieces"; }],
    [/^(\d+) pièces?$/i, function (m) { return m[1] + (m[1] === "1" ? " piece" : " pieces"); }],
    [/^(\d+) looks?$/i, function (m) { return m[1] + (m[1] === "1" ? " look" : " looks"); }],
    [/^Voir (\d+) pièces$/, function (m) { return "See " + m[1] + " pieces"; }],
    [/^Aussi dans le look (\d+)$/i, function (m) { return "Also in look " + m[1]; }],
    [/^(\d+) looks? en cours de recomposition\.$/, function (m) { return m[1] + (m[1] === "1" ? " look is" : " looks are") + " being restyled."; }],
    [/^(.+) mesure ([\d,]+) m et porte la taille (.+)\.$/, function (m) { return m[1] + " is " + m[2].replace(",", ".") + " m tall and wears " + (m[3] === "TU" ? "one size" : "size " + m[3]) + "."; }],
    [/^(.+) mesure ([\d,]+) m et porte habituellement du (.+)\.$/, function (m) { return m[1] + " is " + m[2].replace(",", ".") + " m tall and usually wears size " + m[3] + "."; }],
    [/^Trouvée? par Vanina, (.+)$/, function (m) { return "Found by Vanina, " + t(m[1]); }],
    [/^(.+), (.+?)\. Le récit de la pièce est en cours d'écriture\.$/, function (m) { return t(m[1]) + ", " + t(m[2]).replace(/^Contemporary$/, "contemporary") + ". The story of this piece is being written."; }],
    [/^Laury l'a stylée dans le look « (.+) », avec (.+)\.$/, function (m) {
      return "Laury styled it in the “" + t(m[1]) + "” look, with " + m[2].split(", ").map(function (it) { var x = it.match(/^(.+) (SA-\d+)$/); return x ? name(x[1]) + " " + x[2] : name(it); }).join(", ") + "."; }],
    [/^Pas encore stylée dans un look\.$/, function () { return "Not styled in a look yet."; }],
    [/^du (.+?) au (.+?) \((.+)\)\. Vous (le|la) récupérez le (.+?) et (le|la) rendez le (.+)\.$/, function (m) { return "from " + dates(m[1]) + " to " + dates(m[2]) + " (" + t(m[3]) + "). You collect it on " + dates(m[5]) + " and return it on " + dates(m[7]) + "."; }],
    [/^du (.+) au (.+)$/i, function (m) { return "from " + dates(m[1]) + " to " + dates(m[2]); }],
    [/^Le look « (.+) » \((\d+) pièces?\) est libre$/, function (m) { return "The “" + t(m[1]) + "” look (" + m[2] + (m[2] === "1" ? " piece" : " pieces") + ") is available"; }],
    [/^Vos (\d+) looks \((.+)\) sont libres$/, function (m) { return "Your " + m[1] + " looks (" + m[2] + ") are available"; }],
    [/^Vos (\d+) pièces sont libres$/, function (m) { return "Your " + m[1] + " pieces are available"; }],
    [/^Le look « (.+) » est déjà loué à ces dates\. Choisissez un autre jour de début, ou un autre look à l'étape 02\.$/, function (m) { return "The “" + t(m[1]) + "” look is already rented on these dates. Choose another start day, or another look at step 02."; }],
    [/^Look « (.+) »$/, function (m) { return "“" + t(m[1]) + "” look"; }],
    [/^Continuer avec « (.+) »$/, function (m) { return "Continue with “" + t(m[1]) + "”"; }],
    [/^Caution par empreinte bancaire de (.+), sans débit\.$/, function (m) { return "Deposit: a card hold of " + m[1] + ", not charged."; }],
    [/^Caution : empreinte bancaire de (.+), sans débit, libérée sous 48 h après le retour\.$/, function (m) { return "Deposit: a card hold of " + m[1] + ", not charged, released within 48 hours of the return."; }],
    [/^Location (3 jours|1 semaine|2 semaines|shoot pro)$/i, function (m) { return (m[1].toLowerCase() === "shoot pro" ? "Pro shoot rental" : "Rental, " + t(m[1]).toLowerCase()); }],
    [/^sélectionnée?s?\. Prix affichés pour (.+)\.$/, function (m) { return "selected. Prices shown for " + t(m[1]).toLowerCase() + "."; }],
    [/^Voir l'édito (\d+) sur Instagram \(nouvel onglet\)$/, function (m) { return "See editorial " + m[1] + " on Instagram (new tab)"; }],
    [/^MÊME TYPE · (.+)$/i, function (m) { return "Same type · " + t(m[1]); }],
    [/^D'autres (.+) disponibles$/, function (m) { return "More " + (PLURAL_EN[m[1]] || t(m[1]).toLowerCase()) + " available"; }],
    [/^Tou(?:s|tes) les (.+)$/, function (m) { return "All " + (PLURAL_EN[m[1]] || t(m[1]).toLowerCase()); }],
    [/^Toutes les pièces (.+)$/, function (m) { return "All " + m[1] + " pieces"; }],
    [/^Plus de (.+)$/, function (m) { return "More " + m[1]; }],
    [/^Étape (\d+) sur (\d+)$/, function (m) { return "Step " + m[1] + " of " + m[2]; }],
    [/^Récolte (\d+) en cours$/i, function (m) { return "Harvest " + m[1] + ", now open"; }],
    [/^Récolte (\d+) : gilet nylon, jupe voile, sac filet$/i, function (m) { return "Harvest " + m[1] + ": nylon vest, voile skirt, net bag"; }],
    [/^En attendant la récolte (\d+)$/i, function (m) { return "While waiting for Harvest " + m[1]; }],
    [/^Elles se dévoilent sur Instagram, puis ici (.+) à 19 h\.$/, function (m) { return "They are revealed on Instagram, then here on " + dates(m[1]) + " at 7 pm."; }],
    [/^Les pièces des récoltes précédentes \((.+)\)\.$/, function (m) { return "The pieces from previous harvests (" + m[1].replace(/Récolte/g, "Harvest") + ")."; }],
    [/^La récolte (\d+) se dévoile (.+) à 19 h\.$/i, function (m) { return "Harvest " + m[1] + " is revealed on " + dates(m[2]) + " at 7 pm."; }],
    [/^(Aisselles|Largeur taille|Longueur|Hanches|Manches|Semelle|Largeur|Hauteur) (à mesurer|[\d,]+ cm)$/, function (m) { return t(m[1]) + " " + (m[2] === "à mesurer" ? t(m[2]) : m[2].replace(",", ".")); }],
    [/^Récolte (\d+)$/i, function (m) { return "Harvest " + m[1]; }],
    [/^à venir · Récolte (\d+)$/i, function (m) { return "Coming up · Harvest " + m[1]; }],
    [/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)( \d+)?( \w+)?(, \d+ h \(Paris\))?$/i, function (m) { return dates(m[0]).replace("(Paris)", "(Paris time)"); }],
    [/^(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche) \d+ h$/i, function (m) { return dates(m[0]); }],
    [/^La prochaine récolte tombe (.+?)\.$/, function (m) { return "The next harvest falls on " + dates(m[1]).replace(" à ", " at ") + "."; }],
    [/^Le look « (.+) » est déjà loué à ces dates\.$/, function (m) { return "The “" + t(m[1]) + "” look is already rented on these dates."; }],
    [/^(?:(?:lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche)\b|\d+ h\b)[\s\S]*$/i, function (m) { if (/[a-zà-ÿ]{3,}/i.test(m[0].replace(/\b(lundi|mardi|mercredi|jeudi|vendredi|samedi|dimanche|janvier|février|mars|avril|mai|juin|juillet|août|septembre|octobre|novembre|décembre|paris|à)\b/gi, ""))) return null; return dates(m[0]).replace(/\(paris\)/i, "(Paris time)").replace(/ à /, " at "); }],
    [/^(\d+) pièces?, (\d+) looks?$/, function (m) { return m[1] + " pieces, " + m[2] + " looks"; }],
    [/^(.+), photo (\d+)$/, function (m) { return t(m[1]) + ", photo " + m[2]; }],
    [/^Look (\d+)$/i, function (m) { return "Look " + m[1]; }],
    [/^(?:Le |La )?(.+) · Simé Archives$/, function (m) { return t(m[1]) + " · Simé Archives"; }]
  ];

  var missing = window.__saMissing = new Set();
  function core(s) {
    var k = norm(s);
    if (DN[k] !== undefined) return fixCase(s, DN[k]);
    s = s.replace(/[’‘]/g, "'");
    for (var i = 0; i < RULES.length; i++) { var m = s.match(RULES[i][0]); if (m) { var r = RULES[i][1](m); if (r != null) return r; } }
    if (/\.$/.test(s) && DN[k.slice(0, -1)] !== undefined) return fixCase(s, DN[k.slice(0, -1)]) + ".";
    var parts;
    if (/ · |^· /.test(s)) { parts = s.split(/( · |^· )/); return parts.map(function (p) { return / · |^· /.test(p) || !p ? p : t(p); }).join(""); }
    if (/[.?] [A-ZÀ-Ý«]/.test(s)) { parts = s.split(/(?<=[.?]) (?=[A-ZÀ-Ý«])/); if (parts.length > 1) return parts.map(t).join(" "); }
    if (/, /.test(s) && /\.$/.test(s)) { var body = s.slice(0, -1); parts = body.split(", "); var out = parts.map(t); if (out.some(function (o, i) { return o !== parts[i]; })) return out.join(", ") + "."; }
    if (/, /.test(s)) { parts = s.split(", "); var o2 = parts.map(t); if (o2.every(function (o, i) { return o !== parts[i] || !/[a-zà-ÿ]{3}/i.test(parts[i]); })) return o2.join(", "); }
    if (/[a-zà-ÿ]{3}/i.test(s) && !/^[A-Z][\w-]*( [A-Z][\w-]*)*$/.test(s) && !/@|^SA-/.test(s)) missing.add(s);
    return s;
  }
  function t(s) {
    if (!s) return s;
    var lead = s.match(/^\s*/)[0], trail = s.match(/\s*$/)[0], x = s.trim();
    if (!x || !/[a-zà-ÿ]/i.test(x)) return s.replace(/(−|-)?(\d+),(\d{2}) €/g, "$1€$2.$3").replace(/(\d{1,3}(?:[  ]\d{3})+|\d+) €/g, function (m, n) { return "€" + n.replace(/[  ]/g, ","); });
    var out;
    var caps = x === x.toUpperCase() && x !== x.toLowerCase();
    if (caps) { var low = core(x.toLowerCase()); out = low === x.toLowerCase() ? core(x) : low.toUpperCase(); }
    else out = core(x);
    return lead + money(out) + trail;
  }
  window.__saT = t;

  /* ── Application à la page et à tout ce qui s'y ajoute ensuite ── */
  var done = new WeakMap();
  function trNode(n) {
    if (n.nodeType === 3) {
      var p = n.parentElement; if (!p || /^(SCRIPT|STYLE)$/.test(p.tagName) || p.closest("[data-sa-lang],[data-sa='clocks'],.sa-logo__word")) return;
      if (done.get(n) === n.nodeValue) return;
      var v = t(n.nodeValue); if (v !== n.nodeValue) n.nodeValue = v; done.set(n, n.nodeValue);
    } else if (n.nodeType === 1) {
      ["placeholder", "aria-label", "alt", "title"].forEach(function (a) { var v = n.getAttribute(a); if (v && n.getAttribute("data-en-" + a) !== v) { var o = t(v); n.setAttribute(a, o); n.setAttribute("data-en-" + a, o); } });
      var w = document.createTreeWalker(n, NodeFilter.SHOW_TEXT | NodeFilter.SHOW_ELEMENT), c;
      while ((c = w.nextNode())) { if (c.nodeType === 3) trNode(c); else ["placeholder", "aria-label", "alt", "title"].forEach(function (a) { var v = c.getAttribute(a); if (v && c.getAttribute("data-en-" + a) !== v) { var o = t(v); c.setAttribute(a, o); c.setAttribute("data-en-" + a, o); } }); }
    }
  }
  document.documentElement.lang = "en";
  var css2 = document.createElement("style");
  css2.textContent = "#tunnel .lc-item[aria-pressed='true'] .lc-item__img::after{content:'Selected'}";
  document.head.appendChild(css2);
  function run() { markSwitch(); trNode(document.body); document.title = t(document.title); }
  run();
  new MutationObserver(function (ms) {
    ms.forEach(function (m) {
      if (m.type === "characterData") trNode(m.target);
      else if (m.type === "attributes") trNode(m.target);
      else m.addedNodes.forEach(trNode);
    });
    if (document.querySelector(".sa-tools__lang:not([data-sa-lang])")) markSwitch();
  }).observe(document.body, { childList: true, subtree: true, characterData: true, attributes: true, attributeFilter: ["placeholder", "aria-label", "alt", "title"] });
})();
