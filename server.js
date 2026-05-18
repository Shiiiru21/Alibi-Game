const express = require('express');
const { createServer } = require('http');
const { Server } = require('socket.io');
const path = require('path');

const app = express();
const httpServer = createServer(app);
const io = new Server(httpServer, { cors: { origin: '*' } });

app.use(express.static(path.join(__dirname, 'public')));

// Renvoie le fichier index.html quand on arrive sur la racine du site
app.get('*', (req, res) => {
  res.sendFile(path.join(__dirname, 'public', 'index.html'));
});

// ─── SCÉNARIOS ────────────────────────────────────────────────────────────────
const SCENARIOS = [
  {
    title: "Le Vol de la Joconde",
    accusations: {
      petit: `Vous êtes accusés d'avoir dérobé la Joconde au Louvre dans la nuit du 15 mars. Une caméra de surveillance vous a filmés à 23h47 devant la galerie des maîtres italiens. Un gardien vous a formellement identifiés.`,

      moyen: `Vous êtes accusés d'avoir orchestré le vol de la Joconde au musée du Louvre dans la nuit du 15 mars. Entre 23h30 et minuit, profitant d'une panne électrique suspecte, deux gardiens de nuit ont été retrouvés inconscients dans la salle Denon. Des témoins vous ont vus quitter le bâtiment par la sortie de secours côté Seine, portant un grand sac cylindrique. Vos empreintes digitales ont été relevées sur la vitre de protection et sur la rambarde du couloir d'évacuation. Un véhicule correspondant au vôtre a été filmé à 00h15 rue de Rivoli, à 300 mètres du musée.`,

      grand: `Vous êtes formellement accusés d'avoir prémédité et exécuté le vol de la Joconde, chef-d'œuvre de Léonard de Vinci estimé à plusieurs milliards d'euros, au musée du Louvre à Paris. Les faits remontent à la nuit du vendredi 15 au samedi 16 mars, entre 23h15 et 00h30. Selon le rapport d'enquête préliminaire, une panne électrique déclenchée depuis le tableau de distribution du sous-sol a neutralisé 14 des 18 caméras de surveillance du musée. Les deux caméras restantes vous ont captés — l'une à l'entrée Denon à 23h22, l'autre dans la galerie des maîtres italiens à 23h47, à seulement 4 mètres du tableau. Trois gardiens ont été retrouvés inconscients, victimes d'un spray soporifique identifié par les analyses toxicologiques. Vos empreintes digitales figurent sur la vitre de protection, sur le cadre de la sortie de secours, et sur une bouteille d'eau abandonnée dans le couloir B. Un témoin, chauffeur de taxi, affirme vous avoir déposés à 200 mètres du musée à 22h58. Vos téléphones portables ont borné dans le 1er arrondissement de Paris de 22h50 à 01h15. La brigade de répression du banditisme a ouvert une information judiciaire pour vol en bande organisée d'un bien culturel classé, crime passible de 10 ans de réclusion criminelle.`
    },
    questions: [
      "Où étiez-vous exactement à 23h47 ce soir-là ?",
      "Avec qui étiez-vous ce soir-là ?",
      "Comment êtes-vous arrivés dans ce quartier ?",
      "Qu'avez-vous mangé pour dîner ?",
      "Comment êtes-vous rentrés chez vous après ?",
      "Que portiez-vous comme vêtements ?"
    ]
  },
  {
    title: "L'Incendie de la Bibliothèque",
    accusations: {
      petit: `Vous êtes accusés d'avoir déclenché l'incendie de la bibliothèque municipale de Perpignan le 3 avril à 14h30. Deux témoins vous ont vus quitter les lieux précipitamment. Des traces d'accélérant ont été retrouvées sur votre passage.`,

      moyen: `Vous êtes accusés d'avoir volontairement provoqué l'incendie de la bibliothèque municipale de Perpignan le jeudi 3 avril, vers 14h30. Le rapport des pompiers établit que le feu a pris simultanément en trois points distincts — signe évident d'une mise à feu intentionnelle. Des traces d'essence ont été relevées sur le sol de la salle de lecture et près de la sortie de secours. Deux témoins vous ont formellement reconnus en train de quitter le bâtiment cinq minutes avant le déclenchement de l'alarme incendie. L'incendie a causé la destruction de plus de 2 000 ouvrages, dont des archives historiques du XIXe siècle.`,

      grand: `Vous êtes accusés d'avoir prémédité et commis l'incendie criminel de la bibliothèque municipale Jean-Moulin de Perpignan, le jeudi 3 avril, entre 14h12 et 14h38. L'incendie a provoqué la destruction totale de l'aile Patrimoine, causant la perte irrémédiable de 3 200 ouvrages dont certains dataient du XVIe siècle — un préjudice culturel évalué à 1,8 million d'euros. Le rapport des experts en incendie conclut à une mise à feu intentionnelle en trois points d'amorce distincts, technique caractéristique d'un acte délibéré visant à accélérer la propagation des flammes. Des traces d'essence ordinaire et d'un solvant industriel de type white-spirit ont été retrouvées sur le parquet de la salle Mérimée et sur deux poubelles proches de la sortie de secours. Deux témoins — un retraité en promenade sur la place Gambetta et une employée de la médiathèque voisine — ont formellement reconnu vos visages sur photographie. L'analyse des caméras de la place vous montre entrant dans le bâtiment à 14h12, soit 18 minutes avant le déclenchement de l'alarme. Vos téléphones portables ont cessé d'émettre simultanément à 14h08 — heure à laquelle ils ont été mis en mode avion de façon concertée, selon les relevés de l'opérateur. Une bouteille d'accélérant partiellement vide a été retrouvée dans une benne à 60 mètres de l'entrée principale, avec des traces ADN correspondant à votre profil génétique.`
    },
    questions: [
      "Pourquoi étiez-vous à la bibliothèque ce jour-là ?",
      "Quel livre étiez-vous en train de consulter ?",
      "Qui avez-vous croisé dans la bibliothèque ?",
      "Pourquoi êtes-vous partis aussi vite ?",
      "Qu'avez-vous emporté en quittant les lieux ?",
      "Avez-vous vu quelqu'un de suspect ?"
    ]
  },
  {
    title: "La Disparition du Diamant Bleu",
    accusations: {
      petit: `Vous êtes accusés d'avoir dérobé le Diamant Bleu lors du gala de charité du Château de Versailles le 22 juin. Vous étiez tous les deux présents à la soirée et avez été vus près de la vitrine d'exposition juste avant le vol.`,

      moyen: `Vous êtes accusés d'avoir volé le Diamant Bleu, pierre précieuse estimée à 28 millions d'euros, lors du gala de charité organisé au Château de Versailles le samedi 22 juin. Les enregistrements des caméras montrent que vous vous trouviez à moins de 2 mètres de la vitrine d'exposition à 21h47, dix minutes avant que l'alarme ne se déclenche. La serrure de la vitrine a été ouverte sans effraction, ce qui suppose l'usage d'un double de la clé. Deux serveurs déclarent vous avoir vus quitter précipitamment la galerie Miroir au moment où les lumières se sont éteintes. Votre départ de la soirée n'a jamais été enregistré.`,

      grand: `Vous êtes accusés d'avoir orchestré et exécuté le vol du Diamant Bleu — pierre précieuse taillée en rose, 45,52 carats, estimée à 28 millions d'euros — lors du gala de charité annuel organisé au Grand Trianon du Château de Versailles, le samedi 22 juin à 21h57. L'enquête criminelle révèle que la vitrine de haute sécurité a été ouverte sans effraction visible, grâce à un outil magnétique artisanal compatible avec la serrure de marque Fichet-Bauche. Ce système n'est maîtrisé que par un très petit nombre de spécialistes. Les enregistrements des caméras de surveillance intérieure placent formellement l'un de vous à 1,80 mètre de la vitrine à 21h44, et l'autre bloquant la ligne de vue de la caméra du couloir B entre 21h46 et 21h53. Deux serveurs et un agent de sécurité attestent avoir entendu un bruit de verre sourd suivi d'un courant d'air dans la galerie à 21h57, heure exacte de l'alarme. La coupure d'alimentation électrique qui a neutralisé l'éclairage pendant 38 secondes a été provoquée depuis un tableau de distribution situé dans les communs, accessible uniquement au personnel accrédité — or vos badges d'invités VIP donnaient accès à cette zone. Le système de reconnaissance faciale de l'entrée principale ne vous enregistre pas comme étant sortis de la soirée, ce qui vous place dans les lieux au moment du vol. Interpol a été saisi. Vous êtes poursuivis pour vol aggravé en réunion d'un bien de grande valeur, passible de 15 ans de réclusion.`
    },
    questions: [
      "Comment avez-vous obtenu votre invitation ?",
      "Avec qui avez-vous discuté à la soirée ?",
      "Où étiez-vous quand les lumières se sont éteintes ?",
      "Qu'avez-vous bu ce soir-là ?",
      "Quelle tenue de soirée portiez-vous ?",
      "À quelle heure avez-vous quitté la soirée ?"
    ]
  },
  {
    title: "Le Sabotage du Match",
    accusations: {
      petit: `Vous êtes accusés d'avoir coupé l'électricité du Stade de France à la 89e minute du match France-Brésil alors que la France menait 1-0. Des images de surveillance vous placent dans le local technique réservé au personnel.`,

      moyen: `Vous êtes accusés d'avoir sabordé la finale France-Brésil au Stade de France en coupant délibérément l'alimentation électrique à la 89e minute, alors que les Bleus menaient 1-0 et que le titre mondial était à portée de main. Votre présence dans le local technique est établie par deux caméras et un badge d'accès scanné à 21h43. Le match a dû être interrompu pendant 52 minutes et s'est soldé par un match nul 1-1 après reprise, privant la France d'une victoire historique. L'acte vous est reproché comme sabotage sportif intentionnel, aggravé par la valeur économique de l'événement — estimée à 200 millions d'euros de droits TV annulés.`,

      grand: `Vous êtes formellement accusés d'avoir intentionnellement saboté la finale de la Coupe du Monde de football opposant la France au Brésil au Stade de France, le dimanche 18 juillet, en neutralisant l'alimentation électrique principale de l'enceinte sportive à la 89e minute de jeu, alors que les Bleus menaient 1-0 à domicile et que le titre mondial était à portée de main pour la première fois depuis 2018. L'alimentation a été coupée depuis le tableau de distribution n°3, situé dans le local technique souterrain de la tribune Prestige — zone normalement verrouillée et accessible uniquement aux techniciens accrédités par la Fédération Française de Football. Or, votre badge d'accréditation temporaire — établi au nom d'un prestataire audiovisuel qui nie vous avoir missionné — a été scanné à 21h43 sur la porte dudit local. Deux caméras de sécurité haute résolution vous montrent clairement dans le couloir menant au local à 21h38, puis dans le local lui-même à 21h45. Un technicien électrique présent sur le site déclare avoir croisé deux personnes correspondant à votre signalement dans le couloir B-12, portant des vêtements de travail oranges qui ne correspondaient à aucune équipe enregistrée sur le site. La panne a duré 52 minutes, provoqué l'évacuation partielle de 80 000 spectateurs et entraîné l'annulation de contrats de retransmission estimés à 200 millions d'euros. Après reprise, le match s'est soldé sur un nul 1-1 aux prolongations, suivi d'une séance de tirs au but remportée par le Brésil 4-3, privant la France d'une victoire historique. Vous êtes poursuivis pour sabotage d'infrastructure sportive, escroquerie et falsification de documents officiels.`
    },
    questions: [
      "Que faisiez-vous dans le local technique ?",
      "Comment avez-vous accédé à cette zone réservée ?",
      "Qui vous accompagnait ?",
      "Qu'avez-vous touché dans ce local ?",
      "Combien de temps êtes-vous restés dans le local ?",
      "Qu'avez-vous dit aux vigiles pour entrer ?"
    ]
  },
  {
    title: "Le Meurtre au Manoir",
    accusations: {
      petit: `Vous êtes accusés d'avoir empoisonné Lord Archibald Figueroa lors d'un dîner privé au Manoir des Roses le 30 octobre. Vous étiez les seuls à lui avoir servi à boire ce soir-là. La victime est décédée à 22h34.`,

      moyen: `Vous êtes accusés d'avoir délibérément empoisonné Lord Archibald Figueroa lors d'un dîner privé organisé au Manoir des Roses le vendredi 30 octobre. Vous étiez les deux seules personnes à avoir servi le Lord en boissons ce soir-là, selon les cinq autres convives présents. L'autopsie a révélé la présence d'aconitine — une substance toxique extraite d'une plante connue sous le nom de "casque de Jupiter" — dans le verre de whisky du défunt. Le Lord est décédé à 22h34 dans d'atroces souffrances. Votre connaissance avérée de la botanique et un achat récent de semences d'aconit ont retenu l'attention des enquêteurs.`,

      grand: `Vous êtes accusés d'avoir prémédité et commis l'assassinat de Lord Archibald Montague Figueroa, 72 ans, riche propriétaire terrien britannique et philanthrope, lors d'un dîner privé organisé au Manoir des Roses, en Normandie, le vendredi 30 octobre au soir. La victime est décédée à 22h34, dans d'atroces convulsions, sous les yeux horrifiés de sept témoins. L'autopsie pratiquée le lendemain par le médecin légiste du tribunal de Rouen a formellement établi la cause du décès : empoisonnement à l'aconitine, substance alkaline extraite de l'aconit napel — plante communément appelée "casque de Jupiter" ou "tue-loup". L'aconitine est indétectable au goût et à l'odorat, et agit en moins de 45 minutes après ingestion. Elle a été introduite dans le verre de Talisker 18 ans que vous avez servi au Lord à 21h52. Les billets des cinq autres convives confirment unanimement que vous êtes les seules personnes à avoir touché les verres et la carafe ce soir-là. Une recherche dans vos historiques de navigation reveals des consultations répétées sur les "plantes vénéneuses à extraction facile" et des achats en ligne de semences d'aconit effectués 6 semaines avant le drame. Par ailleurs, vous êtes désignés comme principaux bénéficiaires du testament du Lord, rédigé seulement 3 semaines avant sa mort et dont il n'avait informé personne. Vous êtes poursuivis pour assassinat avec préméditation par empoisonnement, crime passible de la réclusion criminelle à perpétuité.`
    },
    questions: [
      "Pourquoi avez-vous servi le Lord en premier ?",
      "Qu'est-ce qu'il y avait dans le verre du Lord ?",
      "Où étiez-vous assis à table ?",
      "Qui d'autre était présent au dîner ?",
      "Que s'est-il passé quand Lord Figueroa s'est effondré ?",
      "Aviez-vous déjà rencontré le Lord avant ce soir-là ?"
    ]
  },
  {
    title: "L'Évasion du Zoo",
    accusations: {
      petit: `Vous êtes accusés d'avoir ouvert les cages du zoo de Vincennes un mardi soir, libérant dans Paris un lion, deux hyènes et un flamant rose. Trois gardiens ont tenté de vous intercepter sans succès.`,

      moyen: `Vous êtes accusés d'avoir délibérément ouvert les enclos sécurisés du zoo de Vincennes le mardi 12 novembre en soirée, provoquant la fuite d'un lion mâle de 180 kg, de deux hyènes tachetées et d'un flamant rose — qui a semé la panique boulevard Diderot jusqu'à 2h du matin. Une serrure de sécurité de type Abloy a été fracturée à l'aide d'un outil spécialisé retrouvé sur le chemin de fuite. Deux gardiens vous ont formellement reconnus en train de courir vers la sortie de service à 21h18. Le coût de l'opération de recapture — mobilisant 34 policiers, 3 vétérinaires et un hélicoptère — s'élève à 87 000 euros.`,

      grand: `Vous êtes accusés d'avoir intentionnellement et simultanément ouvert quatre enclos sécurisés du Parc Zoologique de Paris à Vincennes le mardi 12 novembre, entre 20h55 et 21h22, provoquant l'évasion incontrôlée d'un lion mâle adulte de 180 kilogrammes répondant au nom de Sultan, de deux hyènes tachetées (Mango et Criquet), et d'un flamant rose chilien nommé François. Les animaux ont semé une panique générale dans les quartiers du 12e arrondissement : Sultan a été localisé à 22h47 dans le parking souterrain du centre commercial Bercy Village, Mango a blessé légèrement un cycliste rue de Charenton à 23h15, et François a bloqué la circulation boulevard Diderot jusqu'à 2h18 du matin avant d'être capturé à mains nues par un employé d'une boulangerie de nuit. L'enquête technique établit que les quatre serrures d'enclos — de type Abloy Protec2, réputées inviolables sans code — ont été ouvertes à l'aide d'un crochet de serrurier professionnel retrouvé dans un buisson à 40 mètres de l'enclos des fauves, sur lequel figurent vos empreintes digitales. Deux agents de sécurité du zoo affirment vous avoir vus courir vers la sortie de service à 21h18. Vos cartes de visite du zoo — achetées le jour même sous de faux noms — ont été retrouvées dans la corbeille de l'entrée principale. L'opération de recapture a mobilisé 34 policiers, 3 vétérinaires anesthésistes, un hélicoptère de la préfecture et a coûté 87 000 euros à la ville de Paris. Vous êtes poursuivis pour mise en danger délibérée de la vie d'autrui, dégradation de biens classifiés et actes de cruauté envers des animaux détenus dans un établissement public.`
    },
    questions: [
      "Pourquoi étiez-vous au zoo ce soir-là ?",
      "Comment avez-vous accédé à la zone des cages ?",
      "Qu'avez-vous utilisé pour ouvrir les serrures ?",
      "Combien de temps êtes-vous restés dans la zone réservée ?",
      "Quel animal avez-vous libéré en premier ?",
      "Qu'avez-vous fait après ?"
    ]
  },
  {
    title: "Le Kidnapping de la Mascotte",
    accusations: {
      petit: `Vous êtes accusés d'avoir enlevé Floqui, la mascotte officielle des JO de Paris, deux semaines avant la cérémonie d'ouverture. Floqui est un bonnet phrygien animatronique de 1,2 mètre évalué à 380 000 euros.`,

      moyen: `Vous êtes accusés d'avoir kidnappé Floqui, la mascotte officielle des Jeux Olympiques de Paris 2024 — un bonnet phrygien animatronique de 1,2 mètre, entièrement articulé et doté d'une voix synthétique, évalué à 380 000 euros — deux semaines avant la cérémonie d'ouverture. Floqui a disparu dans la nuit du 10 au 11 juillet depuis l'entrepôt sécurisé du Stade de France, où il était gardé sous alarme. Des témoins vous ont vus charger une grande caisse dans un fourgon gris à 02h30 du matin. Le Comité Olympique a lancé une alerte internationale. La France est en état de choc.`,

      grand: `Vous êtes formellement accusés d'avoir organisé et exécuté l'enlèvement de Floqui — mascotte officielle des Jeux Olympiques et Paralympiques de Paris 2024, figure nationale emblématique représentant le bonnet phrygien, symbole républicain français — dans la nuit du vendredi 10 au samedi 11 juillet, soit exactement 14 jours avant la cérémonie d'ouverture des Jeux au Trocadéro. Floqui, un animatronique de 1,2 mètre pesant 47 kilogrammes, entièrement articulé avec 23 points de mobilité, doté d'un système de reconnaissance vocale et d'une batterie lithium de 8 heures d'autonomie, était conservé dans l'entrepôt sécurisé n°4 du Stade de France, protégé par une alarme de niveau 3 et deux agents de sécurité postés à l'extérieur. Sa valeur est estimée à 380 000 euros, sans compter la valeur symbolique inestimable en période de Jeux. Les caméras de l'entrepôt ont été neutralisées par un brouilleur de signal entre 02h12 et 02h54 — fenêtre exacte de l'enlèvement. Un agent de sécurité déclare avoir entendu un bruit de chariot à roulettes à 02h30, et aperçu une grande caisse couverte d'une bâche chargée dans un fourgon gris sans plaque visible. Vos empreintes ont été relevées sur la poignée de la porte de secours de l'entrepôt et sur la rambarde du quai de chargement. Une note de rançon manuscrite — demandant le retrait de la mascotte officielle des Jeux au profit de "quelque chose de moins ridicule" — a été retrouvée sous l'essuie-glace du directeur du COJOP le lendemain matin. Le président de la République a personnellement réclamé l'ouverture d'une enquête prioritaire. Vous êtes poursuivis pour vol avec préméditation, extorsion et atteinte aux symboles de la République.`
    },
    questions: [
      "Où avez-vous croisé Floqui pour la première fois ?",
      "Comment avez-vous transporté Floqui sans vous faire remarquer ?",
      "Où avez-vous caché Floqui ?",
      "Avez-vous des complices ?",
      "Qu'est-ce que Floqui a dit quand vous l'avez embarqué ?",
      "Pourquoi Floqui spécifiquement ?"
    ]
  },
  {
    title: "Le Détournement de Pizzas",
    accusations: {
      petit: `Vous êtes accusés d'avoir intercepté et dévoré les 47 pizzas commandées pour la finale du championnat mondial d'e-sport à l'AccorHotels Arena. Les 240 joueurs professionnels ont dû disputer la finale à jeun.`,

      moyen: `Vous êtes accusés d'avoir intercepté et consommé la totalité des 47 pizzas — soit 376 parts — commandées pour le dîner des équipes participantes à la grande finale du championnat mondial d'e-sport "WorldCraft League" à l'AccorHotels Arena de Paris, le dimanche 5 mai. Le livreur, un jeune homme de 19 ans, affirme avoir été abordé à 100 mètres de l'entrée des loges par deux individus correspondant à votre signalement, qui lui ont proposé "de livrer à leur place" avant de disparaître avec les commandes. Privés de nourriture depuis 11 heures du matin, les 240 joueurs ont disputé une finale particulièrement agitée, marquée par de nombreuses erreurs. Le préjudice est estimé à 1 200 euros de pizzas et à une indemnisation morale demandée par 6 équipes.`,

      grand: `Vous êtes accusés d'avoir délibérément intercepté, détourné et consommé la totalité des 47 pizzas artisanales — représentant 376 parts pour un montant total de 1 247 euros, réparties en 12 Margheritas, 9 Quatre Saisons, 8 Calzones au jambon, 7 Végétariennes, 6 Reines, et 5 pizzas "Spéciale Championnat" garnies de pepperoni et de cœurs d'artichaut — commandées pour le dîner officiel des équipes qualifiées pour la grande finale mondiale du jeu compétitif "WorldCraft League" à l'AccorHotels Arena de Paris, le dimanche 5 mai à 19h30. Le livreur, Nathan, 19 ans, employé chez "Pizza Sprint Bercy", déclare avoir été abordé à 102 mètres de l'entrée des loges VIP par deux personnes "très aimables et très affamées" qui lui ont proposé de "faciliter la livraison" avant de s'éclipser avec l'intégralité des sacs isothermes. Les 240 joueurs professionnels venus de 18 pays différents, dont certains n'avaient pas mangé depuis 11h du matin en raison du règlement de compétition interdisant toute nourriture en zone de jeu, ont disputé la finale dans un état de faim avancée. Les statistiques de la compétition révèlent un taux d'erreurs 34% supérieur à la normale, que plusieurs coaches attribuent à "l'hypoglycémie collective". L'équipe favorite, les Corées du Sud-Alpha, a perdu sa demie-finale 3-0 alors qu'elle menait 2-0. Une plainte collective a été déposée par 6 équipes nationales auprès du Comité Mondial des Sports Électroniques, réclamant 2 millions d'euros de dommages et intérêts pour "sabotage alimentaire de compétition". Des boîtes de pizzas vides portant vos empreintes ont été retrouvées dans une benne à ordures du parking P3 de l'Arena. Vous êtes poursuivis pour vol aggravé, entrave à une compétition sportive professionnelle et atteinte à l'image internationale de la France.`
    },
    questions: [
      "Comment avez-vous su que des pizzas allaient être livrées ?",
      "Où avez-vous intercepté le livreur ?",
      "Quelle pizza avez-vous préférée ?",
      "Combien de pizzas avez-vous mangées chacun ?",
      "Où avez-vous jeté les boîtes vides ?",
      "Qu'avez-vous bu avec les pizzas ?"
    ]
  },
  {
    title: "Le Vol du Trophée de la Coupe du Monde",
    accusations: {
      petit: `Vous êtes accusés d'avoir dérobé la Coupe du Monde originale au Musée de la FIFA à Zurich dans la nuit du 18 septembre. Un gardien vous a vus fuir avec un grand sac doré brillant.`,
      moyen: `Vous êtes accusés d'avoir volé la Coupe du Monde originale — trophée en or 18 carats, 6,175 kg — au Musée du Football de la FIFA à Zurich dans la nuit du 18 septembre. La vitrine haute sécurité a été ouverte sans effraction grâce à un code confidentiel. Les caméras vous montrent dans la salle d'honneur à 02h17 portant des combinaisons de techniciens. Vos empreintes sont sur le socle. INTERPOL a émis une notice rouge mondiale.`,
      grand: `Vous êtes accusés d'avoir organisé le vol de la Coupe du Monde originale — trophée en or massif 18 carats, 6,175 kg, évalué à 20 millions d'euros, patrimoine mondial de l'humanité — au Musée de la FIFA à Zurich, entre 01h58 et 02h34 dans la nuit du 18 septembre. La vitrine triple sécurité a été ouverte sans effraction, ce qui implique l'usage d'un code confidentiel connu de 4 personnes seulement, dont deux déclarent avoir reçu des SMS suspects la veille. Les caméras vous montrent à 02h17 portant de faux badges de sous-traitants. Vos empreintes et une fibre dorée correspondant au trophée ont été retrouvées sur le socle. Un gardien vous a formellement reconnus sur photo. La FIFA réclame 50 millions d'euros de dommages. Poursuites pour vol d'un bien culturel mondial, passible de 15 ans de réclusion criminelle.`
    },
    questions: [
      "Pourquoi étiez-vous à Zurich cette nuit-là ?",
      "Comment avez-vous obtenu les codes d'accès à la vitrine ?",
      "Que transportiez-vous dans vos sacs ?",
      "Où avez-vous caché le trophée après le vol ?",
      "Comment êtes-vous arrivés au musée ce soir-là ?",
      "Comment êtes-vous repartis de Zurich ?"
    ]
  },
  {
    title: "La Contamination de la Piscine Olympique",
    accusations: {
      petit: `Vous êtes accusés d'avoir versé une substance colorante dans la piscine olympique la veille des JO, la rendant vert fluo. Les 230 nageurs ont été évacués et la compétition annulée.`,
      moyen: `Vous êtes accusés d'avoir introduit 12 litres de colorant algicide industriel dans la piscine de l'Aquatics Center de Paris la nuit du 23 juillet, colorant l'eau en vert fluo. La compétition de natation synchronisée a été annulée, causant 800 000 euros de préjudice. Les caméras vous montrent pénétrant par l'entrée de service à 03h12 avec des bidons isothermes. Le code de la trappe de filtration, changé 48h avant, était connu de 6 techniciens seulement.`,
      grand: `Vous êtes accusés d'avoir délibérément contaminé la piscine olympique de l'Aquatics Center de Paris la nuit du 23 au 24 juillet, veille des compétitions officielles. Vous avez introduit 12 litres de colorant industriel "VertoMax" par le système de filtration secondaire. L'eau est devenue vert fluo en 40 minutes, rendant le fond du bassin invisible et forçant l'évacuation des 230 nageurs. La compétition a été annulée — une première aux JO. Les caméras vous montrent à 03h12 avec des bidons isothermes. Le code de la trappe de filtration — changé 48h avant et connu de 6 techniciens seulement — a été utilisé sans effraction. Des traces de colorant ont été retrouvées dans vos chaussures. Préjudice estimé à 2,4 millions d'euros. Poursuites pour sabotage d'infrastructure sportive et mise en danger d'athlètes.`
    },
    questions: [
      "Pourquoi étiez-vous à l'Aquatics Center cette nuit-là ?",
      "Qu'avez-vous versé dans le bassin ?",
      "Comment avez-vous accédé à la zone technique ?",
      "Combien de temps êtes-vous restés dans l'enceinte ?",
      "Qui vous a aidés à transporter les bidons ?",
      "Comment êtes-vous sortis sans vous faire remarquer ?"
    ]
  },
  {
    title: "L'Explosion de la Boulangerie Industrielle",
    accusations: {
      petit: `Vous êtes accusés d'avoir causé une explosion de pâte à pain à la boulangerie Dupain & Fils à Lyon, projetant 400 kg de pâte levée sur toute une rue. 47 voitures ont été recouvertes.`,
      moyen: `Vous êtes accusés d'être à l'origine de l'explosion de la boulangerie industrielle Dupain & Fils à Lyon le 12 février, projetant 400 kg de pâte levée sur 200 mètres. L'enquête conclut à une surchauffe délibérée du pétrin n°3, combinée à l'ajout de 8 kg de levure chimique concentrée. Vos empreintes figurent sur deux caissons de livraison. La rue a été neutralisée 6 heures. Préjudice : 340 000 euros.`,
      grand: `Vous êtes accusés d'avoir provoqué l'explosion de la boulangerie industrielle Dupain & Fils à Lyon, 14 rue du Pain-Bénit, le 12 février à 06h47, en manipulant le pétrin industriel n°3 et en introduisant 8 kg de levure chimique concentrée à 220% dans la cuve. La réaction a projeté 400 kg de pâte sur 200 mètres de rue, recouvrant 47 véhicules d'une couche de 4 à 12 cm. La manipulation a eu lieu entre 05h30 et 06h15 pendant le changement d'équipe. Vos empreintes sont sur deux caissons de levure retrouvés dans une benne. Le gérant jure ne vous avoir jamais embauchés. La vidéo du quartier "badigeonné" a été vue 18 millions de fois. Préjudice 340 000 euros. Poursuites pour sabotage industriel et dégradation de biens publics.`
    },
    questions: [
      "Que faisiez-vous dans la boulangerie à cette heure ?",
      "Qu'avez-vous touché dans la zone de production ?",
      "Qui vous a laissé entrer dans les locaux ?",
      "Combien de levure avez-vous manipulée ?",
      "Où étiez-vous au moment de l'explosion ?",
      "Comment expliquez-vous vos empreintes sur les caissons ?"
    ]
  },
  {
    title: "Le Crash du Drone en Direct",
    accusations: {
      petit: `Vous êtes accusés d'avoir crashé un drone sur l'antenne de TF1 en plein JT de 20h, coupant le signal 4 minutes devant 8 millions de téléspectateurs.`,
      moyen: `Vous êtes accusés d'avoir piloté un drone DJI Mavic 3 qui a percuté l'antenne de retransmission du plateau extérieur de TF1 le 14 novembre à 20h03, en direct devant 8,2 millions de téléspectateurs. Le signal a été coupé 4 minutes. Le GPS de votre drone remonte à un immeuble à 320 mètres du plateau. Les débris retrouvés portent votre numéro de série. Le CSA a saisi la justice.`,
      grand: `Vous êtes accusés d'avoir délibérément piloté votre drone DJI Mavic 3 — enregistré à votre nom — vers l'antenne de TF1, le 14 novembre à 20h03, interrompant le JT en direct devant 8,2 millions de téléspectateurs pendant 4 minutes et 17 secondes. Le GPS du drone a été tracé depuis le toit d'un immeuble à 320 mètres, dont la porte de service avait été forcée ce jour-là. Une caméra vous montre sur ce toit à 19h47. Les débris fondus du drone portent votre numéro de série. Le présentateur a improvisé sans autocue pendant toute la coupure. Trois sponsors ont retiré leurs publicités. TF1 réclame 1,2 million d'euros. Poursuites pour sabotage d'un réseau de communication et atteinte à la liberté d'information.`
    },
    questions: [
      "D'où pilotiez-vous votre drone ce soir-là ?",
      "Pourquoi votre drone se trouvait-il dans ce secteur ?",
      "Étiez-vous seuls sur ce toit ?",
      "Avez-vous vu le drone percuter l'antenne ?",
      "Qu'avez-vous fait immédiatement après l'incident ?",
      "Comment expliquez-vous votre numéro de série sur les débris ?"
    ]
  },
  {
    title: "Le Naufrage du Pédalo du Maire",
    accusations: {
      petit: `Vous êtes accusés d'avoir sabordé le pédalo officiel du Maire de Paris au lac du Bois de Boulogne. Le Maire, incapable de nager, a été secouru en gilet de sauvetage rose devant les caméras.`,
      moyen: `Vous êtes accusés d'avoir saboté le pédalo municipal "La Liberté" lors de la sortie de presse du Maire de Paris au lac du Bois de Boulogne le 2 juin. Les flotteurs babord avaient été percés avec une mèche de 8mm, confirmée par l'expert nautique. L'embarcation a coulé en 90 secondes. Le Maire a été secouru en gilet rose sous les caméras du Monde et de BFM TV. Vidéo vue 14 millions de fois. Préjudice moral réclamé : 80 000 euros.`,
      grand: `Vous êtes accusés d'avoir sabordé le pédalo municipal "La Liberté" avant la sortie de presse du Maire de Paris au lac du Bois de Boulogne le 2 juin. Les deux flotteurs babord ont été percés de trous de 8mm à l'aide d'une mèche retrouvée avec vos empreintes dans une poubelle proche. L'embarcation a coulé en 90 secondes à 12 mètres du rivage. Le Maire, qui ne sait pas nager, a été secouru en gilet de sauvetage rose — la seule taille disponible — sous les caméras du Monde, du Parisien et de BFM TV. La vidéo a atteint 14 millions de vues. Votre présence au hangar à bateaux la veille est confirmée par une caméra. Poursuites pour mise en danger d'un élu et dégradation de bien public.`
    },
    questions: [
      "Pourquoi étiez-vous au bord du lac la veille ?",
      "Avez-vous accédé au hangar à bateaux ?",
      "Que faisiez-vous avec la mèche retrouvée dans la poubelle ?",
      "Étiez-vous présents lors de la sortie de presse ?",
      "Comment expliquez-vous votre présence sur les caméras ?",
      "Quel était votre mobile pour couler ce pédalo ?"
    ]
  },
  {
    title: "Le Sabotage du Concours MOP Pâtisserie",
    accusations: {
      petit: `Vous êtes accusés d'avoir substitué du sel au sucre dans tous les postes de la finale du concours Meilleur Ouvrier de France en pâtisserie. Les 12 candidats ont produit des gâteaux immangeables.`,
      moyen: `Vous êtes accusés d'avoir remplacé le sucre par du sel fin de Guérande sur les 12 postes de la finale du concours MOP pâtisserie au Grand Palais le 8 mars. Les candidats ont utilisé le sel sans le savoir. Le jury — dont Gordon Ramsay — a craché les bouchées en silence. La compétition a été annulée, une première en 80 ans. Vos empreintes figurent sur 9 des 12 bols à sucre. Une caméra vous montre entrants à 02h34 avec un sac de 5 kg.`,
      grand: `Vous êtes accusés d'avoir infiltré les cuisines du Grand Palais dans la nuit du 7 au 8 mars pour substituer le sucre par du sel fin de Guérande dans la totalité des 12 postes de travail de la finale du concours Meilleur Ouvrier de France en pâtisserie — le Graal de la gastronomie française. Chaque bol et chaque réserve ont été méthodiquement substitués. Les 12 candidats ont utilisé le sel sans détecter l'anomalie. Les jurés, dont Gordon Ramsay, ont craché leurs bouchées dans un silence sidéré. Concours annulé — une première en 80 ans d'histoire. Vos empreintes sont sur 9 bols sur 12. La caméra vous montre entrants à 02h34 avec un sac de 5 kg. L'Académie réclame 500 000 euros. Poursuites pour sabotage culturel et tromperie aggravée.`
    },
    questions: [
      "Pourquoi étiez-vous au Grand Palais cette nuit-là ?",
      "Comment avez-vous accédé aux cuisines ?",
      "Combien de temps avez-vous passé dans les cuisines ?",
      "Qu'y avait-il dans votre grand sac ?",
      "Comment expliquez-vous vos empreintes sur les bols à sucre ?",
      "Connaissiez-vous l'un des 12 candidats ?"
    ]
  },
  {
    title: "La Disparition des Fromages de l'Élysée",
    accusations: {
      petit: `Vous êtes accusés d'avoir dérobé les 200 fromages fins commandés pour le dîner d'État avec le roi Charles III à l'Élysée. Sa Majesté a dû manger des camemberts sous cellophane de supermarché.`,
      moyen: `Vous êtes accusés d'avoir subtilisé les 200 fromages fins — dont des Époisses, Brillat-Savarin et un Vieux-Boulogne de 18 mois — commandés pour le dîner d'État franco-britannique à l'Élysée le 21 novembre. Les plateaux ont été substitués entre 16h et 18h dans l'office des cuisines. Le roi Charles III a refusé les camemberts sous cellophane et quitté la table 20 minutes tôt. L'"Affaire Fromagegate" a occupé les unes britanniques trois jours.`,
      grand: `Vous êtes accusés d'avoir organisé le vol des 200 fromages affinés — valeur 8 400 euros, incluant un Vieux-Boulogne de 18 mois et deux Brillat-Savarin à la truffe blanche — commandés pour le dîner d'État avec le roi Charles III à l'Élysée le 21 novembre. Les plateaux ont été substitués par des camemberts sous cellophane entre 16h12 et 17h48, dans l'office des cuisines de l'aile Est accessible par badge de niveau 3. Votre badge temporaire — pour un "contrôle audiovisuel" inventé — y a été scanné. Le roi, connaisseur réputé, a refusé de toucher les fromages industriels et est parti 20 minutes tôt. Le "Fromagegate" a fait la une du Times 3 jours. MI6 a demandé à rejoindre l'enquête. Poursuites pour vol dans un lieu gardé et atteinte aux relations diplomatiques.`
    },
    questions: [
      "Pourquoi étiez-vous à l'Élysée ce jour-là ?",
      "Comment avez-vous obtenu un badge d'accès à l'office ?",
      "Qu'avez-vous transporté en quittant l'Élysée ?",
      "Où sont passés les 200 fromages ?",
      "Qui vous a laissé entrer dans les cuisines ?",
      "Pourquoi connaissiez-vous l'heure exacte de livraison ?"
    ]
  },
  {
    title: "L'Infiltration de la Fashion Week",
    accusations: {
      petit: `Vous êtes accusés d'avoir infiltré sans invitation le défilé privé de Chanel à la Fashion Week de Paris avec de faux badges, et d'avoir diffusé le défilé en direct sur TikTok.`,
      moyen: `Vous êtes accusés d'avoir pénétré au défilé privé Chanel au Grand Palais le 5 mars avec deux accréditations falsifiées au nom de rédactrices de Vogue US. Assis au premier rang, vous avez filmé la collection en direct sur TikTok — 22 millions de vues en 6 heures, révélant tous les looks avant l'embargo presse. Chanel estime le préjudice à 3 millions d'euros. L'adresse IP du compte TikTok est reliée à votre identité.`,
      grand: `Vous êtes accusés d'avoir infiltré le défilé haute couture privé de Chanel au Grand Palais Éphémère le 5 mars, grâce à deux accréditations falsifiées reproduisant les badges de Miranda Cassidy et Sofia Vélez — hologramme inclus — rédactrices de Vogue US effectivement invitées et ainsi exclues. Installés au premier rang à 3 mètres de la piste, vous avez diffusé en direct l'intégralité de la collection automne-hiver sur TikTok avant tout embargo, cumulant 22 millions de vues en 6 heures. Chanel estime le manque à gagner sur l'exclusivité éditoriale à 3 millions d'euros. L'adresse IP de création du compte TikTok et votre modèle de téléphone vous identifient formellement. Interpol fashion crimes unit a été saisie. Poursuites pour faux, usage de faux et violation de propriété intellectuelle.`
    },
    questions: [
      "Comment avez-vous obtenu les fausses accréditations ?",
      "Saviez-vous que les vraies rédactrices allaient venir ?",
      "Depuis quand planifiez-vous cette infiltration ?",
      "Qui vous a aidé à créer le compte TikTok ?",
      "Où étiez-vous assis dans la salle ?",
      "Qu'avez-vous fait après la fin du défilé ?"
    ]
  },
  {
    title: "Le Sabotage du Lancement d'Ariane 6",
    accusations: {
      petit: `Vous êtes accusés d'avoir glissé une baguette fraîche dans un capteur de pression d'Ariane 6 au Centre Spatial de Kourou, causant l'annulation du lancement et 40 millions d'euros de pénalités.`,
      moyen: `Vous êtes accusés d'avoir introduit une baguette de tradition fraîche dans le capteur n°7 du moteur Vulcain 2.1 d'Ariane 6 à Kourou, le 17 septembre, provoquant une alerte de sécurité niveau rouge à T-3h. Le lancement du satellite KoreaComm-4B — contrat de 280 millions d'euros — a été reporté, entraînant 40 millions de pénalités. La baguette, achetée à Cayenne à 05h22, a été tracée jusqu'à vous. Votre badge d'accréditation a été scanné dans la zone moteur à 05h47.`,
      grand: `Vous êtes accusés d'avoir introduit une baguette de tradition fraîche dans le capteur de pression différentielle n°7 du moteur Vulcain 2.1 d'Ariane 6 à Kourou, le 17 septembre au matin. L'obstruction a déclenché une alerte de sécurité niveau rouge à T-3h, annulant le lancement du satellite KoreaComm-4B et générant 40 millions d'euros de pénalités contractuelles. La baguette, retrouvée fraîche à 68% d'humidité, a été tracée jusqu'à la boulangerie "Au Pain Guyanais" de Cayenne — la boulangère vous a reconnus. Votre badge d'accréditation temporaire — pour un prétendu "audit audiovisuel" — a été scanné dans la zone moteur à 05h47, soit 35 minutes avant l'alerte. L'ESA et la Direction du Renseignement Militaire enquêtent. Poursuites pour sabotage d'un programme spatial européen et atteinte à un intérêt national.`
    },
    questions: [
      "Pourquoi étiez-vous à Kourou cette semaine-là ?",
      "Comment avez-vous obtenu l'accréditation pour la zone moteur ?",
      "Qu'est-ce que vous transportiez ce matin-là ?",
      "Avez-vous acheté une baguette à Cayenne ce jour-là ?",
      "Connaissez-vous quelqu'un travaillant à l'ESA ?",
      "Où étiez-vous au moment du déclenchement de l'alerte ?"
    ]
  },
  {
    title: "Le Piratage du Scoreboard de Roland Garros",
    accusations: {
      petit: `Vous êtes accusés d'avoir piraté l'affichage électronique du court Philippe-Chatrier en pleine finale de Roland Garros pour afficher des emojis géants devant 15 000 spectateurs.`,
      moyen: `Vous êtes accusés d'avoir piraté le système d'affichage officiel du court Philippe-Chatrier pendant la finale de Roland Garros le 8 juin, remplaçant le score en direct par une animation d'emojis dansants pendant 3 minutes et 42 secondes devant 15 000 spectateurs et 180 millions de téléspectateurs. La FFT estime le préjudice à 900 000 euros. L'attaque a été lancée depuis une adresse IP reliée à un réseau Wi-Fi public à 80 mètres du court. Votre ordinateur portable a borné sur ce réseau à 14h38.`,
      grand: `Vous êtes accusés d'avoir piraté le système d'affichage numérique officiel du court Philippe-Chatrier de Roland Garros pendant la finale hommes le 8 juin, à 14h41, en plein 3e set, remplaçant le score et les statistiques par une animation d'emojis dansants et la mention "BONJOUR LA FFT 😂" pendant 3 minutes et 42 secondes, devant 15 000 spectateurs présents et 180 millions de téléspectateurs mondiaux. L'attaque réseau a exploité une faille du protocole de communication entre le scoreur officiel et les panneaux LED — faille signalée à la FFT 6 mois avant et jamais corrigée. L'intrusion a été tracée via une adresse IP sur le réseau Wi-Fi public "RolandGarros_Guest", émis à 80 mètres du court. Les logs réseau placent votre ordinateur sur ce réseau à 14h38. La FFT a perdu 6 minutes de données de statistiques officielles et 900 000 euros de recettes publicitaires. La World Tennis Association a ouvert une enquête. Poursuites pour accès frauduleux à un système informatique et sabotage d'une compétition sportive internationale.`
    },
    questions: [
      "Où étiez-vous assis lors de la finale ?",
      "Avez-vous connecté votre ordinateur au Wi-Fi du tournoi ?",
      "Qu'avez-vous fait sur votre ordinateur pendant le match ?",
      "Connaissez-vous le protocole d'affichage des scoreboards ?",
      "Pourquoi votre appareil bornait-il sur ce réseau à 14h38 ?",
      "Avez-vous informé quelqu'un de ce que vous alliez faire ?"
    ]
  },
  {
    title: "Le Feu d'Artifice Prématuré du 14 Juillet",
    accusations: {
      petit: `Vous êtes accusés d'avoir déclenché le feu d'artifice du 14 juillet depuis la Tour Eiffel à 15h00 au lieu de 23h00, éblouissant 200 000 touristes sous un soleil de plomb.`,
      moyen: `Vous êtes accusés d'avoir accédé au système de déclenchement pyrotechnique de la Tour Eiffel et lancé le feu d'artifice national du 14 juillet à 15h00 — 8 heures en avance — éblouissant 200 000 touristes sous 34°C. Le spectacle, entièrement gâché en plein jour, a causé 1,2 million d'euros de pertes pour la Mairie. Votre badge d'opérateur temporaire a été scanné dans la salle de contrôle à 14h47. Le président de la République regardait depuis l'Élysée et n'a "absolument rien vu".`,
      grand: `Vous êtes accusés d'avoir accédé illégalement à la salle de contrôle pyrotechnique de la Tour Eiffel et déclenché manuellement le feu d'artifice officiel du 14 juillet à 15h02, soit 7 heures et 58 minutes avant l'heure prévue, sous un soleil de 34°C, devant 200 000 touristes médusés sur le Champ-de-Mars. Les 8 tonnes de pièces pyrotechniques soigneusement chorégraphiées pour une heure de spectacle nocturne ont explosé en plein jour en 22 minutes, entièrement invisibles dans le ciel bleu. La Mairie de Paris estime le préjudice à 1,2 million d'euros. Votre badge d'opérateur temporaire — établi pour une "inspection technique" — a été scanné à la porte de la salle de contrôle à 14h47. Deux artificiers déclarent vous avoir croisés dans le couloir à 14h30. Le président de la République, installé à l'Élysée pour regarder le spectacle, a déclaré n'avoir "absolument rien vu". Poursuites pour accès frauduleux à une infrastructure nationale, destruction de biens publics et atteinte aux symboles de la République.`
    },
    questions: [
      "Pourquoi étiez-vous à la Tour Eiffel cet après-midi-là ?",
      "Comment avez-vous obtenu un badge d'opérateur ?",
      "Qu'avez-vous fait dans la salle de contrôle ?",
      "Avez-vous croisé des artificiers avant l'incident ?",
      "Que pensiez-vous qu'il se passerait en appuyant sur le bouton ?",
      "Où étiez-vous après le déclenchement ?"
    ]
  }
];


// ─── UTILITAIRES ──────────────────────────────────────────────────────────────
function genCode() {
  const chars = 'ABCDEFGHJKLMNPQRSTUVWXYZ23456789';
  let c = '';
  for (let i = 0; i < 4; i++) c += chars[Math.floor(Math.random() * chars.length)];
  return c;
}

function normalize(s) {
  let str = (s || '')
    .toLowerCase()
    .normalize('NFD').replace(/[\u0300-\u036f]/g, '')
    .replace(/[^a-z0-9\s]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
    
  // Synonymes courants
  str = str.replace(/\b(midi)\b/g, '12h');
  str = str.replace(/\b(minuit)\b/g, '0h');
  
  // Suppression des mots de liaison inutiles
  const stopWords = ['le', 'la', 'les', 'l', 'un', 'une', 'des', 'au', 'aux', 'a', 'dans', 'de', 'du', 'en', 'sur', 'sous', 'pour', 'avec', 'et', 'ou', 'y', 'est', 'c'];
  const regex = new RegExp(`\\b(${stopWords.join('|')})\\b`, 'g');
  str = str.replace(regex, ' ').replace(/\s+/g, ' ').trim();
  
  return str;
}

function levenshtein(a, b) {
  const m = a.length, n = b.length;
  const dp = Array.from({ length: m + 1 }, (_, i) => [i]);
  for (let j = 0; j <= n; j++) dp[0][j] = j;
  for (let i = 1; i <= m; i++)
    for (let j = 1; j <= n; j++)
      dp[i][j] = a[i-1] === b[j-1] ? dp[i-1][j-1]
        : 1 + Math.min(dp[i-1][j], dp[i][j-1], dp[i-1][j-1]);
  return dp[m][n];
}

function answersMatch(a, b) {
  const na = normalize(a), nb = normalize(b);
  if (na === nb) return true;
  const maxLen = Math.max(na.length, nb.length);
  if (maxLen === 0) return true;
  return levenshtein(na, nb) / maxLen <= 0.35;
}

// ─── ROOMS ────────────────────────────────────────────────────────────────────
const rooms = new Map(); // code → Room

function createRoom(code, mode, hostId, alibiSize, readTimer) {
  return {
    code, mode, host: hostId,
    players: [],
    state: 'waiting',
    scenario: null,   // duo
    scenarioA: null, scenarioB: null, // team
    activeTeam: null, // team mode: 'A' | 'B'
    currentQ: -1,
    answers: {},
    scores: mode === 'duo' ? { duo: 0 } : { A: 0, B: 0 },
    timers: [],
    questionCount: 6,
    alibiSize: alibiSize || 'moyen',
    readTimer: readTimer || 300
  };
}

function safeTimer(room, fn, delay) {
  const t = setTimeout(fn, delay);
  room.timers.push(t);
  return t;
}

function clearRoomTimers(room) {
  room.timers.forEach(t => clearTimeout(t));
  room.timers = [];
}

function startNextQuestion(room) {
  clearRoomTimers(room);
  room.currentQ++;

  if (room.mode === 'team') {
    const scenario = room.activeTeam === 'A' ? room.scenarioA : room.scenarioB;

    if (room.currentQ >= room.questionCount) {
      // Fin du tour de cette équipe
      if (room.activeTeam === 'A') {
        // Passer à l'équipe B
        safeTimer(room, () => {
          room.activeTeam = 'B';
          room.currentQ = -1;
          io.to(room.code).emit('team_switch', { nextTeam: 'B', title: room.scenarioB.title });
          safeTimer(room, () => startNextQuestion(room), 4000);
        }, 3000);
      } else {
        // Fin de partie
        room.state = 'finished';
        io.to(room.code).emit('game_over', { scores: room.scores, totalQuestions: room.questionCount, players: room.players });
        safeTimer(room, () => rooms.delete(room.code), 600000);
      }
      return;
    }

    room.state = 'question';
    room.answers[room.currentQ] = {};
    const q = scenario.questions[room.currentQ];
    const at = room.activeTeam;

    room.players.forEach(p => {
      io.to(p.id).emit('question', {
        index: room.currentQ, total: room.questionCount, text: q,
        canAnswer: p.team === at, activeTeam: at
      });
    });
    return;
  }

  // DUO
  if (room.currentQ >= room.questionCount) {
    room.state = 'finished';
    io.to(room.code).emit('game_over', { scores: room.scores, totalQuestions: room.questionCount, players: room.players });
    safeTimer(room, () => rooms.delete(room.code), 600000);
    return;
  }
  room.state = 'question';
  room.answers[room.currentQ] = {};
  io.to(room.code).emit('question', {
    index: room.currentQ, total: room.questionCount,
    text: room.scenario.questions[room.currentQ],
    canAnswer: true, activeTeam: null
  });
}

function evaluateAnswers(room) {
  clearRoomTimers(room);
  room.state = 'reveal';
  const answers = room.answers[room.currentQ];

  if (room.mode === 'duo') {
    const [p1, p2] = room.players;
    const match = answersMatch(answers[p1.id] || '', answers[p2.id] || '');
    if (match) room.scores.duo++;
    io.to(room.code).emit('answer_result', {
      mode: 'duo', match,
      answers: {
        [p1.id]: { pseudo: p1.pseudo, answer: answers[p1.id] || '' },
        [p2.id]: { pseudo: p2.pseudo, answer: answers[p2.id] || '' }
      },
      scores: room.scores
    });
    safeTimer(room, () => startNextQuestion(room), 4000);

  } else {
    // Mode equipe sequentiel : on evalue seulement l'equipe active
    const activeTeam = room.activeTeam;
    const team = room.players.filter(p => p.team === activeTeam);
    const match = answersMatch(answers[team[0]?.id] || '', answers[team[1]?.id] || '');
    if (match) room.scores[activeTeam]++;

    const answerMap = {};
    team.forEach(p => { answerMap[p.id] = { pseudo: p.pseudo, answer: answers[p.id] || '', team: p.team }; });

    io.to(room.code).emit('answer_result', {
      mode: 'team_seq', activeTeam, match,
      answers: answerMap, scores: room.scores
    });
    safeTimer(room, () => startNextQuestion(room), 4000);
  }
}

// ─── SOCKET.IO ────────────────────────────────────────────────────────────────
io.on('connection', (socket) => {

  socket.on('rejoin_game', ({ room, pseudo }) => {
    const upper = (room || '').toUpperCase();
    const gameRoom = rooms.get(upper);
    if (!gameRoom) return;

    const existing = gameRoom.players.find(p => p.pseudo === pseudo);
    if (!existing) return;

    const oldId = existing.id;
    existing.id = socket.id;
    socket.data = { roomCode: upper, pseudo };
    socket.join(upper);

    // Re-key any stored answer from old socket id to new socket id
    const q = gameRoom.currentQ;
    if (q >= 0 && gameRoom.answers[q] && oldId in gameRoom.answers[q]) {
      gameRoom.answers[q][socket.id] = gameRoom.answers[q][oldId];
      delete gameRoom.answers[q][oldId];
    }

    socket.emit('room_update', { players: gameRoom.players, mode: gameRoom.mode, host: gameRoom.host });

    // ── Resync client to current game state ──────────────────────────────────
    if (gameRoom.state === 'alibi' && gameRoom.scenario) {
      socket.emit('game_started', {
        title: gameRoom.scenario.title,
        accusation: gameRoom.scenario.accusation
      });

    } else if (gameRoom.state === 'question' && gameRoom.scenario) {
      // Show alibi briefly then immediately the current question
      socket.emit('game_started', {
        title: gameRoom.scenario.title,
        accusation: gameRoom.scenario.accusation
      });
      setTimeout(() => {
        socket.emit('question', {
          index: gameRoom.currentQ,
          total: gameRoom.scenario.questions.length,
          text: gameRoom.scenario.questions[gameRoom.currentQ]
        });
        // Mark players who already answered
        Object.keys(gameRoom.answers[gameRoom.currentQ] || {}).forEach(pid => {
          socket.emit('player_answered', { playerId: pid });
        });
        // If this player already answered, hide the form
        if (gameRoom.answers[gameRoom.currentQ]?.[socket.id]) {
          socket.emit('already_answered');
        }
      }, 500);

    } else if (gameRoom.state === 'finished' && gameRoom.scenario) {
      socket.emit('game_over', {
        scores: gameRoom.scores,
        totalQuestions: gameRoom.scenario.questions.length,
        players: gameRoom.players
      });
    }
  });


  socket.on('create_room', ({ pseudo, mode, alibiSize, readTimer }) => {
    let code;
    do { code = genCode(); } while (rooms.has(code));

    const room = createRoom(code, mode, socket.id, alibiSize || 'moyen', readTimer || 300);
    rooms.set(code, room);

    const player = { id: socket.id, pseudo, team: null };
    room.players.push(player);
    socket.data = { roomCode: code, pseudo };
    socket.join(code);

    socket.emit('room_created', { code, mode });
    socket.emit('room_update', { players: room.players, mode, host: room.host });
  });

  socket.on('join_room', ({ pseudo, code }) => {
    const upper = (code || '').toUpperCase();
    const room = rooms.get(upper);

    if (!room) return socket.emit('join_error', 'Salle introuvable. Vérifiez le code.');
    if (room.state !== 'waiting') return socket.emit('join_error', 'La partie a déjà commencé.');
    const max = room.mode === 'duo' ? 2 : 4;
    if (room.players.length >= max) return socket.emit('join_error', 'La salle est pleine.');

    const player = { id: socket.id, pseudo, team: null };
    room.players.push(player);
    socket.data = { roomCode: upper, pseudo };
    socket.join(upper);

    socket.emit('room_joined', { code: upper, mode: room.mode });
    io.to(upper).emit('room_update', { players: room.players, mode: room.mode, host: room.host });
  });

  socket.on('assign_team', ({ team }) => {
    const room = rooms.get(socket.data?.roomCode);
    if (!room) return;
    // Max 2 joueurs par équipe
    const already = room.players.filter(p => p.team === team && p.id !== socket.id).length;
    if (already >= 2) return socket.emit('team_error', `L'équipe ${team} est complète (max 2 joueurs).`);
    const player = room.players.find(p => p.id === socket.id);
    if (player) {
      player.team = team;
      io.to(room.code).emit('room_update', { players: room.players, mode: room.mode, host: room.host });
    }
  });

  socket.on('start_game', () => {
    const room = rooms.get(socket.data?.roomCode);
    if (!room || socket.id !== room.host) return;

    const required = room.mode === 'duo' ? 2 : 4;
    if (room.players.length < required)
      return socket.emit('start_error', `Il faut ${required} joueurs pour commencer.`);

    if (room.mode === 'team') {
      const tA = room.players.filter(p => p.team === 'A').length;
      const tB = room.players.filter(p => p.team === 'B').length;
      if (tA !== 2 || tB !== 2)
        return socket.emit('start_error', 'Chaque équipe doit avoir exactement 2 joueurs.');
    }

    if (room.mode === 'team') {
      // Deux scénarios DIFFÉRENTS pour les deux équipes
      const shuffled = SCENARIOS.slice().sort(() => Math.random() - 0.5);
      room.scenarioA = shuffled[0];
      room.scenarioB = shuffled[1];
      room.activeTeam = 'A';
      room.state = 'alibi';

      // Chaque équipe voit SON propre alibi
      room.players.forEach(p => {
        const sc = p.team === 'A' ? room.scenarioA : room.scenarioB;
        io.to(p.id).emit('game_started', {
          title: sc.title,
          accusation: sc.accusations[room.alibiSize] || sc.accusations.moyen,
          readTimer: room.readTimer, questionCount: room.questionCount,
          myTeam: p.team, firstTeam: 'A'
        });
      });
    } else {
      room.scenario = SCENARIOS[Math.floor(Math.random() * SCENARIOS.length)];
      room.state = 'alibi';
      io.to(room.code).emit('game_started', {
        title: room.scenario.title,
        accusation: room.scenario.accusations[room.alibiSize] || room.scenario.accusations.moyen,
        readTimer: room.readTimer, questionCount: room.questionCount,
        myTeam: null, firstTeam: null
      });
    }

    safeTimer(room, () => startNextQuestion(room), room.readTimer * 1000);
  });

  socket.on('submit_answer', ({ answer }) => {
    const room = rooms.get(socket.data?.roomCode);
    if (!room || room.state !== 'question') return;

    const player = room.players.find(p => p.id === socket.id);
    if (!player) return;

    // En mode équipe : seule l'équipe active peut répondre
    if (room.mode === 'team' && player.team !== room.activeTeam) return;

    const q = room.currentQ;
    if (!room.answers[q]) room.answers[q] = {};
    if (room.answers[q][socket.id]) return;

    room.answers[q][socket.id] = answer;
    io.to(room.code).emit('player_answered', { playerId: socket.id });

    // En mode équipe : notifier l'équipe spectatrice en direct
    if (room.mode === 'team') {
      const spectTeam = room.activeTeam === 'A' ? 'B' : 'A';
      room.players.filter(p => p.team === spectTeam).forEach(p => {
        io.to(p.id).emit('live_answer', { pseudo: player.pseudo, answer });
      });
    }

    // Vérifier si tous les joueurs ACTIFS ont répondu
    const activePlayers = room.mode === 'team'
      ? room.players.filter(p => p.team === room.activeTeam)
      : room.players;

    if (activePlayers.every(p => room.answers[q][p.id])) {
      evaluateAnswers(room);
    }
  });

  socket.on('disconnect', () => {
    const code = socket.data?.roomCode;
    if (!code) return;
    const room = rooms.get(code);
    if (!room) return;

    room.players = room.players.filter(p => p.id !== socket.id);
    if (room.players.length === 0) {
      clearRoomTimers(room);
      rooms.delete(code);
    } else {
      if (room.host === socket.id) room.host = room.players[0].id;
      io.to(code).emit('room_update', { players: room.players, mode: room.mode, host: room.host });
      io.to(code).emit('player_left', { pseudo: socket.data.pseudo });
    }
  });
});

const PORT = process.env.PORT || 3000;
httpServer.listen(PORT, () => console.log(`✅ Alibi Game → http://localhost:${PORT}`));