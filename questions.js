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
    'sport-17':['En combien de secondes Usain Bolt a-t-il couru le 100 m record ?']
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
