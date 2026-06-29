// ============================================================
// YouTube Config
// ➜ Trage hier deinen kostenlosen YouTube Data API v3 Key ein
//   (zwischen die Anführungszeichen bei apiKey). Sonst bleiben
//   die Kategorien "Videos" und "Livestreams" leer.
// ============================================================
const YOUTUBE_CONFIG = {
    apiKey: 'AIzaSyDcSkUDpsDLLGPieeLm3q9fbtakXWsfmZA', // <-- dein YouTube Data API v3 Key
    channelId: 'UC3agB4RbLeKqTCp7gioFOGA',   // Kanal "Wissen Für Alle"
    cacheTTL: 6 * 60 * 60 * 1000             // Cache 6 Stunden (schont das Kontingent)
};

// ====================================
// Quran Audio Data
// ====================================
const quranLibrary = [
    {
        id: 1,
        surahName: "Quran Rezitation",
        fileName: "Quran/2_5447449833474370403.mp3",
        reciter: "Sheikh Abdellatif"
    }
];

// ====================================
// Fragen & Antwort Data (Instagram Posts)
// image  = Screenshot des Posts (die Frage), liegt im Ordner "qa/"
// answer = Antworttext aus der Bildunterschrift
// ====================================
const qaLibrary = [
    {
        id: 1,
        question: "Sind Würfelspiele erlaubt oder verboten?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Solche Spiele haben nichts mit dem Islam zutun und hierzu wurden uns mehrere Ahadith überliefert. „Wer mit dem Würfel spielt ist wie einer, der seine Hand in Schweinefleisch und Schweineblut taucht." 📗 Sahīh-Muslim (Nr.2260) „Wer auch immer Würfelspiele spielt, hat Allah und Seinen Gesandten missachtet." 📗 Sahīh-Abī Dāwūd

Wenn wir solche Ahadith hören, brauchen wir erst gar nicht solche Spiele zu spielen, besonders wenn es zu Gebetszeiten ist (denn dies ist noch schlimmer). Und viele Muslime behaupten nach Wissen zu streben und verschwenden ihre Zeit mit solchen Spielen.

والله أعلم`,
        image: "qa/wuerfelspiele.jpg"
    },
    {
        id: 2,
        question: "Ist es erlaubt als Taxifahrer zu arbeiten?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Es gibt einige Berufe welche weltweit getätigt werden und auch nicht vollkommen halāl sind. Nehmen wir als Beispiel den Taxifahrer, hierin gibt es viele Sachen, welche nicht erlaubt sind. Es gibt zahlreiche Situationen an welchen man Personen zu Orten fahren muss, an denen Zinā (Unzucht) getrieben wird und man muss, aufgrund seines Berufs, dem zustimmen; oder (ältere) Menschen, welche sich Alkohol kaufen und nachhause fahren und du bist derjenige, der den Alkohol transportiert. Hier bekommst du (ebenso) den La'an (Fluch) Allahs ab, denn du bist an dieser Sache beteiligt!

Es sind seltene Fälle, in denen man nicht mit harām Sachen arbeitet. So sagte rasulAllah ﷺ: „Das Erlaubte und Verbotene ist eindeutig. Dazwischen gibt es unklare Angelegenheiten, über die viele Menschen kein Wissen haben. Wer sich selbst vor diesen unklaren Angelegenheiten fernhält, bewahrt seine Religion und seine Ehre. Und wer sich in diese unklaren Angelegenheiten begibt, hat bereits den Bereich des Verbotenen betreten ..." 📗 [sahīh-al-Buḫārī]

Und manche Brüder die in solchen Berufen (immernoch) tätig sind haben diesen Zweifel und ein schlechtes Gewissen, ob sie nun diese Arbeit tätigen dürfen oder nicht und sie haben solche Situationen schon selbst erlebt. Man sollte sich selbst wahren und sein Rizq (Vermögen) halāl verdienen und alles was mit Zweifel ist, unterlassen.

والله أعلم`,
        image: "qa/taxifahrer.jpg"
    },
    {
        id: 3,
        question: "Ist Schule ein Grund zum Unterlassen des Freitagsgebets?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Es ist immer das selbe Probleme subhanAllah. Dieses Problem ist bekannt unter Schülern, die nicht aufgrund der Schulzeiten am Freitagsgebet teilnehmen können. Dies ist einer der gewaltigen Nachteile, welche wir in diesem Land erleben müssen. Viele Brüder beten das Freitagsgebet auch schnell in der Schule, einer hält eine kurze Predigt und anschließend verrichten sie die 2 Rakaat von Salatul-Jumuah und dies ist besser als garnix. Keiner kann sagen das er vom Freitagsgebet befreit ist, außer in den bekannten Fällen wie z.B. bei der Frau, bei (schwerer) Krankheit oder auf der Reise. Außerhalb dieser Gründe gibt es nichts was uns hier von der Pflicht des Salatul-Jumuah befreit.

والله أعلم`,
        image: "qa/freitagsgebet.jpg"
    },
    {
        id: 4,
        question: "Darf man mit seinen Ehefrauen in derselben Wohnung leben?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Wenn ein Bruder 4 Frauen hat, dann dürfen sie auch alle in der selben Wohnung leben. Ich kann aber sagen, es kann einige Schwierigkeiten geben, da es zur Eifersucht kommt, welche normal ist für Frauen und zudem Stress mit vielen Kindern. Islamisch gesehen ist es kein Problen zusammenzuleben, jedoch ist das (heutzutage) leider schwer praktisch umzusetzen.
Aber man muss hier wiederum auch aufpassen, wenn ein Bruder bspw. nur zwei Zimmer hat und möchte das alle seine vier Frauen darin wohnen, sowas sollte man vermeiden. Die Frau kann auch ihre Rechte beanspruchen und eine eigene Wohnung verlangen, das ist ihr Recht. Ein Bruder muss in der Lage sein für seine Familie auszukommen, wenn er mehrere Frauen heiraten möchte.

وَإِنْ خِفْتُمْ أَلَّا تُقْسِطُوا فِي الْيَتَامَىٰ فَانْكِحُوا مَا طَابَ لَكُمْ مِنَ النِّسَاءِ مَثْنَىٰ وَثُلَاثَ وَرُبَاعَ ۖ فَإِنْ خِفْتُمْ أَلَّا تَعْدِلُوا فَوَاحِدَةً أَوْ مَا مَلَكَتْ أَيْمَانُكُمْ ۚ ذَٰلِكَ أَدْنَىٰ أَلَّا تَعُولُوا

Und wenn ihr befürchtet, nicht gerecht hinsichtlich der Waisen zu handeln, dann heiratet, was euch an Frauen gut scheint, zwei, drei oder vier. Wenn ihr aber befürchtet, nicht gerecht zu handeln, dann (nur) eine oder was eure rechte Hand besitzt. Das ist eher geeignet, daß ihr nicht ungerecht seid. (4:3)

والله أعلم`,
        image: "qa/ehefrauen.jpg"
    },
    {
        id: 5,
        question: "Ist es erlaubt an einer Grabstätte zu arbeiten, an der Muslime und Christen beerdigt sind?",
        answer: `بسم الله والصلاة والسلام على رسول الله

In einem Friedhof, in welchem Muslime und Christen begraben sind sollte man nicht arbeiten. Wäre es nur für Muslime, so würde es kein Problem darstellen dort zu arbeiten, aber das du für z.B. Christen sowas tust und die Bräuche der Christen sind bekannt, Kreuze, Lichter usw. all dies ist nicht vom Islam.

Ebenso gibt es einen Hadith überliefert von einem Sahabi, das RasulAllah saw. ihm sagte, wenn du an einem Friedhof der Kuffar vorbei gehst, so sag, dass diese im Höllenfeuer sind.

Wie kann man trotz solcher Ahadith noch an solchen Orten arbeiten, man sollte sich eine andere Arbeit suchen und Allah saw. wird dir etwas geben, wenn du es für Ihn swt. aufgibst.

والله أعلم`,
        image: "qa/grabstaette.jpg"
    },
    {
        id: 6,
        question: "Ist die Reinigung mit Wasser nach der Notdurft verpflichtend?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Viele Geschwister denken, wenn sie kein Wasser haben, können sie sich nicht reinigen, obwohl es authentisch von der Sunnah überliefert worden ist, dass RasulAllah saw. mit drei Steinen (sogar) Wuduu genommen hat. Ibn Mas'ud brachte Ihm saw. Steine, Knochen und den Kot einer Kuh oder eines Kamels. RasulAllah saw. nahm nur den Stein und Ibn Mas'ud fragte, wieso er ausgerechnet die Steine nahm und auf das Restliche verzichtete. Er saw. antwortet, die Knochen sind für eure Brüder, sie werden das auch Essen und das Fleisch welches daraus stammt, es ist nicht für die (rituelle) Reinigung gedacht und der Kot ist die Speise der Jinn.
Der Qiyās (Analogieschluss) welcher daraus resultiert ist, wenn du dich mit Papier reinigst, so sollst du auch drei Stück nehmen, es reicht aus für die Reinigung, auch wenn du kein Wasser danach (nach der Notdurft) verwendest. Zusammenfassend ist zu sagen, nach der Notdurft reicht es sich mit drei Papieren zu reinigen und anschließend Wuduu zu verrichten und das Gebet wird in Shaa Allah auch angenommen.

والله أعلم`,
        image: "qa/reinigung_notdurft.jpg"
    },
    {
        id: 7,
        question: "Darf man eine Fehlbildung durch eine Operation korrigieren lassen?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Erstmal ist festzustellen, was heißt Fehler? Es gibt Leute, welche Fehler besitzen, andere machen es jedoch nur für ihre Schönheit. Es ist erlaubt einen Fehler am Körper zu korrigieren, z.B die Frau hat komische Ohren oder jemand hat 6 Finger, auch Schiefe Nasen, das ist alles kein Problem. Wer es jedoch nur für seine Schönheit macht, weil er eine schönere Nasenform haben möchte, so ist das verboten. Es gibt auch Leute welche absichtlich Lücken in ihre Zähne machen als Verschönerung, dies ist ebenso nicht erlaubt.
Andere Angelegenheit, beispielsweise eine Frau hat sehr dicke, buschige Augenbrauen, die 'Ulama sagen hier, es ist erlaubt, diese der Schere zuzuführen (d.h kürzen).
Abstehende Haare abschneiden, das ist in Shaa Allah kein Problem. Es gibt genügend weitere Beispiele, wie z.B jener, welcher zwei Geschlechtsorgane hat, er darf das operieren.

والله أعلم`,
        image: "qa/fehlbildung_operation.jpg"
    },
    {
        id: 8,
        question: "Wem gehört die Brautgabe und wer verlangt sie?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Die Brautgabe gehört offiziell der Frau, nicht dem Vater, der Mutter, dem Bruder oder dem Rest der Familie. Heutzutage sieht man, das der Vater die gesamte Brautgabe für sich beansprucht, als wäre die Frau eine Ware geworden. Sie verlangen hohen Summen an Geld und behalten es für sich, als würden sie ihre Tochter verkaufen.
وَآتُوا النِّسَاءَ صَدُقَاتِهِنَّ نِحْلَةً ۚ فَإِنْ طِبْنَ لَكُمْ عَنْ شَيْءٍ مِنْهُ نَفْسًا فَكُلُوهُ هَنِيئًا مَرِيئًا

Und gebt den Frauen ihre Morgengabe als Geschenk. Wenn sie für euch aber freiwillig auf etwas davon verzichten, dann verzehrt es als wohlbekömmlich und zuträglich. (4:4)

Wenn die Frau ihrem Ehemann sagt, sie verzichtet auf die Brautgabe, in diesem Fall ist das kein Problem. Doch wie erwähnt, die Tradition die wir heutzutage erleben ist, das die arme Frau nichts bekommt und die Väter ihre Töchter verkaufen und dies ist nicht von unserem Deen.

والله علم`,
        image: "qa/brautgabe.jpg"
    },
    {
        id: 9,
        question: "Ist es erlaubt als Paketzusteller zu arbeiten?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Es ist dasselbe wie beim Taxifahrer, sei es Hermes, DHL usw.
Man sollte aufpassen, vorallem zur Weihnachtszeit, in welcher viel Wein und Champagner getrunken wird. Wenn du nicht weißt, was in dem Paket enthalten ist, dann kein Problem und Allah weiß es am besten. Manchmal jedoch weißt du genau, was da drin ist und das es haram ist, in diesem Fall ist es Verboten das Paket zu liefern.

والله علم`,
        image: "qa/paketzusteller.jpg"
    },
    {
        id: 10,
        question: "Ist es besser draußen in Jamah oder in einer \"Bidah Moschee\" zu beten?",
        answer: `بسم الله والصلاة والسلام على رسول الله

Eigentlich sollte man in einer Moschee beten, denn die Masjid ist für Allah azza wajal. Und wie wir wissen, ist das Gemeinschaftsgebet für Männer verpflichtend und ebenso wissen wir, das die besten Orte (der Welt) die Moscheen sind. Denn die Masjid ist nicht nur da, damit wir (in ihr) beten, sondern sie ist auch dazu da, damit wir darin lernen. Al-Masjid ist dafür da um andere Geschwister kennenzulernen und um in ihr (die Masjid) unseren Imān zu stärken.
Doch leider gibt es einige Gemeinschaften bzw. Vereine, die mit Kufr sind, mit Tawaghit arbeiten und nicht mit der Shari'ah Allahs richten. Wenn du solch eine Moschee in deiner Umgebung hast, welche die Atatürk Fans sind oder von Tawaghit, in diesen Moscheen dürfen wir eigentlich nicht beten, eine Moschee ist eine Moschee, aber es ist nicht erlaubt hinter diesen Leuten zu beten. Wenn die Brüder die Möglichkeit haben sich zu treffen, so ist es besser untereinander zusammen zu beten. والله علم

أَفَمَنْ أَسَّسَ بُنْيَانَهُ عَلَىٰ تَقْوَىٰ مِنَ اللَّهِ وَرِضْوَانٍ خَيْرٌ أَمْ مَنْ أَسَّسَ بُنْيَانَهُ عَلَىٰ شَفَا جُرُفٍ هَارٍ فَانْهَارَ بِهِ فِي نَارِ جَهَنَّمَ ۗ وَاللَّهُ لَا يَهْدِي الْقَوْمَ الظَّالِمِينَ
لَا تَقُمْ فِيهِ أَبَدًا ۚ لَمَسْجِدٌ أُسِّسَ عَلَى التَّقْوَىٰ مِنْ أَوَّلِ يَوْمٍ أَحَقُّ أَنْ تَقُومَ فِيهِ ۚ فِيهِ رِجَالٌ يُحِبُّونَ أَنْ يَتَطَهَّرُوا ۚ وَاللَّهُ يُحِبُّ الْمُطَّهِّرِينَ

Und (es) gibt (auch) diejenigen, die sich eine Gebetsstätte genommen haben in der Absicht der Schädigung und aus Unglauben und zur Spaltung der Gläubigen und zur Beobachtung für denjenigen, der zuvor gegen Allah und Seinen Gesandten Krieg geführt hat. Sie werden ganz gewiß schwören: "Wir haben nur das Beste gewollt." Doch Allah bezeugt, daß sie fürwahr Lügner sind.
Stell dich niemals in ihr (zum Gebet) hin! Eine Gebetsstätte, die vom ersten Tag an auf die Gottesfurcht gegründet worden ist, hat wahrlich ein größeres Anrecht darauf, daß du dich in ihr hinstellst. In ihr sind Männer, die es lieben, sich zu reinigen. Und Allah liebt die sich Reinigenden. {9:107-108}`,
        image: "qa/moschee_jamah.jpg"
    }
];

// ====================================
// PDF Data - Sheikh Abdellatif Bibliothek
// ====================================
const pdfLibrary = [
    {
        id: 1,
        title: "Wann darf man 'Allah wa rasuluhu A'lam' sagen und wann 'Allahu a'lam'?",
        category: "hadith",
        description: "Detaillierte Erklärung über die korrekte Verwendung dieser wichtigen islamischen Ausdrücke.",
        fileName: "pdfs/Wann_darf_man_Allah_wa_rasuluhu_A'lam_sagen_und_wann_ALlahu_a'lam.pdf",
        icon: "📜",
        thumbnail: "thumbnails/pdf_1.png"
    },
    {
        id: 2,
        title: "Was ist der Unterschied zwischen al-Quran und Hadith al-Qudsi?",
        category: "hadith",
        description: "Umfassende Analyse der Unterschiede zwischen dem Heiligen Quran und Hadith al-Qudsi.",
        fileName: "pdfs/Was_ist_der_Unterschied_zwischen_al_Quran_und_Hadith_al_Qudsi_2.pdf",
        icon: "📖",
        thumbnail: "thumbnails/pdf_2.png"
    },
    {
        id: 3,
        title: "Zu welchem Zeitpunkt hat der Prophet ﷺ Siwak benutzt?",
        category: "sira",
        description: "Überlieferungen über die Verwendung des Siwak (Zahnholz) durch den Propheten Muhammad ﷺ.",
        fileName: "pdfs/Zu welchem Zeitpunkt hat Nabii ass. Siwak benutzt (1).pdf",
        icon: "🌙",
        thumbnail: "thumbnails/pdf_3.png"
    },
    {
        id: 4,
        title: "Schmeiss dein Handy weg wenn du mit den Brüdern sitzt",
        category: "akhlaq",
        description: "Islamvortrag über gutes Benehmen und Respekt in Versammlungen.",
        fileName: "pdfs/Schmeiss_dein_Handy_weg_wenn_du_mit_den_Brüdern_sitzt_Islamvortrag.pdf",
        icon: "💎",
        thumbnail: "thumbnails/pdf_15.png"
    },
    {
        id: 5,
        title: "Al-Ahbash und ihre Aqidah - Teil 1",
        category: "aqeedah",
        description: "Analyse der Glaubenslehre der Al-Ahbash Gruppierung.",
        fileName: "pdfs/Al-Ahbash und ihre Aqidah Teil 1.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_5.png"
    },
    {
        id: 6,
        title: "Darf man Hilfe bei den Gräbern suchen?",
        category: "aqeedah",
        description: "Sheikh Abdellatif erklärt die islamische Position zum Thema Gräber und Hilfesuche.",
        fileName: "pdfs/Sheikh Abdellatif Darf man Hilfe bei den Gräbern suchen (1).pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_6.png"
    },
    {
        id: 7,
        title: "Qunut im Witr-Gebet",
        category: "fiqh",
        description: "Erklärung des Qunut und wie es im Witr-Gebet rezitiert wird.",
        fileName: "pdfs/Qunut Witr .pdf",
        icon: "⚖️",
        thumbnail: "thumbnails/pdf_7.png"
    },
    {
        id: 8,
        title: "Was ist wenn ich im Gebet Najs entdecke?",
        category: "fiqh",
        description: "Sheikh Abdellatif erklärt was zu tun ist, wenn man Unreinheit während des Gebets entdeckt.",
        fileName: "pdfs/Was_ist_wenn_ich_im_Gebet_Najs_entdecke_mit_Sheikh_Abdellatif_1.pdf",
        icon: "⚖️",
        thumbnail: "thumbnails/pdf_8.png"
    },
    {
        id: 9,
        title: "Eine Frage an die Schiiten (Rafida) mit Verstand",
        category: "aqeedah",
        description: "Kritische Auseinandersetzung mit schiitischen Glaubensinhalten.",
        fileName: "pdfs/Eine Frage an die Schiiten Rafida mit Verstand.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_9.png"
    },
    {
        id: 10,
        title: "Frage an die Schiiten Teil 3 - Eigene Mutter beleidigen",
        category: "aqeedah",
        description: "Teil 3 der Serie über problematische Aspekte der schiitischen Lehre.",
        fileName: "pdfs/Frage an die Schiiten Teil 3 eigene Mutter beleidigen.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_10.png"
    },
    {
        id: 11,
        title: "Frage an die Schiiten Teil 4 - Ummu Kulthum bint Ali",
        category: "aqeedah",
        description: "Teil 4 der kritischen Auseinandersetzung mit schiitischen Überlieferungen.",
        fileName: "pdfs/_Frage an die Schiiten Teil 4 Ummu Kulthum bin Ali ra..pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_11.png"
    },
    {
        id: 12,
        title: "Tayammum auf der Vagina der Frau - Frage an die Schiiten Teil 2",
        category: "aqeedah",
        description: "Teil 2 der kritischen Untersuchung schiitischer Rechtsmeinungen.",
        fileName: "pdfs/Tayammum_auf_der_Vagina_der_Frau_Frage_an_die_Schiiten_Teil_2_.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_12.png"
    },
    {
        id: 13,
        title: "Warum beten die Schiiten kein Taraweh Gebet?",
        category: "fiqh",
        description: "Erklärung der Unterschiede in der Gebetspraxis zwischen Sunniten und Schiiten.",
        fileName: "pdfs/Warum beten die Schiiten kein Taraweh Gebet (2) (1).pdf",
        icon: "⚖️",
        thumbnail: "thumbnails/pdf_13.png"
    },
    {
        id: 14,
        title: "Meine Familie verbietet mir das Tragen eines Jilbab",
        category: "akhlaq",
        description: "Ratschlag für Schwestern, deren Familien gegen das Tragen des Jilbab sind.",
        fileName: "pdfs/Meine_Familie_verbietet_mir_das_Tragen_eines_Jilbab,_obwohl_diese.pdf",
        icon: "💎",
        thumbnail: "thumbnails/pdf_14.png"
    },
    {
        id: 15,
        title: "Die Aqidah von Imam Malik ibn Anas",
        category: "aqeedah",
        description: "Die Glaubenslehre des großen Imams Malik ibn Anas - Grundlagen der Aqidah.",
        fileName: "pdfs/Die Aqidah von Imam Malik ibn Anas.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_4.png"
    },
    {
        id: 16,
        title: "Die Brüderlichkeit in Deutschland ist ausgestorben",
        category: "akhlaq",
        description: "Sheikh Abdellatif über den Verlust der Brüderlichkeit unter Muslimen in Deutschland.",
        fileName: "pdfs/Sheikh_Abdellatif_Die_Brüderlichkeit_in_Deutschland_ist_ausgestorben.pdf",
        icon: "💎",
        thumbnail: "thumbnails/pdf_16.png"
    },
    {
        id: 17,
        title: "Yasin und Taha - Namen von Muhammad ﷺ",
        category: "sira",
        description: "Erklärung über die Namen des Propheten Muhammad ﷺ - Yasin und Taha.",
        fileName: "pdfs/Yasin und Taha Namen von Muhammad saws.pdf",
        icon: "🌙",
        thumbnail: "thumbnails/pdf_17.png"
    },
    {
        id: 18,
        title: "من جوامع دعاء النبي - Bittgebete des Propheten",
        category: "hadith",
        description: "Sammlung der umfassenden Bittgebete (Dua) des Propheten Muhammad ﷺ.",
        fileName: "pdfs/_⁨من جوامع دعاء النبي بطاقة⁩.pdf",
        icon: "📜",
        thumbnail: "thumbnails/pdf_18.png"
    }
];

// ====================================
// State Management
// ====================================
let currentCategory = 'alle';
let searchQuery = '';
let currentPDF = null;

// ====================================
// Quran Audio Player
// ====================================
const quranAudio = document.getElementById('quranAudio');
const audioSource = document.getElementById('audioSource');
const surahNameDisplay = document.getElementById('surahName');
const quranListContainer = document.getElementById('quranList');

let currentQuranTrack = null;

function renderQuranList() {
    quranListContainer.innerHTML = quranLibrary.map(audio => `
        <div class="quran-item" data-audio-id="${audio.id}">
            <div class="quran-item-icon">🎧</div>
            <div class="quran-item-info">
                <div class="quran-item-title">${audio.surahName}</div>
                <div class="quran-item-reciter">${audio.reciter}</div>
            </div>
            <button class="quran-play-btn" onclick="playQuran(${audio.id})">
                <span>▶️</span>
            </button>
        </div>
    `).join('');
}

function playQuran(audioId) {
    const audio = quranLibrary.find(a => a.id === audioId);
    if (!audio) return;

    currentQuranTrack = audio;
    audioSource.src = audio.fileName;
    surahNameDisplay.textContent = audio.surahName;
    quranAudio.load();
    quranAudio.play();

    // Update active state
    document.querySelectorAll('.quran-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-audio-id="${audioId}"]`).classList.add('active');
}

// ====================================
// Fragen & Antwort
// ====================================
const qaGrid = document.getElementById('qaGrid');
const qaModal = document.getElementById('qaModal');
const qaModalClose = document.getElementById('qaModalClose');
const qaModalTitle = document.getElementById('qaModalTitle');
const qaModalImage = document.getElementById('qaModalImage');
const qaModalAnswer = document.getElementById('qaModalAnswer');

function renderQA() {
    qaGrid.innerHTML = qaLibrary.map(item => `
        <div class="qa-card" data-qa-id="${item.id}">
            <div class="qa-card-image">
                <img src="${item.image}" alt="${item.question}" loading="lazy"
                    onerror="this.style.display='none'; this.parentElement.classList.add('qa-no-image');">
                <span class="qa-placeholder-icon">❓</span>
                <div class="qa-card-overlay">
                    <span class="qa-open-btn">💬 Antwort anzeigen</span>
                </div>
            </div>
            <div class="qa-card-content">
                <span class="qa-badge">❓ Frage &amp; Antwort</span>
                <h3 class="qa-card-title">${item.question}</h3>
            </div>
        </div>
    `).join('');

    document.querySelectorAll('.qa-card').forEach(card => {
        card.addEventListener('click', () => {
            const id = Number(card.dataset.qaId);
            openQA(id);
        });
    });
}

function openQA(id) {
    const item = qaLibrary.find(q => q.id === id);
    if (!item) return;

    qaModalTitle.textContent = item.question;
    qaModalImage.src = item.image;
    qaModalImage.alt = item.question;
    qaModalAnswer.textContent = item.answer;

    qaModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeQAModal() {
    qaModal.classList.remove('active');
    document.body.style.overflow = 'auto';
}

// ====================================
// Videos & Livestreams (YouTube)
// ====================================
const videoGrid = document.getElementById('videoGrid');
const livestreamGrid = document.getElementById('livestreamGrid');
const videoModal = document.getElementById('videoModal');
const videoModalClose = document.getElementById('videoModalClose');
const videoModalTitle = document.getElementById('videoModalTitle');
const videoModalPlayer = document.getElementById('videoModalPlayer');

let ytData = null; // { videos: [], livestreams: [] }

function uploadsPlaylistId(channelId) {
    // Die Uploads-Playlist eines Kanals = Kanal-ID mit "UU" statt "UC"
    return 'UU' + channelId.slice(2);
}

function formatDuration(iso) {
    if (!iso) return '';
    const m = iso.match(/PT(?:(\d+)H)?(?:(\d+)M)?(?:(\d+)S)?/);
    if (!m) return '';
    const h = parseInt(m[1] || 0, 10), min = parseInt(m[2] || 0, 10), s = parseInt(m[3] || 0, 10);
    const pad = n => String(n).padStart(2, '0');
    return h > 0 ? `${h}:${pad(min)}:${pad(s)}` : `${min}:${pad(s)}`;
}

function formatVideoDate(iso) {
    if (!iso) return '';
    const d = new Date(iso);
    if (isNaN(d)) return '';
    return d.toLocaleDateString('de-DE', { day: '2-digit', month: '2-digit', year: 'numeric' });
}

function escapeAttr(str) {
    return String(str || '').replace(/&/g, '&amp;').replace(/"/g, '&quot;').replace(/</g, '&lt;').replace(/>/g, '&gt;');
}

async function ytFetchJson(url) {
    const res = await fetch(url);
    const data = await res.json().catch(() => ({}));
    if (!res.ok) {
        const reason = (data && data.error && data.error.message) ? data.error.message : ('HTTP ' + res.status);
        throw new Error(reason);
    }
    return data;
}

async function fetchAllVideos() {
    const key = YOUTUBE_CONFIG.apiKey.trim();
    const playlistId = uploadsPlaylistId(YOUTUBE_CONFIG.channelId);

    // 1) Alle Uploads über die Uploads-Playlist holen (50 pro Seite)
    let items = [];
    let pageToken = '';
    do {
        const url = `https://www.googleapis.com/youtube/v3/playlistItems?part=snippet,contentDetails&maxResults=50&playlistId=${playlistId}&pageToken=${pageToken}&key=${key}`;
        const data = await ytFetchJson(url);
        items = items.concat(data.items || []);
        pageToken = data.nextPageToken || '';
    } while (pageToken);

    const ids = items.map(it => it.contentDetails && it.contentDetails.videoId).filter(Boolean);

    // 2) Details in 50er-Batches (Dauer + Livestream-Erkennung), parallel in 10er-Gruppen
    const batches = [];
    for (let i = 0; i < ids.length; i += 50) batches.push(ids.slice(i, i + 50));
    const details = {};
    for (let g = 0; g < batches.length; g += 10) {
        const group = batches.slice(g, g + 10);
        const results = await Promise.all(group.map(b => {
            const url = `https://www.googleapis.com/youtube/v3/videos?part=snippet,contentDetails,liveStreamingDetails&id=${b.join(',')}&key=${key}`;
            return ytFetchJson(url).catch(() => ({ items: [] }));
        }));
        results.forEach(data => (data.items || []).forEach(v => { details[v.id] = v; }));
    }

    const videos = [], livestreams = [];
    ids.forEach(id => {
        const v = details[id];
        if (!v) return;
        const sn = v.snippet || {};
        const thumbs = sn.thumbnails || {};
        const thumb = (thumbs.medium || thumbs.high || thumbs.standard || thumbs.default || {}).url || '';
        const entry = {
            id,
            title: sn.title || '',
            date: sn.publishedAt || '',
            thumbnail: thumb,
            duration: formatDuration(v.contentDetails && v.contentDetails.duration)
        };
        if (v.liveStreamingDetails) livestreams.push(entry);
        else videos.push(entry);
    });
    return { videos, livestreams };
}

function loadYtCache() {
    try {
        const raw = localStorage.getItem('yt_cache_v1');
        if (!raw) return null;
        const obj = JSON.parse(raw);
        if (!obj || !obj.timestamp || obj.channelId !== YOUTUBE_CONFIG.channelId) return null;
        if (Date.now() - obj.timestamp > YOUTUBE_CONFIG.cacheTTL) return null;
        return obj.data;
    } catch (e) { return null; }
}

function saveYtCache(data) {
    try {
        localStorage.setItem('yt_cache_v1', JSON.stringify({
            timestamp: Date.now(),
            channelId: YOUTUBE_CONFIG.channelId,
            data
        }));
    } catch (e) { /* localStorage evtl. voll/deaktiviert – egal */ }
}

async function ensureYtData() {
    if (ytData) return ytData;
    const cached = loadYtCache();
    if (cached) { ytData = cached; return ytData; }
    ytData = await fetchAllVideos();
    saveYtCache(ytData);
    return ytData;
}

function videoCardHtml(item, type) {
    const isLive = type === 'livestream';
    const badge = isLive ? '🔴 Livestream' : '🎬 Video';
    const dur = item.duration ? `<span class="video-duration">${item.duration}</span>` : '';
    const title = escapeAttr(item.title);
    return `
        <div class="video-card" data-video-id="${item.id}" data-video-title="${title}" tabindex="0" role="button" aria-label="Video abspielen: ${title}">
            <div class="video-thumb">
                <img src="${item.thumbnail}" alt="${title}" loading="lazy">
                ${dur}
                <div class="video-overlay"><span class="video-play-btn">▶️ Abspielen</span></div>
            </div>
            <div class="video-card-content">
                <span class="video-badge${isLive ? ' video-badge-live' : ''}">${badge}</span>
                <h3 class="video-card-title">${item.title || ''}</h3>
                <span class="video-date">📅 ${formatVideoDate(item.date)}</span>
            </div>
        </div>`;
}

function bindVideoCards(grid) {
    grid.querySelectorAll('.video-card:not([data-bound])').forEach(card => {
        card.dataset.bound = '1';
        const open = () => openVideo(card.dataset.videoId, card.dataset.videoTitle);
        card.addEventListener('click', open);
        card.addEventListener('keydown', (e) => {
            if (e.key === 'Enter' || e.key === ' ') { e.preventDefault(); open(); }
        });
    });
}

function renderYtMessage(grid, html) {
    grid.innerHTML = `<div class="video-message">${html}</div>`;
}

const YT_PAGE_SIZE = 48;
const ytState = {
    videos: { full: [], filtered: [], shown: 0, search: '', tag: '', sort: 'newest', ready: false, controlsInit: false },
    livestreams: { full: [], filtered: [], shown: 0, search: '', tag: '', sort: 'newest', ready: false, controlsInit: false }
};
const ytObservers = { videos: null, livestreams: null };

// Themen-Tags – Klick filtert nach Stichwörtern im Titel (inkl. Schreibvarianten)
const YT_TAGS = [
    { label: 'Paradies',  re: /paradies|jannah|janna/i },
    { label: 'Hölle',     re: /hölle|höllenfeuer|jahannam/i },
    { label: 'Aqida',     re: /aqida|aqeedah|glaubenslehre/i },
    { label: 'Asharia',   re: /asch?a['’ʼ]?ira|ash['’ʼ]?ari|asharia|aschari/i },
    { label: 'Ramadan',   re: /ramadan|fasten|siyam|tarawe/i },
    { label: 'Gebet',     re: /gebet|salah|salat|beten|witr|sujud/i },
    { label: 'Quran',     re: /quran|koran|qur['’ʼ]?an|sure|tafsir/i },
    { label: 'Tawhid',    re: /tawhid|tauhid|einheit allah/i },
    { label: 'Schia',     re: /schia|schiit|rafida|rawafid/i },
    { label: 'Dua',       re: /\bdua\b|bittgebet|du['’ʼ]?a/i },
    { label: 'Sunnah',    re: /sunnah?|salaf|manhaj/i },
    { label: 'Prophet',   re: /prophet|rasul|muhammad|nabi|gesandte/i },
    { label: 'Sahaba',    re: /sahaba|gefährten|companion/i },
    { label: 'Frauen',    re: /frau|ehefrau|hijab|niqab|jilbab|schwester/i },
    { label: 'Jenseits',  re: /\btod\b|sterben|grab|jenseits|qiyama|auferstehung/i },
    { label: 'Dunya',     re: /dunya|diesseits|weltlich/i },
    { label: 'Iman',      re: /iman|glaube|kufr|unglaube/i },
    { label: 'Tawaghit',  re: /taghut|tawaghit|demokratie|herrsch/i }
];

function renderVideos() { renderYtSection('videos'); }
function renderLivestreams() { renderYtSection('livestreams'); }

function ytEls(type) {
    return type === 'videos'
        ? { grid: videoGrid, search: document.getElementById('videoSearchInput'), tags: document.getElementById('videoTags'), count: document.getElementById('videoCount'), sentinel: document.getElementById('videoSentinel') }
        : { grid: livestreamGrid, search: document.getElementById('livestreamSearchInput'), tags: document.getElementById('livestreamTags'), count: document.getElementById('livestreamCount'), sentinel: document.getElementById('livestreamSentinel') };
}

function initYtControls(type) {
    const st = ytState[type];
    if (st.controlsInit) return;
    const els = ytEls(type);

    // Tag-Chips bauen ("Alle" + Themen)
    if (els.tags) {
        const chips = ['<button class="video-tag active" data-tag="">Alle</button>']
            .concat(YT_TAGS.map(t => `<button class="video-tag" data-tag="${t.label}">#${t.label}</button>`));
        els.tags.innerHTML = chips.join('');
        els.tags.querySelectorAll('.video-tag').forEach(btn => {
            btn.addEventListener('click', () => {
                st.tag = btn.dataset.tag || '';
                els.tags.querySelectorAll('.video-tag').forEach(b => b.classList.remove('active'));
                btn.classList.add('active');
                applyYtFilter(type);
            });
        });
    }

    // Suchfeld (Live-Suche im Titel)
    if (els.search) {
        els.search.addEventListener('input', () => {
            st.search = els.search.value;
            applyYtFilter(type);
        });
    }

    // Sortierung
    const sortSel = document.getElementById(type === 'videos' ? 'videoSort' : 'livestreamSort');
    if (sortSel) {
        sortSel.addEventListener('change', () => {
            st.sort = sortSel.value;
            applyYtFilter(type);
        });
    }

    st.controlsInit = true;
}

async function renderYtSection(type) {
    const els = ytEls(type);
    const grid = els.grid;
    const label = type === 'videos' ? 'Videos' : 'Livestreams';

    if (!YOUTUBE_CONFIG.apiKey.trim()) {
        renderYtMessage(grid, `⚠️ <strong>YouTube API-Key fehlt.</strong><br>Bitte trage deinen Schlüssel in <code>script.js</code> ganz oben bei <code>YOUTUBE_CONFIG.apiKey</code> ein, dann erscheinen hier automatisch alle ${label}.`);
        return;
    }

    initYtControls(type);

    // Bereits geladen? Dann nichts neu rendern – Filter & Scrollposition bleiben erhalten.
    if (ytState[type].ready) return;

    renderYtMessage(grid, `<span class="video-spinner"></span> Lade ${label} …`);
    try {
        const data = await ensureYtData();
        const list = type === 'videos' ? data.videos : data.livestreams;
        if (!list || !list.length) {
            renderYtMessage(grid, `Keine ${label} gefunden.`);
            return;
        }
        ytState[type].full = list;
        ytState[type].ready = true;
        applyYtFilter(type);
    } catch (e) {
        renderYtMessage(grid, `⚠️ <strong>Fehler beim Laden der ${label}.</strong><br>${escapeAttr(e.message)}`);
    }
}

function applyYtFilter(type) {
    const st = ytState[type];
    const els = ytEls(type);
    const q = st.search.trim().toLowerCase();
    const tagDef = st.tag ? YT_TAGS.find(t => t.label === st.tag) : null;

    st.filtered = st.full.filter(it => {
        const title = it.title || '';
        if (q && !title.toLowerCase().includes(q)) return false;
        if (tagDef && !tagDef.re.test(title)) return false;
        return true;
    });

    // Sortierung anwenden
    const sort = st.sort || 'newest';
    st.filtered.sort((a, b) => {
        if (sort === 'az') return (a.title || '').localeCompare(b.title || '', 'de');
        const da = new Date(a.date).getTime() || 0;
        const db = new Date(b.date).getTime() || 0;
        return sort === 'oldest' ? da - db : db - da;
    });

    st.shown = 0;

    const noun = type === 'videos' ? 'Videos' : 'Livestreams';
    if (els.count) {
        els.count.textContent = (q || tagDef)
            ? `${st.filtered.length} von ${st.full.length} ${noun}`
            : `${st.full.length} ${noun}`;
    }

    els.grid.innerHTML = '';
    if (!st.filtered.length) {
        renderYtMessage(els.grid, 'Keine Treffer für diese Suche/Filter.');
        return;
    }
    appendYtPage(type);
    setupInfiniteScroll(type);
}

function appendYtPage(type) {
    const st = ytState[type];
    if (st.shown >= st.filtered.length) return;
    const els = ytEls(type);
    const slice = st.filtered.slice(st.shown, st.shown + YT_PAGE_SIZE);
    const cardType = type === 'videos' ? 'video' : 'livestream';
    els.grid.insertAdjacentHTML('beforeend', slice.map(it => videoCardHtml(it, cardType)).join(''));
    bindVideoCards(els.grid);
    st.shown += slice.length;
}

function setupInfiniteScroll(type) {
    const els = ytEls(type);
    if (!els.sentinel) return;
    if (ytObservers[type]) ytObservers[type].disconnect();
    const obs = new IntersectionObserver(entries => {
        entries.forEach(e => { if (e.isIntersecting) appendYtPage(type); });
    }, { rootMargin: '400px 0px' });
    obs.observe(els.sentinel);
    ytObservers[type] = obs;
}

function openVideo(videoId, title) {
    videoModalTitle.textContent = title || 'Video';
    // Datenschutz-freundlicher Embed – zuverlässiger als der Standard-Embed
    videoModalPlayer.src = `https://www.youtube-nocookie.com/embed/${videoId}?rel=0&autoplay=1&playsinline=1&modestbranding=1`;
    const link = document.getElementById('videoModalYtLink');
    if (link) link.href = `https://www.youtube.com/watch?v=${videoId}`;
    videoModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

function closeVideoModal() {
    videoModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    videoModalPlayer.src = '';
}

// ====================================
// DOM Elements - PDFs
// ====================================
const pdfGrid = document.getElementById('pdfGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');
const pdfModal = document.getElementById('pdfModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const emptyState = document.getElementById('emptyState');
const pdfViewer = document.getElementById('pdfViewer');

// ====================================
// Initialize App
// ====================================
function init() {
    restoreTheme();
    renderPDFs();
    setupEventListeners();
    addScrollAnimations();
    setupScrollTop();
}

// Gespeichertes Theme (Hell/Dunkel) wiederherstellen
function restoreTheme() {
    const saved = localStorage.getItem('theme');
    const icon = themeToggle ? themeToggle.querySelector('.theme-icon') : null;
    if (saved === 'light') {
        document.body.classList.remove('dark-mode');
        if (icon) icon.textContent = '🌙';
    } else {
        document.body.classList.add('dark-mode');
        if (icon) icon.textContent = '☀️';
    }
}

// "Nach oben"-Button
function setupScrollTop() {
    const btn = document.getElementById('scrollTopBtn');
    if (!btn) return;
    window.addEventListener('scroll', () => {
        btn.classList.toggle('visible', window.scrollY > 600);
    }, { passive: true });
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}

// ====================================
// Render PDF Cards
// ====================================
function renderPDFs() {
    const filteredPDFs = pdfLibrary.filter(pdf => {
        const matchesCategory = currentCategory === 'alle' || pdf.category === currentCategory;
        const matchesSearch = pdf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            pdf.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    pdfGrid.innerHTML = '';

    if (filteredPDFs.length === 0) {
        pdfGrid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    pdfGrid.classList.remove('hidden');
    emptyState.classList.add('hidden');

    filteredPDFs.forEach((pdf, index) => {
        const card = createPDFCard(pdf, index);
        pdfGrid.appendChild(card);
    });
}

// ====================================
// Create PDF Card
// ====================================
function createPDFCard(pdf, index) {
    const card = document.createElement('div');
    card.className = 'pdf-card fade-in' + (pdf.thumbnail ? ' has-thumbnail' : '');
    card.style.animationDelay = `${index * 0.1}s`;
    card.onclick = () => openPDF(pdf);

    // Check if PDF has a thumbnail
    if (pdf.thumbnail) {
        card.innerHTML = `
            <div class="pdf-thumbnail">
                <img src="${pdf.thumbnail}" alt="${pdf.title}" loading="lazy">
                <div class="pdf-thumbnail-overlay">
                    <span class="pdf-open-btn">📖 Öffnen</span>
                </div>
            </div>
            <div class="pdf-card-content">
                <span class="pdf-category">${getCategoryLabel(pdf.category)}</span>
                <h3 class="pdf-title">${pdf.title}</h3>
            </div>
        `;
    } else {
        card.innerHTML = `
            <div class="pdf-icon">${pdf.icon}</div>
            <h3 class="pdf-title">${pdf.title}</h3>
            <span class="pdf-category">${getCategoryLabel(pdf.category)}</span>
            <p class="pdf-description">${pdf.description}</p>
        `;
    }

    return card;
}

// ====================================
// Category Labels
// ====================================
function getCategoryLabel(category) {
    const labels = {
        'tafsir': 'Tafsir',
        'hadith': 'Hadith',
        'fiqh': 'Fiqh',
        'aqeedah': 'Aqeedah',
        'sira': 'Sira',
        'akhlaq': 'Akhlaq'
    };
    return labels[category] || category;
}

// ====================================
// Open PDF
// ====================================
function openPDF(pdf) {
    currentPDF = pdf;
    modalTitle.textContent = pdf.title;

    // Check if mobile device
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    // Get full URL for the PDF
    const pdfUrl = new URL(pdf.fileName, window.location.href).href;

    if (isMobile) {
        // On mobile, use Google Docs Viewer for better compatibility
        const googleViewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(pdfUrl)}`;
        pdfViewer.src = googleViewerUrl;
    } else {
        // On desktop, use direct iframe
        pdfViewer.src = pdf.fileName;
    }

    pdfModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ====================================
// Close PDF Modal
// ====================================
function closePDFModal() {
    pdfModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    pdfViewer.src = '';
    currentPDF = null;
}

// ====================================
// Event Listeners
// ====================================
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderPDFs();
    });

    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;

            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            const quranSection = document.getElementById('quranPlayerSection');
            const qaSection = document.getElementById('qaSection');
            const videoSection = document.getElementById('videoSection');
            const livestreamSection = document.getElementById('livestreamSection');
            const searchContainer = searchInput.parentElement;

            // Erst alle Spezial-Bereiche ausblenden
            pdfGrid.style.display = 'none';
            searchContainer.style.display = 'none';
            quranSection.style.display = 'none';
            qaSection.style.display = 'none';
            videoSection.style.display = 'none';
            livestreamSection.style.display = 'none';

            if (category === 'quran') {
                quranSection.style.display = 'block';
                renderQuranList();
            } else if (category === 'qa') {
                qaSection.style.display = 'block';
                renderQA();
            } else if (category === 'videos') {
                videoSection.style.display = 'block';
                renderVideos();
            } else if (category === 'livestreams') {
                livestreamSection.style.display = 'block';
                renderLivestreams();
            } else {
                // PDF-Bibliothek
                pdfGrid.style.display = 'grid';
                searchContainer.style.display = 'block';
                currentCategory = category;
                renderPDFs();
            }
        });
    });

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = themeToggle.querySelector('.theme-icon');
        const isDark = document.body.classList.contains('dark-mode');
        icon.textContent = isDark ? '☀️' : '🌙';
        localStorage.setItem('theme', isDark ? 'dark' : 'light');
    });

    // Modal Close
    modalClose.addEventListener('click', closePDFModal);
    pdfModal.addEventListener('click', (e) => {
        if (e.target === pdfModal) {
            closePDFModal();
        }
    });

    // Q&A Modal Close
    qaModalClose.addEventListener('click', closeQAModal);
    qaModal.addEventListener('click', (e) => {
        if (e.target === qaModal) {
            closeQAModal();
        }
    });

    // Video Modal Close
    videoModalClose.addEventListener('click', closeVideoModal);
    videoModal.addEventListener('click', (e) => {
        if (e.target === videoModal) {
            closeVideoModal();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (e.key === 'Escape') {
            if (pdfModal.classList.contains('active')) closePDFModal();
            if (qaModal.classList.contains('active')) closeQAModal();
            if (videoModal.classList.contains('active')) closeVideoModal();
        }
    });
}

// ====================================
// Scroll Animations
// ====================================
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.pdf-card').forEach(card => {
        observer.observe(card);
    });
}

// ====================================
// Initialize on Load
// ====================================
document.addEventListener('DOMContentLoaded', init);
