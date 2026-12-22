/*
 * Banque de cartes construite depuis des faits chiffrés stables.
 * Chaque fait dispose de formulations distinctes afin de dépasser le millier de cartes.
 */
window.GAME_DATA = (() => {
  const themes = [
    {id:'geo',name:'Géographie',emoji:'🌍',color:'#f6cb45',facts:[
      ['l’Everest','altitude',8849,'m','L’Everest se trouve dans l’Himalaya, à la frontière du Népal et de la Chine.'],['le Nil','longueur',6650,'km','Son bassin traverse une grande partie de l’Afrique de l’Est et du Nord.'],['le mont Blanc','altitude',4806,'m','C’est le plus haut sommet des Alpes.'],['le Sahara','superficie',9200000,'km²','Ce désert couvre une grande partie de l’Afrique du Nord.'],['l’Australie','superficie',7692000,'km²','C’est à la fois un pays et le plus petit continent.'],['le lac Baïkal','profondeur maximale',1642,'m','Il contient environ un cinquième de l’eau douce non gelée en surface.'],['la fosse des Mariannes','profondeur',10984,'m','Le Challenger Deep est son point le plus profond connu.'],['l’Amazonie','superficie du bassin',7000000,'km²','Son fleuve principal traverse le nord de l’Amérique du Sud.'],['la tour Eiffel','hauteur actuelle',330,'m','Son antenne lui donne sa hauteur actuelle.'],['le canal de Suez','longueur',193,'km','Il relie la Méditerranée à la mer Rouge.'],['le Japon','nombre d’îles',14125,'îles','Le décompte officiel récent inclut les petites îles inhabitées.'],['le Pérou','nombre de sites UNESCO',13,'sites','Le pays compte notamment le sanctuaire historique de Machu Picchu.'],['le Kilimandjaro','altitude',5895,'m','Ce volcan de Tanzanie est le plus haut sommet d’Afrique.'],['l’Amazone','longueur approximative',6400,'km','Selon la méthode de mesure, son classement face au Nil peut varier.'],['la mer Morte','altitude de la surface',-430,'m','Ses rives sont parmi les terres émergées les plus basses.'],['Madagascar','superficie',587000,'km²','Cette grande île abrite de nombreuses espèces endémiques.'],['le lac Titicaca','altitude',3812,'m','C’est un grand lac navigable des Andes.'],['la Grande Muraille de Chine','longueur totale des sections',21196,'km','Le total inclut plusieurs segments construits à différentes époques.']
    ]},
    {id:'music',name:'Musique',emoji:'🎵',color:'#f69a7f',facts:[
      ['« Bohemian Rhapsody » de Queen','durée',355,'secondes','Le morceau est sorti en 1975 sur l’album A Night at the Opera.'],['« Hey Jude » des Beatles','durée',431,'secondes','La longue coda chantée en chœur est devenue emblématique.'],['« Like a Rolling Stone » de Bob Dylan','durée',369,'secondes','Le titre figure sur l’album Highway 61 Revisited, paru en 1965.'],['« Stairway to Heaven » de Led Zeppelin','durée',482,'secondes','Le titre s’étire sur plus de huit minutes.'],['« Billie Jean » de Michael Jackson','durée',294,'secondes','La chanson est parue sur Thriller en 1982.'],['« Imagine » de John Lennon','durée',183,'secondes','Le morceau-titre de l’album Imagine est sorti en 1971.'],['« Smells Like Teen Spirit » de Nirvana','durée',301,'secondes','Le single a contribué au succès de Nevermind en 1991.'],['« Hotel California » des Eagles','durée',391,'secondes','La version studio est parue en 1976.'],['« Get Lucky » de Daft Punk','durée',369,'secondes','Le titre avec Pharrell Williams est paru en 2013.'],['« Bad Romance » de Lady Gaga','durée',294,'secondes','Le single est sorti en 2009.'],['« Rolling in the Deep » d’Adele','durée',228,'secondes','La chanson a ouvert l’album 21, paru en 2011.'],['« Take Five » du Dave Brubeck Quartet','durée',324,'secondes','Ce standard de jazz est en mesure à cinq temps.'],['« Levitating » de Dua Lipa','durée',203,'secondes','Le morceau figure sur l’album Future Nostalgia.'],['« Wonderwall » d’Oasis','durée',258,'secondes','Le single est paru en 1995 sur (What’s the Story) Morning Glory?'],['« Purple Rain » de Prince','durée',520,'secondes','La chanson-titre clôt l’album de 1984.'],['« Yesterday » des Beatles','durée',125,'secondes','Paul McCartney l’a enregistrée avec un quatuor à cordes.'],['« Hips Don’t Lie » de Shakira','durée',218,'secondes','Le single est paru en 2006.'],['« Respect » d’Aretha Franklin','durée',147,'secondes','Sa reprise de 1967 est devenue un hymne.']
    ]},
    {id:'science',name:'Sciences & nature',emoji:'🔬',color:'#98d5c1',facts:[
      ['une girafe adulte','hauteur',550,'cm','Sa langue peut mesurer autour de 45 à 50 cm.'],['un éléphant d’Afrique adulte','masse',6000,'kg','C’est le plus grand animal terrestre vivant.'],['un colibri d’Elena','masse',2,'g','C’est l’un des plus petits oiseaux du monde.'],['la vitesse du son dans l’air','vitesse à 20 °C',343,'m/s','La température et le milieu changent cette vitesse.'],['la lumière du Soleil jusqu’à la Terre','durée du trajet',499,'secondes','Cela correspond à environ 8 minutes et 19 secondes.'],['la Lune','distance moyenne de la Terre',384400,'km','Son orbite n’est pas un cercle parfait.'],['la Terre','âge estimé',4540,'millions d’années','Les roches et météorites permettent d’estimer cet âge.'],['le cœur humain au repos','battements par minute',70,'battements/min','La valeur varie avec la personne et la situation.'],['une pieuvre géante du Pacifique','nombre de cœurs',3,'cœurs','Deux pompent le sang vers les branchies, un vers le corps.'],['un éclair','température maximale',30000,'°C','L’air chauffé se dilate brutalement, ce qui produit le tonnerre.'],['un chêne pédonculé','longévité possible',1000,'ans','Certains arbres remarquables dépassent largement plusieurs siècles.'],['une autruche adulte','hauteur',270,'cm','C’est le plus grand oiseau vivant.'],['la vitesse orbitale de la Terre','vitesse moyenne',107000,'km/h','Notre planète fait un tour du Soleil en environ un an.'],['un paresseux','vitesse au sol',0.24,'km/h','Il se déplace lentement et passe beaucoup de temps dans les arbres.'],['un spermatozoïde humain','longueur',0.06,'mm','C’est une cellule microscopique.'],['le mont Olympe sur Mars','hauteur',22000,'m','Ce volcan est le plus haut connu du système solaire.'],['l’eau de mer moyenne','salinité',35,'g/L','La salinité varie selon les mers et les océans.'],['une baleine bleue adulte','longueur maximale observée',30,'m','C’est le plus grand animal connu à avoir vécu sur Terre.']
    ]},
    {id:'cinema',name:'Cinéma & séries',emoji:'🎬',color:'#d7a8e8',facts:[
      ['« Titanic » (1997)','durée',195,'minutes','Le film de James Cameron a remporté 11 Oscars.'],['« Avatar » (2009)','durée',162,'minutes','Le film de James Cameron a popularisé la 3D au cinéma.'],['« Le Seigneur des anneaux : Le Retour du roi »','durée cinéma',201,'minutes','La version longue dure plus de quatre heures.'],['« Le Parrain » (1972)','durée',175,'minutes','Le film de Francis Ford Coppola est adapté du roman de Mario Puzo.'],['« Toy Story » (1995)','durée',81,'minutes','C’est le premier long métrage entièrement animé en images de synthèse.'],['« Jurassic Park » (1993)','durée',127,'minutes','Le film de Steven Spielberg est adapté du roman de Michael Crichton.'],['« Le Voyage de Chihiro » (2001)','durée',125,'minutes','Le film de Hayao Miyazaki a remporté l’Oscar du meilleur film d’animation.'],['« Interstellar » (2014)','durée',169,'minutes','Le film a été réalisé par Christopher Nolan.'],['« Les Dents de la mer » (1975)','durée',124,'minutes','Le film de Spielberg est souvent cité comme un premier grand blockbuster estival.'],['« La Reine des neiges » (2013)','durée',102,'minutes','Le film d’animation Disney est inspiré d’un conte d’Andersen.'],['« Pulp Fiction » (1994)','durée',154,'minutes','Le film de Quentin Tarantino entrelace plusieurs histoires.'],['« Matrix » (1999)','durée',136,'minutes','Le film a marqué la science-fiction et les effets visuels.'],['« Le Roi Lion » (1994)','durée',88,'minutes','La bande originale comprend des chansons d’Elton John et Tim Rice.'],['« Forrest Gump » (1994)','durée',142,'minutes','Tom Hanks y tient le rôle principal.'],['« E.T. l’extra-terrestre » (1982)','durée',115,'minutes','Ce film de Steven Spielberg raconte l’amitié d’un enfant et d’un visiteur venu de l’espace.'],['« Shrek » (2001)','durée',90,'minutes','Le film a remporté le premier Oscar du meilleur film d’animation.'],['« Le Fabuleux Destin d’Amélie Poulain »','durée',122,'minutes','Le film de Jean-Pierre Jeunet se déroule principalement à Montmartre.'],['« Les Évadés » (1994)','durée',142,'minutes','Le film est adapté d’une nouvelle de Stephen King.']
    ]},
    {id:'history',name:'Histoire',emoji:'🏛️',color:'#f2b95f',facts:[
      ['la construction de la grande pyramide de Gizeh','durée estimée',20,'ans','Elle a été bâtie sous le pharaon Khéops, au IIIe millénaire av. J.-C.'],['la prise de la Bastille','année',1789,'','Cet événement parisien est associé au début de la Révolution française.'],['le premier pas humain sur la Lune','année',1969,'','Neil Armstrong et Buzz Aldrin ont marché sur la Lune lors d’Apollo 11.'],['l’invention de l’imprimerie de Gutenberg en Europe','siècle',15,'e siècle','La presse typographique a accéléré la diffusion des livres.'],['la construction du Colisée de Rome','durée estimée',8,'ans','L’amphithéâtre a été inauguré vers l’an 80.'],['le règne de Cléopâtre VII','durée',21,'ans','Elle fut la dernière souveraine active de la dynastie ptolémaïque.'],['la guerre de Cent Ans','durée réelle',116,'ans','Cette série de conflits opposa principalement les royaumes de France et d’Angleterre.'],['la construction du canal de Panama','durée des travaux américains',10,'ans','Le canal a ouvert à la navigation en 1914.'],['l’armistice de la Première Guerre mondiale','année',1918,'','Il a été signé le 11 novembre.'],['la chute du mur de Berlin','année',1989,'','L’ouverture des passages a commencé le 9 novembre.'],['la dynastie Ming en Chine','durée',276,'ans','Elle a régné de 1368 à 1644.'],['la construction de Notre-Dame de Paris','durée initiale estimée',182,'ans','Les travaux ont commencé au XIIe siècle.'],['la première traversée de l’Atlantique par Colomb','année',1492,'','Son expédition a atteint les Caraïbes en octobre.'],['la bataille de Waterloo','année',1815,'','Napoléon y a été vaincu le 18 juin.'],['les Jeux olympiques antiques à Olympie','période approximative',1000,'ans','Ils étaient organisés dans le cadre de fêtes religieuses grecques.'],['la construction du Taj Mahal','durée',22,'ans','L’empereur Shah Jahan l’a fait bâtir en mémoire de Mumtaz Mahal.'],['l’indépendance des États-Unis','année',1776,'','La déclaration a été adoptée le 4 juillet.'],['la découverte de la pénicilline par Fleming','année',1928,'','Cette découverte a ouvert la voie aux antibiotiques modernes.']
    ]},
    {id:'sport',name:'Sport',emoji:'🏅',color:'#80c9df',facts:[
      ['un marathon officiel','distance',42.195,'km','La distance moderne a été fixée au début du XXe siècle.'],['un match de football standard','durée réglementaire',90,'minutes','Le temps additionnel s’ajoute à chaque mi-temps.'],['un match de rugby à XV','durée réglementaire',80,'minutes','Il se joue en deux périodes de 40 minutes.'],['un match de basket NBA','durée réglementaire',48,'minutes','La prolongation dure cinq minutes.'],['un match de tennis au meilleur des cinq sets','nombre maximal de sets',5,'sets','Les tournois du Grand Chelem masculin utilisent ce format.'],['un terrain de football standard en longueur','longueur maximale',120,'m','Les dimensions autorisées varient dans une plage réglementaire.'],['un panier de basket','hauteur',305,'cm','L’anneau est placé à dix pieds du sol.'],['un tour de piste olympique','distance',400,'m','La piste standard est mesurée sur le couloir intérieur.'],['une piscine olympique','longueur',50,'m','Les compétitions en grand bassin se disputent sur cette longueur.'],['un match de volley-ball','nombre de points pour gagner un set',25,'points','Le dernier set se joue généralement en 15 points.'],['un match de handball','durée réglementaire adulte',60,'minutes','Il comporte deux périodes de 30 minutes.'],['la vitesse maximale enregistrée d’une balle de badminton','vitesse',565,'km/h','Un smash record a dépassé cette vitesse en laboratoire.'],['le Tour de France 2024','distance totale',3498,'km','Le parcours comportait 21 étapes.'],['un match de baseball MLB','nombre de manches réglementaires',9,'manches','Une manche est partagée entre attaque et défense.'],['un match de football américain NFL','durée réglementaire',60,'minutes','Le jeu est divisé en quatre quarts-temps.'],['la hauteur d’un filet de tennis masculin au centre','hauteur',91.4,'cm','Aux poteaux, le filet est légèrement plus haut.'],['une piste de ski de fond olympique longue','distance',50,'km','L’épreuve masculine la plus longue est le 50 km.'],['le record du monde masculin du 100 m (temps)','temps',9.58,'secondes','Usain Bolt a établi ce record à Berlin en 2009.']
    ]},
    {id:'fun',name:'Fun facts',emoji:'🤹',color:'#e4a6d8',facts:[
      ['Vénus','durée d’une rotation',243,'jours terrestres','Sur Vénus, une rotation sur elle-même dure plus longtemps qu’une année vénusienne.'],
      ['une année sur Vénus','durée',225,'jours terrestres','La planète fait le tour du Soleil plus vite qu’elle ne tourne sur elle-même.'],
      ['une journée solaire sur Mars','durée',24.66,'heures','Les scientifiques l’appellent un « sol » : presque une journée terrestre, avec un petit rab de 39 minutes.'],
      ['une année martienne','durée',687,'jours terrestres','Sur Mars, l’anniversaire met presque deux fois plus longtemps à revenir.'],
      ['la Station spatiale internationale','nombre d’orbites en 24 heures',16,'orbites','Les astronautes y voient environ 16 levers et couchers de soleil par jour.'],
      ['un tour complet de Jupiter sur elle-même','durée',9.9,'heures','C’est la planète qui tourne le plus vite dans le système solaire.'],
      ['l’éloignement annuel de la Lune','distance',3.8,'cm','La Lune s’éloigne de la Terre d’environ 3,8 cm par an : elle prend son temps, mais elle file.'],
      ['la distance moyenne entre la Terre et la Lune','distance',384400,'km','La distance varie au fil de l’orbite, mais voici la moyenne à retenir.'],
      ['le diamètre de Pluton','diamètre',2376,'km','Pluton est si petite qu’elle est moins large que plusieurs pays.'],
      ['la circonférence de la Terre à l’équateur','longueur',40075,'km','Un tour du monde, version ligne droite autour de l’équateur.'],
      ['le squelette d’un adulte','nombre d’os',206,'os','Les bébés en ont davantage au départ : plusieurs os fusionnent en grandissant.'],
      ['le sang d’un adulte','volume moyen',5,'L','C’est une moyenne : le volume varie notamment selon la taille du corps.'],
      ['les battements d’un cœur humain en une journée','nombre approximatif',100000,'battements','Le cœur bosse jour et nuit, sans demander de pause-café.'],
      ['la dentition complète d’un adulte','nombre de dents',32,'dents','Les quatre dents de sagesse sont comprises dans ce total.'],
      ['les clignements des yeux en une minute','nombre moyen',17,'clignements','On cligne beaucoup moins des yeux quand on fixe un écran. Petit indice pour la prochaine réunion visio.'],
      ['les cheveux perdus en une journée','nombre maximal habituel',100,'cheveux','Perdre quelques dizaines de cheveux par jour est généralement normal.'],
      ['un cycle de sommeil humain','durée approximative',90,'minutes','Une nuit enchaîne plusieurs cycles, comme une playlist que le cerveau aurait préparée.'],
      ['la surface de peau d’un adulte','superficie approximative',2,'m²','C’est l’organe le plus étendu du corps humain. Oui, la peau compte comme un organe.'],
      ['la pastèque','part d’eau',92,'%','La pastèque est composée à environ 92 % d’eau : le fruit qui vient avec sa propre gourde.'],
      ['une fraise','nombre moyen de petits akènes en surface',200,'akènes','Les petits points qu’on appelle souvent ses graines sont en fait des fruits secs, chacun avec une graine.'],
      ['l’estomac d’une vache','nombre de compartiments',4,'compartiments','On dit souvent « quatre estomacs », mais il s’agit plutôt de quatre compartiments.'],
      ['la langue d’une girafe','longueur approximative',50,'cm','Elle peut mesurer autour de 40 à 50 cm et aider la girafe à attraper des feuilles.'],
      ['les insectes qu’un fourmilier géant peut manger en une journée','nombre maximal',30000,'insectes','Avec sa langue collante, il peut engloutir des milliers de fourmis et de termites.'],
      ['les yeux d’une abeille','nombre',5,'yeux','Deux grands yeux composés et trois petits yeux simples : pratique pour surveiller le buffet de fleurs.'],
      ['les moustaches d’un chat','nombre habituel',24,'moustaches','Il en a généralement 12 de chaque côté du museau, en plus de quelques autres ailleurs.'],
      ['les dents d’un escargot','nombre pouvant dépasser',14000,'dents','Elles sont minuscules et disposées sur une langue râpeuse appelée radula. Voilà qui relativise le sourire de la petite bête.'],
      ['les côtés d’un dé classique','nombre',6,'côtés','Et le 6 tombe toujours du côté opposé au 1 sur un dé standard.'],
      ['les cases d’un échiquier','nombre',64,'cases','Un petit plateau, mais assez de place pour des parties qui durent parfois très longtemps.'],
      ['les cartes d’un jeu classique sans jokers','nombre',52,'cartes','Quatre couleurs, treize cartes par couleur : le paquet est mieux organisé qu’une soirée jeux.'],
      ['les touches d’un piano standard','nombre',88,'touches','Cinquante-deux blanches et trente-six noires : de quoi jouer du grave à l’aigu sans changer de place.'],
      ['les combinaisons possibles d’un Rubik’s Cube 3 × 3','nombre approximatif',43,'milliards de milliards de positions','Il existe environ 43 milliards de milliards de configurations. Le mélange du cousin est donc probablement inédit.'],
      ['la tour Eiffel sous le soleil','déplacement circulaire de son sommet',15,'cm','Au cours d’une journée ensoleillée, le sommet peut dessiner une courbe d’environ 15 cm de diamètre.'],
      ['la tour Eiffel avec ses antennes','hauteur',330,'m','La tour grandit et rétrécit de quelques millimètres avec la température.'],
      ['la Joconde','largeur',53,'cm','Le tableau mesure aussi 77 cm de haut : pas si grand pour une célébrité mondiale.'],
      ['le Titanic','longueur',269,'m','Le paquebot faisait presque la longueur de trois terrains de football mis bout à bout.'],
      ['la statue de la Liberté avec son socle','hauteur',93,'m','La statue seule mesure environ 46 m ; le socle fait le reste de la différence.'],
      ['la grande pyramide de Gizeh à l’origine','hauteur',147,'m','Elle a perdu une partie de son revêtement et de son sommet au fil des siècles.'],
      ['les quilles au début d’une partie de bowling','nombre',10,'quilles','Elles attendent bien alignées, puis une boule arrive et gâche leur réunion.'],
      ['les chiffres d’un code QR version 40','nombre maximal',7089,'chiffres','En mode numérique et avec le niveau de correction d’erreur le plus bas, un QR code peut stocker jusqu’à 7 089 chiffres.'],
      ['un billet américain d’un dollar','longueur',15.6,'cm','Tous les billets américains ont les mêmes dimensions, quelle que soit leur valeur.'],
      ['les anneaux olympiques','nombre',5,'anneaux','Ils représentent l’union des continents et se sont installés sur les drapeaux olympiques au début du XXe siècle.'],
      ['un plateau de Monopoly classique','nombre de cases',40,'cases','Quatre coins, des rues, des gares et toujours quelqu’un qui veut acheter la rue où tu habites.'],
      ['l’argent de départ au Monopoly américain classique','montant',1500,'dollars','C’est la somme donnée à chaque joueur selon les règles classiques américaines.'],
      ['une boule de bowling réglementaire','diamètre maximal',21.8,'cm','Son diamètre maximal est de 8,5 pouces. Les trous pour les doigts ne sont pas inclus dans le calcul.'],
      ['un ballon de football réglementaire','circonférence',70,'cm','La circonférence officielle se situe dans une plage : environ 68 à 70 cm.'],
      ['un terrain de tennis en simple','longueur',23.77,'m','La longueur reste la même en simple et en double ; le double ajoute surtout de la largeur.'],
      ['une feuille A4','longueur',29.7,'cm','Son autre côté mesure 21 cm. Le format a été pensé pour se plier en deux tout en gardant les proportions.'],
      ['les chiffres d’un code-barres EAN-13','nombre',13,'chiffres','Les douze premiers identifient le produit et le treizième sert de contrôle.'],
      ['les dents d’un peigne de poche courant','nombre approximatif',50,'dents','Le compte dépend du modèle : celui-ci est une estimation pour un peigne compact.'],
      ['les touches d’un clavier QWERTY de bureau courant','nombre approximatif',104,'touches','Le nombre dépend du clavier et de son pays, mais 104 touches est courant pour un modèle américain complet.']
    ]}
  ];
  const specialQuestions = {
    'geo-14':['À quelle altitude se trouve la surface de la mer Morte ?'],
    'geo-17':['Quelle est la longueur totale de la Grande Muraille de Chine ?'],
    'science-3':['À quelle vitesse le son se propage-t-il dans l’air à 20 °C ?'],
    'science-4':['Combien de temps la lumière du Soleil met-elle pour atteindre la Terre ?'],
    'science-5':['À quelle distance moyenne la Lune se trouve-t-elle de la Terre ?'],
    'science-7':['Combien de fois le cœur humain bat-il par minute au repos ?'],
    'science-8':['Combien de cœurs a une pieuvre géante du Pacifique ?'],
    'science-9':['Quelle température un éclair peut-il atteindre ?'],
    'science-12':['À quelle vitesse la Terre se déplace-t-elle sur son orbite ?'],
    'science-13':['À quelle vitesse un paresseux se déplace-t-il au sol ?'],
    'science-16':['Quelle est la salinité moyenne de l’eau de mer ?'],
    'sport-4':['Combien de sets un match de tennis au meilleur des cinq sets peut-il compter au maximum ?'],
    'sport-5':['Quelle longueur maximale peut atteindre un terrain de football ?'],
    'sport-9':['Combien de points faut-il marquer pour gagner un set de volley-ball ?'],
    'sport-11':['Quelle vitesse a atteint le smash le plus rapide enregistré au badminton ?'],
    'sport-12':['Quelle distance totale faisait le Tour de France 2024 ?'],
    'sport-17':['En combien de secondes Usain Bolt a-t-il couru le 100 m record ?'],
    'fun-0':['Combien de jours faut-il à Vénus pour faire un tour complet sur elle-même ?'],
    'fun-1':['En combien de jours Vénus fait-elle le tour du Soleil ?'],
    'fun-2':['Combien d’heures dure une journée solaire sur Mars ?'],
    'fun-3':['Combien de jours dure une année martienne ?'],
    'fun-4':['Combien de tours de la Terre la Station spatiale internationale fait-elle en une journée ?'],
    'fun-5':['En combien d’heures Jupiter fait-elle un tour sur elle-même ?'],
    'fun-6':['De combien de centimètres la Lune s’éloigne-t-elle de la Terre chaque année ?'],
    'fun-7':['À quelle distance moyenne la Terre et la Lune se trouvent-elles ?'],
    'fun-8':['Quel est le diamètre de Pluton ?'],
    'fun-9':['Quelle est la circonférence de la Terre à l’équateur ?'],
    'fun-10':['Combien d’os compte le squelette d’un adulte ?'],
    'fun-11':['Quel volume de sang contient en moyenne un adulte ?'],
    'fun-12':['Combien de fois un cœur humain bat-il en une journée environ ?'],
    'fun-13':['Combien de dents compte une dentition adulte complète ?'],
    'fun-14':['Combien de fois cligne-t-on des yeux en une minute en moyenne ?'],
    'fun-15':['Jusqu’à combien de cheveux peut-on perdre en une journée sans que ce soit inhabituel ?'],
    'fun-16':['Combien de minutes dure un cycle de sommeil humain environ ?'],
    'fun-17':['Quelle superficie de peau recouvre le corps d’un adulte ?'],
    'fun-18':['Quel pourcentage de la pastèque est composé d’eau ?'],
    'fun-19':['Combien de petits akènes trouve-t-on en moyenne à la surface d’une fraise ?'],
    'fun-20':['En combien de compartiments l’estomac d’une vache est-il divisé ?'],
    'fun-21':['Quelle longueur peut atteindre la langue d’une girafe ?'],
    'fun-22':['Combien d’insectes un fourmilier géant peut-il manger en une journée ?'],
    'fun-23':['Combien d’yeux possède une abeille ?'],
    'fun-24':['Combien de moustaches un chat a-t-il généralement autour du museau ?'],
    'fun-25':['Combien de dents minuscules un escargot peut-il avoir ?'],
    'fun-26':['Combien de côtés compte un dé classique ?'],
    'fun-27':['Combien de cases faut-il traverser pour faire le tour d’un échiquier ?'],
    'fun-28':['Combien de cartes contient un jeu classique sans jokers ?'],
    'fun-29':['Combien de touches possède un piano standard ?'],
    'fun-30':['Combien de positions différentes un Rubik’s Cube 3 × 3 peut-il prendre environ ?'],
    'fun-31':['Quel est le diamètre approximatif de la courbe que dessine le sommet de la tour Eiffel au soleil ?'],
    'fun-32':['Quelle est la hauteur actuelle de la tour Eiffel avec ses antennes ?'],
    'fun-33':['Quelle est la largeur de la Joconde ?'],
    'fun-34':['Quelle longueur faisait le Titanic ?'],
    'fun-35':['Quelle est la hauteur de la statue de la Liberté avec son socle ?'],
    'fun-36':['Quelle hauteur atteignait la grande pyramide de Gizeh à l’origine ?'],
    'fun-37':['Combien de quilles faut-il renverser au bowling pour faire un strike ?'],
    'fun-38':['Combien de chiffres un QR code version 40 peut-il contenir au maximum ?'],
    'fun-39':['Quelle longueur fait un billet américain d’un dollar ?'],
    'fun-40':['Combien d’anneaux compte le symbole olympique ?'],
    'fun-41':['Combien de cases compte un plateau de Monopoly classique ?'],
    'fun-42':['Combien de dollars reçoit-on au départ dans les règles américaines classiques du Monopoly ?'],
    'fun-43':['Quel diamètre maximal peut avoir une boule de bowling réglementaire ?'],
    'fun-44':['Quelle circonférence peut avoir un ballon de football réglementaire au maximum ?'],
    'fun-45':['Quelle est la longueur d’un court de tennis ?'],
    'fun-46':['Quelle est la longueur du côté le plus long d’une feuille A4 ?'],
    'fun-47':['Combien de chiffres contient un code-barres EAN-13 ?'],
    'fun-48':['Combien de dents un peigne de poche courant peut-il avoir environ ?'],
    'fun-49':['Combien de touches compte un clavier QWERTY de bureau complet, à peu près ?']
  };
  const variants=Array.from({length:10},(_,i)=>i);
  function dePhrase(subject){
    return /^le /i.test(subject)?'du '+subject.slice(3):/^la /i.test(subject)?'de la '+subject.slice(3):/^les /i.test(subject)?'des '+subject.slice(4):/^l[’']/i.test(subject)?'de '+subject:/^un /i.test(subject)?'d’un '+subject.slice(3):/^une /i.test(subject)?'d’une '+subject.slice(4):'de '+subject;
  }
  function questionStems(theme,index,subject,label){
    const key=`${theme.id}-${index}`;
    if(specialQuestions[key])return specialQuestions[key];
    const complement=dePhrase(subject);
    if(label==='année')return [`De quand date ${subject} ?`,`En quelle année a eu lieu ${subject} ?`,`Quelle année marque ${subject} ?`];
    if(label==='siècle')return [`À quel siècle remonte ${subject} ?`,`En quel siècle a eu lieu ${subject} ?`,`Quel siècle faut-il retenir pour ${subject} ?`];
    if(label.startsWith('durée')){
      if(theme.id==='history')return [`Combien de temps a duré ${subject} ?`,`Quelle a été la durée de ${subject} ?`,`Sur combien de temps s’est étendue ${subject} ?`];
      return [`Combien de temps dure ${subject} ?`,`Quelle est la durée ${complement} ?`,`${subject[0].toUpperCase()+subject.slice(1)} dure combien de temps ?`];
    }
    if(label==='longévité possible')return [`Combien de temps peut vivre ${subject} ?`,`Quelle longévité peut atteindre ${subject} ?`];
    if(label==='période approximative')return [`Pendant combien de temps les Jeux olympiques antiques ont-ils été organisés à Olympie ?`];
    if(label.startsWith('nombre')){
      const count=label.replace(/^nombre\s+/i,'');
      if(/^d[’']/.test(count))return [`Combien ${count} compte ${subject} ?`,`Quel est le nombre ${count} que compte ${subject} ?`];
      return [`Combien de ${count} compte ${subject} ?`,`Quel est le nombre de ${count} pour ${subject} ?`];
    }
    if(label.startsWith('altitude'))return [`À quelle altitude se trouve ${subject} ?`,`Quelle altitude atteint ${subject} ?`];
    if(label.startsWith('hauteur'))return [`Quelle est la hauteur de ${subject} ?`,`À quelle hauteur culmine ${subject} ?`];
    if(label.startsWith('profondeur'))return [`Quelle est la profondeur de ${subject} ?`,`Jusqu’à quelle profondeur descend ${subject} ?`];
    if(label.startsWith('superficie'))return [`Quelle est la superficie ${complement} ?`,`Quelle surface couvre ${subject} ?`];
    if(label.startsWith('longueur'))return [`Quelle est la longueur ${complement} ?`,`Quelle longueur fait ${subject} ?`];
    if(label.startsWith('distance'))return [`Quelle distance représente ${subject} ?`,`Quelle est la distance ${complement} ?`];
    if(label.startsWith('masse'))return [`Combien pèse ${subject} ?`,`Quelle masse fait ${subject} ?`];
    if(label.startsWith('température'))return [`Quelle température peut atteindre ${subject} ?`];
    if(label.startsWith('âge'))return [`Quel âge a ${subject} ?`,`À combien d’années estime-t-on l’âge ${complement} ?`];
    if(label.startsWith('vitesse'))return [`À quelle vitesse se déplace ${subject} ?`,`Quelle est la vitesse ${complement} ?`];
    return [`Quelle est ${label} ${complement} ?`];
  }
  function cardQuestion(theme,index,subject,label,variant){
    const stems=questionStems(theme,index,subject,label);
    const stem=stems[variant%stems.length];
    const lower=stem[0].toLowerCase()+stem.slice(1);
    const prefixes=['','À ton avis, ','Sans chercher, ','Petit défi : ','Question flash : ','Essaie d’estimer : ','Pour voir, ','Au jugé, ','Et toi, ','À toi de jouer : '];
    const prefix=prefixes[variant];
    return `${prefix}${[1,2,6,7,8].includes(variant)?lower:stem}`;
  }
  const cards=[];
  for(const theme of themes){
    theme.facts.forEach((f,i)=>{
      const [subject,label,value,unit,fact]=f;
      for(let v=0;v<variants.length;v++){
        const answer=unit==='secondes'?`${Math.floor(value/60)} min ${String(value%60).padStart(2,'0')} s`:unit==='minutes'?`${value} min`:unit==='g/L'?`${value} g/L`:unit==='battements/min'?`≈ ${value} / min`:unit==='km²'?`${value.toLocaleString('fr-FR')} km²`:unit==='km/h'?`${value.toLocaleString('fr-FR')} km/h`:unit==='m/s'?`${value} m/s`:unit==='°C'?`${value.toLocaleString('fr-FR')} °C`:unit==='millions d’années'?`${value.toLocaleString('fr-FR')} millions d’années`:unit==='secondes'?`${value} s`:unit?`${value.toLocaleString('fr-FR')} ${unit}`:String(value);
        cards.push({id:`${theme.id}-${i}-${v}`,factId:`${theme.id}-${i}`,theme:theme.id,themeName:theme.name,emoji:theme.emoji,color:theme.color,question:cardQuestion(theme,i,subject,label,v),answer,fact,number:value});
      }
    });
  }
  return {themes,cards};
})();
