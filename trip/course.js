// Defterim — Le Voyage: a train trip through France, from first words to B2. All text written for this app.
// Each city:  # id|name|level|about    @ stop|goal    ? grammar tip (lines split by |)    = word|english|picture ; ...
//   S:line with one [gap]|english      > S:question|good answer      ## story|title  then  S|french|english  or  ?|question|right|wrong|wrong
window.TRIP = { /*head*/ cast: { M: 'Moustache', I: 'Inès', G: 'Gaston', Z: 'Zoé', K: 'Malik', L: 'Lucie', P: 'Paul', N: 'Nino', R: 'Mamie Rose', C: 'Amara', H: 'Monsieur Hugo', T: 'Théo' },
// who they are | what they say | english
friends: {
M: `The conductor|Bonjour ! En voiture !|Hello! All aboard!`,
I: `Travels with you|Moi, j’adore les voyages.|I love travelling.`,
L: `Mother of Inès, Zoé and Nino, a doctor|Je suis médecin et j’ai trois enfants.|I am a doctor and I have three children.`,
P: `Their father, needs his coffee|Un café, et tout va bien !|A coffee, and all is well!`,
Z: `The little sister|Je suis petite, mais je sais tout !|I am small, but I know everything!`,
N: `The little brother, never sits still|Tu joues au ballon avec moi ?|Will you play ball with me?`,
K: `Student in Lyon|Bienvenue chez moi, à Lyon !|Welcome to my place, in Lyon!`,
R: `Malik’s grandmother|Il fait froid ? Voici une écharpe.|Is it cold? Here is a scarf.`,
G: `The baker|Mon pain est encore chaud !|My bread is still hot!`,
C: `The cook|Qui veut une crêpe ?|Who wants a crêpe?`,
H: `The teacher|Écoutez bien et répétez.|Listen carefully and repeat.`,
T: `The street musician|Je chante dans toutes les gares.|I sing in every station.`,
B: `Biscuit, Gaston’s dog||`
},
cheers: { good: ['Super !', 'Bravo !', 'Parfait !', 'Très bien !', 'Génial !'], bad: ['Presque !', 'Courage !', 'On continue !'], end: ['Quel voyage !', 'En voiture !'] }, /*end*/
raw: [
`# paris|Paris|A1|First words, first friends
@ Au café|Order at a café
? To order politely, say **je voudrais**: {Je voudrais un café}.|Use **un** or **une** for things you can count, and {**du**}, **de la** or **de l’** for an amount: {un café}, {du lait}, {de l’eau}.
= un café|a coffee|☕ ; un thé|a tea|🍵 ; un croissant|a croissant|🥐 ; de l’eau|water|💧 ; du lait|milk|🥛 ; un jus d’orange|an orange juice|🍊 ; du sucre|sugar ; et|and ; avec|with ; sans|without
I:Un [café], s’il vous plaît.|A coffee, please.
G:Bonjour, vous [désirez] ?|Hello, what would you like?
P:Je voudrais un [thé].|I would like a tea.
I:Un thé et un [croissant].|A tea and a croissant.
Z:Je voudrais du [lait].|I would like some milk.
K:Un café [avec] du sucre.|A coffee with sugar.
I:Un café [sans] sucre.|A coffee without sugar.
M:De l’[eau], s’il vous plaît.|Water, please.
G:Voilà un [jus] d’orange.|Here is an orange juice.
L:Merci, c’est très [bon].|Thank you, it’s very good.
> G:Vous désirez ?|Un café, s’il vous plaît.
> G:Avec du sucre ?|Non, sans sucre.
@ Enchanté|Greet new people
? Say **tu** to a friend, **vous** to a stranger or to several people.|{**Ça va ?**} is both the question and the answer: {Ça va ?} – {Oui, ça va}.|A man writes enchanté, a woman enchantée. They sound the same.
= bonjour|hello|👋 ; bonsoir|good evening|🌙 ; au revoir|goodbye ; merci|thank you ; oui|yes|👍 ; non|no|👎 ; un homme|a man|👨 ; une femme|a woman|👩 ; un ami|a friend|🧑‍🤝‍🧑 ; moi|me
M:Bonjour, je m’[appelle] Moustache.|Hello, my name is Moustache.
I:[Enchantée], moi c’est Inès.|Pleased to meet you, I’m Inès.
K:Comment tu t’[appelles] ?|What is your name?
Z:Salut, ça [va] ?|Hi, how are you?
K:Oui, ça va [bien], merci.|Yes, I’m fine, thank you.
G:[Bonsoir], madame.|Good evening, madam.
I:Malik est un [ami].|Malik is a friend.
M:Qui est cette [femme] ?|Who is this woman?
H:Au [revoir], à demain !|Goodbye, see you tomorrow!
N:[Merci] beaucoup, monsieur.|Thank you very much, sir.
> K:Comment tu t’appelles ?|Je m’appelle Inès.
> Z:Salut, ça va ?|Oui, ça va bien.
@ Ma famille|Talk about your family
? My is **mon** before a masculine word, **ma** before a feminine one, **mes** in the plural: {mon père}, {ma mère}, {mes parents}.|**J’ai** means I have: {J’ai un frère}.
= une mère|a mother|👩‍👦 ; un père|a father|👨‍👧 ; un frère|a brother|👦 ; une sœur|a sister|👧 ; un bébé|a baby|👶 ; une grand-mère|a grandmother|👵 ; un grand-père|a grandfather|👴 ; une famille|a family|👨‍👩‍👧‍👦 ; un chat|a cat|🐱 ; un chien|a dog|🐶
Z:J’ai un [frère].|I have a brother.
I:Ma [sœur] s’appelle Zoé.|My sister is called Zoé.
K:Tu as des [enfants] ?|Do you have children?
P:Voici ma [famille].|Here is my family.
N:Mon [père] aime le café.|My father likes coffee.
I:Ma [mère] est au travail.|My mother is at work.
G:J’ai deux [chiens].|I have two dogs.
Z:Moustache est un [chat].|Moustache is a cat.
K:Ma [grand-mère] est gentille.|My grandmother is kind.
M:Je n’ai [pas] de frère.|I don’t have a brother.
> K:Tu as des frères ?|Oui, j’ai deux frères.
> G:C’est ta sœur ?|Oui, elle s’appelle Zoé.
@ Il est comment ?|Describe people
? Adjectives match the person. For a woman, usually add **-e**: {il est grand}, {elle est grande}.|**Je suis, tu es, il est, elle est**: I am, you are, he is, she is.
= grand|tall, big|🦒 ; petit|small, short|🐁 ; jeune|young ; vieux|old ; gentil|kind ; drôle|funny|🤡 ; fatigué|tired|😴 ; content|happy|😊 ; triste|sad|😢 ; très|very
I:Malik est très [grand].|Malik is very tall.
Z:Je suis [petite].|I am small.
K:Gaston est [vieux] mais drôle.|Gaston is old but funny.
L:Tu es [fatigué] ?|Are you tired?
M:Je suis un chat très [content].|I am a very happy cat.
K:Elle est jeune et [gentille].|She is young and kind.
T:Pourquoi tu es [triste] ?|Why are you sad?
Z:Mon frère n’est pas [drôle].|My brother is not funny.
R:Zoé est une [petite] fille.|Zoé is a little girl.
I:Nous [sommes] contents.|We are happy.
> G:Tu es fatigué ?|Oui, je suis très fatigué.
> K:Zoé est comment ?|Elle est petite et drôle.
@ Au marché|Say what you want to buy
? **Je veux** means I want. **Je voudrais** is more polite.|To ask a price: {C’est combien ?}|The plural of un and une is **des**, and the final -s is silent: {des pommes}.
= une pomme|an apple|🍎 ; une banane|a banana|🍌 ; une tomate|a tomato|🍅 ; du pain|bread|🥖 ; du fromage|cheese|🧀 ; un œuf|an egg|🥚 ; un sac|a bag|👜 ; cher|expensive|💸 ; combien|how much ; un euro|a euro|💶
I:Je voudrais des [pommes].|I would like some apples.
K:C’est [combien] ?|How much is it?
G:C’est trois [euros].|It’s three euros.
I:C’est trop [cher] !|It’s too expensive!
N:Je [veux] une banane.|I want a banana.
G:Le [fromage] est très bon.|The cheese is very good.
K:Vous avez des [œufs] ?|Do you have eggs?
C:Je prends du [pain] et des tomates.|I’ll take bread and tomatoes.
G:Vous voulez un [sac] ?|Do you want a bag?
Z:J’[achète] deux pommes.|I am buying two apples.
> G:Vous voulez un sac ?|Oui, s’il vous plaît.
> K:C’est combien ?|C’est deux euros.
@ Où est ma clé ?|Ask where your things are
? **Où est… ?** asks about one thing, **Où sont… ?** about several.|**Dans** in, **sur** on, **sous** under: {la clé est sous la table}.
= une clé|a key|🔑 ; un téléphone|a phone|📱 ; un livre|a book|📖 ; des lunettes|glasses|👓 ; une valise|a suitcase|🧳 ; une table|a table ; où|where ; dans|in ; sur|on ; sous|under
K:Où est ma [clé] ?|Where is my key?
P:La clé est [sur] la table.|The key is on the table.
M:Le chat est [sous] la chaise.|The cat is under the chair.
R:Où sont mes [lunettes] ?|Where are my glasses?
Z:Mon livre est [dans] le sac.|My book is in the bag.
K:Je cherche mon [téléphone].|I am looking for my phone.
I:Ma [valise] est ici.|My suitcase is here.
H:Ce n’est pas mon [livre].|It is not my book.
Z:Le téléphone est [là-bas].|The phone is over there.
M:Où [sont] les valises ?|Where are the suitcases?
> G:Où sont mes lunettes ?|Elles sont sur la table.
> K:C’est ta valise ?|Oui, merci beaucoup !
## story|Le chat et le croissant
G|Bonjour Inès ! Vous désirez ?|Hello Inès! What would you like?
I|Bonjour Gaston. Un café et un croissant, s’il vous plaît.|Hello Gaston. A coffee and a croissant, please.
G|Voilà ! Le croissant est sur la table.|Here you are! The croissant is on the table.
?|Que veut Inès ?|un café et un croissant|un thé et du pain|un jus d’orange
I|Merci. Oh, mon téléphone ! Où est mon téléphone ?|Thank you. Oh, my phone! Where is my phone?
G|Il est dans votre sac.|It is in your bag.
I|Ah oui, merci. Mais… où est mon croissant ?|Oh yes, thank you. But… where is my croissant?
?|Où est le téléphone ?|dans le sac|sur la table|sous la chaise
G|Je ne sais pas. Il n’est pas sur la table !|I don’t know. It is not on the table!
I|Regardez, sous la table ! Il y a un chat !|Look, under the table! There is a cat!
M|Bonjour. Je m’appelle Moustache.|Hello. My name is Moustache.
I|Moustache, tu as mon croissant ?|Moustache, do you have my croissant?
M|Non, madame. Je suis un chat très gentil.|No, madam. I am a very kind cat.
G|Et ça, dans ton chapeau ?|And that, in your hat?
M|Ah… c’est très bon, merci !|Ah… it’s very good, thank you!
?|Où est le croissant ?|dans le chapeau de Moustache|dans le sac d’Inès|au marché
## story2|Dimanche en famille
L|Bonjour ! Je suis Lucie, la mère d’Inès.|Hello! I am Lucie, Inès’s mother.
P|Et moi, je suis Paul, le père. Je cherche mon café.|And I am Paul, the father. I am looking for my coffee.
L|Ton café est sur la table, Paul.|Your coffee is on the table, Paul.
?|Que cherche Paul ?|son café|ses lunettes|son sac
N|Maman ! Où est mon ballon ?|Mum! Where is my ball?
Z|Nino, ton ballon n’est pas dans la maison !|Nino, your ball is not in the house!
I|Il est sous la chaise ?|Is it under the chair?
N|Non ! Sous la chaise, il y a un chien !|No! Under the chair, there is a dog!
?|Qu’y a-t-il sous la chaise ?|un chien|un ballon|un chat
G|Pardon, madame. C’est mon chien, Biscuit.|Sorry, madam. It’s my dog, Biscuit.
Z|Il est très gentil. Et il a le ballon !|He is very nice. And he has the ball!
P|Et il a mon croissant aussi…|And he has my croissant too…
L|Un café pour Gaston, et un croissant pour Biscuit !|A coffee for Gaston, and a croissant for Biscuit!
?|Qui a le ballon ?|Biscuit|Nino|Zoé
## radio|Radio Gare
M|Bonjour et bienvenue à Radio Gare ! Je suis Moustache.|Hello and welcome to Station Radio! I am Moustache.
M|Aujourd’hui, Gaston est au marché.|Today, Gaston is at the market.
?|Où est Gaston ?|au marché|au café|à la maison
M|Il achète des pommes, du fromage et six œufs.|He is buying apples, cheese and six eggs.
?|Combien d’œufs achète Gaston ?|six|deux|dix
M|Mais Gaston est triste. Il cherche ses lunettes.|But Gaston is sad. He is looking for his glasses.
?|Que cherche Gaston ?|ses lunettes|son téléphone|ses clés
M|Gaston, vos lunettes sont sur votre tête ! Au revoir !|Gaston, your glasses are on your head! Goodbye!
?|Où sont les lunettes ?|sur sa tête|dans son sac|sous la table`,
`# lyon|Lyon|A1|Find your way around a new city
@ Tu viens d’où ?|Say where you are from
? Most countries ending in -e are feminine: {Je viens **de** Turquie}, {j’habite **en** Turquie}.|With cities use **à**: {J’habite à Lyon}.|Languages take a small letter: {je parle français}.
= la France|France|🇫🇷 ; la Turquie|Turkey|🇹🇷 ; l’Italie|Italy|🇮🇹 ; l’Espagne|Spain|🇪🇸 ; une langue|a language ; français|French ; anglais|English ; une ville|a city|🏙️ ; habiter|to live ; parler|to speak|💬
K:Tu viens d’[où] ?|Where are you from?
I:Je [viens] de Turquie.|I come from Turkey.
Z:J’[habite] à Lyon.|I live in Lyon.
H:Tu parles [français] ?|Do you speak French?
I:Oui, je parle un [peu] français.|Yes, I speak a little French.
T:Lyon est une belle [ville].|Lyon is a beautiful city.
M:Je [parle] trois langues.|I speak three languages.
K:Ma mère vient d’[Italie].|My mother comes from Italy.
Z:Nous [habitons] en France.|We live in France.
I:J’[apprends] le français.|I am learning French.
> K:Tu viens d’où ?|Je viens de Turquie.
> G:Vous parlez français ?|Oui, un peu.
@ Tout droit !|Ask for directions
? **À droite** is right, **à gauche** left, **tout droit** straight on. You hear the final t in droite, not in droit.|De + le becomes **du**: {à côté du café}, but {à côté de la gare}.
= une rue|a street|🛣️ ; une gare|a train station|🚉 ; un musée|a museum|🏛️ ; un hôtel|a hotel|🏨 ; un pont|a bridge|🌉 ; à droite|to the right|➡️ ; à gauche|to the left|⬅️ ; tout droit|straight ahead|⬆️ ; près de|near ; loin|far
I:Pardon, où est la [gare] ?|Excuse me, where is the station?
T:Allez tout [droit].|Go straight ahead.
K:Tourne à [gauche].|Turn left.
H:Le musée est à [droite].|The museum is on the right.
Z:C’est [loin] ?|Is it far?
K:Non, c’est à cinq [minutes].|No, it’s five minutes away.
I:Je [cherche] mon hôtel.|I am looking for my hotel.
M:L’hôtel est [près] du pont.|The hotel is near the bridge.
R:C’est dans cette [rue].|It’s in this street.
I:Le musée est à [côté] du café.|The museum is next to the café.
> I:Pardon, où est le musée ?|Allez tout droit.
> Z:C’est loin ?|Non, c’est à cinq minutes.
@ À la boulangerie|Order at a bakery
? To eat: **je mange, tu manges, il mange**. All three sound the same.|Meals: {le petit déjeuner}, {le déjeuner}, {le dîner}.
= une boulangerie|a bakery|🏪 ; une baguette|a baguette|🥖 ; un gâteau|a cake|🎂 ; un sandwich|a sandwich|🥪 ; une salade|a salad|🥗 ; du chocolat|chocolate|🍫 ; le petit déjeuner|breakfast|🍳 ; le déjeuner|lunch|🍽️ ; manger|to eat ; avoir faim|to be hungry
K:Une [baguette], s’il vous plaît.|A baguette, please.
N:J’ai [faim] !|I am hungry!
G:Et avec [ceci] ?|Anything else?
I:C’est [tout], merci.|That’s all, thank you.
Z:Je veux un [gâteau] au chocolat.|I want a chocolate cake.
K:Je [mange] un sandwich.|I am eating a sandwich.
C:Tu manges [quoi] au petit déjeuner ?|What do you eat for breakfast?
G:Le pain est [chaud].|The bread is hot.
M:La boulangerie est [ouverte].|The bakery is open.
L:À midi, je mange une [salade].|At noon, I eat a salad.
> G:Et avec ceci ?|C’est tout, merci.
> K:Tu as faim ?|Oui, je veux un sandwich.
@ Viens chez moi|Invite a friend over
? **Chez** means at someone’s home: {chez moi}, {chez Malik}.|To invite: {Tu veux venir ?} To accept: {Avec plaisir !}
= une maison|a house|🏠 ; un appartement|a flat|🏢 ; une chambre|a bedroom|🛏️ ; une cuisine|a kitchen ; un jardin|a garden|🌳 ; une porte|a door|🚪 ; une fenêtre|a window|🪟 ; ce soir|this evening|🌆 ; demain|tomorrow ; venir|to come
K:Tu veux [venir] chez moi ?|Do you want to come to my place?
I:Avec [plaisir] !|With pleasure!
K:Voici mon [appartement].|Here is my flat.
C:Ta [cuisine] est très belle.|Your kitchen is very beautiful.
Z:Ma [chambre] est petite.|My bedroom is small.
R:Il y a un [jardin] derrière la maison.|There is a garden behind the house.
M:Ouvrez la [porte] !|Open the door!
Z:Le chat est à la [fenêtre].|The cat is at the window.
I:Tu es libre [demain] ?|Are you free tomorrow?
K:Non, mais je suis libre ce [soir].|No, but I am free this evening.
> K:Tu veux venir chez moi ?|Avec plaisir !
> I:Tu es libre demain ?|Désolé, demain je travaille.
@ Au travail|Talk about jobs
? Say jobs without un or une: {Je suis médecin}.|Some jobs change for a woman: {boulanger}, {boulangère}; {vendeur}, {vendeuse}.
= un médecin|a doctor|🧑‍⚕️ ; un professeur|a teacher|🧑‍🏫 ; un boulanger|a baker|🧑‍🍳 ; un étudiant|a student|🧑‍🎓 ; un vendeur|a salesman ; un bureau|an office|🖥️ ; un hôpital|a hospital|🏥 ; une école|a school|🏫 ; travailler|to work|💼 ; aujourd’hui|today|📅
L:Je suis [médecin].|I am a doctor.
K:Tu fais [quoi] dans la vie ?|What do you do for a living?
G:Je [travaille] à la boulangerie.|I work at the bakery.
K:Je suis [étudiant] à Lyon.|I am a student in Lyon.
Z:Mon [professeur] est très drôle.|My teacher is very funny.
L:L’[hôpital] est loin d’ici.|The hospital is far from here.
M:Les chats ne [travaillent] pas.|Cats don’t work.
N:Aujourd’hui, je vais à l’[école].|Today, I am going to school.
K:Mon père [travaille] dans un bureau.|My father works in an office.
G:J’[aime] mon travail.|I like my job.
> K:Tu fais quoi dans la vie ?|Je suis professeur.
> I:Où travaille Gaston ?|À la boulangerie.
@ Une journée|Describe your day
? To ask the time: {Quelle heure est-il ?} Answer: {Il est huit heures}.|Things you do to yourself take **me, te, se**: {je me lève}, {tu te couches}.
= le matin|the morning|🌅 ; le soir|the evening|🌇 ; la nuit|the night|🌃 ; une heure|an hour|🕐 ; une douche|a shower|🚿 ; un train|a train|🚆 ; se lever|to get up|⏰ ; dormir|to sleep|😴 ; lire|to read|📖 ; toujours|always
K:Quelle [heure] est-il ?|What time is it?
R:Il est huit [heures].|It is eight o’clock.
G:Je me [lève] à cinq heures.|I get up at five o’clock.
P:Le [matin], je prends une douche.|In the morning, I take a shower.
K:Je [prends] le train à neuf heures.|I take the train at nine o’clock.
Z:Le soir, je [lis] un livre.|In the evening, I read a book.
M:Je [dors] toujours l’après-midi.|I always sleep in the afternoon.
H:Tu te [couches] à quelle heure ?|What time do you go to bed?
K:Le train [part] dans dix minutes.|The train leaves in ten minutes.
Z:La [nuit], le chat mange tout.|At night, the cat eats everything.
> K:Quelle heure est-il ?|Il est neuf heures.
> I:Tu te lèves à quelle heure ?|À sept heures.
## story|Une soirée chez Malik
K|Allô, Inès ? Tu veux venir chez moi ce soir ?|Hello, Inès? Do you want to come to my place this evening?
I|Avec plaisir ! À quelle heure ?|With pleasure! At what time?
K|À huit heures. J’habite près du pont.|At eight o’clock. I live near the bridge.
?|Où habite Malik ?|près du pont|près de la gare|à l’hôtel
I|Je suis dans la rue. C’est à droite ou à gauche ?|I am in the street. Is it on the right or the left?
Z|À gauche ! Je suis à la fenêtre !|On the left! I am at the window!
I|Bonsoir ! Voici un gâteau au chocolat.|Good evening! Here is a chocolate cake.
K|Merci ! Pose le gâteau dans la cuisine.|Thank you! Put the cake in the kitchen.
?|Qu’apporte Inès ?|un gâteau au chocolat|une baguette|une salade
Z|J’ai faim ! On mange le gâteau ?|I’m hungry! Shall we eat the cake?
K|Oui, mais… la cuisine est vide !|Yes, but… the kitchen is empty!
I|La fenêtre est ouverte. Et il y a du chocolat sur la porte.|The window is open. And there is chocolate on the door.
M|Bonsoir. Je travaille ici, dans le jardin.|Good evening. I am working here, in the garden.
Z|Moustache ! Les chats ne travaillent pas !|Moustache! Cats don’t work!
M|C’est vrai. Mais les chats ont toujours faim.|That’s true. But cats are always hungry.
?|Qui a mangé le gâteau ?|Moustache|Zoé|Malik
## story2|La soupe d’Amara
C|Bonsoir ! Ce soir, je fais une grande soupe.|Good evening! This evening, I am making a big soup.
R|Avec quoi, Amara ?|With what, Amara?
C|Avec des tomates, de l’eau et du sel.|With tomatoes, water and salt.
?|Que fait Amara ?|une soupe|un gâteau|une salade
H|Moi, je n’aime pas les tomates.|I don’t like tomatoes.
R|Hugo ! Vous êtes professeur, pas un bébé !|Hugo! You are a teacher, not a baby!
T|J’ai une idée. Je chante, et Hugo mange.|I have an idea. I sing, and Hugo eats.
?|Quelle est l’idée de Théo ?|il chante et Hugo mange|il fait la soupe|il part en train
H|D’accord… Oh ! C’est très bon !|All right… Oh! It’s very good!
C|Merci ! Vous voulez encore de la soupe ?|Thank you! Do you want more soup?
H|Oui, avec plaisir. Mais… où est ma soupe ?|Yes, with pleasure. But… where is my soup?
R|Regardez à la fenêtre. Un chat, avec un chapeau.|Look at the window. A cat, with a hat.
M|Bonsoir. Elle est un peu chaude, mais très bonne.|Good evening. It is a little hot, but very good.
?|Qui a la soupe de Hugo ?|le chat|Théo|Amara
## radio|Radio Lyon
M|Il est sept heures. Bonjour, Lyon !|It is seven o’clock. Hello, Lyon!
?|Quelle heure est-il ?|sept heures|huit heures|midi
M|Aujourd’hui, je parle avec Gaston, le boulanger.|Today, I am speaking with Gaston, the baker.
G|Bonjour. Je me lève à quatre heures et je travaille le matin.|Hello. I get up at four o’clock and I work in the morning.
?|Que fait Gaston ?|il est boulanger|il est médecin|il est étudiant
M|Et vous mangez quoi le matin ?|And what do you eat in the morning?
G|Du pain chaud avec du chocolat. C’est très bon !|Hot bread with chocolate. It’s very good!
?|Que mange Gaston ?|du pain et du chocolat|une salade|des œufs
M|Merci Gaston. La boulangerie est à côté de la gare. Bonne journée !|Thank you Gaston. The bakery is next to the station. Have a good day!
?|Où est la boulangerie ?|à côté de la gare|dans le jardin|loin du pont`,
`# marseille|Marseille|A1|Sun, sea and small talk
@ Quel temps !|Talk about the weather
? Weather uses **il**: {il fait beau}, {il fait froid}, {il pleut}.|Il fait + adjective, but il pleut and il neige are verbs on their own.
= le soleil|the sun|☀️ ; la pluie|the rain|🌧️ ; la neige|the snow|❄️ ; le vent|the wind|💨 ; un nuage|a cloud|☁️ ; un parapluie|an umbrella|☂️ ; il fait chaud|it’s hot ; il fait froid|it’s cold|🥶 ; l’été|summer|🏖️ ; l’hiver|winter|⛄
R:Il fait [froid] ce matin.|It’s cold this morning.
T:Il fait [beau] à Marseille.|The weather is nice in Marseille.
N:Il [pleut], prends un parapluie !|It’s raining, take an umbrella!
L:Quel [temps] fait-il ?|What is the weather like?
G:Il y a du [vent] aujourd’hui.|It’s windy today.
Z:J’aime la [neige].|I like snow.
P:En [été], il fait très chaud.|In summer, it’s very hot.
H:Le [soleil] brille.|The sun is shining.
M:Les chats n’aiment pas la [pluie].|Cats don’t like rain.
I:Demain, il va [neiger].|Tomorrow, it’s going to snow.
> L:Quel temps fait-il ?|Il fait beau.
> N:Il pleut !|Prends un parapluie.
@ Dans la valise|Say what you wear
? To wear is **porter**: {je porte une robe}.|Colours go after the noun: {une chemise blanche}, {un pull noir}.
= une robe|a dress|👗 ; un pantalon|trousers|👖 ; une chemise|a shirt|👔 ; une chaussure|a shoe|👞 ; un chapeau|a hat|🎩 ; un manteau|a coat|🧥 ; une écharpe|a scarf|🧣 ; rouge|red|🔴 ; bleu|blue|🔵 ; noir|black|⚫
I:Je porte une [robe] rouge.|I am wearing a red dress.
K:Où est mon [pantalon] noir ?|Where are my black trousers?
L:Ta [chemise] est sale.|Your shirt is dirty.
Z:Mes [chaussures] sont trop petites.|My shoes are too small.
M:Mon [chapeau] est très élégant.|My hat is very elegant.
R:Mets ton [manteau], il fait froid.|Put on your coat, it’s cold.
P:Cette [écharpe] est à moi.|This scarf is mine.
T:J’aime le [bleu].|I like blue.
C:Tu [portes] une belle veste.|You are wearing a nice jacket.
N:Je ne [trouve] pas mes chaussettes.|I can’t find my socks.
> R:Il fait froid dehors.|Je mets mon manteau.
> Z:Tu aimes ma robe ?|Oui, elle est très belle.
@ Mon temps libre|Talk about your hobbies
? After **aimer**, use the plain verb: {j’aime danser}.|Play a sport: {jouer **au** foot}. Play an instrument: {jouer **de la** guitare}.
= jouer|to play|🎲 ; danser|to dance|💃 ; chanter|to sing|🎤 ; nager|to swim|🏊 ; courir|to run|🏃 ; la musique|music|🎵 ; un film|a film|🎬 ; un ballon|a ball|⚽ ; le week-end|the weekend ; ensemble|together
T:Je [joue] de la guitare.|I play the guitar.
N:On joue au [foot] ?|Shall we play football?
I:J’aime [danser].|I like dancing.
K:Le samedi, je [cours] au parc.|On Saturdays, I run in the park.
Z:Je sais [nager] !|I can swim!
C:Nous [chantons] dans la cuisine.|We sing in the kitchen.
P:Tu regardes un [film] ce soir ?|Are you watching a film this evening?
H:Mon [passe-temps], c’est la lecture.|My hobby is reading.
L:Le [week-end], nous allons à la plage.|At the weekend, we go to the beach.
R:On écoute de la musique [ensemble].|We listen to music together.
> N:On joue au foot ?|Bonne idée, j’arrive !
> T:Tu aimes la musique ?|Oui, j’aime chanter.
@ J’ai mal !|Say what hurts
? {**Avoir mal à**}: {j’ai mal **à la** tête}, {**au** dos}, {**aux** pieds}.|French also uses avoir for: {j’ai faim}, {j’ai soif}, {j’ai froid}, {j’ai peur}.
= la tête|the head|🗣️ ; une main|a hand|✋ ; un pied|a foot|🦶 ; une dent|a tooth|🦷 ; un œil|an eye|👁️ ; une oreille|an ear|👂 ; le ventre|the stomach, belly ; malade|ill|🤒 ; un médicament|a medicine|💊 ; dormir|to sleep|😴
N:J’ai [mal] au ventre.|I have a stomach ache.
L:Tu as mal à la [tête] ?|Does your head hurt?
P:Je suis [malade] aujourd’hui.|I am ill today.
G:J’ai mal au [dos].|My back hurts.
L:Ouvrez la [bouche], s’il vous plaît.|Open your mouth, please.
R:J’ai mal aux [dents].|I have toothache.
Z:J’ai très [soif].|I am very thirsty.
L:Prenez ce [médicament].|Take this medicine.
K:Tu as l’air [fatigué].|You look tired.
M:J’ai [besoin] de dormir.|I need to sleep.
> L:Où avez-vous mal ?|J’ai mal au dos.
> P:Je suis malade.|Reste au lit !
@ On y va !|Make plans
? For something you are about to do: **aller** + verb. {Je vais manger}, {tu vas partir}, {nous allons voir}.|**On** is the everyday way to say we: {On y va !} Let’s go!
= demain|tomorrow ; ce week-end|this weekend ; une plage|a beach|🏖️ ; un bateau|a boat|⛵ ; une montagne|a mountain|⛰️ ; un voyage|a trip|🗺️ ; un ticket|a ticket|🎫 ; partir|to leave|🚪 ; rester|to stay ; d’accord|okay|👌
I:Je [vais] visiter Marseille.|I am going to visit Marseille.
K:On va [prendre] le bateau.|We are going to take the boat.
Z:Tu vas [venir] avec nous ?|Are you going to come with us?
L:Nous [allons] manger à midi.|We are going to eat at noon.
P:Je vais [rester] à la maison.|I am going to stay at home.
N:On y [va] ?|Shall we go?
T:Ils vont [partir] demain.|They are going to leave tomorrow.
M:Je ne vais pas [nager].|I am not going to swim.
H:Qu’est-ce que tu vas [faire] ?|What are you going to do?
C:Je vais [préparer] un pique-nique.|I am going to make a picnic.
> K:On va à la plage ?|D’accord, on y va !
> H:Qu’est-ce que tu vas faire ce soir ?|Je vais voir un film.
@ Au restaurant|Eat out
? Polite set phrases: {**Vous avez choisi ?**} Have you chosen? **L’addition, s’il vous plaît.** The bill, please.|{**Encore** de l’eau}: more water. **Plus de** pain can mean more or no more, so use encore.
= un restaurant|a restaurant ; le menu|the set menu|📋 ; du poisson|fish|🐟 ; de la viande|meat|🥩 ; des légumes|vegetables|🥕 ; un dessert|a dessert|🍰 ; une glace|an ice cream|🍨 ; un verre|a glass|🥛 ; l’addition|the bill|🧾 ; délicieux|delicious|😋
C:Vous avez [choisi] ?|Have you chosen?
P:Je vais prendre le [poisson].|I’ll have the fish.
L:Une table pour [cinq] personnes.|A table for five people.
Z:Je ne mange pas de [viande].|I don’t eat meat.
N:Une [glace] au chocolat, s’il vous plaît !|A chocolate ice cream, please!
G:C’est [délicieux] !|It’s delicious!
I:[Encore] de l’eau, s’il vous plaît.|More water, please.
K:L’[addition], s’il vous plaît.|The bill, please.
R:Les [légumes] sont frais.|The vegetables are fresh.
C:Bon [appétit] !|Enjoy your meal!
> C:Vous avez choisi ?|Oui, le poisson pour moi.
> K:On demande l’addition ?|Oui, je suis prêt.
## story|Le bateau de midi
I|Vite, Malik ! Le bateau part à midi.|Quick, Malik! The boat leaves at noon.
K|Attends, je cherche mes chaussures bleues.|Wait, I’m looking for my blue shoes.
I|Elles sont sous le lit. Il est onze heures et demie !|They are under the bed. It’s half past eleven!
?|À quelle heure part le bateau ?|à midi|à onze heures|ce soir
K|Voilà. Et mon parapluie ?|There. And my umbrella?
I|Un parapluie ? Il fait trente degrés !|An umbrella? It’s thirty degrees!
T|Bonjour ! Vous allez aussi à la plage ?|Hello! Are you going to the beach too?
I|Oui, mais Malik est très lent.|Yes, but Malik is very slow.
?|Quel temps fait-il ?|il fait très chaud|il pleut|il neige
T|Pas de problème. Regardez le bateau.|No problem. Look at the boat.
M|Bonjour. Je suis le capitaine. On part après ma sieste.|Hello. I am the captain. We leave after my nap.
K|Alors, je vais chercher mon parapluie !|So, I’m going to get my umbrella!
?|Pourquoi le bateau ne part-il pas ?|le capitaine fait la sieste|il y a du vent|Malik est malade
## story2|Une glace pour Nino
N|Maman, j’ai mal au ventre.|Mum, my stomach hurts.
L|Montre-moi. Tu as mal ici ?|Show me. Does it hurt here?
N|Oui… Je ne vais pas aller à l’école.|Yes… I’m not going to go to school.
?|Où Nino a-t-il mal ?|au ventre|à la tête|au pied
L|D’accord. Reste au lit. Pas de glace aujourd’hui.|All right. Stay in bed. No ice cream today.
N|Pas de glace ? Pourquoi ?|No ice cream? Why?
P|Parce que les malades ne mangent pas de glace.|Because sick people don’t eat ice cream.
N|Oh ! Je n’ai plus mal !|Oh! It doesn’t hurt any more!
Z|Quelle surprise…|What a surprise…
?|Pourquoi Nino n’a-t-il plus mal ?|il veut une glace|il a dormi|il a pris un médicament
L|Très bien. Alors, tu vas à l’école !|Very good. So, you are going to school!
N|Et la glace ?|And the ice cream?
L|Ce soir, après les devoirs.|This evening, after homework.
?|Quand Nino va-t-il manger sa glace ?|ce soir|ce matin|jamais
## radio|Radio Soleil
M|Bonjour Marseille ! Voici la météo.|Hello Marseille! Here is the weather.
M|Ce matin, il fait beau, mais il y a du vent.|This morning the weather is nice, but it’s windy.
?|Quel temps fait-il ce matin ?|beau, avec du vent|froid, avec de la neige|il pleut
M|Cet après-midi, il va pleuvoir. Prenez un parapluie !|This afternoon it’s going to rain. Take an umbrella!
?|Que faut-il prendre ?|un parapluie|un chapeau|un bateau
M|Ce soir, Théo chante sur la plage à neuf heures.|This evening, Théo is singing on the beach at nine.
M|C’est gratuit, et il y a des glaces !|It’s free, and there is ice cream!
?|Où chante Théo ?|sur la plage|au restaurant|à la gare`,
`# nice|Nice|A1|Hotels, buses and shopping
@ À l’hôtel|Check in to a hotel
? **J’ai une réservation au nom de…** I have a booking under the name of…|A room {**pour** deux nuits}, {**avec** vue}, {**sans** petit déjeuner}.
= une clé|a key|🔑 ; un lit|a bed|🛏️ ; une nuit|a night|🌙 ; une réservation|a booking ; un étage|a floor ; un ascenseur|a lift|🛗 ; une serviette|a towel ; une salle de bains|a bathroom|🛁 ; le nom|the name ; propre|clean|✨
I:J’ai une [réservation] pour deux nuits.|I have a booking for two nights.
H:À quel [nom], s’il vous plaît ?|Under what name, please?
H:Votre chambre est au troisième [étage].|Your room is on the third floor.
P:L’[ascenseur] ne marche pas.|The lift doesn’t work.
L:Il manque une [serviette].|There is a towel missing.
Z:Mon [lit] est énorme !|My bed is enormous!
K:Le petit déjeuner est [compris] ?|Is breakfast included?
I:La chambre est très [propre].|The room is very clean.
R:Vous avez une chambre avec [vue] ?|Do you have a room with a view?
H:Voici votre [clé]. Bon séjour !|Here is your key. Enjoy your stay!
> H:C’est à quel nom ?|Au nom de Martin.
> K:Le petit déjeuner est compris ?|Oui, de sept à dix heures.
@ En bus ou à pied|Get around town
? {**En** bus}, {en train}, {en voiture}, but {**à** pied} and {à vélo}.|**Il faut** + verb means you have to: {Il faut prendre le bus}.
= un bus|a bus|🚌 ; un vélo|a bicycle|🚲 ; une voiture|a car|🚗 ; un métro|an underground train|🚇 ; un arrêt|a stop|🚏 ; à pied|on foot|🚶 ; un billet|a ticket|🎫 ; prochain|next ; lent|slow|🐢 ; rapide|fast|⚡
K:Je vais au travail à [vélo].|I go to work by bike.
L:Il faut [prendre] le bus numéro cinq.|You have to take bus number five.
N:On descend au [prochain] arrêt.|We get off at the next stop.
P:La voiture est en [panne].|The car has broken down.
I:Je [marche] beaucoup.|I walk a lot.
R:Le bus est en [retard].|The bus is late.
G:Où est l’[arrêt] de bus ?|Where is the bus stop?
T:Le train est plus [rapide].|The train is faster.
Z:On y va à [pied] ?|Shall we walk there?
H:Vous avez votre [billet] ?|Do you have your ticket?
> G:Où est l’arrêt de bus ?|En face de la banque.
> Z:On y va à pied ?|Non, c’est trop loin.
@ Combien ?|Shop and count
? 70 is {soixante-dix}, 80 {quatre-vingts}, 90 {quatre-vingt-dix}.|{**Ce** pull}, {**cette** robe}, {**ces** chaussures}: this and these.
= dix|ten|🔟 ; vingt|twenty ; cinquante|fifty ; cent|a hundred|💯 ; une taille|a size ; un magasin|a shop|🏬 ; ouvert|open ; fermé|closed ; bon marché|cheap ; essayer|to try, to try on
C:Je peux [essayer] cette veste ?|Can I try on this jacket?
H:Quelle est votre [taille] ?|What is your size?
I:C’est trop [grand] pour moi.|It’s too big for me.
R:Le magasin est [fermé] le dimanche.|The shop is closed on Sundays.
P:Ça coûte [cinquante] euros.|It costs fifty euros.
Z:Je préfère [cette] robe.|I prefer this dress.
L:Vous l’avez en [vert] ?|Do you have it in green?
K:Je [paie] par carte.|I’m paying by card.
N:J’ai seulement [dix] euros.|I only have ten euros.
G:C’est un bon [prix].|It’s a good price.
> H:Quelle est votre taille ?|Je fais du quarante.
> C:Je peux essayer ?|Bien sûr, la cabine est là.
@ À la maison|Talk about your home
? **Il y a** means there is or there are: {il y a un salon}, {il y a deux chambres}.|In the negative: {il n’y a **pas de** jardin}.
= un salon|a living room|🛋️ ; une chaise|a chair|🪑 ; un frigo|a fridge ; une lampe|a lamp|💡 ; un miroir|a mirror|🪞 ; une plante|a plant|🪴 ; un mur|a wall|🧱 ; ranger|to tidy up ; nettoyer|to clean|🧹 ; sale|dirty
L:Nino, [range] ta chambre !|Nino, tidy your room!
R:Il y a une [plante] dans le salon.|There is a plant in the living room.
K:Il n’y a pas de [chaises].|There are no chairs.
C:Le [frigo] est vide.|The fridge is empty.
P:Je [nettoie] la cuisine.|I am cleaning the kitchen.
Z:Le miroir est contre le [mur].|The mirror is against the wall.
I:Allume la [lampe], s’il te plaît.|Turn on the lamp, please.
G:La table est très [sale].|The table is very dirty.
T:J’[habite] au premier étage.|I live on the first floor.
M:Le canapé est à [moi].|The sofa is mine.
> L:Ta chambre est sale !|Je vais la ranger.
> C:Il y a du lait dans le frigo ?|Non, il est vide.
@ Ma semaine|Describe a week
? **Le lundi** means every Monday. **Lundi** alone means this Monday.|How often: {toujours}, {souvent}, {parfois}, {jamais}. {Je ne travaille **jamais** le dimanche}.
= lundi|Monday ; mercredi|Wednesday ; vendredi|Friday ; dimanche|Sunday ; souvent|often ; parfois|sometimes ; jamais|never ; une réunion|a meeting|👥 ; une course|an errand ; tard|late
P:Le [lundi], je commence à huit heures.|On Mondays, I start at eight o’clock.
K:Je sors [souvent] le vendredi.|I often go out on Fridays.
G:Je ne dors [jamais] le matin.|I never sleep in the mornings.
L:J’ai une [réunion] mercredi.|I have a meeting on Wednesday.
R:[Parfois], je fais les courses avec Malik.|Sometimes, I do the shopping with Malik.
Z:Le dimanche, on se lève [tard].|On Sundays, we get up late.
H:Les cours [finissent] à cinq heures.|Classes finish at five o’clock.
C:Je suis [libre] jeudi soir.|I am free on Thursday evening.
T:Tu fais quoi ce [week-end] ?|What are you doing this weekend?
N:Le mercredi, j’ai [foot].|On Wednesdays, I have football.
> C:Tu es libre jeudi ?|Non, mais vendredi, oui.
> P:Tu travailles le dimanche ?|Non, jamais.
@ Au téléphone|Make a phone call
? To start: {**Allô ?**} To introduce yourself: {**C’est** Inès}, or {**Inès à l’appareil**}.|To hold: **Ne quittez pas.** To end: {**À plus tard !**}
= un message|a message|💬 ; un numéro|a number|🔢 ; appeler|to call|📞 ; écouter|to listen|👂 ; répéter|to repeat|🔁 ; un problème|a problem|⚠️ ; occupé|busy ; bientôt|soon ; quelqu’un|someone ; attendre|to wait|⏳
I:Allô, c’est Inès à l’[appareil].|Hello, this is Inès speaking.
H:Ne [quittez] pas, s’il vous plaît.|Please hold.
K:Je peux [laisser] un message ?|Can I leave a message?
L:Je suis [occupée], je te rappelle.|I am busy, I’ll call you back.
R:Parle plus [fort], je n’entends rien !|Speak louder, I can’t hear anything!
P:Quel est votre [numéro] ?|What is your number?
Z:Papa, le téléphone [sonne] !|Dad, the phone is ringing!
G:Vous pouvez [répéter] ?|Can you repeat?
C:Je t’[appelle] demain matin.|I’ll call you tomorrow morning.
T:À [bientôt] !|See you soon!
> H:Elle n’est pas là.|Je peux laisser un message ?
> P:Quel est votre numéro ?|C’est le zéro six, douze…
## story|La chambre douze
H|Bonsoir, madame. Vous avez une réservation ?|Good evening, madam. Do you have a booking?
R|Oui, au nom de Rose. Une chambre calme, s’il vous plaît.|Yes, under the name Rose. A quiet room, please.
H|La chambre douze est très calme. Voici la clé.|Room twelve is very quiet. Here is the key.
?|Que veut Mamie Rose ?|une chambre calme|un grand jardin|un taxi
R|L’ascenseur est où ?|Where is the lift?
H|Il est en panne, désolé. Mais c’est au premier étage.|It’s out of order, sorry. But it’s on the first floor.
T|Bonsoir ! Moi, je suis dans la chambre onze. Je joue de la guitare.|Good evening! I’m in room eleven. I play the guitar.
R|Toute la nuit ?|All night?
T|Non, non. Seulement jusqu’à trois heures.|No, no. Only until three o’clock.
?|Où est la chambre de Théo ?|à côté, au numéro onze|au troisième étage|dans le jardin
R|Monsieur, je voudrais une autre chambre.|Sir, I would like another room.
H|Bien sûr. La vingt est libre. Il y a seulement un petit chat.|Of course. Room twenty is free. There is just a small cat.
M|Bonsoir. Je ronfle un peu.|Good evening. I snore a little.
?|Qui est dans la chambre vingt ?|Moustache|Théo|personne
## story2|Le bus numéro cinq
K|Pardon, c’est bien le bus numéro cinq ?|Excuse me, is this bus number five?
C|Oui, il va au centre. Il arrive dans deux minutes.|Yes, it goes to the centre. It’s coming in two minutes.
K|Super. J’ai un entretien à neuf heures.|Great. I have an interview at nine.
?|Où va le bus ?|au centre|à la plage|à l’aéroport
C|Il est neuf heures moins dix. Vous avez un billet ?|It’s ten to nine. Do you have a ticket?
K|Oh non ! Mon portefeuille est à la maison.|Oh no! My wallet is at home.
C|Pas de problème, j’ai deux billets.|No problem, I have two tickets.
K|Merci ! Vous êtes très gentille. Vous travaillez où ?|Thank you! You are very kind. Where do you work?
C|Au restaurant Le Port. Je cherche un serveur.|At the restaurant Le Port. I’m looking for a waiter.
?|Qu’est-ce que Malik a oublié ?|son portefeuille|son téléphone|sa clé
K|Le Port ? Mais… mon entretien est là !|Le Port? But… my interview is there!
C|Alors, venez. On fait l’entretien dans le bus !|Then come on. We’ll do the interview on the bus!
?|Pourquoi est-ce une bonne surprise ?|Amara est la patronne|le bus est gratuit|Malik est en avance
## radio|Radio Azur
M|Bonjour Nice ! Aujourd’hui, le métro est fermé.|Hello Nice! Today, the metro is closed.
?|Qu’est-ce qui est fermé ?|le métro|la plage|le musée
M|Il faut prendre le bus ou marcher.|You have to take the bus or walk.
M|Les magasins ouvrent à dix heures !|The shops open at ten!
?|À quelle heure ouvrent les magasins ?|à dix heures|à midi|à cinq heures
M|Attention, quelqu’un a perdu une valise rouge à la gare.|Attention, someone has lost a red suitcase at the station.
M|Dans la valise, il y a trois chapeaux et un poisson. Ah… c’est ma valise !|In the suitcase, there are three hats and a fish. Ah… it’s my suitcase!
?|À qui est la valise ?|à Moustache|à Gaston|à une touriste`,
`# bordeaux|Bordeaux|A2|Say what happened
@ Hier soir|Talk about yesterday
? The passé composé: **avoir** + past participle. {J’ai mangé}, {tu as fini}, {il a vendu}.|Irregular ones to know: {fait}, {vu}, {pris}, {bu}, {lu}, {mis}, {eu}, {été}.
= hier|yesterday ; un repas|a meal|🍽️ ; une fête|a party|🎉 ; un cadeau|a present|🎁 ; une photo|a photo|📷 ; oublier|to forget ; perdre|to lose ; trouver|to find|🔍 ; déjà|already ; pas encore|not yet
I:Hier, j’ai [mangé] avec mes parents.|Yesterday, I ate with my parents.
K:Tu as [vu] ce film ?|Have you seen this film?
P:J’ai [oublié] mon parapluie.|I forgot my umbrella.
Z:Nous avons [fait] un gâteau.|We made a cake.
T:J’ai [perdu] ma guitare !|I have lost my guitar!
L:Vous avez [pris] le train ?|Did you take the train?
N:J’ai [reçu] un beau cadeau.|I got a lovely present.
G:Je n’ai pas [dormi] cette nuit.|I didn’t sleep last night.
R:Ils ont déjà [fini].|They have already finished.
H:Avez-vous [lu] ce livre ?|Have you read this book?
> K:Tu as vu ce film ?|Oui, je l’ai adoré.
> L:Qu’est-ce que tu as fait hier ?|J’ai travaillé.
@ Je suis allé…|Tell a trip
? About fifteen verbs take **être**: {aller}, {venir}, {partir}, {arriver}, {entrer}, {sortir}, {monter}, {descendre}, {rester}, {tomber}, {naître}, mourir…|Then the participle agrees: {il est parti}, {elle est partie}, {ils sont partis}.
= arriver|to arrive|🛬 ; tomber|to fall ; monter|to go up|🧗 ; descendre|to go down ; rentrer|to go home|🏠 ; naître|to be born|👶 ; un pays|a country|🌍 ; la frontière|the border ; un souvenir|a souvenir, a memory ; à l’étranger|abroad|✈️
I:Je suis [allée] en Espagne.|I went to Spain.
K:Le train est [arrivé] en retard.|The train arrived late.
Z:Nino est [tombé] du vélo.|Nino fell off his bike.
R:Je suis [née] à Dakar.|I was born in Dakar.
L:Ils sont [partis] sans nous.|They left without us.
P:Nous sommes [restés] trois jours.|We stayed for three days.
T:Elle est [rentrée] à minuit.|She came home at midnight.
H:Vous êtes [venus] en voiture ?|Did you come by car?
C:Ma sœur est [devenue] médecin.|My sister became a doctor.
M:Je suis [monté] dans l’arbre.|I climbed up the tree.
> H:Tu es parti quand ?|Je suis parti lundi.
> R:Où es-tu né ?|Je suis né à Lyon.
@ Rien, jamais, personne|Say no in many ways
? Wrap the verb: ne … **jamais** never, ne … **rien** nothing, ne … **personne** nobody, ne … **plus** no longer.|In the past, rien and jamais go before the participle: {je n’ai **rien** vu}. Personne goes after: {je n’ai vu **personne**}.
= rien|nothing ; personne|nobody ; plus|no longer ; quelque chose|something ; tout le monde|everybody|👥 ; toujours|always, still ; vide|empty ; plein|full ; un voisin|a neighbour|🏘️ ; un bruit|a noise|🔊
G:Je ne mange [jamais] le soir.|I never eat in the evening.
Z:Il n’y a [rien] dans le frigo.|There is nothing in the fridge.
R:Je n’entends [plus] très bien.|I no longer hear very well.
K:Je ne connais [personne] ici.|I don’t know anybody here.
I:Je n’ai rien [compris].|I didn’t understand anything.
P:[Personne] n’a téléphoné.|Nobody called.
L:Tu n’as [pas] encore mangé ?|Haven’t you eaten yet?
T:Il ne pleut [plus].|It isn’t raining any more.
C:Tout le [monde] est là.|Everybody is here.
M:Je n’ai [rien] fait !|I didn’t do anything!
> C:Tu veux quelque chose ?|Non merci, je ne veux rien.
> R:Tu connais quelqu’un ici ?|Non, je ne connais personne.
@ Je le prends|Replace words
? **Le, la, les** replace a person or thing and go before the verb: {Tu vois le chat ?} – {Oui, je **le** vois}.|With two verbs, just before the second: {je vais **le** prendre}.
= un journal|a newspaper|📰 ; une lettre|a letter|✉️ ; une boîte|a box|📦 ; une histoire|a story|📖 ; aider|to help|🤝 ; inviter|to invite ; connaître|to know (someone, a place) ; chercher|to look for ; garder|to keep ; jeter|to throw away|🗑️
H:Ce livre ? Je [le] connais bien.|This book? I know it well.
L:Les enfants ? Je [les] cherche.|The children? I am looking for them.
I:Ta sœur ? Je [l’]invite aussi.|Your sister? I’m inviting her too.
K:Je vais [la] garder.|I am going to keep it.
R:Tu peux m’[aider] ?|Can you help me?
Z:Je ne [les] aime pas.|I don’t like them.
P:Le journal ? Je l’ai [jeté].|The newspaper? I threw it away.
G:Nous [vous] attendons.|We are waiting for you.
C:Tu la [connais] ?|Do you know her?
T:Je [t’]écoute.|I’m listening to you.
> P:Tu as le journal ?|Oui, je le lis.
> R:Tu peux m’aider ?|Bien sûr, je t’aide.
@ Plus ou moins|Compare things
? **plus … que** more than, **moins … que** less than, **aussi … que** as … as.|Good becomes **meilleur**, well becomes **mieux**: {ce pain est meilleur}, {tu chantes mieux}.
= meilleur|better (adjective) ; pire|worse ; mieux|better (adverb) ; pareil|the same ; léger|light|🪶 ; lourd|heavy|🏋️ ; calme|quiet, calm|🧘 ; bruyant|noisy ; moderne|modern ; ancien|old, former|🏛️
K:Bordeaux est [plus] calme que Paris.|Bordeaux is quieter than Paris.
G:Mon pain est [meilleur] que son pain.|My bread is better than his bread.
Z:Je suis [aussi] grande que toi.|I am as tall as you.
P:Cet hôtel est [moins] cher.|This hotel is less expensive.
T:Elle chante [mieux] que moi.|She sings better than me.
N:Ma valise est plus [lourde].|My suitcase is heavier.
H:C’est la ville la plus [ancienne].|It’s the oldest city.
C:C’est le [meilleur] restaurant.|It’s the best restaurant.
I:Le quartier est trop [bruyant].|The neighbourhood is too noisy.
L:C’est [pire] qu’hier.|It’s worse than yesterday.
> P:Quel hôtel tu préfères ?|Le deuxième, il est plus calme.
> G:Comment est mon pain ?|C’est le meilleur !
@ Quelle journée !|Tell a whole day
? Put events in order: **d’abord** first, **ensuite** or **puis** then, **après** after, **enfin** finally.|**Il y a** also means ago: {il y a deux jours}, two days ago.
= d’abord|first ; ensuite|then ; enfin|finally ; soudain|suddenly ; une surprise|a surprise|😮 ; un accident|an accident|💥 ; la police|the police|🚓 ; tranquille|quiet, peaceful ; se dépêcher|to hurry ; raconter|to tell (a story)
L:[D’abord], j’ai pris un café.|First, I had a coffee.
K:[Ensuite], je suis allé au marché.|Then I went to the market.
P:J’ai raté le bus, [alors] j’ai marché.|I missed the bus, so I walked.
Z:[Enfin], nous sommes arrivés !|Finally, we arrived!
R:Je l’ai vu il y a deux [jours].|I saw him two days ago.
T:[Soudain], j’ai entendu un bruit.|Suddenly, I heard a noise.
H:Racontez-moi votre [journée].|Tell me about your day.
G:J’ai [passé] une bonne soirée.|I had a good evening.
N:On s’est bien [amusés].|We had a lot of fun.
C:Il a [plu] toute la journée.|It rained all day.
> H:Et ensuite ?|Ensuite, je suis rentré.
> G:Tu as passé une bonne soirée ?|Oui, on s’est bien amusés.
## story|La guitare perdue
T|Amara ! J’ai perdu ma guitare !|Amara! I’ve lost my guitar!
C|Calme-toi. Où est-ce que tu es allé hier ?|Calm down. Where did you go yesterday?
T|D’abord, j’ai joué au marché. Ensuite, j’ai pris le bus.|First, I played at the market. Then I took the bus.
?|Où Théo a-t-il joué ?|au marché|dans le bus|au restaurant
C|Et après ?|And after that?
T|Après, je suis venu ici et j’ai mangé une soupe.|After that, I came here and I had soup.
C|Tu n’as rien laissé dans le bus ?|You didn’t leave anything on the bus?
T|Non, rien. J’ai demandé au chauffeur.|No, nothing. I asked the driver.
?|Qu’a-t-il fait au restaurant ?|il a mangé une soupe|il a dormi|il a perdu son sac
C|Attends… Tu entends cette musique ?|Wait… Do you hear that music?
T|Oui, c’est ma guitare ! Dans la cuisine !|Yes, it’s my guitar! In the kitchen!
M|J’ai trouvé un instrument. J’ai beaucoup de talent, non ?|I found an instrument. I have a lot of talent, don’t I?
T|Euh… Tu joues mieux du silence.|Um… You play silence better.
?|Où est la guitare ?|dans la cuisine|dans le bus|au marché
## story2|Le voyage de Mamie Rose
R|En mille neuf cent soixante-dix, je suis partie de Dakar.|In nineteen seventy, I left Dakar.
K|Tu es venue seule, Mamie ?|Did you come alone, Grandma?
R|Oui. J’ai pris le bateau. Je suis arrivée à Bordeaux un matin d’hiver.|Yes. I took the boat. I arrived in Bordeaux one winter morning.
?|Comment Rose est-elle arrivée ?|en bateau|en avion|en train
K|Tu connaissais quelqu’un ?|Did you know anyone?
R|Personne. J’ai cherché une chambre toute la journée.|Nobody. I looked for a room all day.
R|Et puis, un boulanger m’a donné du pain chaud. Je ne l’ai jamais oublié.|And then a baker gave me some warm bread. I have never forgotten him.
K|Il s’appelait comment ?|What was his name?
R|Marcel. C’était le père de Gaston !|Marcel. He was Gaston’s father!
?|Qu’a fait le boulanger ?|il a donné du pain à Rose|il a trouvé un bateau|il a vendu sa maison
G|C’est vrai ? Mon père a raconté cette histoire cent fois !|Really? My father told that story a hundred times!
R|Alors, ce soir, c’est moi qui fais le dîner.|So this evening, I’m the one making dinner.
?|Qui était Marcel ?|le père de Gaston|le frère de Rose|un marin
## radio|Radio Garonne
M|Hier soir, il y a eu une grande fête au bord de la rivière.|Last night there was a big party by the river.
M|Trois mille personnes sont venues.|Three thousand people came.
?|Combien de personnes sont venues ?|trois mille|trois cents|treize
M|À dix heures, il a plu, mais personne n’est parti.|At ten o’clock it rained, but nobody left.
?|Qu’ont fait les gens sous la pluie ?|ils sont restés|ils sont partis|ils ont dormi
M|Quelqu’un a trouvé un gâteau énorme et l’a mangé tout seul.|Someone found an enormous cake and ate it all alone.
M|La police cherche un petit chat avec un chapeau. Je n’ai rien vu !|The police are looking for a small cat with a hat. I didn’t see anything!
?|Que cherche la police ?|un chat avec un chapeau|un gâteau|un bateau`,
`# toulouse|Toulouse|A2|Memories, health and errands
@ Quand j’étais petit|Talk about childhood
? The imparfait describes how things used to be. Take the nous form, drop -ons and add **-ais, -ais, -ait, -ions, -iez, -aient**: {nous jouons}, {je jouais}.|Only être is irregular: {j’étais}.
= l’enfance|childhood|🧒 ; un jouet|a toy|🧸 ; un village|a village|🏡 ; un arbre|a tree|🌳 ; la campagne|the countryside|🌾 ; un poisson|a fish|🐟 ; autrefois|in the past ; tous les jours|every day ; grandir|to grow up ; heureux|happy|😊
R:Quand j’[étais] petite, je vivais à la campagne.|When I was little, I lived in the countryside.
G:Mon père [faisait] du pain tous les jours.|My father used to make bread every day.
K:Nous [jouions] dans la rue.|We used to play in the street.
L:J’[avais] peur du noir.|I used to be afraid of the dark.
P:Il y [avait] un grand arbre.|There was a big tree.
T:Je [chantais] déjà à cinq ans.|I was already singing at five.
C:Ma mère [cuisinait] très bien.|My mother used to cook very well.
H:Les élèves [écrivaient] à la main.|Pupils used to write by hand.
I:On [allait] à la mer chaque été.|We used to go to the sea every summer.
M:J’étais un chat très [heureux].|I was a very happy cat.
> K:Tu habitais où, petit ?|J’habitais dans un village.
> L:Tu avais peur du noir ?|Oui, je dormais avec une lampe.
@ Chez le médecin|See a doctor
? Advice: **il faut** + verb, **vous devez** + verb, or the command form: {Buvez de l’eau !}|Since: **depuis** with the present. {J’ai mal depuis trois jours}.
= la fièvre|a fever|🤒 ; un rhume|a cold|🤧 ; la gorge|the throat ; une ordonnance|a prescription|📝 ; la santé|health|❤️ ; se reposer|to rest|🛌 ; tousser|to cough ; grave|serious ; une fois|once ; guérir|to recover
L:Vous toussez [depuis] quand ?|How long have you been coughing?
P:J’ai de la [fièvre] depuis hier.|I’ve had a fever since yesterday.
L:Il faut vous [reposer].|You need to rest.
L:Prenez ce sirop trois [fois] par jour.|Take this syrup three times a day.
G:Ce n’est pas [grave], docteur ?|It’s not serious, doctor?
R:J’ai mal à la [gorge].|I have a sore throat.
L:Vous [devez] boire beaucoup d’eau.|You must drink a lot of water.
Z:Je suis [allergique] aux chats.|I am allergic to cats.
K:Je me [sens] mieux aujourd’hui.|I feel better today.
L:Voici votre [ordonnance].|Here is your prescription.
> L:Depuis quand avez-vous mal ?|Depuis trois jours.
> G:C’est grave ?|Non, c’est un petit rhume.
@ Des démarches|Run errands
? {**Avoir besoin de**}: {j’ai besoin **d’**un timbre}. **Pouvoir** for requests: est-ce que je peux… ?|Politer: {**Je voudrais** ouvrir un compte}.
= une banque|a bank|🏦 ; un compte|an account ; la poste|the post office|🏤 ; un timbre|a stamp ; un colis|a parcel|📦 ; un formulaire|a form|📄 ; signer|to sign|✍️ ; envoyer|to send|📤 ; une adresse|an address ; faire la queue|to queue
K:Je voudrais [ouvrir] un compte.|I would like to open an account.
H:Il faut remplir ce [formulaire].|You need to fill in this form.
R:J’ai besoin de [timbres].|I need some stamps.
P:Je dois [envoyer] ce colis.|I have to send this parcel.
H:[Signez] ici, s’il vous plaît.|Sign here, please.
I:Quelle est votre [adresse] ?|What is your address?
G:On fait la [queue] depuis une heure !|We’ve been queuing for an hour!
C:La poste [ferme] à midi.|The post office closes at noon.
L:Vous avez une pièce d’[identité] ?|Do you have some ID?
T:J’ai [reçu] une lettre bizarre.|I got a strange letter.
> H:Vous avez une pièce d’identité ?|Oui, voici mon passeport.
> R:Je voudrais envoyer un colis.|Remplissez ce formulaire.
@ J’en veux !|Say how much
? **En** replaces de + something: {Tu veux du café ?} – {Oui, j’**en** veux}.|With a number, keep the number: {J’en ai deux}. **Y** replaces a place: {J’**y** vais}.
= un kilo|a kilo|⚖️ ; une bouteille|a bottle|🍾 ; un morceau|a piece ; une tranche|a slice ; une douzaine|a dozen|🥚 ; assez|enough ; trop|too much ; un peu|a little ; la moitié|half ; une recette|a recipe|📖
C:Il me faut un [kilo] de farine.|I need a kilo of flour.
Z:Il en [reste] deux.|There are two left.
P:Tu [en] veux encore ?|Do you want some more?
N:Oui, j’en veux [trois] !|Yes, I want three!
L:Tu manges [trop] de sucre.|You eat too much sugar.
G:Une [douzaine] d’œufs, s’il vous plaît.|A dozen eggs, please.
R:J’ai mis un [peu] de sel.|I put in a little salt.
K:La gare ? J’[y] vais aussi.|The station? I’m going there too.
C:Coupez-le en petits [morceaux].|Cut it into small pieces.
I:Il n’y a pas [assez] de chaises.|There aren’t enough chairs.
> P:Tu veux du gâteau ?|Oui, j’en veux bien.
> G:Il vous en faut combien ?|Une douzaine.
@ Pendant que…|Two things at once
? Imparfait for the background, passé composé for the event: {Je **dormais** quand le téléphone **a sonné**}.|**Pendant que** means while.
= pendant|during, for ; tout à coup|all of a sudden ; la lumière|the light|💡 ; s’arrêter|to stop|🛑 ; crier|to shout|📢 ; rire|to laugh|😂 ; pleurer|to cry|😭 ; un voleur|a thief|🦹 ; courir après|to run after ; heureusement|luckily
K:Je [dormais] quand tu as appelé.|I was sleeping when you called.
L:Il [pleuvait], alors nous sommes rentrés.|It was raining, so we went home.
P:Je lisais [pendant] que tu cuisinais.|I was reading while you were cooking.
R:Quand je suis arrivée, il était [tard].|When I arrived, it was late.
T:Je jouais, et tout à [coup], une corde a cassé.|I was playing, and all of a sudden a string broke.
G:Le voleur [courait] très vite.|The thief was running very fast.
I:Qu’est-ce que tu [faisais] hier soir ?|What were you doing last night?
Z:Nino a [pleuré] parce qu’il avait mal.|Nino cried because he was in pain.
H:Tout le monde [riait].|Everybody was laughing.
C:[Heureusement], rien n’a brûlé.|Luckily, nothing burned.
> I:Qu’est-ce que tu faisais ?|Je prenais une douche.
> H:Pourquoi as-tu ri ?|Parce que c’était drôle.
@ Mes amis|Describe friendships
? Some verbs describe what two people do to each other: {on **se** connaît}, {ils **se** parlent}, {nous **nous** voyons}.|In the past they take être: {on s’**est** rencontrés}.
= se rencontrer|to meet ; s’entendre bien|to get along ; se disputer|to argue ; un secret|a secret|🤫 ; la confiance|trust ; honnête|honest ; timide|shy|😳 ; bavard|talkative|🗨️ ; paresseux|lazy|🦥 ; manquer|to be missed, to miss
I:On s’est [rencontrés] dans un train.|We met on a train.
K:Nous nous [entendons] très bien.|We get along very well.
Z:Ils se [disputent] tout le temps.|They argue all the time.
R:Tu me [manques] beaucoup.|I miss you a lot.
L:Elle est timide mais très [honnête].|She is shy but very honest.
P:Gaston est vraiment [bavard].|Gaston is really talkative.
T:Je te fais [confiance].|I trust you.
C:On se [voit] chaque semaine.|We see each other every week.
H:C’est mon [meilleur] ami.|He is my best friend.
M:Je ne suis pas [paresseux], je réfléchis.|I’m not lazy, I’m thinking.
> C:Vous vous connaissez depuis longtemps ?|Depuis dix ans.
> R:Tu me manques.|Toi aussi, tu me manques.
## story|Le boulanger ne chante plus
K|Bonjour Gaston. Tu ne chantes pas ce matin ?|Hello Gaston. You’re not singing this morning?
G|Non. J’ai mal à la gorge depuis deux jours.|No. I’ve had a sore throat for two days.
K|Il faut voir un médecin !|You need to see a doctor!
G|Un médecin ? Quand j’étais jeune, on buvait du lait chaud, et c’était tout.|A doctor? When I was young, we drank hot milk, and that was it.
?|Quel est le problème de Gaston ?|il a mal à la gorge|il a perdu sa clé|il est amoureux
L|Bonjour ! Une baguette, s’il… Oh, Gaston, votre voix !|Hello! A baguette, pl… Oh, Gaston, your voice!
G|Ce n’est rien, docteur.|It’s nothing, doctor.
L|Ouvrez la bouche. Hmm. Vous devez vous reposer trois jours.|Open your mouth. Hmm. You must rest for three days.
G|Trois jours ? Et mon pain ?|Three days? And my bread?
?|Que doit faire Gaston ?|se reposer|faire du pain|partir en voyage
R|Je m’en occupe. Ma mère était boulangère.|I’ll take care of it. My mother was a baker.
K|Mamie ! Tu ne me l’as jamais dit !|Grandma! You never told me!
R|Tu ne me l’as jamais demandé.|You never asked me.
?|Qui va faire le pain ?|Mamie Rose|Lucie|Malik
## story2|Le voleur de la rue Pasteur
H|Racontez-moi tout. Qu’est-ce que vous avez vu ?|Tell me everything. What did you see?
Z|Il était huit heures. Il faisait nuit. Je regardais par la fenêtre.|It was eight o’clock. It was dark. I was looking out of the window.
H|Et tout à coup ?|And all of a sudden?
Z|Une ombre a sauté dans le jardin. Elle portait un sac.|A shadow jumped into the garden. It was carrying a bag.
?|Que faisait Zoé ?|elle regardait par la fenêtre|elle dormait|elle portait un sac
N|Moi, j’ai crié, et l’ombre a couru !|I shouted, and the shadow ran!
H|Elle était grande ?|Was it tall?
Z|Non, assez petite. Avec des oreilles.|No, quite small. With ears.
P|Il manque seulement le poulet du dîner.|Only the chicken for dinner is missing.
?|Qu’est-ce qui manque ?|le poulet|la télévision|un sac
M|Bonsoir. Je passais par là. Quelqu’un a dit poulet ?|Good evening. I was just passing. Did someone say chicken?
H|Moustache, pourquoi as-tu une plume sur ton chapeau ?|Moustache, why do you have a feather on your hat?
M|C’est… la mode de Paris.|It’s… the Paris fashion.
?|Qu’y a-t-il sur le chapeau ?|une plume|un poisson|une fleur
## radio|Radio Rose
R|Bonsoir. Ce soir, je parle de mon enfance.|Good evening. Tonight, I am talking about my childhood.
R|Nous étions neuf à la maison, et nous n’avions pas la télévision.|There were nine of us at home, and we didn’t have a television.
?|Combien étaient-ils à la maison ?|neuf|deux|vingt
R|Le soir, ma grand-mère racontait des histoires sous un grand arbre.|In the evening, my grandmother told stories under a big tree.
?|Que faisait la grand-mère ?|elle racontait des histoires|elle regardait la télévision|elle vendait des arbres
R|Un jour, un lion est arrivé. Tout le monde a couru, sauf elle.|One day, a lion came. Everybody ran, except her.
R|Elle a dit : assieds-toi, l’histoire n’est pas finie !|She said: sit down, the story isn’t finished!
?|Qu’a dit la grand-mère au lion ?|assieds-toi|va-t’en|bonjour`,
`# strasbourg|Strasbourg|A2|Plans, homes and holidays
@ Un jour, je serai…|Talk about the future
? The future: the whole verb + **-ai, -as, -a, -ons, -ez, -ont**: {je parlerai}, {tu finiras}.|Irregular starts: être ser-, avoir aur-, aller ir-, faire fer-, venir viendr-, pouvoir pourr-.
= l’avenir|the future|🔮 ; un métier|a trade, a job|🧰 ; devenir|to become ; réussir|to succeed|🏆 ; rêver|to dream|💭 ; gagner|to win, to earn|🥇 ; célèbre|famous|🌟 ; riche|rich|💰 ; l’année prochaine|next year ; peut-être|maybe
Z:Un jour, je [serai] pilote.|One day, I will be a pilot.
K:L’année prochaine, je [finirai] mes études.|Next year, I will finish my studies.
T:Je [ferai] le tour du monde.|I will travel around the world.
L:Vous [aurez] beaucoup de travail.|You will have a lot of work.
I:Nous [irons] au Canada.|We will go to Canada.
N:Je [gagnerai] la Coupe du monde !|I will win the World Cup!
R:Tu [verras], tout ira bien.|You’ll see, everything will be fine.
P:Il [pleuvra] demain.|It will rain tomorrow.
C:J’[ouvrirai] un autre restaurant.|I will open another restaurant.
H:Ils [viendront] peut-être.|Maybe they will come.
> K:Que feras-tu après tes études ?|Je travaillerai à l’étranger.
> R:Tu crois que je réussirai ?|Mais oui, tu réussiras !
@ Un appartement à louer|Look for a flat
? **Qui** stands for the subject, **que** for the object: {l’appartement **qui** est libre}, {l’appartement **que** je visite}.|Que becomes qu’ before a vowel; qui never changes.
= un loyer|rent|💶 ; louer|to rent ; un propriétaire|a landlord, an owner ; une cave|a cellar ; un balcon|a balcony ; lumineux|bright|🌞 ; meublé|furnished|🛋️ ; le chauffage|heating|🔥 ; déménager|to move house|🚚 ; un quartier|a neighbourhood|🏘️
K:Je cherche un appartement [qui] a un balcon.|I’m looking for a flat that has a balcony.
H:Le [loyer] est de sept cents euros.|The rent is seven hundred euros.
I:L’appartement [que] j’ai visité est sombre.|The flat I visited is dark.
C:Il est [meublé] ?|Is it furnished?
P:Le [chauffage] est compris.|Heating is included.
L:On [déménage] le mois prochain.|We are moving next month.
G:C’est un quartier [que] j’aime beaucoup.|It’s a neighbourhood I like a lot.
R:Le salon est grand et [lumineux].|The living room is big and bright.
T:Mon voisin est quelqu’un [qui] dort peu.|My neighbour is someone who sleeps little.
H:Le [propriétaire] habite en bas.|The landlord lives downstairs.
> C:L’appartement est meublé ?|Oui, il y a tout.
> K:Le loyer est de combien ?|Six cents euros par mois.
@ Je voudrais, je pourrais|Be polite
? The conditional: future start + imparfait endings: {je **pourrais**}, {tu **devrais**}, {on **aimerait**}.|Use it for polite requests and for advice: {Tu devrais dormir}.
= un conseil|a piece of advice ; un service|a favour, a service ; accepter|to accept ; refuser|to refuse ; volontiers|gladly ; désolé|sorry|🙇 ; malheureusement|unfortunately ; déranger|to disturb ; plutôt|rather ; un plaisir|a pleasure
I:Est-ce que vous [pourriez] m’aider ?|Could you help me?
L:Tu [devrais] te coucher plus tôt.|You should go to bed earlier.
P:J’[aimerais] réserver une table.|I would like to book a table.
R:Vous [auriez] un stylo ?|Would you have a pen?
K:On [pourrait] aller au cinéma.|We could go to the cinema.
C:Je viendrais [plutôt] vendredi.|I would rather come on Friday.
H:[Malheureusement], je ne peux pas.|Unfortunately, I can’t.
T:Ça te [dirait] de venir ?|Would you like to come?
G:Avec [plaisir] !|With pleasure!
Z:Excusez-moi de vous [déranger].|Sorry to bother you.
> T:Ça te dirait d’aller au concert ?|Volontiers !
> I:Pourriez-vous m’aider ?|Bien sûr, avec plaisir.
@ Les fêtes|Celebrate
? Wishes: **Joyeux Noël**, {**Bonne année**}, {**Bon anniversaire**}. To wish someone: je te **souhaite**…|{**Offrir** quelque chose **à** quelqu’un}: to give someone a present.
= Noël|Christmas|🎄 ; un anniversaire|a birthday|🎂 ; une bougie|a candle|🕯️ ; un sapin|a fir tree|🌲 ; décorer|to decorate|🎀 ; offrir|to give (a present)|🎁 ; fêter|to celebrate|🥳 ; un marché|a market ; souhaiter|to wish ; ensemble|together
N:C’est mon [anniversaire] !|It’s my birthday!
R:Je te [souhaite] une bonne année.|I wish you a happy new year.
L:On [décore] le sapin ce soir.|We’re decorating the tree tonight.
Z:Souffle les [bougies] !|Blow out the candles!
C:Je prépare un repas pour toute la [famille].|I’m preparing a meal for the whole family.
K:Qu’est-ce que tu vas lui [offrir] ?|What are you going to give him?
P:Nous [fêtons] Noël chez Mamie Rose.|We are celebrating Christmas at Mamie Rose’s.
G:Le marché de Noël est [magnifique].|The Christmas market is magnificent.
T:Je chanterai pour la [fête].|I will sing for the party.
M:Mon [cadeau] préféré, c’est la boîte.|My favourite present is the box.
> N:C’est mon anniversaire !|Bon anniversaire, Nino !
> K:Qu’est-ce que tu vas lui offrir ?|Un livre, je pense.
@ Je lui parle|Talk to and about people
? **Lui** means to him or to her, **leur** to them: {je **lui** téléphone}, {je **leur** écris}.|Verbs with à: {parler à}, {dire à}, {donner à}, {demander à}, {répondre à}, {montrer à}.
= montrer|to show ; prêter|to lend ; rendre|to give back ; expliquer|to explain ; promettre|to promise|🤞 ; mentir|to lie|🤥 ; une vérité|a truth ; une nouvelle|a piece of news|🗞️ ; répondre|to answer ; conseiller|to advise
I:Je [lui] ai téléphoné hier.|I called her yesterday.
H:Je [leur] explique la leçon.|I explain the lesson to them.
K:Tu peux me [prêter] ton vélo ?|Can you lend me your bike?
L:Dis-moi la [vérité].|Tell me the truth.
Z:Je te [promets] !|I promise you!
R:Elle ne m’a pas encore [répondu].|She hasn’t answered me yet.
P:Je lui ai [rendu] ses clés.|I gave him back his keys.
T:Tu devrais lui [parler].|You should talk to him.
C:Je leur ai [montré] la recette.|I showed them the recipe.
G:J’ai une bonne [nouvelle] !|I have good news!
> T:Tu as parlé à Inès ?|Oui, je lui ai tout dit.
> K:Tu peux me prêter ton vélo ?|Oui, mais rends-le-moi ce soir.
@ Une dispute, une excuse|Sort out a problem
? **C’est à cause de** something bad, **grâce à** something good: {grâce à toi}, {à cause de la pluie}.|To apologise: {Je suis désolé}, **excuse-moi**, {ce n’était pas **exprès**}.
= en colère|angry|😡 ; s’excuser|to apologise ; une erreur|a mistake|❌ ; casser|to break|💔 ; réparer|to repair|🔧 ; grâce à|thanks to ; à cause de|because of ; pardonner|to forgive ; exprès|on purpose ; pourtant|and yet
L:Pourquoi es-tu en [colère] ?|Why are you angry?
N:Je ne l’ai pas fait [exprès] !|I didn’t do it on purpose!
Z:Il a [cassé] mon ordinateur !|He broke my computer!
P:On peut le [réparer].|We can repair it.
K:Je me suis [trompé].|I was wrong.
I:Nous sommes en retard à [cause] de toi.|We are late because of you.
R:[Grâce] à toi, j’ai retrouvé mon sac.|Thanks to you, I found my bag.
H:C’est une [erreur], pardonnez-moi.|It’s a mistake, forgive me.
T:Je suis vraiment [désolé].|I am really sorry.
C:Ce n’est pas [grave], n’en parlons plus.|Never mind, let’s forget about it.
> N:Je suis désolé.|Ce n’est pas grave.
> I:Tu es en colère ?|Oui, tu as cassé mon téléphone !
## story|L’appartement parfait
K|Bonjour, je viens pour l’appartement qui est au deuxième étage.|Hello, I’m here about the flat on the second floor.
H|Entrez ! Il est petit, mais lumineux.|Come in! It’s small, but bright.
K|Le loyer est de combien ?|How much is the rent?
H|Trois cents euros.|Three hundred euros.
K|C’est tout ? Il y a un problème ?|That’s all? Is there a problem?
?|Pourquoi Malik est-il surpris ?|le loyer est bas|l’appartement est sombre|il n’y a pas de cuisine
H|Non, non. Enfin… il y a un petit bruit, la nuit.|No, no. Well… there is a little noise, at night.
K|Quel genre de bruit ?|What kind of noise?
H|Le voisin du dessus répète. Il est musicien.|The upstairs neighbour rehearses. He is a musician.
T|Malik ! Tu vas habiter ici ? Je te jouerai une chanson chaque soir !|Malik! You’re going to live here? I’ll play you a song every evening!
?|Qui est le voisin ?|Théo|Gaston|Moustache
K|Chaque soir…|Every evening…
H|Je peux vous proposer deux cent cinquante.|I can offer you two hundred and fifty.
K|Deux cents, et j’achète des bouchons d’oreilles.|Two hundred, and I’ll buy earplugs.
?|Combien Malik propose-t-il ?|deux cents euros|trois cents euros|deux cent cinquante euros
## story2|Le cadeau de Paul
P|Zoé, j’ai besoin d’aide. Samedi, c’est l’anniversaire de ta mère.|Zoé, I need help. Saturday is your mother’s birthday.
Z|Qu’est-ce que tu vas lui offrir ?|What are you going to give her?
P|L’année dernière, je lui ai offert un aspirateur.|Last year, I gave her a vacuum cleaner.
Z|Papa… Elle a été en colère pendant trois jours.|Dad… She was angry for three days.
?|Qu’a offert Paul l’année dernière ?|un aspirateur|un voyage|des fleurs
P|Que ferait une bonne fille à ma place ?|What would a good daughter do in my place?
Z|Moi, je lui écrirais une lettre. Et je préparerais un dîner.|I would write her a letter. And I would make dinner.
P|Une lettre ! C’est une idée géniale.|A letter! That’s a brilliant idea.
?|Que conseille Zoé ?|d’écrire une lettre|d’acheter un aspirateur|de partir en vacances
L|Paul, ta lettre est magnifique. J’ai pleuré.|Paul, your letter is wonderful. I cried.
P|C’est vrai ? Et le dîner ?|Really? And dinner?
L|J’ai pleuré aussi. Tu as mis du sucre dans la soupe.|I cried too. You put sugar in the soup.
?|Quel était le problème du dîner ?|il y avait du sucre dans la soupe|il n’y avait pas de soupe|il faisait froid
## radio|Radio Avenir
M|Bonjour ! Aujourd’hui, je lis votre avenir.|Hello! Today, I am reading your future.
M|Lucie, vous partirez en voyage, mais votre valise restera ici.|Lucie, you will go on a trip, but your suitcase will stay here.
?|Que va-t-il se passer pour Lucie ?|sa valise restera|elle gagnera de l’argent|elle dormira
M|Théo, vous serez célèbre, mais seulement dans votre rue.|Théo, you will be famous, but only in your street.
?|Où Théo sera-t-il célèbre ?|dans sa rue|dans le monde entier|au Canada
M|Gaston, vous rencontrerez quelqu’un qui aime votre pain. Il est noir et gris, et il porte un chapeau.|Gaston, you will meet someone who loves your bread. He is black and grey, and he wears a hat.
M|Laissez votre porte ouverte, s’il vous plaît.|Leave your door open, please.
?|Que doit faire Gaston ?|laisser sa porte ouverte|fermer sa boulangerie|acheter un chapeau`,
`# lille|Lille|B1|Work, opinions and what ifs
@ L’entretien|Get a job
? **Depuis** with the present for something still going on: {je travaille ici depuis deux ans}. **Pendant** for a finished stretch: {j’ai travaillé là pendant un an}.|**Il y a** + time: ago.
= un entretien|an interview|🤝 ; une entreprise|a company|🏢 ; un poste|a position ; une expérience|an experience ; un diplôme|a degree|🎓 ; embaucher|to hire ; un salaire|a salary|💶 ; une équipe|a team|👥 ; un défi|a challenge ; motivé|motivated|💪
H:Parlez-moi de votre [expérience].|Tell me about your experience.
K:J’ai travaillé dans un café [pendant] deux ans.|I worked in a café for two years.
I:Je suis à la recherche d’un nouveau [défi].|I am looking for a new challenge.
H:Pourquoi avez-vous [quitté] votre poste ?|Why did you leave your position?
K:Je m’adapte facilement et j’aime travailler en [équipe].|I adapt easily and I like working in a team.
C:Nous cherchons quelqu’un de [motivé].|We are looking for someone motivated.
L:Quand pourriez-vous [commencer] ?|When could you start?
P:L’[entreprise] a embauché dix personnes.|The company has hired ten people.
T:Mon premier [salaire] était ridicule.|My first salary was ridiculous.
H:Nous vous donnerons une réponse d’ici [vendredi].|We will give you an answer by Friday.
> H:Quels sont vos points forts ?|Je suis patient et organisé.
> L:Quand pourriez-vous commencer ?|Dès lundi prochain.
@ À mon avis|Give your opinion
? {**Je pense que**}, {**je trouve que**}, **à mon avis** take the normal verb form.|To push back: {Je ne suis pas d’accord}. {Tu as tort}. {**Au contraire** !} To agree: {Tu as raison}.
= un avis|an opinion|💭 ; avoir raison|to be right|✅ ; avoir tort|to be wrong|❎ ; un débat|a debate|🗣️ ; convaincre|to convince ; utile|useful|🛠️ ; inutile|useless ; un avantage|an advantage|➕ ; un inconvénient|a drawback|➖ ; d’un côté|on the one hand
I:À mon [avis], c’est une bonne idée.|In my opinion, it’s a good idea.
P:Je ne suis pas du tout d’[accord].|I don’t agree at all.
L:Tu as [raison], il faut agir.|You are right, we must act.
G:Je [trouve] que les gens courent trop.|I think people rush too much.
H:Quels sont les [avantages] du télétravail ?|What are the advantages of working from home?
K:Le principal [inconvénient], c’est la solitude.|The main drawback is loneliness.
Z:Ça [dépend] des jours.|It depends on the day.
R:Au [contraire], c’était mieux avant !|On the contrary, it was better before!
C:Tu ne m’as pas [convaincue].|You haven’t convinced me.
T:D’un côté c’est utile, de l’[autre] c’est cher.|On the one hand it’s useful, on the other it’s expensive.
> C:Tu es d’accord avec moi ?|Pas tout à fait.
> H:Qu’en pensez-vous ?|À mon avis, c’est trop risqué.
@ Il faisait nuit…|Tell a story well
? Scene and habits: **imparfait**. Events that move the story: **passé composé**.|Something that had already happened: avait or était + participle. {Quand je suis arrivé, il **était parti**}.
= un orage|a storm|⛈️ ; l’obscurité|darkness|🌑 ; frapper|to knock|✊ ; disparaître|to disappear|🫥 ; un indice|a clue|🕵️ ; étrange|strange ; s’apercevoir|to notice ; au milieu de|in the middle of ; trembler|to tremble|🥶 ; lorsque|when
R:Il faisait nuit et l’[orage] approchait.|It was dark and the storm was coming.
I:Quelqu’un a [frappé] à la porte.|Somebody knocked on the door.
K:Quand je suis arrivé, tout le monde était [parti].|When I arrived, everybody had left.
P:Je me suis [aperçu] que j’avais perdu mes clés.|I noticed that I had lost my keys.
T:Le chat avait [disparu].|The cat had disappeared.
Z:Je [tremblais] de peur.|I was trembling with fear.
L:Elle avait déjà [vu] cet homme.|She had already seen that man.
H:Il n’y avait aucun [indice].|There was no clue.
G:Au [milieu] de la nuit, le four s’est allumé.|In the middle of the night, the oven turned on.
C:Personne ne m’avait [prévenue].|Nobody had warned me.
> P:Pourquoi n’es-tu pas entré ?|Parce que j’avais oublié mes clés.
> T:Le chat était là ?|Non, il avait disparu.
@ Notre planète|Talk about the environment
? **Il faudrait** + verb: we ought to. **On pourrait** + verb: we could.|**De plus en plus** more and more, **de moins en moins** less and less.
= l’environnement|the environment|🌍 ; la pollution|pollution|🏭 ; recycler|to recycle|♻️ ; les déchets|rubbish, waste|🗑️ ; le réchauffement|warming|🌡️ ; une énergie|an energy|⚡ ; économiser|to save ; protéger|to protect|🛡️ ; une espèce|a species|🐼 ; gaspiller|to waste
L:Il faudrait [réduire] nos déchets.|We ought to reduce our waste.
Z:À l’école, nous [recyclons] le papier.|At school, we recycle paper.
G:On [gaspille] trop de nourriture.|We waste too much food.
H:Le climat change de plus en [plus] vite.|The climate is changing faster and faster.
K:Je prends le vélo pour [polluer] moins.|I cycle in order to pollute less.
R:Il faut [protéger] les forêts.|We must protect the forests.
C:J’achète des produits [locaux].|I buy local products.
P:Éteins la lumière en [sortant].|Turn off the light when you go out.
I:Cette [espèce] est en danger.|This species is in danger.
T:Chaque petit [geste] compte.|Every small action counts.
> Z:Pourquoi prends-tu le vélo ?|Pour polluer moins.
> C:Que fais-tu des restes ?|Je ne jette rien, j’en fais une soupe.
@ Si j’ai le temps…|Say what will happen if
? Real possibility: **si** + present, then future: {Si j’ai le temps, je **viendrai**}.|Never put the future right after si. Si + il becomes **s’il**.
= une condition|a condition ; à condition de|provided that ; sinon|otherwise ; dès que|as soon as ; prévenir|to warn, to let know|📣 ; annuler|to cancel|🚫 ; reporter|to postpone ; un imprévu|something unexpected ; arriver à|to manage to ; tenir une promesse|to keep a promise
I:Si j’ai le temps, je [passerai] te voir.|If I have time, I’ll come by and see you.
P:S’il pleut, on [annulera] le pique-nique.|If it rains, we’ll cancel the picnic.
K:Je te préviendrai [dès] que je saurai.|I’ll let you know as soon as I know.
L:Dépêche-toi, [sinon] on ratera le train.|Hurry up, otherwise we’ll miss the train.
H:Si vous [réussissez], vous aurez le poste.|If you succeed, you will get the job.
Z:Si tu mens, je le [saurai].|If you lie, I will know.
C:On peut [reporter] à la semaine prochaine ?|Can we postpone to next week?
R:Si tu as froid, [prends] mon écharpe.|If you are cold, take my scarf.
T:Je viendrai, à [condition] de chanter.|I will come, provided that I sing.
G:Si le four [tombe] en panne, on est perdus.|If the oven breaks down, we are lost.
> C:Et s’il pleut ?|On mangera à l’intérieur.
> K:Tu me préviendras ?|Oui, dès que j’aurai la réponse.
@ Le couple et la famille|Discuss relationships
? Possessive pronouns: **le mien, la mienne** mine, **le tien** yours, **le sien** his or hers, **le nôtre** ours, **le leur** theirs.|They agree with the thing owned.
= un couple|a couple|💑 ; se marier|to get married|💍 ; divorcer|to divorce ; élever|to raise (children) ; une dispute|an argument ; partager|to share|🤲 ; jaloux|jealous ; soutenir|to support ; un beau-père|a father-in-law, stepfather ; tomber amoureux|to fall in love|💘
L:Nous nous sommes [mariés] il y a vingt ans.|We got married twenty years ago.
P:On [partage] les tâches ménagères.|We share the housework.
R:J’ai [élevé] cinq enfants.|I raised five children.
Z:Ce livre est à moi, pas à toi. C’est le [mien] !|This book is mine, not yours. It’s mine!
T:Je suis [tombé] amoureux trois fois.|I have fallen in love three times.
I:Mes parents m’ont toujours [soutenue].|My parents have always supported me.
K:Ma famille est petite, la [tienne] est immense.|My family is small, yours is huge.
C:Ils se sont [séparés] l’an dernier.|They separated last year.
N:Zoé est [jalouse] de moi.|Zoé is jealous of me.
G:Mon frère et moi, on ne se [parle] plus.|My brother and I don’t speak any more.
> N:C’est ta place ?|Oui, c’est la mienne.
> K:Comment vous êtes-vous rencontrés ?|Lors d’un voyage à Lille.
## story|L’entretien de Théo
H|Asseyez-vous. Vous êtes donc musicien ?|Sit down. So you are a musician?
T|Oui, depuis quinze ans. Mais je cherche quelque chose de plus stable.|Yes, for fifteen years. But I’m looking for something more stable.
H|Et pourquoi voulez-vous travailler à la bibliothèque ?|And why do you want to work at the library?
T|Parce que j’adore les livres… et qu’il y a du chauffage.|Because I love books… and because there is heating.
?|Pourquoi Théo veut-il ce poste ?|il cherche un travail stable|il veut écrire un livre|il n’aime plus la musique
H|Vous savez que le silence est obligatoire ?|You know that silence is compulsory?
T|Bien sûr. Je sais me taire. Enfin, presque toujours.|Of course. I know how to be quiet. Well, almost always.
H|Si je vous embauche, vous ne chanterez pas ?|If I hire you, you won’t sing?
T|Si vous m’embauchez, je chanterai seulement après la fermeture.|If you hire me, I will only sing after closing time.
?|Quelle est la condition importante ?|garder le silence|parler anglais|porter un costume
H|D’accord. Une dernière question. Quel est votre plus grand défaut ?|All right. One last question. What is your biggest flaw?
T|Je tape du pied quand je réfléchis.|I tap my foot when I think.
H|Je l’avais remarqué. Vous avez cassé une planche du parquet.|I had noticed. You have broken a floorboard.
?|Qu’a cassé Théo ?|une planche du parquet|sa guitare|une chaise
## story2|Un repas sans déchets
Z|Ce soir, c’est un dîner zéro déchet. On n’a pas le droit de jeter quoi que ce soit.|This evening is a zero-waste dinner. We’re not allowed to throw anything away.
C|Excellente idée. Que faisons-nous des épluchures ?|Excellent idea. What do we do with the peelings?
Z|Des chips !|Crisps!
P|Des chips d’épluchures… À mon avis, il faudrait commander une pizza.|Peeling crisps… In my opinion, we ought to order a pizza.
?|Que propose Zoé de faire avec les épluchures ?|des chips|une soupe|une pizza
Z|Et le carton, papa ? Tu y as pensé ?|And the box, Dad? Did you think about that?
L|Elle a raison. On gaspille beaucoup trop.|She’s right. We waste far too much.
C|Goûtez avant de critiquer.|Taste before you criticise.
P|Mais… c’est délicieux !|But… it’s delicious!
?|Que pense finalement Paul des chips ?|elles sont délicieuses|elles sont trop salées|il refuse d’y goûter
N|Il en reste ? Moustache a déjà vidé l’assiette.|Is there any left? Moustache has already emptied the plate.
M|Je protège la planète. Rien ne se perd.|I am protecting the planet. Nothing goes to waste.
?|Qu’a fait Moustache ?|il a tout mangé|il a recyclé le carton|il a commandé une pizza
## radio|Débat du matin
I|Bonjour. Notre question du jour : faut-il interdire les voitures en ville ?|Hello. Our question of the day: should cars be banned in cities?
L|À mon avis, oui. L’air est de plus en plus mauvais, et mes patients toussent.|In my opinion, yes. The air is getting worse and worse, and my patients are coughing.
?|Pourquoi Lucie est-elle pour ?|pour la santé|pour le silence|pour l’argent
G|Et comment vais-je livrer mon pain ? À vélo, avec trois cents baguettes ?|And how will I deliver my bread? By bike, with three hundred baguettes?
?|Quel est l’argument de Gaston ?|il doit livrer son pain|il déteste le vélo|il aime la vitesse
K|On pourrait autoriser les livraisons tôt le matin. C’est ce qu’on fait déjà ailleurs.|We could allow deliveries early in the morning. That’s what is already done elsewhere.
I|Voilà un compromis. Gaston, êtes-vous convaincu ?|There’s a compromise. Gaston, are you convinced?
G|Si on me prête un vélo électrique, je suis prêt à essayer.|If I’m lent an electric bike, I’m ready to try.
?|Que propose Malik ?|des livraisons tôt le matin|plus de parkings|des baguettes gratuites`,
`# nantes|Nantes|B1|Wishes, news and dreams
@ Il faut que tu viennes|Say what must happen
? After **il faut que**, {**je veux que**}, use the subjunctive: take ils finissent, drop -ent, add **-e, -es, -e, -ions, -iez, -ent**.|Irregular: {que je sois}, {que j’aie}, {que j’aille}, {que je fasse}, {que je puisse}.
= obligatoire|compulsory ; une règle|a rule|📏 ; interdit|forbidden|⛔ ; exiger|to demand ; empêcher|to prevent ; une tâche|a task|📋 ; urgent|urgent|🚨 ; respecter|to respect ; en avance|early, ahead of time ; à l’heure|on time|⏰
L:Il faut que tu [viennes] tout de suite.|You have to come right away.
P:Je veux que tu [fasses] tes devoirs.|I want you to do your homework.
H:Il faut que nous [soyons] à l’heure.|We have to be on time.
K:Il faut que j’[aille] à la banque.|I have to go to the bank.
C:J’aimerais que vous [goûtiez] ce plat.|I would like you to taste this dish.
R:Il vaut mieux que tu [dormes] un peu.|You had better sleep a little.
I:Il est important que chacun [sache] la vérité.|It is important that everyone knows the truth.
Z:Maman ne veut pas que je [sorte].|Mum doesn’t want me to go out.
T:Il faut que tu m’[écoutes] !|You have to listen to me!
G:Il faut que le pain [soit] prêt à six heures.|The bread has to be ready at six.
> P:Tu sors ce soir ?|Non, il faut que je finisse ce travail.
> C:Que veux-tu que je fasse ?|Que tu coupes les légumes.
@ J’ai peur que…|Share feelings
? Feelings about someone else’s action take the subjunctive: {je suis content que tu **sois** là}, {j’ai peur qu’il **parte**}.|But **j’espère que** takes the normal form: {j’espère qu’il viendra}.
= une émotion|an emotion|🎭 ; surpris|surprised|😲 ; déçu|disappointed|😞 ; fier|proud|🦁 ; inquiet|worried|😟 ; avoir honte|to be ashamed|😳 ; soulagé|relieved|😮‍💨 ; regretter|to regret, to be sorry ; dommage|a pity ; un espoir|a hope|🌈
R:Je suis heureuse que tu [sois] là.|I am happy that you are here.
L:J’ai peur qu’il [prenne] froid.|I’m afraid he will catch cold.
P:Je suis [fier] de toi, mon fils.|I’m proud of you, my son.
C:C’est [dommage] que tu ne puisses pas venir.|It’s a pity that you can’t come.
K:J’espère que tout se [passera] bien.|I hope everything goes well.
Z:Je suis [déçue] par ce film.|I’m disappointed with this film.
G:Ça m’[étonne] qu’il dise ça.|It surprises me that he says that.
I:Je suis [soulagée] que tu ailles mieux.|I’m relieved that you are feeling better.
T:Je [regrette] que nous nous soyons disputés.|I’m sorry that we argued.
N:J’ai [honte] de moi.|I am ashamed of myself.
> C:Je ne pourrai pas venir samedi.|Quel dommage !
> R:Je vais beaucoup mieux.|J’en suis soulagé.
@ Si j’étais riche|Imagine
? Imagined situations: **si** + imparfait, then conditional: {Si j’**avais** le temps, je **viendrais**}.|Dreams and polite wishes both use the conditional.
= un rêve|a dream|🌠 ; imaginer|to imagine|🎨 ; un milliardaire|a billionaire|🤑 ; une île|an island|🏝️ ; construire|to build|🏗️ ; à ta place|if I were you ; oser|to dare ; changer d’avis|to change one’s mind ; un choix|a choice|🔀 ; impossible|impossible
Z:Si j’étais riche, j’[achèterais] une île.|If I were rich, I would buy an island.
K:Si tu avais le choix, tu [partirais] où ?|If you had the choice, where would you go?
L:À ta [place], je lui dirais tout.|If I were you, I would tell him everything.
G:Si je [pouvais], je dormirais dix heures.|If I could, I would sleep ten hours.
T:Si les gens m’écoutaient, je [chanterais] moins fort.|If people listened to me, I would sing less loudly.
M:Si j’[étais] un chien, je serais triste.|If I were a dog, I would be sad.
I:Que ferais-tu si tu [perdais] ton travail ?|What would you do if you lost your job?
P:Si on [prenait] un café ?|How about having a coffee?
H:Je n’[oserais] jamais lui demander.|I would never dare ask her.
C:Si j’avais une machine à remonter le temps, je [verrais] ma grand-mère.|If I had a time machine, I would see my grandmother.
> K:Que ferais-tu avec un million ?|Je construirais une école.
> I:Tu ferais quoi à ma place ?|Je prendrais le temps de réfléchir.
@ Les infos|Follow the news
? The passive: **être** + participle, with **par** for who did it: {Le voleur a été arrêté **par** la police}.|News French often drops it for **on**: {On a arrêté le voleur}.
= les informations|the news|📺 ; un journaliste|a journalist|🎙️ ; une enquête|an investigation, a survey|🔎 ; un témoin|a witness ; arrêter|to stop, to arrest|👮 ; une grève|a strike|🪧 ; une élection|an election|🗳️ ; un incendie|a fire|🔥 ; selon|according to ; un titre|a headline
H:Le voleur a été [arrêté] hier soir.|The thief was arrested last night.
I:Une [enquête] a été ouverte.|An investigation has been opened.
P:Les trains sont en [grève] demain.|The trains are on strike tomorrow.
L:Personne n’a été [blessé].|Nobody was injured.
K:[Selon] les journaux, il a menti.|According to the newspapers, he lied.
R:L’incendie a été éteint [par] les pompiers.|The fire was put out by the firefighters.
T:Le concert est [annulé] à cause de la grève.|The concert is cancelled because of the strike.
G:Je ne crois pas tout ce qu’on [dit] à la télé.|I don’t believe everything they say on TV.
C:Un [témoin] a tout vu.|A witness saw everything.
Z:C’est une fausse [nouvelle] !|It’s fake news!
> P:Les trains roulent demain ?|Non, il y a une grève.
> C:Comment l’as-tu appris ?|Je l’ai lu dans le journal.
@ La ville dont je rêve|Link ideas smoothly
? **Dont** replaces de + something: {la ville **dont** je rêve} ({rêver **de**}). **Où** for a place or time: {le jour **où** je t’ai vu}.|**Ce qui** and **ce que** mean what: {ce que tu dis est vrai}.
= un paysage|a landscape|🏞️ ; une époque|a time, an era ; avoir envie de|to feel like ; se souvenir de|to remember ; parler de|to talk about ; un endroit|a place|📍 ; manquer de|to lack ; un siècle|a century ; inoubliable|unforgettable ; exactement|exactly
I:C’est la ville [dont] je rêve.|It’s the city I dream of.
R:Le jour [où] je suis arrivée, il neigeait.|The day I arrived, it was snowing.
K:[Ce] que tu dis est intéressant.|What you say is interesting.
G:Voilà le client [dont] je t’ai parlé.|There is the customer I told you about.
L:Je ne comprends pas [ce] qui se passe.|I don’t understand what is happening.
T:C’est l’endroit [où] j’ai écrit ma première chanson.|It’s the place where I wrote my first song.
P:Je ne me [souviens] pas de son nom.|I don’t remember his name.
C:C’est exactement ce [dont] j’avais besoin.|It’s exactly what I needed.
H:C’est une époque [que] je n’ai pas connue.|It’s a time I never knew.
Z:Tu sais [ce] que je veux pour mon anniversaire ?|Do you know what I want for my birthday?
> G:C’est le film dont tu m’as parlé ?|Oui, c’est exactement celui-là.
> P:Qu’est-ce qui se passe ?|Je ne sais pas ce qui se passe.
@ Culture|Talk about books and films
? Say what a work is about: **Il s’agit de**…, **ça parle de**…, **l’histoire se passe à**…|To judge it: {**Ça vaut la peine.**} It’s worth it. **J’ai été touché par**…
= un roman|a novel|📚 ; un personnage|a character ; une pièce|a play|🎭 ; un écrivain|a writer|✒️ ; une exposition|an exhibition|🖼️ ; un chef-d’œuvre|a masterpiece ; ennuyeux|boring|🥱 ; émouvant|moving|🥹 ; la fin|the end|🎬 ; recommander|to recommend|👍
H:Ce [roman] se passe au dix-neuvième siècle.|This novel takes place in the nineteenth century.
I:Il s’[agit] d’une femme qui quitte tout.|It’s about a woman who leaves everything.
C:Le [personnage] principal est très attachant.|The main character is very endearing.
P:Je me suis [endormi] pendant la pièce.|I fell asleep during the play.
K:L’exposition vaut la [peine].|The exhibition is worth it.
Z:Ne me raconte pas la [fin] !|Don’t tell me the ending!
R:Ce film m’a fait [pleurer].|This film made me cry.
L:C’est un véritable [chef-d’œuvre].|It’s a true masterpiece.
T:La musique est plus [émouvante] que l’histoire.|The music is more moving than the story.
G:C’était long et [ennuyeux].|It was long and boring.
> H:De quoi parle ce roman ?|Il s’agit d’une amitié impossible.
> L:Tu me le recommandes ?|Oui, ça vaut la peine.
## story|Si Moustache était maire
N|Moustache, que ferais-tu si tu étais maire ?|Moustache, what would you do if you were mayor?
M|D’abord, il faudrait que chaque rue ait une poissonnerie.|First, every street would have to have a fishmonger’s.
Z|Et les écoles ?|And the schools?
M|Elles ouvriraient à midi. Je veux que les enfants dorment.|They would open at noon. I want children to sleep.
N|Je vote pour toi !|I vote for you!
?|À quelle heure ouvriraient les écoles ?|à midi|à huit heures|jamais
H|Permettez. Et les professeurs, que feraient-ils le matin ?|Excuse me. And what would the teachers do in the morning?
M|Ils me gratteraient derrière les oreilles.|They would scratch me behind the ears.
L|Il faut que quelqu’un l’arrête avant les élections.|Somebody has to stop him before the elections.
?|Que pense Lucie de ce projet ?|il faut l’arrêter|c’est une excellente idée|elle veut être maire
P|Et les chiens, dans ta ville ?|And dogs, in your city?
M|Les chiens seraient les bienvenus. Au nord. Loin au nord.|Dogs would be welcome. In the north. Far in the north.
G|Biscuit est très déçu.|Biscuit is very disappointed.
?|Où vivraient les chiens ?|loin au nord|à l’école|dans la poissonnerie
## story2|La lettre retrouvée
R|Malik, regarde ce que j’ai trouvé dans ce vieux livre.|Malik, look what I found in this old book.
K|Une lettre ? Elle date de quand ?|A letter? When is it from?
R|De mille neuf cent soixante-douze. Je ne l’avais jamais vue.|From nineteen seventy-two. I had never seen it.
?|Où Rose a-t-elle trouvé la lettre ?|dans un vieux livre|à la poste|sous un arbre
K|« Chère Rose, je pars demain. Si tu viens à la gare, je resterai. » C’est signé Marcel !|“Dear Rose, I am leaving tomorrow. If you come to the station, I will stay.” It’s signed Marcel!
R|Je ne savais pas… J’ai cru qu’il était parti sans rien dire.|I didn’t know… I thought he had left without a word.
K|Qu’est-ce que tu aurais fait, si tu l’avais lue ?|What would you have done, if you had read it?
R|J’aurais couru, mon petit. J’aurais couru.|I would have run, my dear. I would have run.
?|Qu’est-ce que Rose aurait fait ?|elle aurait couru à la gare|elle aurait jeté la lettre|elle aurait écrit à Gaston
G|Alors nous avons failli être de la même famille !|So we almost were the same family!
R|Nous le sommes, Gaston. C’est moi qui fais ton pain quand tu es malade.|We are, Gaston. I’m the one who makes your bread when you are ill.
?|Quel est le sentiment final ?|la tendresse|la colère|la jalousie
## radio|Le journal de treize heures
I|Bonjour. À la une : les trains sont en grève pour le troisième jour.|Hello. In the headlines: trains are on strike for the third day.
I|Selon les voyageurs, la situation est de plus en plus difficile.|According to travellers, the situation is more and more difficult.
?|Depuis combien de temps dure la grève ?|trois jours|treize heures|une semaine
I|Culture : le nouveau roman de Monsieur Hugo a été vendu à douze exemplaires.|Culture: Monsieur Hugo’s new novel has sold twelve copies.
H|Treize ! Ma mère en a acheté un ce matin.|Thirteen! My mother bought one this morning.
?|Combien d’exemplaires ont été vendus finalement ?|treize|douze|trois
I|Enfin, un incendie a été évité grâce à un chien, qui a aboyé toute la nuit.|Finally, a fire was avoided thanks to a dog, who barked all night.
?|Qui a évité l’incendie ?|un chien|un pompier|un boulanger`,
`# montpellier|Montpellier|B1|Problems, technology and travel tales
@ Une réclamation|Make a complaint
? Firm but polite: **Je voudrais faire une réclamation. Je m’attendais à mieux. Je souhaite être remboursé.**|**Celui, celle, ceux, celles** the one, the ones: celui-ci this one, celui de Paul Paul’s.
= une réclamation|a complaint ; rembourser|to refund|💵 ; une facture|an invoice, a bill|🧾 ; un défaut|a fault ; une garantie|a guarantee ; échanger|to exchange|🔄 ; un responsable|a manager ; abîmé|damaged ; exagérer|to go too far ; satisfait|satisfied|🙂
P:Je voudrais faire une [réclamation].|I would like to make a complaint.
L:Cet appareil ne [fonctionne] plus.|This device no longer works.
K:Je souhaite être [remboursé].|I wish to be refunded.
H:Avez-vous gardé la [facture] ?|Did you keep the receipt?
I:Celui que j’ai reçu est [abîmé].|The one I received is damaged.
C:Ça fait deux [semaines] que j’attends.|I’ve been waiting for two weeks.
R:Je voudrais parler au [responsable].|I would like to speak to the manager.
G:Là, vous [exagérez] !|Now you’re going too far!
T:On m’a [promis] une réponse hier.|I was promised an answer yesterday.
H:Nous allons vous [proposer] un échange.|We are going to offer you an exchange.
> H:Quel est le problème ?|Il ne s’allume plus.
> C:Désolé pour l’attente.|Ça fait une heure que j’attends !
@ En ligne|Live with technology
? **En** + -ant shows how or when: {J’apprends **en écoutant**}. {Je me détends **en jouant**}.|Take the nous form: nous écoutons, {écoutant}.
= un écran|a screen|📱 ; un mot de passe|a password|🔐 ; télécharger|to download|⬇️ ; un réseau|a network|🌐 ; un lien|a link|🔗 ; une appli|an app ; se connecter|to log in ; supprimer|to delete|🗑️ ; une vie privée|a private life ; accro|hooked
K:J’ai oublié mon mot de [passe].|I have forgotten my password.
Z:J’apprends le français en [jouant].|I learn French by playing.
P:Clique sur le [lien].|Click on the link.
R:Comment est-ce qu’on [supprime] une photo ?|How do you delete a photo?
L:Les enfants passent trop de temps devant les [écrans].|Children spend too much time in front of screens.
H:Le [réseau] est très lent aujourd’hui.|The network is very slow today.
I:Je me détends en [écoutant] des podcasts.|I relax by listening to podcasts.
C:Il s’est blessé en [cuisinant].|He hurt himself while cooking.
T:Mes chansons sont enfin en [ligne].|My songs are finally online.
N:Je ne suis pas [accro], je joue seulement six heures !|I’m not hooked, I only play for six hours!
> R:Comment apprends-tu si vite ?|En parlant avec les gens.
> K:Je n’arrive pas à me connecter.|As-tu essayé un autre mot de passe ?
@ Elle m’a dit que…|Report what people said
? After a past verb, tenses shift: « {Je suis malade} » becomes {Elle a dit qu’elle **était** malade}. « {Je viendrai} » becomes {Il a dit qu’il **viendrait**}.|Questions: {il m’a demandé **si** je venais, **où** j’allais}.
= affirmer|to state ; prétendre|to claim ; ajouter|to add ; avouer|to confess ; une rumeur|a rumour|👂 ; demander si|to ask whether ; la veille|the day before ; le lendemain|the next day ; sembler|to seem ; se moquer de|to make fun of
I:Elle m’a dit qu’elle [était] fatiguée.|She told me she was tired.
K:Il a promis qu’il [viendrait].|He promised he would come.
L:On m’a demandé [si] j’étais libre.|I was asked whether I was free.
Z:Nino [prétend] qu’il a fini.|Nino claims he has finished.
P:Elle a [avoué] qu’elle avait menti.|She confessed that she had lied.
G:J’ai entendu une [rumeur].|I heard a rumour.
C:Il voulait savoir où j’[habitais].|He wanted to know where I lived.
H:Je vous avais dit de ne pas [courir].|I had told you not to run.
R:Il est parti le [lendemain].|He left the next day.
T:Ils se sont [moqués] de ma chanson.|They made fun of my song.
> C:Qu’est-ce qu’il t’a dit ?|Qu’il arriverait en retard.
> I:Elle t’a demandé quoi ?|Si je voulais l’accompagner.
@ Une panne sur l’autoroute|Handle travel trouble
? **Avoir beau** + verb: however much you try. {J’**ai beau** chercher, je ne trouve pas}.|**Au lieu de** + verb: instead of. **Sans** + verb: without doing.
= une autoroute|a motorway|🛣️ ; une panne|a breakdown ; un pneu|a tyre|🛞 ; un garagiste|a mechanic|👨‍🔧 ; un embouteillage|a traffic jam|🚗 ; un retard|a delay ; une correspondance|a connection ; rater|to miss ; se perdre|to get lost|🗺️ ; une assurance|insurance
P:Nous sommes tombés en [panne] sur l’autoroute.|We broke down on the motorway.
L:Il faut appeler un [garagiste].|We need to call a mechanic.
K:J’ai [raté] ma correspondance.|I missed my connection.
I:On est coincés dans un [embouteillage].|We’re stuck in a traffic jam.
G:Le [pneu] est crevé.|The tyre is flat.
T:J’ai [beau] chercher, je ne trouve pas la route.|However much I look, I can’t find the road.
H:Le vol a deux heures de [retard].|The flight is two hours late.
C:[Au] lieu de râler, aide-moi !|Instead of moaning, help me!
R:On s’est [perdus] à cause de toi.|We got lost because of you.
Z:Papa conduit sans [regarder] la carte.|Dad drives without looking at the map.
> L:Que s’est-il passé ?|Nous sommes tombés en panne.
> K:Pourquoi es-tu en retard ?|Il y avait un embouteillage.
@ Cause et conséquence|Explain why
? Cause: {**comme**} (at the start), **parce que**, {**puisque**} (since, as you know).|Result: {**donc**}, {**c’est pourquoi**}, {**du coup**} (everyday), **si … que** so … that.
= puisque|since ; donc|therefore ; du coup|so, as a result ; une raison|a reason ; un résultat|a result|📊 ; provoquer|to cause ; éviter|to avoid ; un effort|an effort ; un risque|a risk|⚠️ ; malgré|despite
P:[Comme] il pleuvait, nous sommes restés à la maison.|As it was raining, we stayed at home.
I:[Puisque] tu insistes, je viens.|Since you insist, I’m coming.
K:J’ai raté le bus, du [coup] j’ai marché.|I missed the bus, so I walked.
T:Il était [si] fatigué qu’il a dormi debout.|He was so tired that he slept standing up.
L:Le tabac [provoque] des maladies.|Tobacco causes diseases.
R:Je suis venue [malgré] la neige.|I came despite the snow.
C:C’est [pourquoi] je refuse.|That’s why I refuse.
H:Vous avez [évité] le pire.|You avoided the worst.
G:Je pense, [donc] je fais du pain.|I think, therefore I make bread.
Z:Il y a tellement de bruit [que] je n’entends rien.|There’s so much noise that I can’t hear anything.
> H:Pourquoi n’êtes-vous pas venu ?|Comme j’étais malade, je suis resté au lit.
> R:Tu viens malgré la pluie ?|Oui, puisque je l’ai promis.
@ Bien dans sa peau|Talk about wellbeing
? **Se sentir** + adjective: {je me sens bien}. **Avoir l’air** + adjective: {tu as l’air fatigué}.|{**Ça fait du bien.**} It does you good. {**Ça me rend** heureux}. It makes me happy.
= le stress|stress|😫 ; se détendre|to relax|🧘 ; une habitude|a habit ; équilibré|balanced|⚖️ ; le sommeil|sleep|💤 ; maigrir|to lose weight ; grossir|to put on weight ; s’inquiéter|to worry ; en forme|in good shape|💪 ; un souci|a worry
L:Il faut trouver un [équilibre].|You need to find a balance.
K:Le sport m’aide à me [détendre].|Sport helps me relax.
R:Rire, ça fait du [bien].|Laughing does you good.
I:Je n’arrive pas à m’[endormir].|I can’t fall asleep.
P:J’ai pris de mauvaises [habitudes].|I have picked up bad habits.
C:Cuisiner me [rend] heureuse.|Cooking makes me happy.
G:À soixante ans, je suis en pleine [forme].|At sixty, I’m in great shape.
T:Ne t’[inquiète] pas pour moi.|Don’t worry about me.
H:Vous avez l’[air] préoccupé.|You look preoccupied.
M:Le secret, c’est seize heures de [sommeil].|The secret is sixteen hours of sleep.
> H:Vous avez l’air fatigué.|Je dors mal en ce moment.
> L:Que faites-vous pour vous détendre ?|Je marche au bord de la rivière.
## story|Une panne et trois sandwichs
P|Je ne comprends pas. J’ai beau tourner la clé, rien ne se passe.|I don’t understand. However much I turn the key, nothing happens.
L|Paul, quand as-tu mis de l’essence pour la dernière fois ?|Paul, when did you last put petrol in?
P|Le garagiste m’a dit que le réservoir était plein !|The mechanic told me the tank was full!
L|C’était quand ?|When was that?
P|En septembre.|In September.
?|Pourquoi la voiture s’est-elle arrêtée ?|il n’y a plus d’essence|un pneu est crevé|la clé est cassée
Z|Au lieu de vous disputer, regardez : il y a une ferme là-bas.|Instead of arguing, look: there is a farm over there.
N|J’ai faim. Il reste combien de sandwichs ?|I’m hungry. How many sandwiches are left?
L|Trois. Et nous sommes quatre.|Three. And there are four of us.
P|Comme c’est ma faute, je n’en prendrai pas.|As it’s my fault, I won’t have one.
?|Pourquoi Paul ne mange-t-il pas ?|il se sent responsable|il n’a pas faim|il n’aime pas le pain
Z|Papa, le fermier dit qu’il nous donnera de l’essence, à une condition.|Dad, the farmer says he will give us some petrol, on one condition.
P|Laquelle ?|Which one?
Z|Il faut que tu l’aides à rentrer ses vaches.|You have to help him bring in his cows.
?|Que doit faire Paul ?|rentrer les vaches|payer cent euros|réparer la ferme
## story2|Mamie Rose en ligne
R|Malik, je veux un téléphone intelligent. Le mien est idiot.|Malik, I want a smartphone. Mine is stupid.
K|Avec plaisir ! D’abord, il te faut un mot de passe que personne ne puisse deviner.|With pleasure! First, you need a password that nobody can guess.
R|« Malik ».|“Malik”.
K|Mamie… Tout le monde le devinerait.|Grandma… Everyone would guess it.
?|Quel est le problème du mot de passe ?|il est trop facile|il est trop long|elle l’a oublié
R|Bon. Et comment est-ce qu’on envoie une photo ?|Fine. And how do you send a photo?
K|En cliquant ici. Voilà, tu l’as envoyée.|By clicking here. There, you’ve sent it.
R|À qui ?|To whom?
K|Euh… à tous tes contacts. Trois cent douze personnes.|Um… to all your contacts. Three hundred and twelve people.
?|À qui la photo a-t-elle été envoyée ?|à tous ses contacts|à Malik|à personne
R|C’était la photo de Gaston en pyjama.|It was the photo of Gaston in his pyjamas.
G|Rose ! Tout le quartier me demande où j’ai acheté mon pyjama !|Rose! The whole neighbourhood is asking me where I bought my pyjamas!
R|Tu vois ? La technologie rapproche les gens.|You see? Technology brings people together.
?|Que montrait la photo ?|Gaston en pyjama|Malik bébé|un gâteau
## radio|Allô docteur
L|Bonjour, vous êtes en direct. Quel est votre souci ?|Hello, you’re on the air. What is your worry?
T|Bonjour docteur. Je n’arrive plus à dormir depuis un mois.|Hello doctor. I haven’t been able to sleep for a month.
?|Depuis quand Théo dort-il mal ?|depuis un mois|depuis hier|depuis un an
L|Que faites-vous avant de vous coucher ?|What do you do before going to bed?
T|Je bois un café, puis je compose en regardant un écran.|I drink a coffee, then I compose while looking at a screen.
?|Que fait Théo avant de dormir ?|il boit un café et compose|il lit un roman|il fait du sport
L|Je vois. Remplacez le café par une tisane, et l’écran par un livre ennuyeux.|I see. Replace the coffee with a herbal tea, and the screen with a boring book.
T|On m’a conseillé celui de Monsieur Hugo.|Somebody recommended Monsieur Hugo’s.
L|Parfait. Deux pages suffiront.|Perfect. Two pages will be enough.
?|Pourquoi le livre de Hugo est-il utile ?|il est ennuyeux|il parle de santé|il est très court`,
`# rennes|Rennes|B2|Nuance, regret and debate
@ Bien que ce soit difficile|Weigh both sides
? These take the subjunctive: **bien que** although, **pour que** so that, **avant que** before, **à moins que** unless, **jusqu’à ce que** until.|If both parts share a subject, use the plain verb: {pour réussir}, {avant de partir}.
= bien que|although ; pour que|so that ; à moins que|unless ; jusqu’à ce que|until ; cependant|however ; une contrainte|a constraint ; un enjeu|what is at stake ; aboutir|to succeed, to lead to a result ; nuancer|to qualify (a statement) ; tenir compte de|to take into account
I:Bien qu’il [soit] tard, je continue.|Although it’s late, I’m carrying on.
H:Je répète pour que vous [compreniez].|I’m repeating so that you understand.
L:Partons avant qu’il ne [pleuve].|Let’s leave before it rains.
K:J’irai, à [moins] que tu n’aies besoin de moi.|I’ll go, unless you need me.
C:Remuez jusqu’à ce que la sauce [épaississe].|Stir until the sauce thickens.
P:Il faut [tenir] compte du budget.|The budget must be taken into account.
R:C’est vrai ; il faudrait [cependant] nuancer.|That’s true; it should be qualified, however.
T:J’ai accepté, à condition qu’on me [laisse] libre.|I accepted, provided that I’m left free.
G:Quoi que tu [dises], je garde ma recette.|Whatever you say, I’m keeping my recipe.
Z:Il est parti sans que je m’en [aperçoive].|He left without my noticing.
> H:Vous maintenez votre projet ?|Oui, bien que les délais soient courts.
> L:On part maintenant ?|Oui, avant qu’il ne fasse nuit.
@ J’aurais dû…|Express regret and blame
? Past conditional: aurais or serais + participle. {J’**aurais dû**} I should have, {tu **aurais pu**} you could have.|Unreal past: **si** + plus-que-parfait: {Si j’**avais su**, je ne **serais** pas **venu**}.
= un regret|a regret ; un reproche|a reproach, criticism ; une occasion|an opportunity ; rater|to miss, to botch ; en vouloir à|to hold it against ; tant pis|too bad, never mind ; faute de|for lack of ; prévoir|to foresee, to plan ; céder|to give in ; assumer|to accept responsibility
K:J’aurais [dû] t’écouter.|I should have listened to you.
L:Tu aurais [pu] me prévenir !|You could have warned me!
T:Si j’avais [su], je serais resté.|If I had known, I would have stayed.
P:Je ne t’en [veux] pas.|I don’t hold it against you.
I:Nous avons raté une belle [occasion].|We missed a great opportunity.
R:Si tu étais venue, tu [aurais] ri.|If you had come, you would have laughed.
C:[Faute] de temps, j’ai tout simplifié.|For lack of time, I simplified everything.
H:Il refuse d’[assumer] ses erreurs.|He refuses to own up to his mistakes.
G:Il aurait [fallu] réserver.|We should have booked.
Z:J’ai fini par [céder].|I ended up giving in.
> L:Tu regrettes ta décision ?|Oui, j’aurais dû attendre.
> G:Tu m’en veux ?|Non, ça arrive à tout le monde.
@ Convaincre|Build an argument
? Structure: {**tout d’abord**}, {**par ailleurs**}, {**en outre**}, **certes … mais**, **en somme**.|**Non seulement … mais aussi** not only … but also. **Quant à** as for.
= un argument|an argument (reasoning) ; une preuve|proof|🔬 ; certes|admittedly ; en outre|moreover ; par ailleurs|furthermore ; quant à|as for ; remettre en question|to call into question ; un préjugé|a prejudice ; souligner|to emphasise|🖍️ ; une hypothèse|a hypothesis
H:[Certes], c’est cher, mais c’est durable.|Admittedly it’s expensive, but it lasts.
I:Je tiens à [souligner] ce point.|I want to emphasise this point.
L:Non [seulement] c’est faux, mais c’est dangereux.|Not only is it false, it’s dangerous.
K:Votre [argument] ne tient pas debout.|Your argument doesn’t hold up.
P:[Quant] à moi, je reste sceptique.|As for me, I remain sceptical.
C:Il faut remettre en [question] nos habitudes.|We must question our habits.
R:Ce n’est qu’un vieux [préjugé].|It’s only an old prejudice.
T:En [somme], tout le monde a un peu raison.|All in all, everyone is partly right.
G:Vous n’avez aucune [preuve] !|You have no proof!
Z:Prenons un exemple [concret].|Let’s take a concrete example.
> P:Votre projet coûte trop cher.|Certes, mais il sera vite rentable.
> K:Qu’est-ce qui vous permet de l’affirmer ?|Une étude récente le prouve.
@ Le monde du travail|Handle work conflicts
? Written French likes nouns: **la hausse des prix** rather than les prix montent, **le refus du directeur** rather than le directeur refuse.|**Il s’avère que** it turns out that. **Être censé** + verb: to be supposed to.
= un conflit|a conflict|⚔️ ; négocier|to negotiate|🤝 ; licencier|to lay off ; démissionner|to resign ; un syndicat|a trade union ; une hausse|a rise|📈 ; une baisse|a fall|📉 ; être censé|to be supposed to ; un délai|a deadline, time allowed|⌛ ; surmené|overworked|🥵
K:J’ai décidé de [démissionner].|I have decided to resign.
H:Les syndicats [négocient] avec la direction.|The unions are negotiating with management.
L:Vous êtes [surmenée], arrêtez-vous.|You are overworked, stop.
P:Je suis [censé] finir ce soir.|I’m supposed to finish this evening.
I:Le [délai] est impossible à tenir.|The deadline is impossible to meet.
C:La [hausse] des prix inquiète mes clients.|The rise in prices worries my customers.
G:On m’a [traité] comme un débutant.|I was treated like a beginner.
T:L’entreprise a [licencié] la moitié du personnel.|The company laid off half the staff.
R:Il s’[avère] qu’elle avait raison.|It turns out that she was right.
Z:Le télétravail a ses [limites].|Working from home has its limits.
> L:Pourquoi démissionnez-vous ?|Mes conditions de travail se sont dégradées.
> P:Quand dois-tu rendre ce rapport ?|Je suis censé le rendre demain.
@ Expressions imagées|Sound natural with idioms
? Idioms rarely translate word for word. {**Poser un lapin**} (to put down a rabbit) is to stand someone up.|Learn them whole, with a situation.
= poser un lapin|to stand someone up|🐰 ; avoir le cafard|to feel down|🪳 ; tomber dans les pommes|to faint|🍎 ; coûter les yeux de la tête|to cost a fortune|👀 ; donner sa langue au chat|to give up guessing|🐱 ; avoir la flemme|to not feel like doing it|🦥 ; en faire tout un fromage|to make a fuss|🧀 ; il pleut des cordes|it’s pouring|🌧️ ; du jour au lendemain|overnight ; vendre la mèche|to let the cat out of the bag
T:Elle m’a posé un [lapin] !|She stood me up!
R:J’ai le [cafard] quand il pleut.|I feel down when it rains.
P:Cette voiture coûte les [yeux] de la tête.|This car costs a fortune.
N:J’ai la [flemme] de ranger.|I can’t be bothered to tidy up.
M:Tu donnes ta langue au [chat] ? Merci !|Do you give up? Thank you!
L:Il est tombé dans les [pommes].|He fainted.
G:N’en fais pas tout un [fromage].|Don’t make a fuss about it.
K:Il pleut des [cordes], restons ici.|It’s pouring, let’s stay here.
Z:Qui a [vendu] la mèche ?|Who let the cat out of the bag?
I:Il a tout quitté du jour au [lendemain].|He left everything overnight.
> K:Tu viens courir ?|Non, j’ai la flemme.
> Z:Alors, tu devines ?|Je donne ma langue au chat.
@ Vivre ensemble|Discuss society
? Impersonal statements suit serious topics: **il est regrettable que**, **il est essentiel que** + subjunctive.|**D’autant plus que** all the more so because. **Au même titre que** just as much as.
= une société|a society ; l’égalité|equality|🟰 ; un droit|a right ; une loi|a law|⚖️ ; la pauvreté|poverty ; un bénévole|a volunteer|🙋 ; l’accueil|welcome, reception ; une inégalité|an inequality ; s’engager|to commit oneself ; la solidarité|solidarity
R:L’[accueil] des étrangers dit tout d’un pays.|How it welcomes foreigners says everything about a country.
L:L’accès aux soins est un [droit].|Access to healthcare is a right.
K:Je suis [bénévole] dans une association.|I am a volunteer in an association.
I:Les [inégalités] se creusent.|Inequalities are growing.
H:Cette [loi] a été votée de justesse.|This law was only just passed.
C:Il est essentiel que chacun [puisse] manger.|It’s essential that everyone can eat.
G:La [solidarité], ça commence chez le voisin.|Solidarity starts next door.
T:C’est injuste, d’[autant] plus que rien n’a été expliqué.|It’s unfair, all the more so because nothing was explained.
P:Les jeunes [s’engagent] davantage qu’on ne croit.|Young people are more committed than we think.
Z:Pourquoi les filles gagneraient-elles [moins] ?|Why should girls earn less?
> K:Pourquoi es-tu bénévole ?|Parce que j’ai envie d’être utile.
> H:Que pensez-vous de cette loi ?|Elle va dans le bon sens, mais elle est insuffisante.
## story|Le dîner des désaccords
C|À table ! J’ai une règle ce soir : pas de politique.|Dinner’s ready! I have one rule tonight: no politics.
H|Très bien. Parlons donc de l’école.|Very well. Let’s talk about school, then.
L|L’école, c’est de la politique, Hugo.|School is politics, Hugo.
P|Quant à moi, je préférerais parler du gratin.|As for me, I’d rather talk about the gratin.
?|Quelle est la règle d’Amara ?|ne pas parler de politique|ne pas parler du repas|arriver à l’heure
H|Bien que je respecte votre avis, docteur, les devoirs sont indispensables.|Although I respect your opinion, doctor, homework is essential.
L|Certes, mais des enfants surmenés n’apprennent rien.|Admittedly, but overworked children learn nothing.
Z|Je tiens à souligner que personne ne nous a demandé notre avis.|I’d like to point out that nobody asked for our opinion.
N|Si on m’avait demandé, j’aurais supprimé le lundi.|If I’d been asked, I would have abolished Mondays.
?|Qu’est-ce que Zoé reproche aux adultes ?|de ne pas consulter les enfants|de manger trop vite|de supprimer le lundi
C|Le gratin refroidit pendant que vous vous disputez.|The gratin is getting cold while you argue.
R|Dans mon village, on mangeait d’abord. On était toujours d’accord après.|In my village, we ate first. Afterwards we always agreed.
H|Il s’avère que ce gratin est… un argument remarquable.|It turns out that this gratin is… a remarkable argument.
?|Quelle est la morale de Rose ?|mangez d’abord, vous serez d’accord ensuite|ne mangez jamais ensemble|les disputes sont inutiles à table
## story2|Le concert manqué
T|Ce soir-là, j’aurais pu devenir célèbre.|That evening, I could have become famous.
I|Que s’est-il passé ?|What happened?
T|Un producteur m’attendait dans un café. Je lui ai posé un lapin, sans le vouloir.|A producer was waiting for me in a café. I stood him up, without meaning to.
I|Comment peut-on oublier un rendez-vous pareil ?|How can anyone forget a meeting like that?
?|Qui attendait Théo ?|un producteur|une amie|un professeur
T|Je ne l’ai pas oublié. En chemin, j’ai croisé une vieille dame qui avait raté son bus.|I didn’t forget it. On the way, I came across an old lady who had missed her bus.
T|Il pleuvait des cordes. Je l’ai raccompagnée jusqu’à ce qu’elle soit chez elle.|It was pouring. I walked with her until she was home.
I|Tu le regrettes ?|Do you regret it?
T|Si c’était à refaire, je ferais exactement la même chose.|If I had to do it again, I would do exactly the same thing.
?|Pourquoi Théo a-t-il manqué le rendez-vous ?|il a aidé une vieille dame|il s’est endormi|il a perdu l’adresse
R|Il ne t’a pas dit la suite ? La vieille dame, c’était moi.|Didn’t he tell you the rest? The old lady was me.
R|Et depuis, il mange chez moi tous les dimanches. C’est mieux que la gloire.|And since then, he has eaten at my place every Sunday. It’s better than fame.
?|Qu’a gagné Théo ce soir-là ?|une amitié|un contrat|un parapluie
## radio|Face à face
I|Notre thème : le travail doit-il passer avant tout ?|Our topic: should work come before everything?
P|J’ai longtemps cru que oui. Je suis rentré tard pendant dix ans, faute de savoir dire non.|I long believed so. I came home late for ten years, for want of knowing how to say no.
?|Pourquoi Paul rentrait-il tard ?|il ne savait pas dire non|il habitait loin|il aimait la nuit
P|Un soir, mon fils m’a demandé si j’habitais au bureau. Cela a tout remis en question.|One evening, my son asked me whether I lived at the office. That called everything into question.
?|Qu’est-ce qui l’a fait changer ?|une question de son fils|une lettre de son patron|une maladie
K|Pour ma génération, c’est l’inverse. On nous reproche de ne pas en faire assez, alors que nous sommes épuisés.|For my generation, it’s the opposite. We are blamed for not doing enough, although we are exhausted.
I|Peut-être faudrait-il cesser d’opposer les générations.|Perhaps we should stop setting generations against each other.
?|Quelle est la conclusion d’Inès ?|il ne faut pas opposer les générations|les jeunes travaillent trop peu|le travail passe avant tout`,
`# annecy|Annecy|B2|Style, irony and big ideas
@ Une lettre formelle|Write formally
? Open with **Madame, Monsieur,** and close with **Je vous prie d’agréer, Madame, Monsieur, mes salutations distinguées.**|Useful links: **suite à** following, **en ce qui concerne** regarding, **dans l’attente de** awaiting.
= ci-joint|attached|📎 ; suite à|following, further to ; solliciter|to request ; une candidature|an application|📨 ; dans l’attente de|while awaiting ; un courrier|a letter, mail|✉️ ; bénéficier de|to benefit from ; veuillez|please (formal) ; un engagement|a commitment ; davantage|more, further
I:[Suite] à notre conversation, je vous envoie mon dossier.|Further to our conversation, I am sending you my file.
K:Je me permets de [solliciter] un rendez-vous.|I am taking the liberty of requesting an appointment.
H:[Veuillez] trouver ci-joint mon curriculum vitæ.|Please find attached my CV.
L:Dans l’[attente] de votre réponse, je reste à votre disposition.|I look forward to your reply and remain at your disposal.
P:En ce qui [concerne] le paiement, tout est réglé.|As regards the payment, everything is settled.
C:Je vous serais [reconnaissante] de me répondre rapidement.|I would be grateful for a prompt reply.
R:J’ai bien [reçu] votre courrier du trois mars.|I have received your letter of the third of March.
I:Je souhaiterais en savoir [davantage].|I would like to know more.
T:Nous sommes au [regret] de vous informer que le concert est annulé.|We regret to inform you that the concert is cancelled.
H:Je vous prie d’[agréer] mes salutations distinguées.|Yours faithfully.
> H:Comment terminer cette lettre ?|Par une formule de politesse.
> K:Avez-vous reçu mon dossier ?|Oui, nous l’étudions attentivement.
@ D’ici là, j’aurai fini|Look back from the future
? The futur antérieur: aurai or serai + participle, for what will be done before a point in the future: {Quand tu arriveras, j’**aurai fini**}.|After **quand, dès que, une fois que** French uses the future where English uses the present.
= d’ici là|by then ; une fois que|once ; une étape|a stage, a step|🪜 ; accomplir|to accomplish|🏅 ; un objectif|a goal|🎯 ; une retraite|retirement|🏖️ ; franchir|to cross, to get past ; aussitôt que|as soon as ; à long terme|in the long term ; un bilan|an assessment, a review|📊
K:Quand tu rentreras, j’aurai [terminé].|When you come home, I will have finished.
L:D’ici [là], tout aura changé.|By then, everything will have changed.
P:Une [fois] que tu auras mangé, tu iras mieux.|Once you have eaten, you will feel better.
Z:Dans dix ans, j’aurai [visité] tous les continents.|In ten years, I will have visited every continent.
R:Dès que nous [serons] partis, il pleuvra.|As soon as we have left, it will rain.
I:Il faut se fixer des [objectifs] réalistes.|You have to set yourself realistic goals.
G:À la [retraite], je dormirai le matin.|When I retire, I’ll sleep in the mornings.
H:Faisons le [bilan] de l’année.|Let’s take stock of the year.
C:Nous avons [franchi] une étape importante.|We have passed an important milestone.
T:Tu auras [oublié] cette histoire demain.|You will have forgotten this story tomorrow.
> P:Quand auras-tu fini ?|J’aurai fini d’ici vendredi.
> H:Où vous voyez-vous dans cinq ans ?|J’aurai ouvert mon propre cabinet.
@ L’art de la nuance|Say it with subtlety
? Understatement is very French: **pas mal** quite good, **ce n’est pas bête** that’s clever, **il n’est pas sans talent** he has talent.|**Ne … que** only: {je n’ai **que** dix euros}. **On ne peut plus** + adjective: extremely.
= subtil|subtle ; l’ironie|irony|😏 ; un sous-entendu|an insinuation ; franc|frank ; maladroit|clumsy|🤕 ; un malentendu|a misunderstanding ; sous prétexte que|on the pretext that ; en quelque sorte|in a way ; voire|or even ; vexer|to offend|😤
I:Ce n’est pas [mal] du tout !|It’s really quite good!
T:Il n’est pas [sans] talent.|He is not without talent.
K:Je n’ai [que] cinq minutes.|I only have five minutes.
L:C’est un simple [malentendu].|It’s a simple misunderstanding.
R:Tu l’as [vexé] avec ta remarque.|You offended him with your remark.
H:Votre copie est, disons, [originale].|Your paper is, let’s say, original.
C:C’est difficile, [voire] impossible.|It’s difficult, or even impossible.
G:Je serai [franc] : c’est raté.|I’ll be frank: it’s a failure.
P:C’était on ne peut [plus] clair.|It couldn’t have been clearer.
Z:Il n’est pas venu sous [prétexte] qu’il pleuvait.|He didn’t come on the pretext that it was raining.
> T:Alors, ma chanson ?|Elle n’est pas sans charme.
> C:Tu es fâchée ?|Non, c’était un malentendu.
@ Sciences et avenir|Debate science and progress
? Caution in reporting: the conditional marks what isn’t confirmed. {Le robot **serait** capable de lire}: is reportedly able.|**Il se peut que** + subjunctive: it may be that.
= un chercheur|a researcher|🧑‍🔬 ; une découverte|a discovery|🔭 ; l’intelligence artificielle|artificial intelligence|🤖 ; un progrès|progress ; une donnée|a piece of data|💾 ; remplacer|to replace ; un traitement|a treatment|💉 ; prudent|careful, cautious ; une conséquence|a consequence ; à l’avenir|in future
H:Des [chercheurs] ont fait une découverte majeure.|Researchers have made a major discovery.
K:Ce robot [serait] capable d’apprendre seul.|This robot is reportedly able to learn on its own.
L:Le nouveau [traitement] donne de bons résultats.|The new treatment is giving good results.
I:Il se [peut] que nous nous trompions.|It may be that we are wrong.
P:Nos [données] sont-elles vraiment protégées ?|Is our data really protected?
G:Aucune machine ne [remplacera] mes mains.|No machine will replace my hands.
R:Le [progrès] ne rend pas toujours heureux.|Progress doesn’t always make people happy.
Z:À l’[avenir], on vivra peut-être sur Mars.|In future, we may live on Mars.
C:Soyons [prudents] avant de conclure.|Let’s be cautious before drawing conclusions.
T:Une machine peut-elle [ressentir] la musique ?|Can a machine feel music?
> G:Les robots feront du pain un jour ?|Il se peut que oui, mais il manquera quelque chose.
> L:Que disent les chercheurs ?|Que le traitement serait efficace.
@ Portraits|Paint a person in words
? Before the noun or after it, some adjectives change meaning: {un **grand** homme} a great man, {un homme **grand**} a tall man; {mon **ancien** voisin} my former neighbour, {une maison **ancienne**} an old house.|**Tel** que such as. **Tellement** so, so much.
= un caractère|a personality ; têtu|stubborn|🐴 ; généreux|generous|💝 ; attachant|endearing ; une allure|a look, bearing ; rusé|cunning|🦊 ; se méfier de|to be wary of ; un défaut|a flaw ; une qualité|a quality ; ressembler à|to look like|👯
R:C’était un [grand] homme, dans tous les sens.|He was a great man, in every sense.
C:Elle est [têtue] comme une mule.|She is as stubborn as a mule.
I:Il cache sa timidité [derrière] l’humour.|He hides his shyness behind humour.
L:Zoé [ressemble] de plus en plus à sa grand-mère.|Zoé looks more and more like her grandmother.
K:Mon [ancien] patron m’a tout appris.|My former boss taught me everything.
G:Sous son air bourru, il est d’une grande [générosité].|Beneath his gruff look, he is very generous.
H:[Méfiez]-vous des gens trop polis.|Be wary of people who are too polite.
P:C’est quelqu’un sur qui on peut [compter].|He is someone you can count on.
T:Elle a une [allure] de reine.|She has the bearing of a queen.
Z:Moustache est aussi [rusé] qu’un renard.|Moustache is as cunning as a fox.
> P:Comment décrirais-tu Gaston ?|Bourru, mais profondément généreux.
> K:On peut lui faire confiance ?|Oui, c’est quelqu’un sur qui on peut compter.
@ Le bout du voyage|Say goodbye in style
? Literary French uses the **passé simple** for stories: {il **arriva**}, {elle **prit**}, {ils **furent**}. You only need to recognise it.|To sum up a journey: **au fil de** over the course of, **à mesure que** as.
= un adieu|a farewell|👋 ; au fil de|over the course of ; à mesure que|as (gradually) ; le chemin|the way, the path|🛤️ ; parcourir|to travel through ; nostalgique|nostalgic ; un tournant|a turning point|↪️ ; à jamais|forever ; se souvenir|to remember ; la suite|what comes next
R:À [mesure] que je vieillis, je ris davantage.|As I grow older, I laugh more.
I:Que de [chemin] parcouru !|What a long way we have come!
H:Il était une [fois] un chat qui rêvait de trains.|Once upon a time there was a cat who dreamed of trains.
T:Le train [arriva] à l’aube.|The train arrived at dawn.
K:Je m’en [souviendrai] toute ma vie.|I will remember it all my life.
L:Ce voyage a été un [tournant].|This trip was a turning point.
G:On ne dit pas [adieu], on dit à bientôt.|We don’t say farewell, we say see you soon.
C:Vous allez nous [manquer].|We are going to miss you.
P:Au [fil] des mois, vous avez trouvé votre voix.|Over the months, you have found your voice.
M:La [suite] ? Elle vous appartient.|What comes next? That belongs to you.
> C:Vous partez déjà ?|Oui, mais ce n’est qu’un au revoir.
> M:Prêt pour la suite ?|Plus que jamais !
## story|La machine à pain
H|Gaston, avez-vous lu l’article ? Une machine ferait du pain aussi bon que le vôtre.|Gaston, have you read the article? A machine is said to make bread as good as yours.
G|Une machine… A-t-elle mal au dos à cinq heures du matin ?|A machine… Does its back ache at five in the morning?
H|Justement non. C’est là tout l’intérêt.|Precisely not. That’s the whole point.
?|Que dit l’article ?|une machine ferait d’aussi bon pain|le pain coûtera plus cher|Gaston prendra sa retraite
G|Très bien. Organisons un concours. Qu’elle vienne !|Very well. Let’s hold a contest. Let it come!
C|J’ai goûté les deux, les yeux fermés. L’un est parfait.|I tasted both, with my eyes closed. One is perfect.
G|Et l’autre ?|And the other?
C|L’autre est un peu brûlé, un peu tordu… et j’en veux encore.|The other is a little burnt, a little crooked… and I want more.
?|Quel pain Amara préfère-t-elle ?|le pain imparfait|le pain parfait|aucun des deux
H|Il se peut que la perfection manque de goût.|It may be that perfection lacks flavour.
G|Voilà une phrase que vous auriez dû mettre dans votre roman.|There’s a sentence you should have put in your novel.
H|Vous l’avez donc lu !|So you have read it!
G|J’en suis à la deuxième page. Depuis mars.|I’m on page two. Since March.
?|Où en est Gaston dans le roman ?|à la deuxième page|à la fin|il ne l’a pas ouvert
## story2|Le dernier quai
M|Mesdames et messieurs, notre train entre en gare d’Annecy.|Ladies and gentlemen, our train is arriving at Annecy station.
I|Déjà ? J’ai l’impression que nous sommes partis hier.|Already? I feel as if we left yesterday.
K|Et pourtant, que de chemin parcouru. Au début, je ne savais même pas commander un café.|And yet, what a long way we’ve come. At the start, I couldn’t even order a coffee.
?|Que ne savait pas faire Malik au début ?|commander un café|prendre le train|chanter
R|Quant à moi, j’ai retrouvé une lettre, un ami, et le goût du pain chaud.|As for me, I found a letter, a friend, and the taste of warm bread again.
Z|Moi, j’ai appris que les adultes se trompent souvent.|I learned that adults are often wrong.
L|Et que leur as-tu répondu ?|And what did you answer them?
Z|Rien. Je les laisse progresser.|Nothing. I’m letting them make progress.
?|Qu’a appris Zoé ?|que les adultes se trompent souvent|que les trains sont lents|qu’il faut toujours répondre
M|Bien. Il ne reste qu’une question. Où est passé mon croissant ?|Good. Only one question remains. Where has my croissant gone?
N|Quel croissant ?|What croissant?
M|Enfin ! Quelqu’un a compris mes leçons.|At last! Somebody has understood my lessons.
?|Qui a pris le croissant ?|Nino|Gaston|personne
## radio|La dernière émission
M|Chers auditeurs, voici ma dernière émission de la saison.|Dear listeners, this is my last programme of the season.
M|On m’a souvent demandé pourquoi un chat dirigeait un train.|I have often been asked why a cat was running a train.
?|Qu’a-t-on souvent demandé à Moustache ?|pourquoi il dirige un train|pourquoi il porte un chapeau|pourquoi il dort
M|La vérité, c’est que je m’étais endormi dans un wagon, et que personne n’a osé me réveiller.|The truth is that I had fallen asleep in a carriage, and nobody dared to wake me.
?|Comment tout a-t-il commencé ?|il s’était endormi dans un wagon|il avait acheté un billet|il avait réussi un examen
M|Comme quoi, il suffit parfois de monter dans le mauvais train pour arriver au bon endroit.|Which goes to show that sometimes you only need to board the wrong train to reach the right place.
M|Continuez à parler, à vous tromper et à recommencer. À très bientôt !|Keep speaking, making mistakes and starting again. See you very soon!
?|Quel est son dernier conseil ?|continuer malgré les erreurs|ne jamais prendre le train|dormir davantage`
] };
