const categories = {
  basics: {
    label: "the basics",
    items: [
      ["the shahada", "the declaration of faith"],
      ["the five pillars of Islam", "the foundation of a Muslim's practice"],
      ["the five daily prayers", "how salah shapes a Muslim's day"],
      ["wudu", "washing up before prayer"],
      ["the adhan", "the call to prayer"],
      ["Jumu'ah", "the Friday prayer"],
      ["the masjid", "more than a place to pray"],
      ["Ramadan", "the month of fasting"],
      ["suhoor and iftar", "the two meals of a fasting day"],
      ["Eid al-Fitr", "the celebration after Ramadan"],
      ["Eid al-Adha", "the festival of sacrifice"],
      ["zakat", "the yearly charity on wealth"],
      ["sadaqah", "everyday charity, even a smile"],
      ["hajj", "the pilgrimage to Mecca"],
      ["the Ka'bah", "the house of Allah in Mecca"],
      ["Mecca", "the holiest city in Islam"],
      ["the Qur'an", "the word of Allah"],
      ["the sunnah", "the way of the Prophet ﷺ"],
      ["the Prophet Muhammad ﷺ", "the final messenger"],
      ["the Prophet Ibrahim", "the father of the prophets"],
      ["dua", "talking to Allah"],
      ["bismillah", "starting in the name of Allah"],
      ["alhamdulillah", "all praise is for Allah"],
      ["insha'Allah", "if Allah wills"],
      ["as-salamu alaykum", "the greeting of peace"],
      ["halal and haram", "what's allowed and what isn't"],
      ["hijab", "modesty and covering"]
    ]
  },

  prophets: {
    label: "prophets",
    items: [
      ["Adam", "the first human and the first prophet"],
      ["Idris", "raised to a high station"],
      ["Nuh", "the ark and 950 years of calling his people"],
      ["Hud", "his call to the people of 'Ad"],
      ["Salih", "the she-camel of Thamud"],
      ["Ibrahim", "the friend of Allah who broke the idols"],
      ["Lut", "standing up to his people's wrongdoing"],
      ["Isma'il", "building the Ka'bah with his father"],
      ["Ishaq", "the son promised to Ibrahim and Sarah"],
      ["Ya'qub", "beautiful patience after losing Yusuf"],
      ["Yusuf", "from the bottom of a well to the palace"],
      ["Ayyub", "patience through every kind of loss"],
      ["Shu'ayb", "honest trade and the people of Madyan"],
      ["Musa", "Pharaoh, the staff and the parting of the sea"],
      ["Harun", "the brother who spoke alongside Musa"],
      ["Dhul-Kifl", "named among the patient in the Qur'an"],
      ["Dawud", "defeating Jalut and receiving the Zabur"],
      ["Sulayman", "the king who understood the speech of birds"],
      ["Ilyas", "calling his people away from the idol Ba'l"],
      ["Al-Yasa'", "counted among the best in the Qur'an"],
      ["Yunus", "the dua from inside the whale"],
      ["Zakariya", "a quiet dua for a child in old age"],
      ["Yahya", "given wisdom while still a child"],
      ["Isa", "the Messiah, son of Maryam"],
      ["Muhammad ﷺ", "the seal of the prophets"]
    ]
  },

  companions: {
    label: "companions",
    items: [
      ["Abu Bakr as-Siddiq", "the Prophet's ﷺ closest friend"],
      ["Umar ibn al-Khattab", "from fierce opponent to just caliph"],
      ["Uthman ibn Affan", "the generous one who bought the well of Rumah"],
      ["Ali ibn Abi Talib", "the first young person to accept Islam"],
      ["Bilal ibn Rabah", "the first voice of the adhan"],
      ["Khalid ibn al-Walid", "the sword of Allah"],
      ["Salman al-Farsi", "a lifelong search for the truth"],
      ["Mus'ab ibn Umayr", "the first teacher sent to Medina"],
      ["Abu Dharr al-Ghifari", "speaking up for the poor"],
      ["Abu Hurayrah", "the companion who narrated the most hadith"],
      ["Abdullah ibn Abbas", "the young scholar of the Qur'an"],
      ["Zayd ibn Thabit", "the scribe who gathered the Qur'an"],
      ["Abu Ubaydah ibn al-Jarrah", "the trustworthy one of this ummah"],
      ["Hamzah ibn Abd al-Muttalib", "the lion of Allah"],
      ["Abdullah ibn Mas'ud", "the first to recite the Qur'an out loud in Mecca after the Prophet ﷺ"],
      ["Mu'adh ibn Jabal", "sent to teach the people of Yemen"],
      ["Abu Ayyub al-Ansari", "the Prophet's ﷺ host in Medina"],
      ["Zayd ibn Harithah", "the only companion named in the Qur'an"],
      ["Ja'far ibn Abi Talib", "the speech that moved the king of Abyssinia"],
      ["Sa'd ibn Abi Waqqas", "the first to shoot an arrow for Islam"]
    ]
  },

  women: {
    label: "women of Islam",
    items: [
      ["Maryam", "the only woman named in the Qur'an"],
      ["Asiya", "the wife of Pharaoh who chose faith"],
      ["Hajar", "running between Safa and Marwah"],
      ["Khadijah bint Khuwaylid", "the first person to believe"],
      ["A'ishah bint Abi Bakr", "a scholar who narrated over 2,000 hadith"],
      ["Fatimah bint Muhammad", "the Prophet's ﷺ beloved daughter"],
      ["Sumayyah bint Khayyat", "the first martyr in Islam"],
      ["Nusaybah bint Ka'b", "defending the Prophet ﷺ at Uhud"],
      ["Umm Salamah", "the advice that saved the day at Hudaybiyyah"],
      ["Hafsah bint Umar", "keeper of the first written copy of the Qur'an"],
      ["Asma bint Abi Bakr", "she of the two belts, during the Hijrah"],
      ["Umm Sulaym", "strength and wisdom through loss"],
      ["Zaynab bint Jahsh", "the longest hands, in charity"],
      ["Safiyyah bint Huyayy", "her story and her strength"],
      ["Al-Shifa bint Abdullah", "one of the first teachers of reading and writing"],
      ["Rufaydah al-Aslamiyyah", "the nurse who set up a field hospital"],
      ["Khawlah bint Tha'labah", "the woman whose complaint Allah answered"],
      ["Umm Ayman", "who cared for the Prophet ﷺ as a child"],
      ["Halimah as-Sa'diyyah", "the Prophet's ﷺ nurse in the desert"],
      ["Rabi'a al-Adawiyya", "worship out of love, not fear"],
      ["Zubaydah bint Ja'far", "the water route she built for pilgrims"],
      ["Umm Waraqah", "who led her household in prayer"]
    ]
  },

  names: {
    label: "99 names of Allah",
    items: [
      ["Ar-Rahman", "the most merciful", "الرحمن"],
      ["Ar-Rahim", "the especially merciful", "الرحيم"],
      ["Al-Malik", "the king and owner of all dominion", "الملك"],
      ["Al-Quddus", "the absolutely pure", "القدوس"],
      ["As-Salam", "the source of peace", "السلام"],
      ["Al-Mu'min", "the granter of security and faith", "المؤمن"],
      ["Al-Muhaymin", "the guardian and overseer", "المهيمن"],
      ["Al-Aziz", "the almighty", "العزيز"],
      ["Al-Jabbar", "the compeller", "الجبار"],
      ["Al-Mutakabbir", "the supreme in glory", "المتكبر"],
      ["Al-Khaliq", "the creator", "الخالق"],
      ["Al-Bari", "the maker", "البارئ"],
      ["Al-Musawwir", "the fashioner", "المصور"],
      ["Al-Ghaffar", "the constant forgiver", "الغفار"],
      ["Al-Qahhar", "the ever dominating", "القهار"],
      ["Al-Wahhab", "the giver of gifts", "الوهاب"],
      ["Ar-Razzaq", "the ever providing", "الرزاق"],
      ["Al-Fattah", "the opener", "الفتاح"],
      ["Al-Alim", "the all-knowing", "العليم"],
      ["Al-Qabid", "the withholder", "القابض"],
      ["Al-Basit", "the extender", "الباسط"],
      ["Al-Khafid", "the reducer", "الخافض"],
      ["Ar-Rafi", "the exalter", "الرافع"],
      ["Al-Mu'izz", "the honorer", "المعز"],
      ["Al-Mudhill", "the humiliator", "المذل"],
      ["As-Sami", "the all-hearing", "السميع"],
      ["Al-Basir", "the all-seeing", "البصير"],
      ["Al-Hakam", "the judge", "الحكم"],
      ["Al-Adl", "the utterly just", "العدل"],
      ["Al-Latif", "the most gentle", "اللطيف"],
      ["Al-Khabir", "the all-aware", "الخبير"],
      ["Al-Halim", "the most forbearing", "الحليم"],
      ["Al-Azim", "the magnificent", "العظيم"],
      ["Al-Ghafur", "the exceedingly forgiving", "الغفور"],
      ["Ash-Shakur", "the most appreciative", "الشكور"],
      ["Al-Ali", "the most high", "العلي"],
      ["Al-Kabir", "the greatest", "الكبير"],
      ["Al-Hafiz", "the preserver", "الحفيظ"],
      ["Al-Muqit", "the nourisher", "المقيت"],
      ["Al-Hasib", "the reckoner", "الحسيب"],
      ["Al-Jalil", "the majestic", "الجليل"],
      ["Al-Karim", "the most generous", "الكريم"],
      ["Ar-Raqib", "the watchful", "الرقيب"],
      ["Al-Mujib", "the responsive", "المجيب"],
      ["Al-Wasi", "the all-encompassing", "الواسع"],
      ["Al-Hakim", "the all-wise", "الحكيم"],
      ["Al-Wadud", "the most loving", "الودود"],
      ["Al-Majid", "the all-glorious", "المجيد"],
      ["Al-Ba'ith", "the resurrector", "الباعث"],
      ["Ash-Shahid", "the all-witnessing", "الشهيد"],
      ["Al-Haqq", "the absolute truth", "الحق"],
      ["Al-Wakil", "the trustee", "الوكيل"],
      ["Al-Qawiyy", "the all-strong", "القوي"],
      ["Al-Matin", "the firm", "المتين"],
      ["Al-Waliyy", "the protecting friend", "الولي"],
      ["Al-Hamid", "the most praised", "الحميد"],
      ["Al-Muhsi", "the all-enumerating", "المحصي"],
      ["Al-Mubdi", "the one who begins creation", "المبدئ"],
      ["Al-Mu'id", "the restorer", "المعيد"],
      ["Al-Muhyi", "the giver of life", "المحيي"],
      ["Al-Mumit", "the taker of life", "المميت"],
      ["Al-Hayy", "the ever-living", "الحي"],
      ["Al-Qayyum", "the self-subsisting sustainer", "القيوم"],
      ["Al-Wajid", "the ever-wealthy", "الواجد"],
      ["Al-Maajid", "the noble and generous", "الماجد"],
      ["Al-Wahid", "the one", "الواحد"],
      ["Al-Ahad", "the only one", "الأحد"],
      ["As-Samad", "the eternal refuge", "الصمد"],
      ["Al-Qadir", "the omnipotent", "القادر"],
      ["Al-Muqtadir", "the all-powerful", "المقتدر"],
      ["Al-Muqaddim", "the expediter", "المقدم"],
      ["Al-Mu'akhkhir", "the delayer", "المؤخر"],
      ["Al-Awwal", "the first", "الأول"],
      ["Al-Akhir", "the last", "الآخر"],
      ["Az-Zahir", "the manifest", "الظاهر"],
      ["Al-Batin", "the hidden", "الباطن"],
      ["Al-Wali", "the sole governor", "الوالي"],
      ["Al-Muta'ali", "the self-exalted", "المتعالي"],
      ["Al-Barr", "the source of all goodness", "البر"],
      ["At-Tawwab", "the acceptor of repentance", "التواب"],
      ["Al-Muntaqim", "the avenger", "المنتقم"],
      ["Al-Afuww", "the pardoner", "العفو"],
      ["Ar-Ra'uf", "the most kind", "الرؤوف"],
      ["Malik al-Mulk", "master of the kingdom", "مالك الملك"],
      ["Dhul-Jalali wal-Ikram", "possessor of glory and honor", "ذو الجلال والإكرام"],
      ["Al-Muqsit", "the just one", "المقسط"],
      ["Al-Jami", "the gatherer", "الجامع"],
      ["Al-Ghaniyy", "the self-sufficient", "الغني"],
      ["Al-Mughni", "the enricher", "المغني"],
      ["Al-Mani", "the withholder of harm", "المانع"],
      ["Ad-Darr", "the one who permits difficulty for a reason", "الضار"],
      ["An-Nafi", "the benefactor", "النافع"],
      ["An-Nur", "the light", "النور"],
      ["Al-Hadi", "the guide", "الهادي"],
      ["Al-Badi", "the incomparable originator", "البديع"],
      ["Al-Baqi", "the everlasting", "الباقي"],
      ["Al-Warith", "the inheritor of all things", "الوارث"],
      ["Ar-Rashid", "the guide to the right path", "الرشيد"],
      ["As-Sabur", "the patient", "الصبور"]
    ]
  },

  quran: {
    label: "the Qur'an",
    items: [
      ["Surah al-Fatihah", "the opening, recited in every prayer"],
      ["Ayat al-Kursi", "the greatest verse in the Qur'an"],
      ["Surah al-Ikhlas", "equal to a third of the Qur'an"],
      ["Surah al-Kahf", "four stories, and why it's read on Fridays"],
      ["Surah Yusuf", "called the best of stories"],
      ["Surah ar-Rahman", "which of your Lord's favors will you deny?"],
      ["Surah al-Asr", "time, loss, and who is saved from it"],
      ["Surah al-Mulk", "the surah that intercedes for its reader"],
      ["Surah Maryam", "the surah named after a woman"],
      ["the last two verses of al-Baqarah", "enough for whoever recites them at night"],
      ["Ayat an-Nur", "the verse of light"],
      ["the Meccan and Medinan surahs", "how the message met each moment"],
      ["compiling the Qur'an", "from Abu Bakr's collection to Uthman's copies"],
      ["the qira'at", "the authentic ways of reciting the Qur'an"],
      ["tajwid", "the rules of beautiful recitation"],
      ["hifz", "memorizing the whole Qur'an"],
      ["stories in the Qur'an", "why it teaches through stories"],
      ["the challenge of the Qur'an", "bring a surah like it"]
    ]
  },

  concepts: {
    label: "beliefs and concepts",
    items: [
      ["tawhid", "the oneness of Allah"],
      ["iman", "the six pillars of faith"],
      ["ihsan", "worshipping Allah as if you see Him"],
      ["sabr", "patience through hardship"],
      ["shukr", "gratitude as worship"],
      ["taqwa", "being mindful of Allah"],
      ["tawakkul", "trusting Allah after doing your part"],
      ["dhikr", "remembering Allah through the day"],
      ["tawbah", "sincere repentance"],
      ["niyyah", "actions are judged by intentions"],
      ["ikhlas", "sincerity in what you do"],
      ["fitrah", "the natural pull toward good"],
      ["qadar", "divine decree and free will"],
      ["akhirah", "belief in the life after this one"],
      ["the mizan", "the scale of deeds"],
      ["the sirat", "the bridge over hellfire"],
      ["angels", "who they are and what they do"],
      ["jinn", "the unseen beings made from fire"],
      ["barakah", "blessing in everyday life"],
      ["amanah", "trust and responsibility"],
      ["adl", "justice in Islam"],
      ["rahmah", "mercy, which Allah wrote upon Himself"],
      ["khushu", "being present in prayer"],
      ["haya", "modesty as a branch of faith"],
      ["ilm", "seeking knowledge as worship"],
      ["ummah", "the global Muslim community"],
      ["jihad al-nafs", "the struggle against the self"],
      ["Laylat al-Qadr", "the night better than a thousand months"]
    ]
  },

  seerah: {
    label: "life of the Prophet ﷺ",
    items: [
      ["the Year of the Elephant", "the year the Prophet ﷺ was born"],
      ["Al-Amin", "the trustworthy one, before prophethood"],
      ["rebuilding the Ka'bah", "how he settled the Black Stone dispute"],
      ["the first revelation", "iqra, in the Cave of Hira"],
      ["the first Muslims", "the small circle who believed first"],
      ["the migration to Abyssinia", "refuge with a just Christian king"],
      ["the boycott", "three years in the valley of Abu Talib"],
      ["the Year of Sorrow", "losing Khadijah and Abu Talib"],
      ["the journey to Ta'if", "rejection, and choosing mercy anyway"],
      ["the Isra and Mi'raj", "the night journey and ascension"],
      ["the pledges of Aqabah", "the promises that opened Medina"],
      ["the Hijrah", "the migration to Medina"],
      ["the Cave of Thawr", "three nights in hiding"],
      ["the brotherhood of Medina", "pairing the Muhajirun with the Ansar"],
      ["the Constitution of Medina", "a charter for a mixed community"],
      ["the Battle of Badr", "313 against an army three times bigger"],
      ["the Battle of Uhud", "the archers who left their post"],
      ["the Battle of the Trench", "digging a trench around Medina"],
      ["the Treaty of Hudaybiyyah", "the peace that looked like a loss"],
      ["the Covenant of Najran", "how early Muslims treated religious minorities"],
      ["the Battle of Khaybar", "the fortresses and the banner given to Ali"],
      ["the Conquest of Mecca", "entering with mercy, not revenge"],
      ["the Battle of Tabuk", "a hard march in the summer heat"],
      ["the Farewell Sermon", "his final message to the ummah"],
      ["the passing of the Prophet ﷺ", "and Abu Bakr's famous words"]
    ]
  },

  history: {
    label: "history",
    items: [
      ["the Rashidun caliphs", "the four rightly guided caliphs"],
      ["Umar's covenant with Jerusalem", "the promise of safety to its people"],
      ["the Battle of Yarmouk", "a turning point in the Levant"],
      ["the Battle of Qadisiyyah", "the beginning of the end for the Persian empire"],
      ["the founding of Baghdad", "al-Mansur's round city"],
      ["the House of Wisdom", "Baghdad's golden age of learning"],
      ["the translation movement", "how Greek knowledge was saved and built on"],
      ["Al-Andalus", "Muslim Spain as a center of learning"],
      ["Salah al-Din", "retaking Jerusalem in 1187"],
      ["the fall of Baghdad", "the Mongol invasion of 1258"],
      ["the Battle of Ain Jalut", "where the Mongol advance was stopped"],
      ["Mansa Musa", "the hajj that put Mali on the map"],
      ["Islam along the Silk Road", "how trade carried the faith"],
      ["Islam in Southeast Asia", "how traders brought Islam to Indonesia and Malaysia"],
      ["the conquest of Constantinople", "Sultan Mehmed II in 1453"],
      ["the fall of Granada", "the end of Muslim Spain in 1492"],
      ["the Ottoman millet system", "how an empire managed many religions"],
      ["printing in Istanbul", "the long debate over the printing press"],
      ["the Mughal Empire", "from Babur to the Taj Mahal"],
      ["the Islamic calendar", "why it starts at the Hijrah and follows the moon"]
    ]
  },

  scholars: {
    label: "scholars and science",
    items: [
      ["Al-Khwarizmi", "algebra, and the root of the word algorithm"],
      ["Ibn al-Haytham", "optics, and testing ideas with experiments"],
      ["Ibn Sina", "the Canon of Medicine"],
      ["Al-Zahrawi", "the father of surgery"],
      ["Al-Kindi", "the oldest known guide to breaking codes"],
      ["Al-Biruni", "measuring the size of the Earth"],
      ["Al-Jazari", "machines, clocks and early robots"],
      ["Al-Idrisi", "a world map made for a king of Sicily"],
      ["Ibn Battuta", "thirty years of travel across the known world"],
      ["Ibn Khaldun", "the Muqaddimah and the study of societies"],
      ["Fatima al-Fihri", "founding al-Qarawiyyin in Fez"],
      ["Mariam al-Ijliya", "the astrolabe maker of Aleppo"],
      ["Imam al-Bukhari", "collecting the most trusted hadith"],
      ["Imam Abu Hanifah", "careful reasoning from the sources"],
      ["Imam Malik", "the scholarship of Medina"],
      ["Imam al-Shafi'i", "writing down the method of fiqh"],
      ["Imam Ahmad ibn Hanbal", "holding firm under pressure"],
      ["the four schools of fiqh", "different methods, the same faith"],
      ["Al-Ghazali", "the Revival of the Religious Sciences"],
      ["Ibn Rushd", "philosophy and faith in conversation"],
      ["the etiquette of disagreement", "how classical scholars disagreed with respect"]
    ]
  },

  places: {
    label: "places",
    items: [
      ["the history of the Ka'bah", "rebuilt many times since Ibrahim"],
      ["the Black Stone", "set in the eastern corner of the Ka'bah"],
      ["the Well of Zamzam", "Hajar's well, rediscovered by Abd al-Muttalib"],
      ["Safa and Marwah", "the two hills of the sa'i"],
      ["Mount Arafat", "the heart of hajj"],
      ["Mina and Muzdalifah", "the tent city and a night under the sky"],
      ["the Cave of Hira", "where revelation began"],
      ["Medina", "the city that welcomed the Prophet ﷺ"],
      ["Masjid an-Nabawi", "the Prophet's ﷺ mosque"],
      ["Masjid Quba", "the first mosque in Islam"],
      ["Mount Uhud", "a mountain that loves us, and we love it"],
      ["Masjid al-Aqsa", "the first qibla"],
      ["the Dome of the Rock", "the golden dome of Jerusalem"],
      ["Mount Sinai", "where Allah spoke to Musa"],
      ["the Umayyad Mosque", "one of the oldest great mosques, in Damascus"],
      ["Al-Azhar", "over a thousand years of learning in Cairo"],
      ["the Mosque of Córdoba", "a forest of arches in Spain"],
      ["the Alhambra", "the red palace of Granada"],
      ["Timbuktu", "a city of scholars and manuscripts"],
      ["the Great Mosque of Djenné", "the largest mud brick building in the world"],
      ["the Blue Mosque", "Sultan Ahmed's mosque in Istanbul"]
    ]
  },

  ethics: {
    label: "ethics and wisdom",
    items: [
      ["the wisdom of fasting", "what Ramadan teaches beyond hunger"],
      ["zakat and the economy", "why wealth has to keep moving"],
      ["hajj and equality", "millions dressed the same"],
      ["the five pillars as balance", "body, wealth, time and community"],
      ["kindness to parents", "mentioned right after worshipping Allah"],
      ["the rights of neighbors", "stressed so much the Prophet ﷺ thought they'd inherit"],
      ["caring for orphans", "as close as two fingers in paradise"],
      ["animals in Islam", "the woman, the cat and the thirsty dog"],
      ["caring for the earth", "plant the seedling even if the Hour comes"],
      ["honesty in trade", "the Prophet ﷺ as a merchant"],
      ["riba", "why Islam forbids interest"],
      ["shura", "deciding things through consultation"],
      ["why alcohol is forbidden", "the step by step prohibition"],
      ["the qibla", "why Muslims face Mecca to pray"],
      ["cleanliness", "purity is half of faith"],
      ["avoiding waste", "eat and drink, but don't overdo it"],
      ["backbiting", "why the Qur'an compares it to eating flesh"],
      ["keeping promises", "a sign of real faith"],
      ["mercy to everyone", "the merciful are shown mercy"],
      ["Jumu'ah and community", "why Muslims gather every Friday"],
      ["Islam and racism", "no Arab is better than a non-Arab"]
    ]
  }
};

const researchOptions = [180, 300, 600];
const speakOptions = [60, 120, 180, 300];
const minTalkMs = 30000;

const cheers = [
  "nicely done",
  "mashallah, well said",
  "you showed up and spoke. that's the hard part",
  "one more talk under your belt",
  "that's how confidence gets built"
];

const app = document.getElementById("app");
const homeView = document.getElementById("homeView");
const timerView = document.getElementById("timerView");
const readyView = document.getElementById("readyView");
const doneView = document.getElementById("doneView");
const modeSelect = document.getElementById("modeSelect");
const modeNote = document.getElementById("modeNote");
const categoryPicker = document.getElementById("categoryPicker");
const topicCard = document.getElementById("topicCard");
const topicEyebrow = document.getElementById("topicEyebrow");
const topicFace = document.getElementById("topicFace");
const topicArabic = document.getElementById("topicArabic");
const topicTitle = document.getElementById("topicTitle");
const topicSub = document.getElementById("topicSub");
const categoryTag = document.getElementById("categoryTag");
const spinBtn = document.getElementById("spinBtn");
const topicActions = document.getElementById("topicActions");
const startBtn = document.getElementById("startBtn");
const respinBtn = document.getElementById("respinBtn");
const researchSetting = document.getElementById("researchSetting");
const researchChips = document.getElementById("researchChips");
const speakChips = document.getElementById("speakChips");
const phaseLabel = document.getElementById("phaseLabel");
const timerTopic = document.getElementById("timerTopic");
const timerCategory = document.getElementById("timerCategory");
const ringProgress = document.getElementById("ringProgress");
const timerText = document.getElementById("timerText");
const pauseBtn = document.getElementById("pauseBtn");
const skipBtn = document.getElementById("skipBtn");
const quitBtn = document.getElementById("quitBtn");
const linksPanel = document.getElementById("linksPanel");
const quranLink = document.getElementById("quranLink");
const hadithLink = document.getElementById("hadithLink");
const wikiLink = document.getElementById("wikiLink");
const planPanel = document.getElementById("planPanel");
const notesPanel = document.getElementById("notesPanel");
const notesInput = document.getElementById("notesInput");
const notesView = document.getElementById("notesView");
const talkNotes = document.getElementById("talkNotes");
const readyTopic = document.getElementById("readyTopic");
const readyBtn = document.getElementById("readyBtn");
const readyQuit = document.getElementById("readyQuit");
const moreBtn = document.getElementById("moreBtn");
const doneHeading = document.getElementById("doneHeading");
const doneMessage = document.getElementById("doneMessage");
const doneTopic = document.getElementById("doneTopic");
const doneStats = document.getElementById("doneStats");
const againBtn = document.getElementById("againBtn");
const shareBtn = document.getElementById("shareBtn");
const statsLine = document.getElementById("statsLine");
const muteToggle = document.getElementById("muteToggle");
const themeToggle = document.getElementById("themeToggle");
const rulesToggle = document.getElementById("rulesToggle");
const rulesDialog = document.getElementById("rulesDialog");
const closeRules = document.getElementById("closeRules");
const statusLine = document.getElementById("statusLine");
const themeColor = document.getElementById("themeColor");

const views = { home: homeView, timer: timerView, ready: readyView, done: doneView };
const reducedMotion = window.matchMedia("(prefers-reduced-motion: reduce)");
const darkQuery = window.matchMedia("(prefers-color-scheme: dark)");
const circumference = 2 * Math.PI * ringProgress.r.baseVal.value;
const categoryFor = { research: "random", cuff: "basics" };

let mode = load("bayan-mode", "research", isMode);
let researchSeconds = Number(load("bayan-research", "300", (value) => researchOptions.includes(Number(value))));
let speakSeconds = Number(load("bayan-speak", "120", (value) => speakOptions.includes(Number(value))));
let muted = load("bayan-muted", "false", isBool) === "true";
let picked = null;
const recent = [];
let isSpinning = false;
let spinTimer = null;
let phase = "idle";
let timerId = null;
let countdownId = null;
let endAt = 0;
let totalMs = 0;
let msLeft = 0;
let paused = false;
let wrapUp = false;
let audioCtx = null;
let phaseBus = null;
let wakeLock = null;
let usingKeyboard = false;
let notesFor = "";
let spokenLabel = "";
let quitArmed = null;
let quitTimer = null;

function load(key, fallback, isValid) {
  try {
    const value = localStorage.getItem(key);
    return value !== null && isValid(value) ? value : fallback;
  } catch {
    return fallback;
  }
}

function save(key, value) {
  try {
    localStorage.setItem(key, String(value));
  } catch {}
}

function isMode(value) {
  return value === "research" || value === "cuff";
}

function isBool(value) {
  return value === "true" || value === "false";
}

function isTheme(value) {
  return value === "light" || value === "dark";
}

function isCount(value) {
  return /^\d{1,7}$/.test(value);
}

function isDay(value) {
  return /^\d{4}-\d{2}-\d{2}$/.test(value);
}

function randomFrom(list) {
  return list[Math.floor(Math.random() * list.length)];
}

function slug(text) {
  return text
    .toLowerCase()
    .normalize("NFKD")
    .replace(/\p{M}/gu, "")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

function emptyHint() {
  const key = categoryPicker.value;
  if (Object.hasOwn(categories, key)) return `${categories[key].label} · ${categories[key].items.length} topics`;
  let total = 0;
  for (const category of Object.values(categories)) total += category.items.length;
  return `${total} topics · ${Object.keys(categories).length} categories`;
}

function renderModeNote() {
  modeNote.textContent = mode === "research"
    ? `${researchSeconds / 60} min to research, ${speakSeconds / 60} min to present`
    : `no prep. 3, 2, 1, then ${speakSeconds / 60} min to talk`;
}

function topicAt(pick) {
  const [title, sub = "", arabic = ""] = categories[pick.key].items[pick.index];
  return { title, sub, arabic, label: categories[pick.key].label };
}

function selectedKey() {
  const key = categoryPicker.value;
  return Object.hasOwn(categories, key) ? key : randomFrom(Object.keys(categories));
}

function randomTopic(fresh) {
  const key = selectedKey();
  const count = categories[key].items.length;
  let index = Math.floor(Math.random() * count);
  if (fresh) {
    for (let tries = 0; tries < 30 && recent.includes(`${key}/${index}`); tries++) {
      index = Math.floor(Math.random() * count);
    }
    remember(key, index);
  }
  return { key, index };
}

function remember(key, index) {
  recent.push(`${key}/${index}`);
  if (recent.length > 40) recent.shift();
}

function fillCategories() {
  const random = document.createElement("option");
  random.value = "random";
  random.textContent = "random category";
  categoryPicker.appendChild(random);
  for (const key of Object.keys(categories)) {
    const option = document.createElement("option");
    option.value = key;
    option.textContent = categories[key].label;
    categoryPicker.appendChild(option);
  }
}

function replay(el, name) {
  el.classList.remove(name);
  void el.offsetWidth;
  el.classList.add(name);
}

function announce(text) {
  statusLine.textContent = "";
  setTimeout(() => {
    statusLine.textContent = text;
  }, 60);
}

function buzz(pattern) {
  if (navigator.vibrate) navigator.vibrate(pattern);
}

function clock(seconds) {
  return `${Math.floor(seconds / 60)}:${String(seconds % 60).padStart(2, "0")}`;
}

function minutes(ms) {
  const count = Math.round(ms / 60000);
  return `${count} ${count === 1 ? "minute" : "minutes"}`;
}

function phaseName() {
  return phase === "research" ? "research" : "present";
}

function setBusy(busy) {
  spinBtn.disabled = busy;
  categoryPicker.disabled = busy;
  document.querySelectorAll(".mode-btn, .chip").forEach((btn) => {
    btn.disabled = busy;
  });
}

function showTopic(pick, rolling) {
  const topic = topicAt(pick);
  topicArabic.textContent = topic.arabic;
  topicArabic.classList.toggle("hidden", !topic.arabic);
  topicTitle.textContent = topic.title;
  topicSub.textContent = topic.sub;
  categoryTag.textContent = rolling ? "" : topic.label;
  if (rolling) replay(topicFace, "roll");
}

function resetTopic() {
  picked = null;
  topicCard.classList.remove("spinning");
  topicFace.classList.remove("land", "roll");
  topicFace.classList.add("empty");
  topicEyebrow.textContent = "your topic";
  topicArabic.classList.add("hidden");
  topicTitle.textContent = "spin to get a topic";
  topicSub.textContent = emptyHint();
  categoryTag.textContent = "";
  spinBtn.textContent = "spin";
  spinBtn.classList.remove("hidden");
  topicActions.classList.add("hidden");
}

function spin() {
  if (isSpinning || phase !== "idle") return;
  isSpinning = true;
  unlockAudio();
  setBusy(true);
  topicEyebrow.textContent = "your topic";
  topicFace.classList.remove("empty", "land");
  topicCard.classList.add("spinning");
  topicActions.classList.add("hidden");
  spinBtn.classList.remove("hidden");
  spinBtn.textContent = "spinning…";
  let steps = reducedMotion.matches ? 5 : 14;
  let delay = 50;
  function next() {
    steps--;
    if (steps > 0) {
      showTopic(randomTopic(false), true);
      playSpinTick();
      delay *= 1.16;
      spinTimer = setTimeout(next, delay);
    } else {
      land(randomTopic(true), false);
    }
  }
  next();
}

function land(pick, fromLink) {
  clearTimeout(spinTimer);
  picked = pick;
  isSpinning = false;
  setBusy(false);
  topicCard.classList.remove("spinning");
  topicFace.classList.remove("empty");
  showTopic(pick, false);
  replay(topicFace, "land");
  topicEyebrow.textContent = fromLink ? "a friend sent you this one" : "your topic";
  spinBtn.textContent = "spin";
  spinBtn.classList.add("hidden");
  topicActions.classList.remove("hidden");
  if (!fromLink) {
    playLand();
    buzz(15);
  }
  announce(`your topic is ${topicAt(pick).title}`);
}

function setMode(next) {
  mode = next;
  save("bayan-mode", mode);
  modeSelect.dataset.mode = mode;
  document.querySelectorAll(".mode-btn").forEach((btn) => {
    btn.setAttribute("aria-pressed", String(btn.dataset.mode === mode));
  });
  renderModeNote();
  researchSetting.classList.toggle("hidden", mode === "cuff");
  categoryPicker.value = categoryFor[mode];
  if (!picked) resetTopic();
}

function markChips(group, seconds) {
  group.querySelectorAll(".chip").forEach((chip) => {
    chip.setAttribute("aria-pressed", String(Number(chip.dataset.seconds) === seconds));
  });
}

function setupChips(group, options, current, onPick) {
  markChips(group, current);
  group.addEventListener("click", (e) => {
    const chip = e.target.closest(".chip");
    if (!chip) return;
    const seconds = Number(chip.dataset.seconds);
    if (!options.includes(seconds)) return;
    onPick(seconds);
    markChips(group, seconds);
  });
}

function showView(name) {
  disarmQuit();
  for (const [key, view] of Object.entries(views)) {
    view.classList.toggle("hidden", key !== name);
  }
  app.dataset.view = name;
  window.scrollTo(0, 0);
  const heading = views[name].querySelector("[tabindex='-1']");
  if (heading) heading.focus({ preventScroll: true });
}

function setResearchLinks(title) {
  const query = title.replace(/ﷺ/g, "").replace(/^the /i, "").trim();
  quranLink.href = searchUrl("https://quran.com/search", "q", query);
  hadithLink.href = searchUrl("https://sunnah.com/search", "q", query);
  wikiLink.href = searchUrl("https://en.wikipedia.org/w/index.php", "search", query);
}

function searchUrl(base, param, query) {
  const url = new URL(base);
  url.searchParams.set(param, query);
  return url.href;
}

function setPanels() {
  const notes = notesInput.value.trim();
  const researching = phase === "research";
  linksPanel.classList.toggle("hidden", !researching);
  notesPanel.classList.toggle("hidden", !researching);
  notesView.classList.toggle("hidden", researching || !notes);
  planPanel.classList.toggle("hidden", !researching && Boolean(notes));
  talkNotes.textContent = notes;
}

function startSession() {
  if (!picked || isSpinning || phase !== "idle") return;
  unlockAudio();
  const topic = topicAt(picked);
  const id = `${picked.key}/${picked.index}`;
  timerTopic.textContent = topic.title;
  timerCategory.textContent = topic.label;
  if (notesFor !== id) {
    notesInput.value = "";
    notesFor = id;
  }
  setResearchLinks(topic.title);
  keepAwake();
  guardLeaving(true);
  if (!history.state || !history.state.bayan) history.pushState({ bayan: true }, "");
  if (mode === "research") {
    showView("timer");
    startPhase("research", researchSeconds * 1000);
  } else {
    startCountdown();
  }
}

function startPhase(name, ms) {
  phase = name;
  paused = false;
  wrapUp = false;
  totalMs = ms;
  msLeft = ms;
  endAt = Date.now() + ms;
  timerView.dataset.phase = name;
  timerView.classList.remove("paused", "wrap-up");
  phaseLabel.textContent = phaseName();
  pauseBtn.textContent = "pause";
  pauseBtn.classList.remove("hidden");
  skipBtn.textContent = name === "research" ? "done researching" : "finish";
  setPanels();
  scheduleSounds();
  clearInterval(timerId);
  timerId = setInterval(tick, 200);
  renderTimer();
  announce(name === "research" ? `research for ${minutes(ms)}` : `present for ${minutes(ms)}. go`);
}

function tick() {
  if (paused || (phase !== "research" && phase !== "speak")) return;
  msLeft = Math.max(0, endAt - Date.now());
  if (phase === "speak" && !wrapUp && totalMs > 30000 && msLeft <= 15000) {
    wrapUp = true;
    timerView.classList.add("wrap-up");
    buzz([40, 60, 40]);
    announce("15 seconds left, start wrapping up");
  }
  renderTimer();
  if (msLeft === 0) endPhase(false);
}

function renderTimer() {
  const seconds = Math.ceil(msLeft / 1000);
  const text = clock(seconds);
  if (timerText.textContent !== text) timerText.textContent = text;
  ringProgress.style.strokeDashoffset = String(circumference * (1 - msLeft / totalMs));
  if (paused) {
    document.title = "paused · bayan";
  } else if (document.hidden) {
    const left = seconds > 60 ? `${Math.ceil(seconds / 60)} min` : `${seconds}s`;
    document.title = `${left} left · ${phaseName()} · bayan`;
  } else {
    document.title = `${clock(seconds)} · ${phaseName()} · bayan`;
  }
}

function togglePause() {
  if (phase !== "research" && phase !== "speak") return;
  paused = !paused;
  if (paused) {
    msLeft = Math.max(0, endAt - Date.now());
    cancelSounds();
  } else {
    unlockAudio();
    endAt = Date.now() + msLeft;
    scheduleSounds();
  }
  pauseBtn.textContent = paused ? "resume" : "pause";
  timerView.classList.toggle("paused", paused);
  phaseLabel.textContent = paused ? "paused" : phaseName();
  renderTimer();
  announce(paused ? "paused" : "resumed");
}

function skip() {
  if (phase === "countdown") beginTalk();
  else if (phase === "research" || phase === "speak") endPhase(true);
}

function endPhase(early) {
  if (!paused) msLeft = Math.max(0, endAt - Date.now());
  clearInterval(timerId);
  timerId = null;
  paused = false;
  timerView.classList.remove("paused");
  const scheduled = Boolean(phaseBus) && !early;
  if (scheduled) phaseBus = null;
  else cancelSounds();
  if (phase === "research") {
    if (!scheduled) playResearchEnd(fx(), 0);
    buzz([90, 70, 90]);
    showReady();
  } else {
    if (!scheduled) playFinal(fx(), 0);
    buzz([60, 50, 60, 50, 120]);
    finishTalk(early, totalMs - msLeft);
  }
}

function showReady() {
  phase = "ready";
  readyTopic.textContent = topicAt(picked).title;
  showView("ready");
  document.title = "research time's up · bayan";
  announce("research time is up. close your tabs and get ready to present");
}

function moreTime() {
  if (phase !== "ready") return;
  unlockAudio();
  keepAwake();
  showView("timer");
  startPhase("research", 60000);
}

function startCountdown() {
  if (phase !== "ready" && phase !== "idle") return;
  phase = "countdown";
  unlockAudio();
  keepAwake();
  showView("timer");
  timerView.dataset.phase = "countdown";
  timerView.classList.remove("paused", "wrap-up");
  phaseLabel.textContent = "get ready";
  pauseBtn.classList.add("hidden");
  skipBtn.textContent = "go now";
  setPanels();
  ringProgress.style.strokeDashoffset = "0";
  let count = 3;
  showCount(count);
  clearInterval(countdownId);
  countdownId = setInterval(() => {
    count--;
    if (count > 0) showCount(count);
    else beginTalk();
  }, 1000);
}

function showCount(count) {
  timerText.textContent = String(count);
  replay(timerText, "pop");
  playCount();
  document.title = `${count}… · bayan`;
}

function beginTalk() {
  clearInterval(countdownId);
  countdownId = null;
  timerText.classList.remove("pop");
  playGo();
  startPhase("speak", speakSeconds * 1000);
}

function finishTalk(early, spokenMs) {
  phase = "done";
  letSleep();
  guardLeaving(false);
  const counts = spokenMs >= Math.min(minTalkMs, totalMs);
  spokenLabel = clock(Math.round(spokenMs / 1000));
  doneHeading.textContent = early ? "that's a wrap" : "time's up";
  doneTopic.textContent = topicAt(picked).title;
  if (counts) {
    const stats = recordTalk();
    doneMessage.textContent = randomFrom(cheers);
    doneStats.textContent = stats.streak > 1
      ? `you spoke for ${spokenLabel} · talk #${stats.talks} · ${stats.streak} day streak`
      : `you spoke for ${spokenLabel} · talk #${stats.talks}`;
  } else {
    doneMessage.textContent = "short one. talks under 30 seconds don't count toward your streak";
    doneStats.textContent = `you spoke for ${spokenLabel}`;
  }
  shareBtn.textContent = "challenge a friend";
  showView("done");
  document.title = "bayan ⏾";
  renderStats();
  if (counts && !reducedMotion.matches) setTimeout(spawnConfetti, 250);
  announce(`${doneHeading.textContent}. ${doneMessage.textContent}`);
}

function goHome(keepTopic, fromHistory) {
  clearInterval(timerId);
  clearInterval(countdownId);
  timerId = null;
  countdownId = null;
  cancelSounds();
  letSleep();
  guardLeaving(false);
  if (!fromHistory && history.state && history.state.bayan) history.back();
  phase = "idle";
  paused = false;
  timerView.classList.remove("paused", "wrap-up");
  timerText.classList.remove("pop");
  document.title = "bayan ⏾";
  showView("home");
  if (!keepTopic) resetTopic();
}

function goAgain() {
  goHome(false);
  spin();
}

function dayKey(offset) {
  const date = new Date();
  date.setDate(date.getDate() + offset);
  const month = String(date.getMonth() + 1).padStart(2, "0");
  const day = String(date.getDate()).padStart(2, "0");
  return `${date.getFullYear()}-${month}-${day}`;
}

function readStats() {
  const talks = Number(load("bayan-talks", "0", isCount));
  const last = load("bayan-last-day", "", isDay);
  const streak = Number(load("bayan-streak", "0", isCount));
  const alive = last === dayKey(0) || last === dayKey(-1);
  return { talks, last, streak: alive ? streak : 0 };
}

function recordTalk() {
  const stats = readStats();
  const today = dayKey(0);
  const talks = stats.talks + 1;
  const streak = stats.last === today ? Math.max(stats.streak, 1) : stats.streak + 1;
  save("bayan-talks", talks);
  save("bayan-streak", streak);
  save("bayan-last-day", today);
  return { talks, streak };
}

function renderStats() {
  const { talks, streak } = readStats();
  if (talks === 0) {
    statsLine.textContent = "no talks yet. your first one is a spin away";
    return;
  }
  const given = `${talks} ${talks === 1 ? "talk" : "talks"} given`;
  statsLine.textContent = streak > 0 ? `${given} · ${streak} day streak` : given;
}

function getAudioCtx() {
  const AudioCtx = window.AudioContext || window.webkitAudioContext;
  if (!AudioCtx) return null;
  if (!audioCtx) {
    try {
      audioCtx = new AudioCtx();
    } catch {
      return null;
    }
  }
  if (audioCtx.state !== "running") audioCtx.resume().catch(() => {});
  return audioCtx;
}

function unlockAudio() {
  if (!muted) getAudioCtx();
}

function fx() {
  const ctx = muted ? null : getAudioCtx();
  return ctx ? ctx.destination : null;
}

function playTone(out, freq, at, duration, volume) {
  if (!out || at < 0) return;
  const ctx = out.context;
  const start = ctx.currentTime + at;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();
  osc.type = "sine";
  osc.frequency.value = freq;
  gain.gain.setValueAtTime(0, start);
  gain.gain.linearRampToValueAtTime(volume, start + 0.01);
  gain.gain.exponentialRampToValueAtTime(0.001, start + duration);
  osc.connect(gain);
  gain.connect(out);
  osc.start(start);
  osc.stop(start + duration + 0.05);
}

function playSpinTick() {
  playTone(fx(), 680 + Math.random() * 180, 0, 0.05, 0.05);
}

function playLand() {
  const out = fx();
  playTone(out, 784, 0, 0.25, 0.08);
  playTone(out, 1046.5, 0.08, 0.35, 0.07);
}

function playCount() {
  playTone(fx(), 440, 0, 0.15, 0.1);
}

function playGo() {
  playTone(fx(), 880, 0, 0.3, 0.12);
}

function playResearchEnd(out, at) {
  playTone(out, 392, at, 0.4, 0.14);
  playTone(out, 523.25, at + 0.12, 0.4, 0.14);
}

function playWrapUp(out, at) {
  playTone(out, 523.25, at, 0.2, 0.1);
  playTone(out, 523.25, at + 0.25, 0.2, 0.1);
}

function playFinal(out, at) {
  playTone(out, 523.25, at, 0.6, 0.2);
  playTone(out, 659.25, at + 0.14, 0.6, 0.2);
  playTone(out, 783.99, at + 0.28, 0.6, 0.2);
}

function scheduleSounds() {
  cancelSounds();
  if (muted || paused) return;
  const ctx = getAudioCtx();
  if (!ctx) return;
  phaseBus = ctx.createGain();
  phaseBus.connect(ctx.destination);
  const at = msLeft / 1000;
  if (phase === "research") playResearchEnd(phaseBus, at);
  if (phase === "speak") {
    if (totalMs > 30000 && msLeft > 15000) playWrapUp(phaseBus, at - 15);
    playFinal(phaseBus, at);
  }
}

function cancelSounds() {
  if (phaseBus) phaseBus.disconnect();
  phaseBus = null;
}

function renderMute() {
  muteToggle.textContent = muted ? "unmute" : "mute";
}

async function keepAwake() {
  if (!("wakeLock" in navigator) || document.hidden) return;
  if (wakeLock && !wakeLock.released) return;
  try {
    wakeLock = await navigator.wakeLock.request("screen");
    if (phase === "idle" || phase === "done") letSleep();
  } catch {
    wakeLock = null;
  }
}

function letSleep() {
  if (wakeLock) wakeLock.release().catch(() => {});
  wakeLock = null;
}

function warnOnLeave(e) {
  e.preventDefault();
  e.returnValue = "";
}

function guardLeaving(on) {
  if (on) window.addEventListener("beforeunload", warnOnLeave);
  else window.removeEventListener("beforeunload", warnOnLeave);
}

function confirmQuit(btn) {
  if (quitArmed === btn) {
    goHome(true);
    return;
  }
  disarmQuit();
  quitArmed = btn;
  btn.textContent = "tap again to quit";
  quitTimer = setTimeout(disarmQuit, 3000);
}

function disarmQuit() {
  clearTimeout(quitTimer);
  if (quitArmed) quitArmed.textContent = "quit";
  quitArmed = null;
}

function spawnConfetti() {
  for (let i = 0; i < 42; i++) {
    const piece = document.createElement("span");
    piece.className = `confetti c${i % 3}${i % 5 === 0 ? " star-piece" : ""}`;
    piece.style.setProperty("--x", `${Math.random() * 100}vw`);
    piece.style.setProperty("--drift", `${(Math.random() - 0.5) * 30}vw`);
    piece.style.setProperty("--turn", `${(Math.random() - 0.5) * 900}deg`);
    piece.style.setProperty("--delay", `${Math.random() * 0.4}s`);
    piece.style.setProperty("--fall", `${1.4 + Math.random()}s`);
    piece.addEventListener("animationend", () => piece.remove());
    document.body.appendChild(piece);
    setTimeout(() => piece.remove(), 3500);
  }
}

function currentTheme() {
  return document.documentElement.dataset.theme === "dark" ? "dark" : "light";
}

function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  themeToggle.textContent = theme === "dark" ? "day mode" : "night mode";
  themeColor.setAttribute("content", theme === "dark" ? "#111712" : "#f6f1e6");
}

function readLink() {
  const match = /^#\/([a-z]+)\/([a-z0-9-]{1,80})$/.exec(location.hash);
  if (!match) return false;
  history.replaceState(history.state, "", location.pathname + location.search);
  const key = match[1];
  if (!Object.hasOwn(categories, key)) return false;
  const index = categories[key].items.findIndex((item) => slug(item[0]) === match[2]);
  if (index === -1) return false;
  remember(key, index);
  land({ key, index }, true);
  return true;
}

function shareLink() {
  const url = new URL(location.href);
  url.search = "";
  url.hash = `/${picked.key}/${slug(topicAt(picked).title)}`;
  return url.href;
}

function flash(btn, text, back) {
  btn.textContent = text;
  setTimeout(() => {
    btn.textContent = back;
  }, 2000);
}

function registerWorker() {
  if (!("serviceWorker" in navigator) || !window.isSecureContext) return;
  let workerUrl = "sw.js";
  if (window.trustedTypes) {
    const policy = trustedTypes.createPolicy("bayan", {
      createScriptURL: (url) => {
        if (url !== "sw.js") throw new TypeError("blocked script url");
        return url;
      }
    });
    workerUrl = policy.createScriptURL("sw.js");
  }
  window.addEventListener("load", () => {
    navigator.serviceWorker.register(workerUrl).catch(() => {});
  });
}

modeSelect.addEventListener("click", (e) => {
  const btn = e.target.closest(".mode-btn");
  if (!btn || isSpinning || btn.dataset.mode === mode) return;
  setMode(btn.dataset.mode === "cuff" ? "cuff" : "research");
});

categoryPicker.addEventListener("change", () => {
  categoryFor[mode] = categoryPicker.value;
  resetTopic();
});

spinBtn.addEventListener("click", spin);
respinBtn.addEventListener("click", spin);
startBtn.addEventListener("click", startSession);
pauseBtn.addEventListener("click", togglePause);
skipBtn.addEventListener("click", skip);
quitBtn.addEventListener("click", () => confirmQuit(quitBtn));
readyBtn.addEventListener("click", startCountdown);
moreBtn.addEventListener("click", moreTime);
readyQuit.addEventListener("click", () => confirmQuit(readyQuit));
againBtn.addEventListener("click", goAgain);

shareBtn.addEventListener("click", async () => {
  if (!picked) return;
  const url = shareLink();
  const text = `i just spoke about ${topicAt(picked).title} for ${spokenLabel}. your turn ⏾`;
  if (navigator.share) {
    try {
      await navigator.share({ title: "bayan ⏾", text, url });
    } catch {}
    return;
  }
  try {
    await navigator.clipboard.writeText(`${text} ${url}`);
    flash(shareBtn, "link copied", "challenge a friend");
  } catch {
    flash(shareBtn, "couldn't copy the link", "challenge a friend");
  }
});

muteToggle.addEventListener("click", () => {
  muted = !muted;
  save("bayan-muted", muted);
  renderMute();
  if (muted) {
    cancelSounds();
  } else if ((phase === "research" || phase === "speak") && !paused) {
    msLeft = Math.max(0, endAt - Date.now());
    scheduleSounds();
  }
});

themeToggle.addEventListener("click", () => {
  const next = currentTheme() === "dark" ? "light" : "dark";
  save("bayan-theme", next);
  applyTheme(next);
});

darkQuery.addEventListener("change", (e) => {
  if (load("bayan-theme", "", isTheme) === "") applyTheme(e.matches ? "dark" : "light");
});

rulesToggle.addEventListener("click", () => {
  rulesDialog.showModal();
});

closeRules.addEventListener("click", () => {
  rulesDialog.close();
});

rulesDialog.addEventListener("click", (e) => {
  if (e.target === rulesDialog) rulesDialog.close();
});

document.addEventListener("visibilitychange", () => {
  if (!document.hidden && phase !== "idle" && phase !== "done") keepAwake();
  if (timerId) tick();
});

window.addEventListener("hashchange", () => {
  if (phase === "idle" && !isSpinning) readLink();
});

window.addEventListener("popstate", () => {
  if (phase !== "idle") goHome(true, true);
});

document.addEventListener("pointerdown", () => {
  usingKeyboard = false;
});

document.addEventListener("keydown", (e) => {
  if (e.key === "Tab") usingKeyboard = true;
  if (e.repeat || e.metaKey || e.ctrlKey || e.altKey || rulesDialog.open) return;
  const target = e.target instanceof Element ? e.target : null;
  if (target && target.closest("input, textarea, select")) return;
  if (target && target.closest("button, a") && usingKeyboard) return;
  const key = e.key;
  if (phase === "idle") {
    if (key === " ") {
      e.preventDefault();
      spin();
    } else if (key === "Enter" && picked) {
      e.preventDefault();
      startSession();
    }
  } else if (phase === "research" || phase === "speak") {
    if (key === " ") {
      e.preventDefault();
      togglePause();
    } else if (key === "ArrowRight") {
      e.preventDefault();
      skip();
    }
  } else if (phase === "countdown") {
    if (key === "Enter" || key === "ArrowRight") {
      e.preventDefault();
      skip();
    }
  } else if (key === "Enter" || key === " ") {
    e.preventDefault();
    if (phase === "ready") startCountdown();
    if (phase === "done") goAgain();
  }
});

fillCategories();
setMode(mode);
setupChips(researchChips, researchOptions, researchSeconds, (seconds) => {
  researchSeconds = seconds;
  save("bayan-research", seconds);
  renderModeNote();
});
setupChips(speakChips, speakOptions, speakSeconds, (seconds) => {
  speakSeconds = seconds;
  save("bayan-speak", seconds);
  renderModeNote();
});
ringProgress.style.strokeDasharray = `${circumference} ${circumference + 10}`;
renderMute();
renderStats();
applyTheme(currentTheme());
if (!readLink()) resetTopic();
registerWorker();
