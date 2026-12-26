// Defterim — Le Voyage: a train trip through France. All text written for this app.
// words: french | english | türkçe | picture
// lines: speaker : french with one [gap] | english | türkçe     speakers: see cast
// replies: speaker : what they say | good answer | bad | bad
// story / radio: speaker | french | english | türkçe     questions: ? | question | right | wrong | wrong
window.TRIP = {
cast: { M: 'Moustache', I: 'Inès', G: 'Gaston', Z: 'Zoé', K: 'Malik', L: 'Lucie', P: 'Paul', N: 'Nino', R: 'Mamie Rose', C: 'Amara', H: 'Monsieur Hugo', T: 'Théo' },
// who they are: english | türkçe | what they say | english | türkçe
friends: {
M: `The conductor|Kondüktör|Bonjour ! En voiture !|Hello! All aboard!|Merhaba! Herkes trene!`,
I: `Travels with you|Yol arkadaşın|Moi, j’adore les voyages.|I love travelling.|Ben yolculuğa bayılırım.`,
L: `Mother of Inès, Zoé and Nino, a doctor|İnès, Zoé ve Nino’nun annesi, doktor|Je suis médecin et j’ai trois enfants.|I am a doctor and I have three children.|Doktorum ve üç çocuğum var.`,
P: `Their father, needs his coffee|Babaları, kahvesiz yapamaz|Un café, et tout va bien !|A coffee, and all is well!|Bir kahve, her şey yolunda!`,
Z: `The little sister|Küçük kız kardeş|Je suis petite, mais je sais tout !|I am small, but I know everything!|Küçüğüm ama her şeyi bilirim!`,
N: `The little brother, never sits still|Küçük erkek kardeş, yerinde duramaz|Tu joues au ballon avec moi ?|Will you play ball with me?|Benimle top oynar mısın?`,
K: `Student in Lyon|Lyon’da öğrenci|Bienvenue chez moi, à Lyon !|Welcome to my place, in Lyon!|Evime, Lyon’a hoş geldin!`,
R: `Malik’s grandmother|Malik’in büyükannesi|Il fait froid ? Voici une écharpe.|Is it cold? Here is a scarf.|Hava soğuk mu? İşte bir atkı.`,
G: `The baker|Fırıncı|Mon pain est encore chaud !|My bread is still hot!|Ekmeğim hâlâ sıcak!`,
C: `The cook|Aşçı|Qui veut une crêpe ?|Who wants a crêpe?|Kim krep ister?`,
H: `The teacher|Öğretmen|Écoutez bien et répétez.|Listen carefully and repeat.|İyi dinleyin ve tekrar edin.`,
T: `The street musician|Sokak müzisyeni|Je chante dans toutes les gares.|I sing in every station.|Bütün garlarda şarkı söylerim.`,
B: `Biscuit, Gaston’s dog|Biscuit, Gaston’un köpeği|||`
},
cheers: { good: ['Super !', 'Bravo !', 'Parfait !', 'Très bien !', 'Génial !'], bad: ['Presque !', 'Courage !', 'On continue !'], end: ['Quel voyage !', 'En voiture !'] },
cities: [
{ id: 'paris', name: 'Paris', fr: 'La première gare', sky: 'paris',
stops: [
{ name: 'Au café', goal: 'Order at a café',
tip: `Kibarca istemek için **je voudrais** de: Je voudrais un café.
Sayılan bir şeyde **un** ya da **une**, sayılmayan bir şeyde **du**, **de la** ya da **de l’** kullanılır: un café, du lait, de l’eau.`,
words: `un café|a coffee|kahve|☕
un thé|a tea|çay|🍵
un croissant|a croissant|kruvasan|🥐
de l’eau|water|su|💧
du lait|milk|süt|🥛
un jus d’orange|an orange juice|portakal suyu|🍊
du sucre|sugar|şeker|
et|and|ve|
avec|with|ile|
sans|without|-siz, -sız|`,
lines: `I:Un [café], s’il vous plaît.|A coffee, please.|Bir kahve, lütfen.
G:Bonjour, vous [désirez] ?|Hello, what would you like?|Merhaba, ne alırsınız?
P:Je voudrais un [thé].|I would like a tea.|Bir çay istiyorum.
I:Un thé et un [croissant].|A tea and a croissant.|Bir çay ve bir kruvasan.
Z:Je voudrais du [lait].|I would like some milk.|Biraz süt istiyorum.
K:Un café [avec] du sucre.|A coffee with sugar.|Şekerli bir kahve.
I:Un café [sans] sucre.|A coffee without sugar.|Şekersiz bir kahve.
M:De l’[eau], s’il vous plaît.|Water, please.|Su, lütfen.
G:Voilà un [jus] d’orange.|Here is an orange juice.|İşte bir portakal suyu.
L:Merci, c’est très [bon].|Thank you, it’s very good.|Teşekkürler, çok lezzetli.`,
replies: `G:Vous désirez ?|Un café, s’il vous plaît.|Au revoir, papa.|Je suis un chat.
G:Avec du sucre ?|Non, sans sucre.|Oui, c’est ma sœur.|Il est grand.` },
{ name: 'Enchanté', goal: 'Greet new people',
tip: `**Tu** arkadaşa, **vous** tanımadığın kişiye ya da birden çok kişiye söylenir.
Ça va ? hem soru hem cevaptır: Ça va ? – Oui, ça va.
Enchanté erkek için, enchantée kadın için yazılır, okunuşu aynıdır.`,
words: `bonjour|hello|merhaba|👋
bonsoir|good evening|iyi akşamlar|🌙
au revoir|goodbye|hoşça kal|
merci|thank you|teşekkürler|
oui|yes|evet|👍
non|no|hayır|👎
un homme|a man|adam|👨
une femme|a woman|kadın|👩
un ami|a friend|arkadaş|🧑‍🤝‍🧑
moi|me|ben, beni|`,
lines: `M:Bonjour, je m’[appelle] Moustache.|Hello, my name is Moustache.|Merhaba, benim adım Moustache.
I:[Enchantée], moi c’est Inès.|Pleased to meet you, I’m Inès.|Memnun oldum, ben İnès.
K:Comment tu t’[appelles] ?|What is your name?|Adın ne?
Z:Salut, ça [va] ?|Hi, how are you?|Selam, nasılsın?
K:Oui, ça va [bien], merci.|Yes, I’m fine, thank you.|Evet, iyiyim, teşekkürler.
G:[Bonsoir], madame.|Good evening, madam.|İyi akşamlar, hanımefendi.
I:Malik est un [ami].|Malik is a friend.|Malik bir arkadaş.
M:Qui est cette [femme] ?|Who is this woman?|Bu kadın kim?
H:Au [revoir], à demain !|Goodbye, see you tomorrow!|Hoşça kal, yarın görüşürüz!
N:[Merci] beaucoup, monsieur.|Thank you very much, sir.|Çok teşekkür ederim, beyefendi.`,
replies: `K:Comment tu t’appelles ?|Je m’appelle Inès.|Ça va bien, merci.|Un thé, s’il vous plaît.
Z:Salut, ça va ?|Oui, ça va bien.|Non, sans sucre.|Au café.` },
{ name: 'Ma famille', goal: 'Talk about your family',
tip: `Benim: erkek kelimede **mon**, dişi kelimede **ma**, çoğulda **mes**: mon père, ma mère, mes parents.
**J’ai** sahibim demek: J’ai un frère, bir erkek kardeşim var.`,
words: `une mère|a mother|anne|👩‍👦
un père|a father|baba|👨‍👧
un frère|a brother|erkek kardeş|👦
une sœur|a sister|kız kardeş|👧
un bébé|a baby|bebek|👶
une grand-mère|a grandmother|büyükanne|👵
un grand-père|a grandfather|büyükbaba|👴
une famille|a family|aile|👨‍👩‍👧‍👦
un chat|a cat|kedi|🐱
un chien|a dog|köpek|🐶`,
lines: `Z:J’ai un [frère].|I have a brother.|Bir erkek kardeşim var.
I:Ma [sœur] s’appelle Zoé.|My sister is called Zoé.|Kız kardeşimin adı Zoé.
K:Tu as des [enfants] ?|Do you have children?|Çocukların var mı?
P:Voici ma [famille].|Here is my family.|İşte ailem.
N:Mon [père] aime le café.|My father likes coffee.|Babam kahveyi sever.
I:Ma [mère] est au travail.|My mother is at work.|Annem işte.
G:J’ai deux [chiens].|I have two dogs.|İki köpeğim var.
Z:Moustache est un [chat].|Moustache is a cat.|Moustache bir kedi.
K:Ma [grand-mère] est gentille.|My grandmother is kind.|Büyükannem naziktir.
M:Je n’ai [pas] de frère.|I don’t have a brother.|Erkek kardeşim yok.`,
replies: `K:Tu as des frères ?|Oui, j’ai deux frères.|Oui, il est là-bas.|Non, merci beaucoup.
G:C’est ta sœur ?|Oui, elle s’appelle Zoé.|Oui, avec du lait.|Non, je suis au café.` },
{ name: 'Il est comment ?', goal: 'Describe people',
tip: `Sıfat kişiye uyar. Kadın için çoğu zaman sona **-e** eklenir: il est grand, elle est grande.
**Je suis, tu es, il est, elle est**: ben -im, sen -sin, o.`,
words: `grand|tall, big|uzun, büyük|🦒
petit|small, short|küçük, kısa|🐁
jeune|young|genç|
vieux|old|yaşlı, eski|
gentil|kind|nazik|
drôle|funny|komik|🤡
fatigué|tired|yorgun|😴
content|happy|mutlu, memnun|😊
triste|sad|üzgün|😢
très|very|çok|`,
lines: `I:Malik est très [grand].|Malik is very tall.|Malik çok uzun.
Z:Je suis [petite].|I am small.|Ben küçüğüm.
K:Gaston est [vieux] mais drôle.|Gaston is old but funny.|Gaston yaşlı ama komik.
L:Tu es [fatigué] ?|Are you tired?|Yorgun musun?
M:Je suis un chat très [content].|I am a very happy cat.|Ben çok mutlu bir kediyim.
K:Elle est jeune et [gentille].|She is young and kind.|O genç ve nazik.
T:Pourquoi tu es [triste] ?|Why are you sad?|Neden üzgünsün?
Z:Mon frère n’est pas [drôle].|My brother is not funny.|Erkek kardeşim komik değil.
R:Zoé est une [petite] fille.|Zoé is a little girl.|Zoé küçük bir kız.
I:Nous [sommes] contents.|We are happy.|Biz mutluyuz.`,
replies: `G:Tu es fatigué ?|Oui, je suis très fatigué.|Oui, un croissant.|Non, elle est petite.
K:Zoé est comment ?|Elle est petite et drôle.|Elle est au café.|Un jus d’orange.` },
{ name: 'Au marché', goal: 'Say what you want to buy',
tip: `**Je veux** istiyorum, **je voudrais** daha kibar.
Fiyat sormak için: C’est combien ?
Çoğulda **des** kullanılır ve sondaki -s okunmaz: des pommes.`,
words: `une pomme|an apple|elma|🍎
une banane|a banana|muz|🍌
une tomate|a tomato|domates|🍅
du pain|bread|ekmek|🥖
du fromage|cheese|peynir|🧀
un œuf|an egg|yumurta|🥚
un sac|a bag|çanta, poşet|👜
cher|expensive|pahalı|💸
combien|how much|ne kadar|
un euro|a euro|euro|💶`,
lines: `I:Je voudrais des [pommes].|I would like some apples.|Elma istiyorum.
K:C’est [combien] ?|How much is it?|Ne kadar?
G:C’est trois [euros].|It’s three euros.|Üç euro.
I:C’est trop [cher] !|It’s too expensive!|Çok pahalı!
N:Je [veux] une banane.|I want a banana.|Bir muz istiyorum.
G:Le [fromage] est très bon.|The cheese is very good.|Peynir çok güzel.
K:Vous avez des [œufs] ?|Do you have eggs?|Yumurtanız var mı?
C:Je prends du [pain] et des tomates.|I’ll take bread and tomatoes.|Ekmek ve domates alıyorum.
G:Vous voulez un [sac] ?|Do you want a bag?|Poşet ister misiniz?
Z:J’[achète] deux pommes.|I am buying two apples.|İki elma alıyorum.`,
replies: `G:Vous voulez un sac ?|Oui, s’il vous plaît.|Il est très grand.|Je m’appelle Zoé.
K:C’est combien ?|C’est deux euros.|C’est mon frère.|C’est un chat.` },
{ name: 'Où est ma clé ?', goal: 'Ask where your things are',
tip: `**Où est… ?** tek şey için, **Où sont… ?** çok şey için.
**Dans** içinde, **sur** üstünde, **sous** altında: la clé est sous la table.`,
words: `une clé|a key|anahtar|🔑
un téléphone|a phone|telefon|📱
un livre|a book|kitap|📖
des lunettes|glasses|gözlük|👓
une valise|a suitcase|bavul|🧳
une table|a table|masa|
où|where|nerede|
dans|in|içinde|
sur|on|üstünde|
sous|under|altında|`,
lines: `K:Où est ma [clé] ?|Where is my key?|Anahtarım nerede?
P:La clé est [sur] la table.|The key is on the table.|Anahtar masanın üstünde.
M:Le chat est [sous] la chaise.|The cat is under the chair.|Kedi sandalyenin altında.
R:Où sont mes [lunettes] ?|Where are my glasses?|Gözlüğüm nerede?
Z:Mon livre est [dans] le sac.|My book is in the bag.|Kitabım çantanın içinde.
K:Je cherche mon [téléphone].|I am looking for my phone.|Telefonumu arıyorum.
I:Ma [valise] est ici.|My suitcase is here.|Bavulum burada.
H:Ce n’est pas mon [livre].|It is not my book.|Bu benim kitabım değil.
Z:Le téléphone est [là-bas].|The phone is over there.|Telefon orada.
M:Où [sont] les valises ?|Where are the suitcases?|Bavullar nerede?`,
replies: `G:Où sont mes lunettes ?|Elles sont sur la table.|Elles sont gentilles.|Elles sont trois.
K:C’est ta valise ?|Oui, merci beaucoup !|Oui, avec du sucre.|Non, elle est jeune.` }
],
story: { name: 'Le chat et le croissant', goal: 'A story at the station', text: `G|Bonjour Inès ! Vous désirez ?|Hello Inès! What would you like?|Merhaba İnès! Ne alırsınız?
I|Bonjour Gaston. Un café et un croissant, s’il vous plaît.|Hello Gaston. A coffee and a croissant, please.|Merhaba Gaston. Bir kahve ve bir kruvasan, lütfen.
G|Voilà ! Le croissant est sur la table.|Here you are! The croissant is on the table.|Buyurun! Kruvasan masanın üstünde.
?|Que veut Inès ?|un café et un croissant|un thé et du pain|un jus d’orange
I|Merci. Oh, mon téléphone ! Où est mon téléphone ?|Thank you. Oh, my phone! Where is my phone?|Teşekkürler. Ah, telefonum! Telefonum nerede?
G|Il est dans votre sac.|It is in your bag.|Çantanızın içinde.
I|Ah oui, merci. Mais… où est mon croissant ?|Oh yes, thank you. But… where is my croissant?|Ah evet, teşekkürler. Ama… kruvasanım nerede?
?|Où est le téléphone ?|dans le sac|sur la table|sous la chaise
G|Je ne sais pas. Il n’est pas sur la table !|I don’t know. It is not on the table!|Bilmiyorum. Masanın üstünde değil!
I|Regardez, sous la table ! Il y a un chat !|Look, under the table! There is a cat!|Bakın, masanın altında! Bir kedi var!
M|Bonjour. Je m’appelle Moustache.|Hello. My name is Moustache.|Merhaba. Benim adım Moustache.
I|Moustache, tu as mon croissant ?|Moustache, do you have my croissant?|Moustache, kruvasanım sende mi?
M|Non, madame. Je suis un chat très gentil.|No, madam. I am a very kind cat.|Hayır hanımefendi. Ben çok nazik bir kediyim.
G|Et ça, dans ton chapeau ?|And that, in your hat?|Peki ya şapkandaki ne?
M|Ah… c’est très bon, merci !|Ah… it’s very good, thank you!|Ah… çok lezzetli, teşekkürler!
?|Où est le croissant ?|dans le chapeau de Moustache|dans le sac d’Inès|au marché` },
story2: { name: 'Dimanche en famille', goal: 'Meet the whole family', text: `L|Bonjour ! Je suis Lucie, la mère d’Inès.|Hello! I am Lucie, Inès’s mother.|Merhaba! Ben Lucie, İnès’in annesiyim.
P|Et moi, je suis Paul, le père. Je cherche mon café.|And I am Paul, the father. I am looking for my coffee.|Ben de Paul, baba. Kahvemi arıyorum.
L|Ton café est sur la table, Paul.|Your coffee is on the table, Paul.|Kahven masanın üstünde, Paul.
?|Que cherche Paul ?|son café|ses lunettes|son sac
N|Maman ! Où est mon ballon ?|Mum! Where is my ball?|Anne! Topum nerede?
Z|Nino, ton ballon n’est pas dans la maison !|Nino, your ball is not in the house!|Nino, topun evde değil!
I|Il est sous la chaise ?|Is it under the chair?|Sandalyenin altında mı?
N|Non ! Sous la chaise, il y a un chien !|No! Under the chair, there is a dog!|Hayır! Sandalyenin altında bir köpek var!
?|Qu’y a-t-il sous la chaise ?|un chien|un ballon|un chat
G|Pardon, madame. C’est mon chien, Biscuit.|Sorry, madam. It’s my dog, Biscuit.|Affedersiniz hanımefendi. Bu benim köpeğim Biscuit.
Z|Il est très gentil. Et il a le ballon !|He is very nice. And he has the ball!|Çok uslu. Top da onda!
P|Et il a mon croissant aussi…|And he has my croissant too…|Kruvasanım da onda…
L|Un café pour Gaston, et un croissant pour Biscuit !|A coffee for Gaston, and a croissant for Biscuit!|Gaston’a bir kahve, Biscuit’ye bir kruvasan!
?|Qui a le ballon ?|Biscuit|Nino|Zoé` },
radio: { name: 'Radio Gare', goal: 'Listen to the station radio', text: `M|Bonjour et bienvenue à Radio Gare ! Je suis Moustache.|Hello and welcome to Station Radio! I am Moustache.|Merhaba, Gar Radyosu’na hoş geldiniz! Ben Moustache.
M|Aujourd’hui, Gaston est au marché.|Today, Gaston is at the market.|Bugün Gaston pazarda.
?|Où est Gaston ?|au marché|au café|à la maison
M|Il achète des pommes, du fromage et six œufs.|He is buying apples, cheese and six eggs.|Elma, peynir ve altı yumurta alıyor.
?|Combien d’œufs achète Gaston ?|six|deux|dix
M|Mais Gaston est triste. Il cherche ses lunettes.|But Gaston is sad. He is looking for his glasses.|Ama Gaston üzgün. Gözlüğünü arıyor.
?|Que cherche Gaston ?|ses lunettes|son téléphone|ses clés
M|Gaston, vos lunettes sont sur votre tête ! Au revoir !|Gaston, your glasses are on your head! Goodbye!|Gaston, gözlüğünüz başınızda! Hoşça kalın!
?|Où sont les lunettes ?|sur sa tête|dans son sac|sous la table` } },

{ id: 'lyon', name: 'Lyon', fr: 'Entre deux rivières', sky: 'lyon',
stops: [
{ name: 'Tu viens d’où ?', goal: 'Say where you are from',
tip: `Ülke dişiyse **de** ve **en**: Je viens de Turquie, j’habite en Turquie.
Şehirlerde **à** kullanılır: J’habite à Lyon.
Dil adları küçük harfle yazılır: je parle français.`,
words: `la France|France|Fransa|🇫🇷
la Turquie|Turkey|Türkiye|🇹🇷
l’Italie|Italy|İtalya|🇮🇹
l’Espagne|Spain|İspanya|🇪🇸
une langue|a language|dil|
français|French|Fransızca|
anglais|English|İngilizce|
une ville|a city|şehir|🏙️
habiter|to live|oturmak, yaşamak|
parler|to speak|konuşmak|💬`,
lines: `K:Tu viens d’[où] ?|Where are you from?|Nerelisin?
I:Je [viens] de Turquie.|I come from Turkey.|Türkiye’den geliyorum.
Z:J’[habite] à Lyon.|I live in Lyon.|Lyon’da yaşıyorum.
H:Tu parles [français] ?|Do you speak French?|Fransızca konuşuyor musun?
I:Oui, je parle un [peu] français.|Yes, I speak a little French.|Evet, biraz Fransızca konuşuyorum.
T:Lyon est une belle [ville].|Lyon is a beautiful city.|Lyon güzel bir şehir.
M:Je [parle] trois langues.|I speak three languages.|Üç dil konuşuyorum.
K:Ma mère vient d’[Italie].|My mother comes from Italy.|Annem İtalya’dan geliyor.
Z:Nous [habitons] en France.|We live in France.|Fransa’da yaşıyoruz.
I:J’[apprends] le français.|I am learning French.|Fransızca öğreniyorum.`,
replies: `K:Tu viens d’où ?|Je viens de Turquie.|Je viens demain.|Je vais bien.
G:Vous parlez français ?|Oui, un peu.|Oui, trois euros.|Non, il est grand.` },
{ name: 'Tout droit !', goal: 'Ask for directions',
tip: `**À droite** sağa, **à gauche** sola, **tout droit** dümdüz. Droit ile droite karışmasın: droite sonundaki t okunur.
De + le birleşir: **à côté du** café, à côté de la gare.`,
words: `une rue|a street|sokak|🛣️
une gare|a train station|gar|🚉
un musée|a museum|müze|🏛️
un hôtel|a hotel|otel|🏨
un pont|a bridge|köprü|🌉
à droite|to the right|sağa|➡️
à gauche|to the left|sola|⬅️
tout droit|straight ahead|dümdüz|⬆️
près de|near|-e yakın|
loin|far|uzak|`,
lines: `I:Pardon, où est la [gare] ?|Excuse me, where is the station?|Affedersiniz, gar nerede?
T:Allez tout [droit].|Go straight ahead.|Dümdüz gidin.
K:Tourne à [gauche].|Turn left.|Sola dön.
H:Le musée est à [droite].|The museum is on the right.|Müze sağda.
Z:C’est [loin] ?|Is it far?|Uzak mı?
K:Non, c’est à cinq [minutes].|No, it’s five minutes away.|Hayır, beş dakika uzakta.
I:Je [cherche] mon hôtel.|I am looking for my hotel.|Otelimi arıyorum.
M:L’hôtel est [près] du pont.|The hotel is near the bridge.|Otel köprünün yakınında.
R:C’est dans cette [rue].|It’s in this street.|Bu sokakta.
I:Le musée est à [côté] du café.|The museum is next to the café.|Müze kafenin yanında.`,
replies: `I:Pardon, où est le musée ?|Allez tout droit.|Je suis content.|Du pain, s’il vous plaît.
Z:C’est loin ?|Non, c’est à cinq minutes.|Non, c’est mon père.|Oui, il est gentil.` },
{ name: 'À la boulangerie', goal: 'Order at a bakery',
tip: `Yemek yemek: **je mange, tu manges, il mange**. Üçünün okunuşu aynıdır.
Öğün adları: le petit déjeuner kahvaltı, le déjeuner öğle yemeği, le dîner akşam yemeği.`,
words: `une boulangerie|a bakery|fırın|🏪
une baguette|a baguette|baget|🥖
un gâteau|a cake|pasta, kek|🎂
un sandwich|a sandwich|sandviç|🥪
une salade|a salad|salata|🥗
du chocolat|chocolate|çikolata|🍫
le petit déjeuner|breakfast|kahvaltı|🍳
le déjeuner|lunch|öğle yemeği|🍽️
manger|to eat|yemek yemek|
avoir faim|to be hungry|acıkmak|`,
lines: `K:Une [baguette], s’il vous plaît.|A baguette, please.|Bir baget, lütfen.
N:J’ai [faim] !|I am hungry!|Acıktım!
G:Et avec [ceci] ?|Anything else?|Başka bir şey?
I:C’est [tout], merci.|That’s all, thank you.|Hepsi bu, teşekkürler.
Z:Je veux un [gâteau] au chocolat.|I want a chocolate cake.|Çikolatalı pasta istiyorum.
K:Je [mange] un sandwich.|I am eating a sandwich.|Sandviç yiyorum.
C:Tu manges [quoi] au petit déjeuner ?|What do you eat for breakfast?|Kahvaltıda ne yersin?
G:Le pain est [chaud].|The bread is hot.|Ekmek sıcak.
M:La boulangerie est [ouverte].|The bakery is open.|Fırın açık.
L:À midi, je mange une [salade].|At noon, I eat a salad.|Öğlen salata yerim.`,
replies: `G:Et avec ceci ?|C’est tout, merci.|C’est à gauche.|C’est ma mère.
K:Tu as faim ?|Oui, je veux un sandwich.|Oui, je parle anglais.|Non, il est triste.` },
{ name: 'Viens chez moi', goal: 'Invite a friend over',
tip: `**Chez** birinin evinde ya da evine: chez moi bende, chez Malik Malik’te.
Davet etmek için: Tu veux venir ? Kabul etmek için: Avec plaisir !`,
words: `une maison|a house|ev|🏠
un appartement|a flat|daire|🏢
une chambre|a bedroom|yatak odası|🛏️
une cuisine|a kitchen|mutfak|
un jardin|a garden|bahçe|🌳
une porte|a door|kapı|🚪
une fenêtre|a window|pencere|🪟
ce soir|this evening|bu akşam|🌆
demain|tomorrow|yarın|
venir|to come|gelmek|`,
lines: `K:Tu veux [venir] chez moi ?|Do you want to come to my place?|Bana gelmek ister misin?
I:Avec [plaisir] !|With pleasure!|Memnuniyetle!
K:Voici mon [appartement].|Here is my flat.|İşte dairem.
C:Ta [cuisine] est très belle.|Your kitchen is very beautiful.|Mutfağın çok güzel.
Z:Ma [chambre] est petite.|My bedroom is small.|Yatak odam küçük.
R:Il y a un [jardin] derrière la maison.|There is a garden behind the house.|Evin arkasında bir bahçe var.
M:Ouvrez la [porte] !|Open the door!|Kapıyı açın!
Z:Le chat est à la [fenêtre].|The cat is at the window.|Kedi pencerede.
I:Tu es libre [demain] ?|Are you free tomorrow?|Yarın boş musun?
K:Non, mais je suis libre ce [soir].|No, but I am free this evening.|Hayır, ama bu akşam boşum.`,
replies: `K:Tu veux venir chez moi ?|Avec plaisir !|À gauche du pont.|Il est vieux.
I:Tu es libre demain ?|Désolé, demain je travaille.|Désolé, c’est du pain.|Oui, elle est verte.` },
{ name: 'Au travail', goal: 'Talk about jobs',
tip: `Meslek söylerken un, une kullanılmaz: Je suis médecin, ben doktorum.
Bazı mesleklerin dişisi değişir: boulanger, boulangère; vendeur, vendeuse.`,
words: `un médecin|a doctor|doktor|🧑‍⚕️
un professeur|a teacher|öğretmen|🧑‍🏫
un boulanger|a baker|fırıncı|🧑‍🍳
un étudiant|a student|üniversite öğrencisi|🧑‍🎓
un vendeur|a salesman|satıcı|
un bureau|an office|ofis|🖥️
un hôpital|a hospital|hastane|🏥
une école|a school|okul|🏫
travailler|to work|çalışmak|💼
aujourd’hui|today|bugün|📅`,
lines: `L:Je suis [médecin].|I am a doctor.|Ben doktorum.
K:Tu fais [quoi] dans la vie ?|What do you do for a living?|Ne iş yapıyorsun?
G:Je [travaille] à la boulangerie.|I work at the bakery.|Fırında çalışıyorum.
K:Je suis [étudiant] à Lyon.|I am a student in Lyon.|Lyon’da öğrenciyim.
Z:Mon [professeur] est très drôle.|My teacher is very funny.|Öğretmenim çok komik.
L:L’[hôpital] est loin d’ici.|The hospital is far from here.|Hastane buradan uzak.
M:Les chats ne [travaillent] pas.|Cats don’t work.|Kediler çalışmaz.
N:Aujourd’hui, je vais à l’[école].|Today, I am going to school.|Bugün okula gidiyorum.
K:Mon père [travaille] dans un bureau.|My father works in an office.|Babam bir ofiste çalışıyor.
G:J’[aime] mon travail.|I like my job.|İşimi seviyorum.`,
replies: `K:Tu fais quoi dans la vie ?|Je suis professeur.|Je suis fatigué.|Je suis à la fenêtre.
I:Où travaille Gaston ?|À la boulangerie.|Avec du beurre.|Demain matin.` },
{ name: 'Une journée', goal: 'Describe your day',
tip: `Saat sormak için: Quelle heure est-il ? Cevap: Il est huit heures.
Kendine yapılan işlerde **me, te, se** gelir: je me lève kalkıyorum, tu te couches yatıyorsun.`,
words: `le matin|the morning|sabah|🌅
le soir|the evening|akşam|🌇
la nuit|the night|gece|🌃
une heure|an hour|saat|🕐
une douche|a shower|duş|🚿
un train|a train|tren|🚆
se lever|to get up|kalkmak|⏰
dormir|to sleep|uyumak|😴
lire|to read|okumak|📖
toujours|always|her zaman|`,
lines: `K:Quelle [heure] est-il ?|What time is it?|Saat kaç?
R:Il est huit [heures].|It is eight o’clock.|Saat sekiz.
G:Je me [lève] à cinq heures.|I get up at five o’clock.|Saat beşte kalkarım.
P:Le [matin], je prends une douche.|In the morning, I take a shower.|Sabahları duş alırım.
K:Je [prends] le train à neuf heures.|I take the train at nine o’clock.|Saat dokuzda trene binerim.
Z:Le soir, je [lis] un livre.|In the evening, I read a book.|Akşamları kitap okurum.
M:Je [dors] toujours l’après-midi.|I always sleep in the afternoon.|Öğleden sonraları hep uyurum.
H:Tu te [couches] à quelle heure ?|What time do you go to bed?|Saat kaçta yatarsın?
K:Le train [part] dans dix minutes.|The train leaves in ten minutes.|Tren on dakika sonra kalkıyor.
Z:La [nuit], le chat mange tout.|At night, the cat eats everything.|Geceleri kedi her şeyi yer.`,
replies: `K:Quelle heure est-il ?|Il est neuf heures.|Il est français.|Il est dans le jardin.
I:Tu te lèves à quelle heure ?|À sept heures.|À droite.|À la gare.` }
],
story: { name: 'Une soirée chez Malik', goal: 'A story in Lyon', text: `K|Allô, Inès ? Tu veux venir chez moi ce soir ?|Hello, Inès? Do you want to come to my place this evening?|Alo, İnès? Bu akşam bana gelmek ister misin?
I|Avec plaisir ! À quelle heure ?|With pleasure! At what time?|Memnuniyetle! Saat kaçta?
K|À huit heures. J’habite près du pont.|At eight o’clock. I live near the bridge.|Saat sekizde. Köprünün yakınında oturuyorum.
?|Où habite Malik ?|près du pont|près de la gare|à l’hôtel
I|Je suis dans la rue. C’est à droite ou à gauche ?|I am in the street. Is it on the right or the left?|Sokaktayım. Sağda mı solda mı?
Z|À gauche ! Je suis à la fenêtre !|On the left! I am at the window!|Solda! Ben penceredeyim!
I|Bonsoir ! Voici un gâteau au chocolat.|Good evening! Here is a chocolate cake.|İyi akşamlar! İşte çikolatalı bir pasta.
K|Merci ! Pose le gâteau dans la cuisine.|Thank you! Put the cake in the kitchen.|Teşekkürler! Pastayı mutfağa koy.
?|Qu’apporte Inès ?|un gâteau au chocolat|une baguette|une salade
Z|J’ai faim ! On mange le gâteau ?|I’m hungry! Shall we eat the cake?|Acıktım! Pastayı yiyelim mi?
K|Oui, mais… la cuisine est vide !|Yes, but… the kitchen is empty!|Evet, ama… mutfak boş!
I|La fenêtre est ouverte. Et il y a du chocolat sur la porte.|The window is open. And there is chocolate on the door.|Pencere açık. Kapıda da çikolata var.
M|Bonsoir. Je travaille ici, dans le jardin.|Good evening. I am working here, in the garden.|İyi akşamlar. Burada, bahçede çalışıyorum.
Z|Moustache ! Les chats ne travaillent pas !|Moustache! Cats don’t work!|Moustache! Kediler çalışmaz!
M|C’est vrai. Mais les chats ont toujours faim.|That’s true. But cats are always hungry.|Doğru. Ama kediler hep açtır.
?|Qui a mangé le gâteau ?|Moustache|Zoé|Malik` },
story2: { name: 'La soupe d’Amara', goal: 'A story in the kitchen', text: `C|Bonsoir ! Ce soir, je fais une grande soupe.|Good evening! This evening, I am making a big soup.|İyi akşamlar! Bu akşam büyük bir çorba yapıyorum.
R|Avec quoi, Amara ?|With what, Amara?|Neyle, Amara?
C|Avec des tomates, de l’eau et du sel.|With tomatoes, water and salt.|Domates, su ve tuzla.
?|Que fait Amara ?|une soupe|un gâteau|une salade
H|Moi, je n’aime pas les tomates.|I don’t like tomatoes.|Ben domates sevmem.
R|Hugo ! Vous êtes professeur, pas un bébé !|Hugo! You are a teacher, not a baby!|Hugo! Siz öğretmensiniz, bebek değil!
T|J’ai une idée. Je chante, et Hugo mange.|I have an idea. I sing, and Hugo eats.|Bir fikrim var. Ben şarkı söylerim, Hugo da yer.
?|Quelle est l’idée de Théo ?|il chante et Hugo mange|il fait la soupe|il part en train
H|D’accord… Oh ! C’est très bon !|All right… Oh! It’s very good!|Tamam… Aa! Çok lezzetli!
C|Merci ! Vous voulez encore de la soupe ?|Thank you! Do you want more soup?|Teşekkürler! Biraz daha çorba ister misiniz?
H|Oui, avec plaisir. Mais… où est ma soupe ?|Yes, with pleasure. But… where is my soup?|Evet, memnuniyetle. Ama… çorbam nerede?
R|Regardez à la fenêtre. Un chat, avec un chapeau.|Look at the window. A cat, with a hat.|Pencereye bakın. Şapkalı bir kedi.
M|Bonsoir. Elle est un peu chaude, mais très bonne.|Good evening. It is a little hot, but very good.|İyi akşamlar. Biraz sıcak ama çok lezzetli.
?|Qui a la soupe de Hugo ?|le chat|Théo|Amara` },
radio: { name: 'Radio Lyon', goal: 'Listen to the morning radio', text: `M|Il est sept heures. Bonjour, Lyon !|It is seven o’clock. Hello, Lyon!|Saat yedi. Merhaba Lyon!
?|Quelle heure est-il ?|sept heures|huit heures|midi
M|Aujourd’hui, je parle avec Gaston, le boulanger.|Today, I am speaking with Gaston, the baker.|Bugün fırıncı Gaston’la konuşuyorum.
G|Bonjour. Je me lève à quatre heures et je travaille le matin.|Hello. I get up at four o’clock and I work in the morning.|Merhaba. Saat dörtte kalkarım ve sabahları çalışırım.
?|Que fait Gaston ?|il est boulanger|il est médecin|il est étudiant
M|Et vous mangez quoi le matin ?|And what do you eat in the morning?|Peki sabahları ne yersiniz?
G|Du pain chaud avec du chocolat. C’est très bon !|Hot bread with chocolate. It’s very good!|Çikolatalı sıcak ekmek. Çok lezzetli!
?|Que mange Gaston ?|du pain et du chocolat|une salade|des œufs
M|Merci Gaston. La boulangerie est à côté de la gare. Bonne journée !|Thank you Gaston. The bakery is next to the station. Have a good day!|Teşekkürler Gaston. Fırın garın yanında. İyi günler!
?|Où est la boulangerie ?|à côté de la gare|dans le jardin|loin du pont` } }
]
};
