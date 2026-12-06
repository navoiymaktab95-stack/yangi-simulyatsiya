/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 7A
   Covers: biology-science (methods, levels of organization, properties of life,
   sciences & 150+ EGE task bank examples).
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  var DICT = {
    // ── Attributes, UI & Dynamic Labels ─────────────────────────────────────
    'Рисунок крупно': 'Rasm kattalashtirilgan',
    'Это задание в банке NeoFamily': 'Ushbu topshiriq EduSAT Academy bankida',
    'Это задание в банке EduSAT Academy': 'Ushbu topshiriq EduSAT Academy bankida',
    'пропущенный термин': 'tushirib qoldirilgan atama',
    'другой автор': 'boshqa muallif',
    'Рисунок задания': 'Topshiriq rasmi',
    'Ваш ответ': 'Sizning javobingiz',
    'Варианты ответа': 'Javob variantlari',
    'Итоги →': 'Natijalar →',
    'Дальше →': 'Keyingi →',
    'Засчитывается': 'Hisobga olinadi',
    'Верно': 'Toʻgʻri',
    'Ошибка': 'Xato',
    'Ответ': 'Javob',
    'в наборе: ': 'toʻplamda: ',
    'примера': 'ta misol',
    'примеров': 'ta misol',
    'рисунок: ': 'rasm: ',
    'без подписи': 'yozuvsiz',
    ' · нажмите, чтобы открыть': ' · ochish uchun bosing',
    'Нажмите на пример, чтобы решить его сейчас. Прогресс сохраняется в этом браузере.':
      'Uni hozir yechish uchun misolga bosing. Jarayon ushbu brauzerda saqlanadi.',
    'Сбросить сохранённую статистику по всем примерам?':
      'Barcha misollar boʻyicha saqlangan statistikani tiklaysizmi?',
    'Без единой ошибки. Новый раунд подберёт примеры, которые встречались реже.':
      'Birorta ham xatosiz. Yangi bosqich kamroq uchragan misollarni tanlab beradi.',
    'Примеры с ошибками — ниже. «Повторить ошибки» — ещё раз только они.':
      'Xatolar boʻlgan misollar quyida. «Xatolarni takrorlash» — faqat oʻshalarni yana bir bor ishlash.',
    '<div class="ladder-note">от молекулы — к биосфере ↓</div>':
      '<div class="ladder-note">molekuladan — biosferagacha ↓</div>',
    '<p class="rule">В задании 1 таблица из двух строк: в одной термин и пример даны, в другой вместо термина «?». <b>Термин из данной строки в ответ не пишут</b> — в таблице ЕГЭ термины не повторяются, и это иногда решает спор между двумя похожими ответами.</p>':
      '<p class="rule">1-topshiriqda ikki qatorli jadval beriladi: birida atama va misol koʻrsatilgan, ikkinchisida atama oʻrnida «?». <b>Berilgan qatordagi atama javobga yozilmaydi</b> — imtihon jadvalida atamalar takrorlanmaydi va bu baʼzan ikkita oʻxshash javob orasidagi bahsni hal qiladi.</p>',
    'Какой признак живого пропущен?': 'Tirik organizmning qaysi belgisi tushirib qoldirilgan?',
    'Какой уровень организации пропущен?': 'Tuzilishning qaysi darajasi tushirib qoldirilgan?',
    'Какой раздел биологии пропущен?': 'Biologiyaning qaysi boʻlimi tushirib qoldirilgan?',
    'Какой метод пропущен?': 'Qaysi usul tushirib qoldirilgan?',
    'Т. С. Платонова': 'T. S. Platonova',
    'Д. В. Поздняков': 'D. V. Pozdnyakov',
    'Сборник А. А. Кириленко': 'A. A. Kirilenko toʻplami',
    'ЕГЭ-2025, открытый вариант': 'EGE-2025, ochiq variant',
    'ЕГЭ-2025, пересдача': 'EGE-2025, qayta topshirish',
    'ЕГЭ-2025, резерв': 'EGE-2025, zaxira',
    'ЕГЭ-2026, досрочная волна': 'EGE-2026, muddatidan oldingi toʻlqin',
    'ЕГЭ-2026, основная волна и пересдача': 'EGE-2026, asosiy toʻlqin va qayta topshirish',
    'ЕГЭ-2026, резерв': 'EGE-2026, zaxira',
    'ЕГЭ-2027, демоверсия': 'EGE-2027, demoversiya',

    // ── Reference Cards: Properties of Life ─────────────────────────────────
    'Клеточное строение': 'Hujayraviy tuzilish',
    'Все организмы, кроме вирусов, состоят из клеток; у клеток общий план строения.':
      'Viruslardan tashqari barcha organizmlar hujayralardan tuzilgan; hujayralar umumiy tuzilish rejasiga ega.',
    'Эритроциты, нейроны, миоциты; икринка и яйцеклетка устроены сходно.':
      'Eritrotsitlar, neyronlar, miotsitlar; ikra va tuxum hujayra oʻxshash tuzilgan.',
    'Обмен веществ': 'Moddalar almashinuvi',
    'Синтез и распад веществ, превращение энергии.':
      'Moddalarning sintezi va parchalanishi, energiya oʻzgarishi.',
    'Фотосинтез, дыхание, брожение, биосинтез белка, расщепление гликогена.':
      'Fotosintez, nafas olish, bijgʻish, oqsil biosintezi, glikogen parchalanishi.',
    'Раздражимость': 'Taʼsirchanlik',
    'Ответ организма на воздействие внешней или внутренней среды.':
      'Organizmning tashqi yoki ichki muhit taʼsiriga javobi.',
    'Тропизмы и таксисы, рефлексы: зрачок сужается на свету, лист росянки сворачивается.':
      'Tropizmlar va taksislar, reflekslar: yorugʻda qorachiq torayadi, drosera bargi oʻraladi.',
    'Саморегуляция': 'Oʻz-oʻzini boshqarish',
    'Поддержание постоянства внутренней среды (гомеостаз) через обратную связь.':
      'Teskari aloqa orqali ichki muhit doimiyligini (gomeostazni) saqlash.',
    'Потоотделение в жару, гормоны щитовидной железы и ТТГ, буферные системы крови.':
      'Issiqda terlash, qalqonsimon bez gormonlari va TTG, qonning bufer tizimlari.',
    'Воспроизведение себе подобных.': 'Oʻziga oʻxshashlarni qayta yaratish (koʻpayish).',
    'Деление клетки, почкование дрожжей и гидры, партеногенез, появление птенцов.':
      'Hujayra boʻlinishi, achitqi va gidraning kurtaklanishi, partenogenez, polaponlar chiqishi.',
    'Количественные изменения: увеличение размеров и массы.':
      'Miqdoriy oʻzgarishlar: oʻlcham va massaning ortishi.',
    'Удлинение костей, растяжение клетки растения, увеличение массы тела.':
      'Suyaklarning uzayishi, oʻsimlik hujayrasining choʻzilishi, tana massasining ortishi.',
    'Развитие': 'Rivojlanish',
    'Качественные изменения в течение жизни.': 'Hayot davomidagi sifat oʻzgarishlari.',
    'Метаморфоз головастика и насекомых, созревание плодов, сукцессия.':
      'Itbaliq va hasharotlar metamorfozi, mevalarning pishishi, suksessiya.',
    'Наследственность': 'Irsiylik',
    'Передача признаков и генов от родителей потомкам.':
      'Belgi va genlarning ota-onalardan avlodlarga oʻtishi.',
    'Передача аллеля дальтонизма сыну, сходство клона с донором.':
      'Daltonizm allelining oʻgʻilga oʻtishi, klonning donor bilan oʻxshashligi.',
    'Изменчивость': 'Oʻzgaruvchanlik',
    'Появление у организмов новых признаков.': 'Organizmlarda yangi belgilarning paydo boʻlishi.',
    'Мутации, кроссинговер, разные окраски у особей одного вида.':
      'Mutatsiyalar, krossingover, bir tur individlarida turlicha ranglar.',
    'Ритмичность': 'Ritmlilik',
    'Периодическое повторение процессов.': 'Jarayonlarning davriy takrorlanishi.',
    'Сон и бодрствование, спячка, сезонные миграции, менструальный цикл.':
      'Uyqu va bedorlik, qishki uyqu, mavsumiy migratsiyalar, hayz sikli.',
    'Дискретность': 'Diskretlik',
    'Целое состоит из отдельных обособленных единиц.': 'Butun narsa alohida ajralgan birliklardan tashkil topgan.',
    'Нейроны в рефлекторной дуге, гены в хромосоме, клетки в ткани.':
      'Reflektor yoydagi neyronlar, xromosomadagi genlar, toʻqimadagi hujayralar.',
    'Историческое развитие живой природы.': 'Tirik tabiatning tarixiy rivojlanishi.',
    'Филогенез, образование новых видов, дарвиновы вьюрки.':
      'Filogenez, yangi turlarning hosil boʻlishi, Darvin vyuroklari.',

    // ── Reference Cards: Levels of Organization ─────────────────────────────
    'Молекулярный': 'Molekulyar',
    'Молекулы, их строение и реакции.': 'Molekulalar, ularning tuzilishi va reaksiyalari.',
    'ДНК, белки, ферменты, репликация, хлорофилл; вирусы — тоже этот уровень.':
      'DNK, oqsillar, fermentlar, replikatsiya, xlorofill; viruslar ham shu darajaga kiradi.',
    'Клетка и её органоиды (субклеточный).': 'Hujayra va uning organoidlari (subhujayraviy).',
    'Митоз, фагоцитоз, деление митохондрий, отдельная клетка ткани.':
      'Mitoz, fagotsitoz, mitoxondriyalarning boʻlinishi, toʻqimaning alohida hujayrasi.',
    'Тканевый': 'Toʻqima darajasi',
    'Ткань — группа сходных клеток.': 'Toʻqima — oʻxshash hujayralar guruhi.',
    'Эпителий, флоэма, кровь на микропрепарате.': 'Epiteliy, floema, mikropreparatdagi qon.',
    'Органный': 'Organ darajasi',
    'Орган из нескольких тканей.': 'Bir nechta toʻqimalardan tuzilgan organ.',
    'Сердце, почка, надпочечник, лист.': 'Yurak, buyrak, buyrak usti bezi, barg.',
    'Организменный': 'Organizm darajasi',
    'Отдельная особь целиком.': 'Alohida yaxlit individ.',
    'Детёныш, эмбрион, генотип и фенотип особи; у одноклеточных совпадает с клеточным.':
      'Bola, embrion, individ genotipi va fenotipi; bir hujayralilarda hujayra darajasi bilan mos keladi.',
    'Популяционно-видовой': 'Populyatsiya-tur darajasi',
    'Особи одного вида вместе.': 'Bir turning individlari birgalikda.',
    'Стадо, прайд, улей, внутривидовая конкуренция, дрейф генов.':
      'Poda, prayd, asalari oilasi, tur ichidagi raqobat, genlar dreyfi.',
    'Экосистемный': 'Ekotizim darajasi',
    'Разные виды и среда в одном месте.': 'Bir joydagi turli turlar va muhit.',
    'Цепь питания, симбиоз, микориза, конкретный лес, болото, луг.':
      'Oziqa zanjiri, simbioz, mikoriza, muayyan oʻrmon, botqoq, oʻtloq.',
    'Биосферный': 'Biosfera darajasi',
    'Вся планета.': 'Butun sayyora.',
    'Круговорот углерода и азота, газовый состав атмосферы, озоновые дыры.':
      'Uglerod va azot aylanishi, atmosferaning gaz tarkibi, ozon tuynuklari.',

    // ── Reference Cards: Biology Sciences ───────────────────────────────────
    'Цитология': 'Sitologiya',
    'Наука о клетке.': 'Hujayra haqidagi fan.',
    'Гистология': 'Gistologiya',
    'Наука о тканях.': 'Toʻqimalar haqidagi fan.',
    'Анатомия': 'Anatomiya',
    'Строение органов и организма.': 'Organlar va organizm tuzilishi.',
    'Физиология': 'Fiziologiya',
    'Функции организма: работа органов и их регуляция.':
      'Organizm funksiyalari: organlarning ishi va ularning boshqarilishi.',
    'Эмбриология': 'Embriologiya',
    'Зародышевое развитие.': 'Murtak rivojlanishi.',
    'Гигиена': 'Gigiyena',
    'Условия сохранения здоровья человека.': 'Inson salomatligini saqlash shartlari.',
    'Антропология': 'Antropologiya',
    'Происхождение и эволюция человека.': 'Insonning kelib chiqishi va evolyutsiyasi.',
    'Генетика': 'Genetika',
    'Наследственность и изменчивость.': 'Irsiylik va oʻzgaruvchanlik.',
    'Селекция': 'Seleksiya',
    'Выведение сортов, пород и штаммов.': 'Navlar, zotlar va shtammlar yaratish.',
    'Биотехнология': 'Biotexnologiya',
    'Использование организмов в производстве.': 'Ishlab chiqarishda organizmlardan foydalanish.',
    'Генная инженерия': 'Gen muhandisligi',
    'Перенос и изменение генов.': 'Genlarni koʻchirish va oʻzgartirish.',
    'Молекулярная биология': 'Molekulyar biologiya',
    'Жизнь на уровне молекул.': 'Molekulalar darajasidagi hayot.',
    'Биохимия': 'Biokimyo',
    'Химические вещества и реакции в организме.': 'Organizmdagi kimyoviy moddalar va reaksiyalar.',
    'Связи организмов друг с другом и со средой.': 'Organizmlarning bir-biri va muhit bilan aloqalari.',
    'Этология': 'Etologiya',
    'Поведение животных (греч. ethos — нрав).': 'Hayvonlar xulq-atvori (yunoncha ethos — odat).',
    'Систематика': 'Sistematika',
    'Классификация организмов по родству.': 'Organizmlarni qarindoshligi boʻyicha tasniflash.',
    'Палеонтология': 'Paleontologiya',
    'Ископаемые организмы.': 'Qazilma organizmlar.',
    'Эволюционное учение': 'Evolyutsion taʼlimot',
    'Историческое развитие органического мира.': 'Organik dunyoning tarixiy rivojlanishi.',
    'Биогеография': 'Biogeografiya',
    'Распространение организмов по Земле.': 'Organizmlarning Yer yuzida tarqalishi.',
    'Микология': 'Mikologiya',
    'Грибы (греч. mykes — гриб).': 'Zamburugʻlar (yunoncha mykes — zamburugʻ).',
    'Вирусология': 'Virusologiya',
    'Вирусы.': 'Viruslar.',
    'Бриология': 'Briologiya',
    'Мхи (греч. bryon — мох).': 'Yoʻsinlar (yunoncha bryon — yoʻsin).',
    'Лихенология': 'Lixenologiya',
    'Лишайники.': 'Lishayniklar.',
    'Ботаника': 'Botanika',
    'Орнитология': 'Ornitologiya',
    'Птицы (греч. ornis — птица).': 'Qushlar (yunoncha ornis — qush).',
    'Ихтиология': 'Ixtiologiya',
    'Рыбы (греч. ichthys — рыба).': 'Baliqlar (yunoncha ichthys — baliq).',
    'Энтомология': 'Entomologiya',
    'Насекомые (греч. entomon — насекомое).': 'Hasharotlar (yunoncha entomon — hasharot).',
    'Герпетология': 'Gerpetologiya',
    'Пресмыкающиеся и земноводные.': 'Sudralib yuruvchilar va suvda ham quruqlikda yashovchilar.',
    'Малакология': 'Malakologiya',
    'Моллюски (греч. malakos — мягкий).': 'Mollyuskalar (yunoncha malakos — yumshoq).',
    'Карцинология': 'Karsinologiya',
    'Ракообразные (греч. karkinos — рак).': 'Qisqichbaqasimonlar (yunoncha karkinos — qisqichbaqa).',
    'Арахнология': 'Araxnologiya',
    'Паукообразные (греч. arachne — паук).': 'Oʻrgimchaksimonlar (yunoncha arachne — oʻrgimchak).',
    'Гельминтология': 'Gelmintologiya',
    'Паразитические черви (греч. helmins — червь).': 'Parazit chuvalchanglar (yunoncha helmins — chuvalchang).',
    'Териология': 'Teriologiya',
    'Млекопитающие (греч. therion — зверь).': 'Sutemizuvchilar (yunoncha therion — hayvon).',

    // ── Reference Cards: Biology Methods ────────────────────────────────────
    'Наблюдение': 'Kuzatish',
    'Изучение объекта без вмешательства.': 'Obyektni aralashuvisiz oʻrganish.',
    'Поведение шимпанзе в природе, фенология.': 'Tabiatdagi shimpanzelar xulq-atvori, fenologiya.',
    'Описание': 'Tavsiflash',
    'Фиксация и описание признаков объекта.': 'Obyekt belgilarini qayd etish va tasvirlash.',
    'Исследователь сам задаёт условия и сравнивает с контролем.':
      'Tadqiqotchi sharoitni oʻzi belgilaydi va nazorat bilan solishtiradi.',
    'Опыты Реди и Пастера, условный рефлекс, влияние температуры на рост.':
      'Redi va Paster tajribalari, shartli refleks, haroratning oʻsishga taʼsiri.',
    'Количественная оценка: длина, масса, частота.':
      'Miqdoriy baholash: uzunlik, massa, chastota.',
    'Сравнение': 'Taqqoslash',
    'Поиск сходства и различий объектов.': 'Obyektlarning oʻxshashlik va farqlarini izlash.',
    'Моделирование': 'Modellashtirish',
    'Изучение явления на его модели.': 'Hodisani uning modeli asosida oʻrganish.',
    'Модель ДНК, компьютерная симуляция, прогноз состояния экосистемы.':
      'DNK modeli, kompyuter simulyatsiyasi, ekotizim holatini prognoz qilish.',
    'Классификация': 'Tasniflash',
    'Распределение организмов по группам.': 'Organizmlarni guruhlarga ajratish.',
    'Мониторинг': 'Monitoring',
    'Постоянное наблюдение, оценка и прогноз состояния среды.':
      'Muhit holatini doimiy kuzatish, baholash va prognozlash.',
    'Микроскопия': 'Mikroskopiya',
    'Рассматривание объектов под микроскопом.': 'Obyektlarni mikroskop ostida koʻrish.',
    'Клетки крови, фазы митоза, плазмодий в мазке.':
      'Qon hujayralari, mitoz fazalari, surtmadagi plazmodiy.',
    'Разделение по плотности центробежной силой.':
      'Markazdan qochma kuch yordamida zichlik boʻyicha ajratish.',
    'Органоиды, рибосомы, форменные элементы крови.':
      'Organoidlar, ribosomalar, qonning shaklli elementlari.',
    'Разделение смеси веществ на адсорбенте.': 'Moddalar aralashmasini adsorbentda ajratish.',
    'Пигменты листа: хлорофиллы и каротиноиды.': 'Barg pigmentlari: xlorofillar va karotinoidlar.',
    'Разделение заряженных молекул в электрическом поле (в геле).':
      'Zaryadlangan molekulalarni elektr maydonida (gelda) ajratish.',
    'Фрагменты ДНК, белки.': 'DNK fragmentlari, oqsillar.',
    'Изотоп-метка показывает путь вещества.': 'Izotop-nishon moddaning yoʻlini koʻrsatadi.',
    'Кислород фотосинтеза — из воды; ³²P, тритий, тяжёлый азот.':
      'Fotosintez kislorodi — suvdan; ³²P, tritiy, ogʻir azot.',
    'Рентгеноструктурный анализ': 'Rentgenstrukturaviy tahlil',
    'Строение молекулы по рассеянию рентгеновских лучей.':
      'Rentgen nurlarining sochilishi boʻyicha molekula tuzilishi.',
    'Рентгенограмма ДНК.': 'DNK rentgenogrammasi.',
    'Биохимический': 'Biokimyoviy',
    'Анализ веществ в организме.': 'Organizmdagi moddalar tahlili.',
    'Глюкоза крови, допинг-проба.': 'Qondagi glyukoza, doping-sinama.',
    'Культура клеток': 'Hujayra kulturalari',
    'Выращивание клеток и тканей вне организма.':
      'Hujayra va toʻqimalarni organizmdan tashqarida oʻstirish.',
    'Секвенирование': 'Sekvenirlash',
    'Определение последовательности нуклеотидов.': 'Nukleotidlar ketma-ketligini aniqlash.',
    'Геном неандертальца, плазмида.': 'Neandertal genomi, plazmida.',
    'ПЦР': 'PSR',
    'Многократное копирование участка ДНК.': 'DNK qismini koʻp marta nusxalash.',
    'Перенос генов в чужую ДНК.': 'Genlarni begona DNK ga koʻchirish.',
    'Рекомбинантные плазмиды, трансгенные растения.':
      'Rekombinant plazmidalar, transgen oʻsimliklar.',
    'Клонирование': 'Klonlash',
    'Получение генетически идентичных копий.': 'Genetik jihatdan bir xil nusxalar olish.',
    'Овца Долли — пересадка ядра.': 'Dolli qoʻyi — yadro koʻchirib oʻtkazish.',
    'Клеточная инженерия': 'Hujayra muhandisligi',
    'Создание новых клеток: слияние, перенос ядер и органоидов.':
      'Yangi hujayralar yaratish: qoʻshish, yadro va organoidlarni koʻchirish.',
    'Цитогенетический': 'Sitogenetik',
    'Изучение хромосом под микроскопом — кариотип.':
      'Xromosomalarni mikroskop ostida oʻrganish — kariotip.',
    'Хромосомные и геномные мутации, синдром Дауна.':
      'Xromosoma va genom mutatsiyalari, Daun sindromi.',
    'Генеалогический': 'Genealogik',
    'Анализ родословной.': 'Shajara tahlili.',
    'Дальтонизм, фенилкетонурия в ряду поколений.':
      'Avlodlar davomida daltonizm, fenilketonuriya.',
    'Близнецовый': 'Egizaklar usuli',
    'Сравнение близнецов: роль наследственности и среды.':
      'Egizaklarni taqqoslash: irsiyat va muhitning roli.',
    'Популяционно-статистический': 'Populyatsion-statistik',
    'Частоты генов и признаков в популяции.': 'Populyatsiyadagi genlar va belgilar chastotasi.',
    'Гибридологический': 'Gibridologik',
    'Скрещивание и анализ потомства.': 'Chatishtirish va avlodni tahlil qilish.',
    'Скрещивание чистых линий, моногибридное скрещивание.':
      'Sof liniyalarni chatishtirish, monogibrid chatishtirish.',
    'Полиплоидизация': 'Poliploidizatsiya',
    'Кратное увеличение числа хромосом.': 'Xromosomalar sonining karrali ortishi.',
    'Тетраплоидные сорта, колхицин.': 'Tetraploid navlar, kolxitsin.',
    'Мутагенез': 'Mutagenez',
    'Получение мутаций облучением или химическими веществами.':
      'Nurlanish yoki kimyoviy moddalar bilan mutatsiyalar olish.',
    'Инбридинг': 'Inbriding',
    'Близкородственное скрещивание — чистые линии.': 'Yaqin qarindosh chatishtirish — sof liniyalar.',
    'Аутбридинг': 'Autbriding',
    'Неродственное скрещивание — гетерозис.': 'Qarindosh boʻlmagan chatishtirish — geterozis.',
    'Палеонтологический': 'Paleontologik',
    'Восстановление эволюции по ископаемым.': 'Qazilmalar asosida evolyutsiyani tiklash.',
    'Филогенетические ряды лошади, китов.': 'Ot va kitlarning filogenetik qatorlari.',
    'Эмбриологический': 'Embriologik',
    'Сравнение зародышей: родство по сходству.': 'Murtaklarni taqqoslash: oʻxshashlik boʻyicha qarindoshlik.',
    'Сравнительно-анатомический': 'Qiyosiy-anatomik',
    'Сравнение строения органов: гомологичные органы.':
      'Organlar tuzilishini taqqoslash: gomologik organlar.',
    'Биогеографический': 'Biogeografik',
    'Распространение видов: фауна островов и материков.':
      'Turlarning tarqalishi: orollar va materiklar faunasi.',
    'Кольцевание': 'Halqalash',
    'Мечение птиц кольцами — миграции, сроки жизни.':
      'Qushlarni halqalar bilan belgilash — migratsiyalar, umr davomiyligi.',

    // ── Common Table Headers, Subtitles & Accepted Variants ─────────────────
    'Признак живых систем': 'Tirik tizimlar belgisi',
    'Общие признаки живых систем': 'Tirik tizimlarning umumiy belgilari',
    'Общие признаки живого': 'Tirik organizmlarning umumiy belgilari',
    'Признаки живого': 'Tirik organizmlar belgilari',
    'Признак живого': 'Tirik organizm belgisi',
    'Описание признака': 'Belgi tavsifi',
    'Характеристика': 'Tavsif',
    'Воспроизведение': 'Qayta yaratish (koʻpayish)',
    'Рост и развитие': 'Oʻsish va rivojlanish',
    'Историческое развитие / филогенез': 'Tarixiy rivojlanish / filogenez',
    'Уровень организации': 'Tuzilish darajasi',
    'Пример уровня организации': 'Tuzilish darajasi misoli',
    'Уровень организации живой природы': 'Tirik tabiatning tuzilish darajasi',
    'Уровень организации живого': 'Tirik organizmlarning tuzilish darajasi',
    'Уровни организации живых систем': 'Tirik tizimlarning tuzilish darajalari',
    'Уровни организации': 'Tuzilish darajalari',
    'Уровни организации живой материи': 'Tirik materiyaning tuzilish darajalari',
    'Пример уровня': 'Daraja misoli',
    'Иллюстрация уровня': 'Daraja illyustratsiyasi',
    'Процесс, происходящий на данном уровне': 'Ushbu darajada kechadigan jarayon',
    'Происходящие процессы': 'Kechayotgan jarayonlar',
    'Процессы': 'Jarayonlar',
    'Субклеточный': 'Subhujayraviy',
    'Молекулярно-генетический': 'Molekulyar-genetik',
    'Видовой': 'Tur darajasi',
    'Популяционный': 'Populyatsion',
    'Биоценотический': 'Biotsenotik',
    'Биоценотический (экосистемный)': 'Biotsenotik (ekotizim)',
    'Наука': 'Fan',
    'Биологические науки': 'Biologiya fanlari',
    'Прикладные биологические науки': 'Amaliy biologiya fanlari',
    'Биология — комплексная наука': 'Biologiya — kompleks fan',
    'Биология – комплексная наука': 'Biologiya – kompleks fan',
    'Объект изучения': 'Oʻrganish obyekti',
    'Объекты изучения': 'Oʻrganish obyektlari',
    'Область исследования': 'Tadqiqot sohasi',
    'Области исследования': 'Tadqiqot sohalari',
    'Область применения': 'Qoʻllanish sohasi',
    'Изучаемый объект': 'Oʻrganilayotgan obyekt',
    'Исследуемый объект': 'Tadqiq etilayotgan obyekt',
    'Исследуемые объекты': 'Tadqiq etilayotgan obyektlar',
    'Изучаемые объекты и процессы': 'Oʻrganilayotgan obyektlar va jarayonlar',
    'Объект изучения/область исследования': 'Oʻrganish obyekti/tadqiqot sohasi',
    'Объект изучения/Область исследования': 'Oʻrganish obyekti/Tadqiqot sohasi',
    'Объект изучения / Область исследования': 'Oʻrganish obyekti / Tadqiqot sohasi',
    'Иллюстрация': 'Illyustratsiya',
    'Иллюстрации': 'Illyustratsiyalar',
    'Иллюстрация науки': 'Fan illyustratsiyasi',
    'Иллюстрация раздела': 'Boʻlim illyustratsiyasi',
    'Иллюстрация объекта изучения': 'Oʻrganish obyekti illyustratsiyasi',
    'Иллюстрация применяемого метода в разделе': 'Boʻlimda qoʻllaniladigan usul illyustratsiyasi',
    'Иллюстрация метода': 'Usul illyustratsiyasi',
    'Иллюстрации метода': 'Usul illyustratsiyalari',
    'Иллюстрации методов': 'Usullar illyustratsiyalari',
    'Применение методов': 'Usullarning qoʻllanilishi',
    'Описание метода': 'Usul tavsifi',
    'Суть метода': 'Usul mohiyati',
    'Пример применения метода': 'Usulni qoʻllash misoli',
    'Общенаучный метод': 'Umumilmiy usul',
    'Общенаучные методы': 'Umumilmiy usullar',
    'Частный метод': 'Xususiy usul',
    'Метод изучения эволюции': 'Evolyutsiyani oʻrganish usuli',
    'Методы изучения эволюции': 'Evolyutsiyani oʻrganish usullari',
    'Метод селекции': 'Seleksiya usuli',
    'Методы селекции': 'Seleksiya usullari',
    'Метод генетики': 'Genetika usuli',
    'Методы генетики': 'Genetika usullari',
    'Методы генетики человека': 'Odam genetikasi usullari',
    'Гибридизация': 'Gibridizatsiya',
    'Энзимология': 'Enzimologiya',
    'Эволюционная теория': 'Evolyutsion nazariya',
    'Рестрикция': 'Restriksiya',
    'Искусственный отбор': 'Sunʼiy tanlash',
    'Статистический': 'Statistik',
    'Полимеразная цепная реакция': 'Polimeraza zanjir reaksiyasi',
    'Микроскопирование': 'Mikroskopiyalash',
    'Кариотипирование': 'Kariotipiyalash',
    'Метод рентгеноструктурного анализа': 'Rentgenstrukturaviy tahlil usuli',
    'Метод рекомбинантных плазмид': 'Rekombinant plazmidalar usuli',
    'Близнецовый метод': 'Egizaklar usuli',

    // Short synonym / sub-phrase keys used inside `also` & explanations
    'размножение': 'koʻpayish',
    'воспроизведение': 'qayta yaratish',
    'репродукция': 'reproduktsiya',
    'самовоспроизведение': 'oʻzini qayta yaratish',
    'рост, рост и развитие': 'oʻsish, oʻsish va rivojlanish',
    'рост и развитие': 'oʻsish va rivojlanish',
    'развитие, рост и развитие': 'rivojlanish, oʻsish va rivojlanish',
    'репродукция, воспроизведение, самовоспроизведение': 'reproduktsiya, qayta yaratish, oʻzini qayta yaratish',
    'воспроизведение, самовоспроизведение': 'qayta yaratish, oʻzini qayta yaratish',
    'воспроизведение, самовоспроизведение, репродукция': 'qayta yaratish, oʻzini qayta yaratish, reproduktsiya',
    'воспроизведение, репродукция': 'qayta yaratish, reproduktsiya',
    'воспроизведение, репродукция, самовоспроизведение': 'qayta yaratish, reproduktsiya, oʻzini qayta yaratish',
    'иерархичность, клеточное строение': 'iyerarxiklik, hujayraviy tuzilish',
    'иерархичность, клеточное строение, целостность': 'iyerarxiklik, hujayraviy tuzilish, yaxlitlik',
    'иерархичность': 'iyerarxiklik',
    'раздражимость': 'taʼsirchanlik',
    'цикличность, периодичность': 'sikllilik, davriylik',
    'ритмичность, цикличность, периодичность': 'ritmlilik, sikllilik, davriylik',
    'метаболизм': 'metabolizm',
    'изменчивость': 'oʻzgaruvchanlik',
    'биоценотический': 'biotsenotik',
    'биогеоценотический': 'biogeotsenotik',
    'биогеоценотический, биоценотический': 'biogeotsenotik, biotsenotik',
    'биоценотический, биогеоценотический': 'biotsenotik, biogeotsenotik',
    'субклеточный': 'subhujayraviy',
    'субклеточный, органоидно-клеточный, органоидный': 'subhujayraviy, organoid-hujayraviy, organoid',
    'субклеточный, органоидо-клеточный, органоидный': 'subhujayraviy, organoid-hujayraviy, organoid',
    'тканевой': 'toʻqima darajasi',
    'тканевый': 'toʻqima darajasi',
    'тканевой, организменный': 'toʻqima darajasi, organizm darajasi',
    'органно-тканевый, органно-тканевой': 'organ-toʻqima darajasi',
    'органно-тканевый, органно-тканевой, тканевой': 'organ-toʻqima darajasi, toʻqima darajasi',
    'популяционный, видовой': 'populyatsion, tur darajasi',
    'популяционный': 'populyatsion',
    'органный': 'organ darajasi',
    'организменный': 'organizm darajasi',
    'экосистемный, биогеоценотический': 'ekotizim darajasi, biogeotsenotik',
    'филогенетика, палеозоология, зоология позвоночных, теория эволюции, эволюция, эволюционное учение, эволюционная биология':
      'filogenetika, paleozoologiya, umurtqalilar zoologiyasi, evolyutsiya nazariyasi, evolyutsiya, evolyutsion taʼlimot, evolyutsion biologiya',
    'филогенетика, палеонтология, палеозоология, зоология позвоночных, теория эволюции, эволюция, эволюционное учение, эволюционная биология':
      'filogenetika, paleontologiya, paleozoologiya, umurtqalilar zoologiyasi, evolyutsiya nazariyasi, evolyutsiya, evolyutsion taʼlimot, evolyutsion biologiya',
    'филогенетика, систематика': 'filogenetika, sistematika',
    'санитария, медицина, экология': 'sanitariya, tibbiyot, ekologiya',
    'нефрология': 'nefrologiya',
    'биотехнология': 'biotexnologiya',
    'биотехнология, селекция': 'biotexnologiya, seleksiya',
    'биотехнология, клеточная инженерия': 'biotexnologiya, hujayra muhandisligi',
    'генетика': 'genetika',
    'маммалиология, родентология': 'mammaliologiya, rodentologiya',
    'маммалиология, маммалогия': 'mammaliologiya, mammalogiya',
    'описание': 'tavsiflash',
    'наблюдение': 'kuzatish',
    'гибридизация, гибридологический': 'gibridizatsiya, gibridologik',
    'гибридизация': 'gibridizatsiya',
    'кариотипирование, микроскопия, микроскопирование': 'kariotipiyalash, mikroskopiya, mikroskopiyalash',
    'кариотипирование, микроскопирование, микроскопия': 'kariotipiyalash, mikroskopiyalash, mikroskopiya',
    'кариотипирование': 'kariotipiyalash',
    'измерение, наблюдение, эксперимент, мониторинг': 'oʻlchash, kuzatish, eksperiment, monitoring',
    'микроскопирование': 'mikroskopiyalash',
    'микроскопирование, микроскопический': 'mikroskopiyalash, mikroskopik',
    'микроскопический, микроскопирование': 'mikroskopik, mikroskopiyalash',
    'метод родословных': 'shajara usuli',
    'хроматографический': 'xromatografik',
    'полиплоидия, искусственный мутагенез, индуцированный мутагенез':
      'poliploidiya, sunʼiy mutagenez, induksiyalangan mutagenez',
    'полиплоидия': 'poliploidiya',
    'цитологический, кариотипирование, микроскопия, микроскопирование':
      'sitologik, kariotipiyalash, mikroskopiya, mikroskopiyalash',
    'авторадиография': 'avtoradiografiya',
    'авторадиография, радиоавтография': 'avtoradiografiya, radioavtoradiografiya',
    'полимеразная цепная реакция': 'polimeraza zanjir reaksiyasi',
    'экологический мониторинг': 'ekologik monitoring',
    'эксперимент, авторадиография': 'eksperiment, avtoradiografiya',
    'сравнительно-морфологический': 'qiyosiy-morfologik',
    'филогенетический': 'filogenetik',
    'популяционно-генетический, статистический': 'populyatsion-genetik, statistik',

    // ── Properties of Life Questions & Explanations (Items 203..463) ────────
    'Уменьшение длины хвоста у головастика в процессе онтогенеза':
      'Ontogenez jarayonida itbaliq dumining qisqarishi',
    'Повышение уровня тиреотропного гормона при гипофункции щитовидной железы':
      'Qalqonsimon bez gipofunksiyasida tireotrop gormon darajasining oshishi',
    'при гипофункции': 'gipofunksiyada',
    'Повышение уровня тиреотропного гормона': 'Tireotrop gormon darajasining oshishi',
    'Гормонов щитовидной железы мало — гипофиз выделяет больше ТТГ и подстёгивает железу: отклонение само запускает своё исправление (обратная связь).':
      'Qalqonsimon bez gormonlari kam — gipofiz koʻproq TTG ajratadi va bezni faollashtiradi: ogʻish oʻz tuzatishini oʻzi ishga tushiradi (teskari aloqa).',
    'Формирование новых типов гамет в результате кроссинговера':
      'Krossingover natijasida yangi turdagi gametalarning shakllanishi',
    'Строение рефлекторной дуги из нескольких обособленных нейронов':
      'Reflektor yoyning bir nechta alohida neyronlardan tuzilishi',
    'из нескольких обособленных нейронов': 'bir nechta alohida neyronlardan',
    'Рефлекторная дуга собрана из отдельных нейронов: целое состоит из обособленных единиц — это дискретность.':
      'Reflektor yoy alohida neyronlardan tuzilgan: butun narsa alohida birliklardan tashkil topgan — bu diskretlik.',
    'Повышение численности воробьев внутри одной популяции':
      'Bitta populyatsiya ichida chumchuqlar sonining ortishi',
    'Увеличение длины костей в онтогенезе мыши':
      'Sichqon ontogenezida suyaklar uzunligining ortishi',
    'Увеличение длины костей': 'Suyaklar uzunligining ortishi',
    'Кости удлиняются — организм увеличивается в размерах. Количественное изменение — это рост.':
      'Suyaklar uzayadi — organizm oʻlchami kattalashadi. Miqdoriy oʻzgarish — bu oʻsish.',
    'Развитие мухи с полным превращением': 'Pashshaning toʻliq oʻzgarish bilan rivojlanishi',
    'Растение изгибается к свету': 'Oʻsimlik yorugʻlikka tomon egiladi',
    'Растение изгибается к источнику света (фототропизм) — ответ на раздражитель.':
      'Oʻsimlik yorugʻlik manbaiga tomon egiladi (fototropizm) — taʼsirlovchiga javob.',
    'Гидра сжимается от прикосновения': 'Gidra tegilganda qisqaradi',
    'Прорастание семени': 'Urugʻning unib chiqishi',
    'Из семени вырастает молодое растение: оно увеличивается (рост) и качественно меняется (развитие) — засчитывают оба ответа.':
      'Urugʻdan yosh oʻsimlik oʻsib chiqadi: u kattalashadi (oʻsish) va sifat jihatidan oʻzgaradi (rivojlanish) — har ikki javob ham hisobga olinadi.',
    'Повышение концентрации тиреотропного гормона при гипофункции щитовидной железы':
      'Qalqonsimon bez gipofunksiyasida tireotrop gormon konsentratsiyasining oshishi',
    'Увеличение длины костей под влиянием гормона роста':
      'Oʻsish gormoni taʼsirida suyaklar uzunligining ortishi',
    'Кости удлиняются — организм увеличивается в размерах, это рост. Гормон роста лишь запускает процесс.':
      'Suyaklar uzayadi — organizm oʻlchami kattalashadi, bu oʻsish. Oʻsish gormoni faqat jarayonni boshlab beradi.',
    'Миграция ласточек как реакция на уменьшение длины светового дня':
      'Yorugʻlik kuni uzunligining qisqarishiga javoban qaldirgʻochlarning migratsiyasi',
    'Наличие веретеновидных клеток в гладкой мускульной ткани':
      'Silliq mushak toʻqimasida duksimon hujayralarning mavjudligi',
    'веретеновидных клеток': 'duksimon hujayralarning',
    'Гладкая мышечная ткань состоит из отдельных клеток-миоцитов: живое построено из обособленных единиц — дискретность, клеточное строение.':
      'Silliq mushak toʻqimasi alohida miotsit hujayralaridan iborat: tiriklik alohida birliklardan tuzilgan — diskretlik, hujayraviy tuzilish.',
    'Расширение кровеносных сосудов кожи при повышении температуры окружающей среды':
      'Atrof-muhit harorati koʻtarilganda teri qon tomirlarining kengayishi',
    'Созревание мякоти ягод крыжовника': 'Krijovnik rezavorlari etining pishishi',
    'Ягода созревает — меняются её состав, цвет и вкус: это качественное изменение, развитие. Ответ «размножение» на ЕГЭ не засчитали.':
      'Rezavor pishadi — uning tarkibi, rangi va taʼmi oʻzgaradi: bu sifat oʻzgarishi, rivojlanish. Imtihonda «koʻpayish» javobi hisobga olinmagan.',
    'Влияние парасимпатической нервной системы на просвет бронхов у человека':
      'Parasimpatik nerv tizimining odam bronxlari boʻshligʻiga taʼsiri',
    'Активность и спячка у ежа обыкновенного':
      'Oddiy tipratikanda faollik va qishki uyqu',
    'Активность и спячка': 'Faollik va qishki uyqu',
    'Активность и спячка сменяют друг друга каждый год — периодически повторяющийся процесс, ритмичность.':
      'Faollik va qishki uyqu har yili bir-birini almashtiradi — davriy takrorlanadigan jarayon, ritmlilik.',
    'Разновидности капусты': 'Karam navlari',
    'Почкование дрожжей': 'Achitqi zamburugʻlarining kurtaklanishi',
    'Почкование дрожжей: от материнской клетки отделяется дочерняя — воспроизведение себе подобных.':
      'Achitqi kurtaklanishi: ona hujayradan qiz hujayra ajralib chiqadi — oʻziga oʻxshashlarni qayta yaratish.',
    'Сходство клеточного строения': 'Hujayraviy tuzilish oʻxshashligi',
    'Единый план строения икринки карпа и яйцеклетки дельфина':
      'Karp ikrasi va delfin tuxum hujayrasining yagona tuzilish rejasi',
    'Влияние парасимпатической нервной системы': 'Parasimpatik nerv tizimining taʼsiri',
    'Нервная система подстраивает просвет бронхов под нужды организма — нервная регуляция, часть саморегуляции. Засчитывают и раздражимость.':
      'Nerv tizimi bronxlar boʻshligʻini organizm ehtiyojlariga moslashtiradi — nerv boshqaruvi, oʻz-oʻzini boshqarishning bir qismi. Taʼsirchanlik ham hisobga olinadi.',
    'Сходство структур клетки': 'Hujayra tuzilmalarining oʻxshashligi',
    'Клетка зародыша дельфина и ежа': 'Delfin va tipratikan murtagi hujayrasi',
    'Влияние парасимпатической нервной системы на диаметр кровеносных сосудов':
      'Parasimpatik nerv tizimining qon tomirlari diametriga taʼsiri',
    'Нервная система меняет просвет сосудов и так поддерживает постоянство внутренней среды — саморегуляция. Засчитывают и раздражимость.':
      'Nerv tizimi tomirlar boʻshligʻini oʻzgartiradi va shu tariqa ichki muhit doimiyligini saqlaydi — oʻz-oʻzini boshqarish. Taʼsirchanlik ham hisobga olinadi.',
    'Триплетность генетического кода': 'Genetik kodning tripletligi',
    'Сезонные периоды активности и спячки у бурого медведя':
      'Qoʻngʻir ayiqda mavsumiy faollik va qishki uyqu davrlari',
    'Сезонные периоды активности и спячки': 'Mavsumiy faollik va qishki uyqu davrlari',
    'Спячка и активность сменяют друг друга по сезонам — периодический процесс, ритмичность.':
      'Qishki uyqu va faollik fasllar boʻyicha bir-birini almashtiradi — davriy jarayon, ritmlilik.',
    'Реакция на изменение внешней и внутренней сред':
      'Tashqi va ichki muhit oʻzgarishiga javob reaksiyasi',
    'Совокупность реакций расщепления и синтеза органических веществ в организме':
      'Organizmdagi organik moddalarning parchalanish va sintez reaksiyalari majmui',
    'реакций расщепления и синтеза': 'parchalanish va sintez reaksiyalarining',
    'Синтез и распад органических веществ в организме вместе и есть обмен веществ (метаболизм).':
      'Organizmdagi organik moddalarning sintezi va parchalanishi birgalikda moddalar almashinuvi (metabolizm) hisoblanadi.',
    'Появление у организма новых признаков и свойств':
      'Organizmda yangi belgi va xususiyatlarning paydo boʻlishi',
    'Поддержание постоянства внутренней среды организма':
      'Organizm ichki muhiti doimiyligini saqlash',
    'Поддержание постоянства внутренней среды': 'Ichki muhit doimiyligini saqlash',
    'Постоянство внутренней среды — температуры, pH, состава крови — поддерживает саморегуляция.':
      'Ichki muhit — harorat, pH, qon tarkibi doimiyligini oʻz-oʻzini boshqarish saqlab turadi.',
    'Наличие генов в составе нуклеиновых кислот': 'Nuklein kislotalar tarkibida genlarning mavjudligi',
    'Сужение диаметра зрачка при ярком свете': 'Yorugʻ nurning taʼsirida qorachiq diametrining torayishi',
    'Сужение диаметра зрачка': 'Qorachiq diametrining torayishi',
    'при ярком свете': 'yorugʻ nurda',
    'Зрачок сужается в ответ на яркий свет — рефлекторная реакция на раздражитель, раздражимость.':
      'Qorachiq yorugʻ nurga javoban torayadi — taʼsirlovchiga reflektor reaksiya, taʼsirchanlik.',
    'Сходство клеточной организации': 'Hujayraviy tuzilish oʻxshashligi',
    'Клетки разных организмов': 'Turli organizmlarning hujayralari',
    'Размножение хламидомонады': 'Xlamidomonadaning koʻpayishi',
    'Хламидомонада размножается: из одной клетки образуются несколько дочерних — воспроизведение себе подобных.':
      'Xlamidomonada koʻpayadi: bitta hujayradan bir nechta qiz hujayra hosil boʻladi — oʻziga oʻxshashlarni qayta yaratish.',
    'Увеличение размеров тела гидры': 'Gidra tana oʻlchamlarining ortishi',
    'Расширение кровеносных сосудов кожи': 'Teri qon tomirlarining kengayishi',
    'при повышении температуры': 'harorat koʻtarilganda',
    'В жару сосуды кожи расширяются и теплоотдача растёт — температура тела остаётся постоянной: это саморегуляция (терморегуляция).':
      'Issiqda teri tomirlari kengayadi va issiqlik chiqarish ortadi — tana harorati doimiy qoladi: bu oʻz-oʻzini boshqarish (termoregulyatsiya).',
    'Развитие саранчи': 'Chigirtkaning rivojlanishi',
    'Клетка обменивается веществами со средой': 'Hujayra muhit bilan moddalar almashinadi',
    'Клетка поглощает O₂ и воду и выделяет CO₂ — обменивается веществами с внешней средой: обмен веществ.':
      'Hujayra O₂ va suvni yutadi hamda CO₂ ajratadi — tashqi muhit bilan moddalar almashinadi: moddalar almashinuvi.',
    'Окраска гималайского кролика при разной температуре':
      'Turli haroratda Himolay quyonining rangi',
    'Муха проходит стадии яйца, личинки и куколки — качественные изменения организма, развитие.':
      'Pashsha tuxum, lichinka va gʻumbak bosqichlaridan oʻtadi — organizmning sifat oʻzgarishlari, rivojlanish.',
    'Сосуды кожи в жару и в холод': 'Issiq va sovuqda teri tomirlari',
    'Деление эвглены': 'Evglenaning boʻlinishi',
    'Эвглена делится надвое — воспроизведение себе подобных, размножение.':
      'Evglena ikkiga boʻlinadi — oʻziga oʻxshashlarni qayta yaratish, koʻpayish.',
    'Увеличение биомассы популяции': 'Populyatsiya biomassasining ortishi',
    'Сворачивание листа росянки при попадании на него комара':
      'Ustiga chivin tushganda drosera bargining oʻralishi',
    'Сворачивание листа росянки': 'Drosera bargining oʻralishi',
    'при попадании на него комара': 'ustiga chivin tushganda',
    'Лист росянки сворачивается, когда на него садится комар, — ответная реакция на раздражитель.':
      'Drosera bargiga chivin qoʻnganda u oʻraladi — taʼsirlovchiga javob reaksiyasi.',
    'Клетки животного и растения': 'Hayvon va oʻsimlik hujayralari',
    'Скрещивание собак: BB × bb': 'Itlarni chatishtirish: BB × bb',
    'Потомство получает от родителей аллели и проявляет их признак — это наследственность; новые сочетания генов засчитывают и как изменчивость.':
      'Avlod ota-onalardan allellarni oladi va ularning belgisini namoyon qiladi — bu irsiylik; genlarning yangi birikmalari oʻzgaruvchanlik sifatida ham hisobga olinadi.',
    'Филогенез рода Человек': 'Odam urugʻining filogenezi',
    'Миграция деревенских ласточек как реакция на уменьшение длины светового дня':
      'Yorugʻlik kuni uzunligining qisqarishiga javoban qishloq qaldirgʻochlarining migratsiyasi',
    'как реакция на уменьшение длины светового дня':
      'yorugʻlik kuni uzunligining qisqarishiga javoban',
    'Ласточки улетают в ответ на сокращение светового дня — реакция на внешний сигнал. Это повторяется каждый год, поэтому засчитывают и ритмичность.':
      'Qaldirgʻochlar yorugʻlik kuni qisqarishiga javoban uchib ketadi — tashqi signalga reaksiya. Bu har yili takrorlanadi, shuning uchun ritmlilik ham hisobga olinadi.',
    'Эритроциты, миоциты, нейроны человека': 'Odam eritrotsitlari, miotsitlari, neyronlari',
    'Поддержание нормальных значений температуры тела, уровней артериального давления и глюкозы у человека':
      'Odamda tana harorati, arterial bosim va glyukoza darajasining meʼyoriy qiymatlarini saqlash',
    'Поддержание нормальных значений': 'Meʼyoriy qiymatlarni saqlash',
    'Температура тела, давление и уровень глюкозы держатся в норме — так проявляется саморегуляция (гомеостаз).':
      'Tana harorati, bosim va glyukoza darajasi meʼyorda ushlab turiladi — oʻz-oʻzini boshqarish (gomeostaz) shunday namoyon boʻladi.',
    'Фотосинтез в листе растения': 'Oʻsimlik bargida fotosintez',
    'Деление клетки бактерии': 'Bakteriya hujayrasining boʻlinishi',
    'Бактерия делится надвое — так одноклеточные размножаются.':
      'Bakteriya ikkiga boʻlinadi — bir hujayralilar shunday koʻpayadi.',
    'Чередование сна и бодрствования': 'Uyqu va bedorlikning almashinishi',
    'Появление птенцов в колонии пингвинов': 'Pingvinlar koloniyasida polaponlarning paydo boʻlishi',
    'Появление птенцов': 'Polaponlarning paydo boʻlishi',
    'Птенцы появляются на свет — воспроизведение себе подобных, размножение.':
      'Polaponlar dunyoga keladi — oʻziga oʻxshashlarni qayta yaratish, koʻpayish.',
    'Образование новых видов живых организмов и усложнение жизненных форм':
      'Tirik organizmlarning yangi turlari hosil boʻlishi va hayot shakllarining murakkablashuvi',
    'Расщепление высокоэнергетических молекул': 'Yuqori energiyali molekulalarning parchalanishi',
    'Расщепление молекул с выделением энергии — химические реакции обмена веществ (энергетический обмен).':
      'Energiya ajralishi bilan molekulalarning parchalanishi — moddalar almashinuvining kimyoviy reaksiyalari (energetik almashinuv).',
    'Изменение частоты дыхательных движений в зависимости от концентрации в крови углекислого газа':
      'Qondagi karbonat angidrid konsentratsiyasiga qarab nafas olish harakatlari chastotasining oʻzgarishi',
    'Передача аллелей родителей потомкам': 'Ota-ona allellarining avlodlarga oʻtishi',
    'Аллели родителей переходят к потомкам — это и есть наследственность.':
      'Ota-ona allellari avlodlarga oʻtadi — aynan shu irsiylikdir.',
    'Схожесть фенотипов овцы - донора соматической клетки и полученного из нее клона':
      'Somatik hujayra donori boʻlgan qoʻy va undan olingan klon fenotiplarining oʻxshashligi',
    'Формирование взрослого организма из бластоцисты, помещенной в организм суррогатной матери':
      'Surrogat ona organizmiga joylashtirilgan blastotsistadan voyaga yetgan organizmning shakllanishi',
    'Формирование взрослого организма из бластоцисты':
      'Blastotsistadan voyaga yetgan organizmning shakllanishi',
    'Из зародыша (бластоцисты) формируется взрослый организм — качественные изменения в онтогенезе, развитие.':
      'Murtakdan (blastotsistadan) voyaga yetgan organizm shakllanadi — ontogenezdagi sifat oʻzgarishlari, rivojlanish.',
    'Газообмен растения при фотосинтезе': 'Fotosintezda oʻsimlikning gaz almashinuvi',
    'Ахиллов рефлекс': 'Axill refleksi',
    'Ахиллов рефлекс: удар молоточком по сухожилию — икроножная мышца сокращается, стопа сгибается. Рефлекс — ответ на раздражение.':
      'Axill refleksi: payga bolgʻacha bilan urilganda boldir mushagi qisqaradi, tovon bukiladi. Refleks — taʼsirlanishga javob.',
    'Регуляция работы щитовидной железы': 'Qalqonsimon bez ishining boshqarilishi',
    'Гипоталамус и гипофиз управляют щитовидной железой, а её гормоны тормозят их — отрицательная обратная связь, саморегуляция.':
      'Gipotalamus va gipofiz qalqonsimon bezni boshqaradi, uning gormonlari esa ularni tormozlaydi — manfiy teskari aloqa, oʻz-oʻzini boshqarish.',
    'Скрещивание растений с разной окраской цветков':
      'Gullari turlicha rangdagi oʻsimliklarni chatishtirish',
    'Упаковка ДНК в хромосоме': 'Xromosomada DNK ning oʻralishi',
    'Хромосома сложена из нитей ДНК с белками-гистонами: целое собрано из отдельных единиц, уровень за уровнем — дискретность, иерархичность.':
      'Xromosoma giston oqsillari bilan oʻralgan DNK iplaridan tuzilgan: butun narsa darajama-daraja alohida birliklardan yigʻilgan — diskretlik, iyerarxiklik.',
    'Поворот ушей у лошади в сторону источника звукового сигнала':
      'Ot quloqlarining tovush signali manbai tomon burilishi',
    'Усиление интенсивности потоотделения у лошадей во время галопа':
      'Otlarda chopish (galop) paytida terlash jadalligining kuchayishi',
    'Усиление интенсивности потоотделения': 'Terlash jadalligining kuchayishi',
    'Пот испаряется и охлаждает тело — лошадь не перегревается: организм сам поддерживает постоянную температуру.':
      'Ter bugʻlanib tanani sovitadi — ot qizib ketmaydi: organizm doimiy haroratni oʻzi saqlaydi.',
    'Повышение секреции тестостерона под влиянием лютеинизирующего гормона':
      'Lyuteinlovchi gormon taʼsirida testosteron sekretsiyasining oshishi',
    'Чередование фолликулярной и лютеиновой фазы в менструальном цикле':
      'Hayz siklida follikulyar va lyutein fazalarning almashinishi',
    'Чередование': 'Almashinish',
    'Фазы цикла закономерно сменяют друг друга каждый месяц — периодический процесс, ритмичность.':
      'Sikl fazalari har oyda qonuniy ravishda bir-birini almashtiradi — davriy jarayon, ritmlilik.',
    'Миоциты в составе гладкой мышечной ткани стенки желудка':
      'Oshqozon devori silliq mushak toʻqimasi tarkibidagi miotsitlar',
    'Саркомеры в составе миофибрилл мышечного волокна':
      'Mushak tolasi miofibrillalari tarkibidagi sarkomerlar',
    'Саркомеры в составе миофибрилл': 'Miofibrillalar tarkibidagi sarkomerlar',
    'Миофибрилла собрана из повторяющихся обособленных единиц — саркомеров: это дискретность. «Клеточное строение» уже есть в таблице.':
      'Miofibrilla takrorlanuvchi alohida birliklar — sarkomerlardan yigʻilgan: bu diskretlik. «Hujayraviy tuzilish» jadvalda allaqachon bor.',
    'Зародыш человека по неделям': 'Haftalar boʻyicha odam murtagi',
    'Эволюционное древо млекопитающих': 'Sutemizuvchilarning evolyutsion daraxti',
    'эволюционное развитие': 'evolyutsion rivojlanish',
    'Эволюционное древо: группы млекопитающих произошли от общих предков — историческое развитие, эволюция.':
      'Evolyutsion daraxt: sutemizuvchilar guruhlari umumiy ajdodlardan kelib chiqqan — tarixiy rivojlanish, evolyutsiya.',
    'Наличие кератиноцитов в составе эпидермиса кожи':
      'Teri epidermisi tarkibida keratinotsitlarning mavjudligi',
    'Наличие множества генов в пределах одной хромосомы':
      'Bitta xromosoma doirasida koʻplab genlarning mavjudligi',
    'множества генов': 'koʻplab genlarning',
    'Хромосома состоит из множества отдельных генов — целое из обособленных единиц, дискретность.':
      'Xromosoma koʻplab alohida genlardan iborat — alohida birliklardan tashkil topgan butunlik, diskretlik.',
    'Чередование фаз быстрого и медленного сна у человека':
      'Odamda tez va sekin uyqu fazalarining almashinishi',
    'Функционирование бикарбонатной буферной системы крови':
      'Qonning bikarbonatli bufer tizimi faoliyati',
    'буферной системы': 'bufer tizimining',
    'Буферная система не даёт pH крови сдвинуться — организм поддерживает постоянство внутренней среды.':
      'Bufer tizimi qon pH ning siljishiga yoʻl qoʻymaydi — organizm ichki muhit doimiyligini saqlaydi.',
    'Корень растёт вниз, стебель — вверх': 'Ildiz pastga, poya esa yuqoriga oʻsadi',
    'Дарвиновы вьюрки с разными клювами': 'Tumshuqlari turlicha boʻlgan Darvin vyuroklari',
    'От одного предка возникли виды вьюрков с разными клювами — эволюция. Засчитывают и изменчивость.':
      'Bitta ajdoddan tumshuqlari turlicha boʻlgan vyurok turlari kelib chiqqan — evolyutsiya. Oʻzgaruvchanlik ham hisobga olinadi.',
    'Амёба уходит от кристаллов соли': 'Amyoba tuz kristallaridan uzoqlashadi',
    'Фотосинтез: растение поглощает CO₂ и воду и на свету синтезирует органические вещества — обмен веществ.':
      'Fotosintez: oʻsimlik CO₂ va suvni yutadi va yorugʻlikda organik moddalar sintezlaydi — moddalar almashinuvi.',
    'Клетки кожицы лука': 'Piyoz poʻsti hujayralari',
    'Почкование гидры': 'Gidraning kurtaklanishi',
    'На теле гидры вырастает почка и становится новой особью — бесполое размножение.':
      'Gidra tanasida kurtak oʻsib chiqadi va yangi individga aylanadi — jinssiz koʻpayish.',
    'Нарушение кариотипа у женщин с трисомией Х-хромосомы':
      'X-xromosoma trisomiyasiga ega ayollarda kariotip buzilishi',
    'Чередование фаз быстрого и медленного сна': 'Tez va sekin uyqu fazalarining almashinishi',
    'Чередование фаз': 'Fazalarning almashinishi',
    'Фазы быстрого и медленного сна сменяют друг друга по кругу несколько раз за ночь — ритмичность.':
      'Tez va sekin uyqu fazalari tun davomida bir necha marta doira boʻylab bir-birini almashtiradi — ritmlilik.',
    'Многократная линька личинок поденки': 'Kunlik kapalak (podenka) lichinkalarining koʻp marta tullashi',
    'Появление у красноглазых дрозофил белоглазых потомков':
      'Qizil koʻzli drozofillalarda oq koʻzli avlodlarning paydo boʻlishi',
    'белоглазых потомков': 'oq koʻzli avlodlarning',
    'У красноглазых родителей появились белоглазые потомки — новое сочетание генов, комбинативная изменчивость.':
      'Qizil koʻzli ota-onalardan oq koʻzli avlodlar paydo boʻldi — genlarning yangi birikmasi, kombinativ oʻzgaruvchanlik.',
    'Формирование 3-х видов ландышей в изолированных ледником ареалах':
      'Muzlik bilan ajratilgan areallarda marvaridgulning 3 ta turining shakllanishi',
    'Исчезновение наружных жабр у головастика': 'Itbaliqda tashqi jabralarning yoʻqolishi',
    'Исчезновение наружных жабр': 'Tashqi jabralarning yoʻqolishi',
    'Жабры исчезают при превращении головастика в лягушку — качественное изменение, развитие.':
      'Itbaliq baqaga aylanayotganda jabralar yoʻqoladi — sifat oʻzgarishi, rivojlanish.',
    'Потеря нуклеотида в первичной структуре ДНК': 'DNK birlamchi tuzilishida nukleotidning yoʻqolishi',
    'Движение хламидомонады в сторону освещенного участка':
      'Xlamidomonadaning yoritilgan soha tomon harakati',
    'в сторону освещенного участка': 'yoritilgan soha tomon',
    'Хламидомонада плывёт к свету — фототаксис, ответ одноклеточного организма на раздражитель.':
      'Xlamidomonada yorugʻlikka qarab suzadi — fototaksis, bir hujayrali organizmning taʼsirlovchiga javobi.',
    'Увеличение количества особей бактерий на единицу объема':
      'Hajm birligiga toʻgʻri keladigan bakteriya individlari sonining ortishi',
    'Увеличение массы микробной клетки': 'Mikrob hujayrasi massasining ortishi',
    'Увеличение массы': 'Massaning ortishi',
    'Масса клетки увеличивается — количественное изменение одной особи: рост. Размножение — когда растёт число особей, как в данной строке.':
      'Hujayra massasi ortadi — bitta individning miqdoriy oʻzgarishi: oʻsish. Koʻpayish esa ushbu qatordagidek individlar soni ortganda sodir boʻladi.',
    'Нерест лососевых рыб': 'Losossimon baliqlarning uvildiriq tashlashi',
    'Ориентировочный рефлекс у человека на громкий звук':
      'Odamda baland tovushga orientir refleksi',
    'Ориентировочный рефлекс': 'Orientir refleksi',
    'Рефлекс — ответ организма на раздражитель (громкий звук), то есть раздражимость.':
      'Refleks — organizmning taʼsirlovchiga (baland tovushga) javobi, yaʼni taʼsirchanlik.',
    'Поддержание концентрации кислорода в артериальной крови':
      'Arterial qonda kislorod konsentratsiyasini saqlash',
    'Изгибание стебля растения в сторону источника света':
      'Oʻsimlik poyasining yorugʻlik manbai tomon egilishi',
    'Изгибание стебля': 'Poyaning egilishi',
    'в сторону источника света': 'yorugʻlik manbai tomon',
    'Стебель изгибается к свету (фототропизм) — реакция растения на раздражитель.':
      'Poya yorugʻlikka egiladi (fototropizm) — oʻsimlikning taʼsirlovchiga reaksiyasi.',
    'Превращение аксолотля в амбистому': 'Aksolotlning ambistomaga aylanishi',
    'Аксолотль — личинка амбистомы; превращение во взрослую форму — метаморфоз, развитие.':
      'Aksolotl — ambistoma lichinkasi; voyaga yetgan shaklga aylanish — metamorfoz, rivojlanish.',
    'Передача аллеля дальтонизма от матери к сыну':
      'Daltonizm allelining onadan oʻgʻilga oʻtishi',
    'Расщепление гликогена до глюкозы': 'Glikogenning glyukozagacha parchalanishi',
    'Расщепление гликогена': 'Glikogenning parchalanishi',
    'Гликоген расщепляется до глюкозы — реакция распада, часть обмена веществ.':
      'Glikogen glyukozagacha parchalanadi — parchalanish reaksiyasi, moddalar almashinuvining bir qismi.',
    'Рекомбинация генетического материала при конъюгации инфузорий':
      'Infuzoriyalar konyugatsiyasida genetik material rekombinatsiyasi',
    'Партеногенез в семье пчел': 'Asalari oilasida partenogenez',
    'Партеногенез': 'Partenogenez',
    'У пчёл из неоплодотворённых яиц развиваются трутни: партеногенез — способ размножения.':
      'Asalarilarda urugʻlanmagan tuxumlardan trutenlar rivojlanadi: partenogenez — koʻpayish usuli.',
    'Развитие жука с полным превращением': 'Qoʻngʻizning toʻliq oʻzgarish bilan rivojlanishi',
    'Растительная клетка растягивается, вакуоль увеличивается — клетка растёт в размерах. «Развитие» уже есть в таблице.':
      'Oʻsimlik hujayrasi choʻziladi, vakuola kattalashadi — hujayra oʻlchami boʻyicha oʻsadi. «Rivojlanish» jadvalda allaqachon bor.',
    'Синтез мочевины гепатоцитами': 'Gepatotsitlar tomonidan mochevina sintezi',
    'Функционирование буферных систем клетки': 'Hujayra bufer tizimlarining faoliyati',
    'буферных систем': 'bufer tizimlarining',
    'Буферные системы держат pH клетки постоянным: сдвиг кислотности гасится сам — это саморегуляция.':
      'Bufer tizimlar hujayra pH ini doimiy saqlaydi: kislotalilik siljishi oʻz-oʻzidan soʻndiriladi — bu oʻz-oʻzini boshqarish.',
    'Спиртовое брожение дрожжей': 'Achitqilarning spirtli bijgʻishi',
    'Формирование взрослой формы жука-плавунца из куколки':
      'Gʻumbakdan suzuvchi qoʻngʻizning voyaga yetgan shakli hosil boʻlishi',
    'Формирование взрослой формы': 'Voyaga yetgan shaklning hosil boʻlishi',
    'из куколки': 'gʻumbakdan',
    'Из куколки формируется взрослый жук — организм меняется качественно: это развитие (у жука — с полным превращением).':
      'Gʻumbakdan voyaga yetgan qoʻngʻiz shakllanadi — organizm sifat jihatidan oʻzgaradi: bu rivojlanish (qoʻngʻizda — toʻliq oʻzgarish bilan).',
    'Обильное потоотделение у человека, находящегося в сауне':
      'Saunadagi odamda kuchli terlash',
    'Использование растением солнечной энергии для фотосинтеза':
      'Oʻsimlik tomonidan fotosintez uchun quyosh energiyasidan foydalanilishi',
    'солнечной энергии для фотосинтеза': 'fotosintez uchun quyosh energiyasidan',
    'Фотосинтез — синтез органических веществ с превращением энергии света: обмен веществ и энергии.':
      'Fotosintez — yorugʻlik energiyasining oʻzgarishi bilan organik moddalar sintezi: moddalar va energiya almashinuvi.',
    'Ребёнок похож на родителей': 'Bola ota-onasiga oʻxshaydi',
    'Смена сообществ: от голой земли к лесу': 'Jamoalarning almashinishi: yalangʻoch yerdan oʻrmongacha',
    'За 300 лет на участке трава сменяется лесом — сукцессия, развитие экосистемы.':
      '300 yil ichida maydonda oʻt oʻrmon bilan almashinadi — suksessiya, ekotizim rivojlanishi.',
    'Предки китообразных': 'Kitsimonlar ajdodlari',
    'Пятна у разных жирафов': 'Turli jirafalardagi dogʻlar',
    'У жирафов одного вида разные пятна — особи отличаются признаками, это изменчивость. Родства на рисунке не видно, поэтому не наследственность.':
      'Bir turdagi jirafalarda turlicha dogʻlar bor — individlar belgilari bilan farqlanadi, bu oʻzgaruvchanlik. Rasmda qarindoshlik koʻrinmaydi, shuning uchun irsiylik emas.',
    'Зрачковый рефлекс': 'Qorachiq refleksi',
    'Деление амёбы': 'Amyobaning boʻlinishi',
    'Амёба делится надвое — из одной особи получаются две, размножение.':
      'Amyoba ikkiga boʻlinadi — bitta individdan ikkita hosil boʻladi, koʻpayish.',
    'Биосинтез белка': 'Oqsil biosintezi',
    'Получение полиплоида 4n': '4n poliploid olish',
    'Набор хромосом удваивается (2n → 4n) — геномная мутация, наследственная изменчивость.':
      'Xromosomalar toʻplami ikki baravar ortadi (2n → 4n) — genom mutatsiya, irsiy oʻzgaruvchanlik.',
    'Биосинтез белка на рибосоме — реакция синтеза, пластический обмен.':
      'Ribosomada oqsil biosintezi — sintez reaksiyasi, plastik almashinuv.',
    'Хромосомные мутации': 'Xromosoma mutatsiyalari',
    'Хромосомные мутации — выпадение и удвоение участка. Мутации — источник наследственной изменчивости.':
      'Xromosoma mutatsiyalari — qismning tushib qolishi va ikki baravar ortishi. Mutatsiyalar — irsiy oʻzgaruvchanlik manbai.',
    'Аксолотль превращается в амбистому': 'Aksolotl ambistomaga aylanadi',
    'Кариотип с трисомией по 21-й паре': '21-juft boʻyicha trisomiyali kariotip',
    'Кариотип с лишней 21-й хромосомой (синдром Дауна) — геномная мутация, то есть изменчивость.':
      'Ortiqcha 21-xromosomali kariotip (Daun sindromi) — genom mutatsiya, yaʼni oʻzgaruvchanlik.',
    'Почкование': 'Kurtaklanish',
    'При кроссинговере гомологичные хромосомы обмениваются участками — у потомков новые сочетания генов: комбинативная изменчивость.':
      'Krossingoverda gomologik xromosomalar qismlari bilan almashinadi — avlodlarda genlarning yangi birikmalari paydo boʻladi: kombinativ oʻzgaruvchanlik.',
    'Спиртовое брожение в клетках дрожжей': 'Achitqi hujayralarida spirtli bijgʻish',
    'Брожение — расщепление глюкозы до спирта и CO₂ с выделением энергии: это обмен веществ.':
      'Bijgʻish — energiya ajralishi bilan glyukozaning spirt va CO₂ gacha parchalanishi: bu moddalar almashinuvi.',
    'Существование полиплоидных форм клубники': 'Qulupnayning poliploid shakllari mavjudligi',
    'Формирование шпор на ногах у половозрелого петуха':
      'Jinsiy yetuk xoʻroz oyoqlarida pixlarning shakllanishi',
    'у половозрелого петуха': 'jinsiy yetuk xoʻrozda',
    'Шпоры появляются у петуха по мере взросления — признак развивается в онтогенезе. «Изменчивость» уже есть в таблице.':
      'Pixlar xoʻroz ulgʻaygani sari paydo boʻladi — belgi ontogenezda rivojlanadi. «Oʻzgaruvchanlik» jadvalda allaqachon bor.',
    'Жизненный цикл медузы': 'Meduzaning hayotiy sikli',

    // ── Levels of Organization Questions & Explanations (Items 464..718) ────
    'Цепь питания': 'Oziqa zanjiri',
    'Цепь питания: вещество и энергия переходят от растений к животным разных видов — это связи внутри экосистемы.':
      'Oziqa zanjiri: modda va energiya oʻsimliklardan turli turdagi hayvonlarga oʻtadi — bu ekotizim ichidagi aloqalar.',
    'Фагоцитозный пузырек': 'Fagotsitoz pufakchasi',
    'Влияние гидролитических ферментов на содержимое фагоцитозного пузырька':
      'Gidrolitik fermentlarning fagotsitoz pufakchasi tarkibiga taʼsiri',
    'гидролитических ферментов': 'gidrolitik fermentlarning',
    'Ферменты — молекулы, а их действие — химические реакции: молекулярный уровень. «Клеточный» уже есть в таблице — термины не повторяются.':
      'Fermentlar — molekulalar, ularning taʼsiri esa kimyoviy reaksiyalar: molekulyar daraja. «Hujayra» jadvalda allaqachon bor — atamalar takrorlanmaydi.',
    'Изменение кривизны хрусталика при рассматривании предметов на разных расстояниях':
      'Turli masofadagi jismlarga qaraganda koʻz gavhari egriligining oʻzgarishi',
    'Влияние гидролитических ферментов на содержимое пищеварительной вакуоли':
      'Gidrolitik fermentlarning hazm vakuolasi tarkibiga taʼsiri',
    'Ферменты расщепляют вещества — это реакции между молекулами: молекулярный уровень. Засчитывают и клеточный: вакуоль — часть клетки.':
      'Fermentlar moddalarni parchalaydi — bu molekulalar orasidagi reaksiyalar: molekulyar daraja. Hujayra darajasi ham hisobga olinadi: vakuola — hujayra qismi.',
    'Формирование фагоцитозного пузырька': 'Fagotsitoz pufakchasining shakllanishi',
    'фагоцитозного пузырька': 'fagotsitoz pufakchasining',
    'Пузырёк образуется, когда мембрана клетки захватывает частицу, — процесс внутри одной клетки, клеточный уровень.':
      'Pufakcha hujayra membranasi zarrachani qamrab olganda hosil boʻladi — bitta hujayra ichidagi jarayon, hujayra darajasi.',
    'Ехидна': 'Yexidna',
    'Вторичная структура белка': 'Oqsilning ikkilamchi tuzilishi',
    'Вторичная структура белка — спираль одной молекулы: молекулярный уровень.':
      'Oqsilning ikkilamchi tuzilishi — bitta molekulaning spirali: molekulyar daraja.',
    'Конкуренция между лосями в одном лесу': 'Bir oʻrmonda loslar orasidagi raqobat',
    'Почкованием размножается отдельная гидра — процесс на уровне одной особи, организменный.':
      'Kurtaklanish orqali alohida gidra koʻpayadi — bitta individ darajasidagi jarayon, organizm darajasi.',
    'Кислородный этап энергетического обмена': 'Energetik almashinuvning kislorodli bosqichi',
    'Организмы пастбищной цепи питаний': 'Yaylov oziqa zanjiri organizmlari',
    'В пастбищной цепи связаны организмы разных видов: растения → растительноядные → хищники. Это уровень экосистемы.':
      'Yaylov zanjirida turli turlarga mansub organizmlar bogʻlangan: oʻsimliklar → oʻtxoʻrlar → yirtqichlar. Bu ekotizim darajasi.',
    'Перемещение инфузории благодаря колебаниям ресничек':
      'Kiprikchalarning tebranishi tufayli infuzoriyaning siljishi',
    'Перемещение инфузории': 'Infuzoriyaning siljishi',
    'Инфузория — целый одноклеточный организм, и движется она вся: организменный уровень. «Клеточный» уже есть в таблице.':
      'Infuzoriya — yaxlit bir hujayrali organizm va u butunligicha harakatlanadi: organizm darajasi. «Hujayra» jadvalda allaqachon bor.',
    'Колония пингвинов': 'Pingvinlar koloniyasi',
    'Носорог и волоклюи': 'Karkidon va voloklyuy qushlari',
    'Носорог и птицы-волоклюи — разные виды, живущие вместе: связи видов — уровень экосистемы (биоценоза).':
      'Karkidon va voloklyuy qushlari — birga yashaydigan turli turlar: turlar aloqasi — ekotizim (biotsenoz) darajasi.',
    'Синтез тубулина для создания центриолей': 'Sentriolalar hosil qilish uchun tubulin sintezi',
    'Совокупность хромосом и генов рыжего лесного муравья':
      'Mallarang oʻrmon chumolisining xromosomalari va genlari majmui',
    'рыжего лесного муравья': 'mallarang oʻrmon chumolisining',
    'Хромосомы и гены одного муравья — его генотип, признак особи: организменный уровень.':
      'Bitta chumolining xromosomalari va genlari — uning genotipi, individ belgisi: organizm darajasi.',
    'Ускорение химических реакций под влиянием ферментов':
      'Fermentlar taʼsirida kimyoviy reaksiyalarning tezlashishi',
    'Воспроизведение биомассы живого вещества в лесу':
      'Oʻrmonda tirik modda biomassasining qayta yaratilishi',
    'в лесу': 'oʻrmonda',
    'Биомасса создаётся в конкретном лесу — процесс одной экосистемы. Если бы речь шла обо всей планете, был бы биосферный.':
      'Biomassa muayyan oʻrmonda yaratiladi — bitta ekotizim jarayoni. Agar gap butun sayyora haqida ketganida, biosfera darajasi boʻlardi.',
    'Круговорот углерода в природе': 'Tabiatda uglerod aylanishi',
    'Генотип и фенотип особи императорского пингвина':
      'Imperator pingvini individining genotipi va fenotipi',
    'особи': 'individning',
    'Генотип и фенотип принадлежат одной особи — организменный уровень.':
      'Genotip va fenotip bitta individga tegishli — organizm darajasi.',
    'Влияние углекислого газа в крови на частоту дыхательных движений':
      'Qondagi karbonat angidridning nafas olish harakatlari chastotasiga taʼsiri',
    'Синтез тубулина': 'Tubulin sintezi',
    'Тубулин — белок, его синтез — образование молекул: молекулярный уровень. Засчитывают и клеточный — центриоли входят в клетку.':
      'Tubulin — oqsil, uning sintezi — molekulalar hosil boʻlishi: molekulyar daraja. Hujayra darajasi ham hisobga olinadi — sentriolalar hujayraga kiradi.',
    'Формирование фосфодиэфирных связей в молекуле ДНК':
      'DNK molekulasida fosfodiefir bogʻlarning shakllanishi',
    'Круговорот азота': 'Azot aylanishi',
    'Азот круговоротом проходит через атмосферу, почву и организмы всей Земли — биосферный уровень.':
      'Azot aylanma harakat bilan butun Yer atmosferasi, tuprogʻi va organizmlari orqali oʻtadi — biosfera darajasi.',
    'Деление ооцита': 'Ootsitning boʻlinishi',
    'Фиксация хлорофиллом солнечной энергии': 'Xlorofill tomonidan quyosh energiyasining bogʻlanishi',
    'хлорофиллом': 'xlorofill tomonidan',
    'Энергию света поглощают молекулы хлорофилла — молекулярный уровень.':
      'Yorugʻlik energiyasini xlorofill molekulalari yutadi — molekulyar daraja.',
    'Модификация листьев дуба': 'Eman barglarining modifikatsiyasi',
    'Синтез рибосомальной РНК': 'Ribosomal RNK sintezi',
    'рибосомальной РНК': 'ribosomal RNK',
    'рРНК — молекула нуклеиновой кислоты, её синтез — молекулярный (молекулярно-генетический) уровень.':
      'rRNK — nuklein kislota molekulasi, uning sintezi — molekulyar (molekulyar-genetik) daraja.',
    'Преобразование солнечной энергии в энергию углеводов в хлоропластах':
      'Xloroplastlarda quyosh energiyasining uglevodlar energiyasiga aylanishi',
    'Развитие плоского эпителия у эмбриона лягушки':
      'Baqa embrionida yassi epiteliyning rivojlanishi',
    'плоского эпителия': 'yassi epiteliyning',
    'Эпителий — ткань, и речь о её развитии: тканевый уровень. Засчитывают и организменный — это развитие зародыша.':
      'Epiteliy — toʻqima va gap uning rivojlanishi haqida: toʻqima darajasi. Organizm darajasi ham hisobga olinadi — bu murtak rivojlanishi.',
    'Растения на разных стадиях роста': 'Oʻsishning turli bosqichlaridagi oʻsimliklar',
    'Структуры белковой молекулы': 'Oqsil molekulasining tuzilmalari',
    'Уровни структуры белка — от цепи аминокислот до глобулы: это строение молекулы, молекулярный уровень.':
      'Oqsil tuzilish darajalari — aminokislotalar zanjiridan globulagacha: bu molekula tuzilishi, molekulyar daraja.',
    'Пчёлы одной семьи': 'Bir oilaga mansub asalarilar',
    'Несколько пчёл одного вида вместе — группа особей одного вида: популяционно-видовой уровень.':
      'Bir turdagi bir nechta asalari birgalikda — bir tur individlari guruhi: populyatsiya-tur darajasi.',
    'Реакция амёбы обыкновенной на внесение кристаллов соли':
      'Oddiy amyobaning tuz kristallari solinishiga reaksiyasi',
    'Изменение интенсивности выделения парниковых газов из-за глобального потепления':
      'Global isish tufayli issiqxona gazlari ajralishi jadalligining oʻzgarishi',
    'глобального потепления': 'global isish tufayli',
    'парниковых газов': 'issiqxona gazlarining',
    'Парниковые газы и потепление касаются всей атмосферы Земли — биосферный уровень.':
      'Issiqxona gazlari va isish butun Yer atmosferasiga daxldor — biosfera darajasi.',
    'Эндоцитоз и экзоцитоз': 'Endotsitoz va ekzotsitoz',
    'Бактерии и инфузории в рубце коровы': 'Sigir katta qornidagi bakteriyalar va infuzoriyalar',
    'В желудке коровы вместе живут бактерии и инфузории разных видов — сообщество, уровень экосистемы (биоценоза).':
      'Sigir oshqozonida turli turlarga mansub bakteriyalar va infuzoriyalar birga yashaydi — jamoa, ekotizim (biotsenoz) darajasi.',
    'Проявление генных мутаций в фенотипе': 'Gen mutatsiyalarining fenotipda namoyon boʻlishi',
    'Совокупность всех особей жужелиц в лесу':
      'Oʻrmondagi barcha yugurik qoʻngʻizlar individlari majmui',
    'всех особей жужелиц': 'barcha yugurik qoʻngʻizlar individlarining',
    'Все особи одного вида в одном лесу — популяция: популяционно-видовой уровень.':
      'Bir oʻrmondagi bitta turga mansub barcha individlar — populyatsiya: populyatsiya-tur darajasi.',
    'Круговорот азота в природе': 'Tabiatda azot aylanishi',
    'Подготовительный этап энергетического обмена в пищеварительном тракте':
      'Hazm qilish traktida energetik almashinuvning tayyorgarlik bosqichi',
    'в пищеварительном тракте': 'hazm qilish traktida',
    'Пищу расщепляют сразу несколько органов пищеварительного тракта — работа системы органов, организменный уровень. Засчитывают и органный.':
      'Oziqani hazm qilish traktining bir nechta organlari birga parchalaydi — organlar tizimi ishi, organizm darajasi. Organ darajasi ham hisobga olinadi.',
    'Сдерживание роста численности кабанов из-за поедания волками':
      'Boʻrilar tomonidan yeyilishi tufayli toʻngʻizlar soni oʻsishining cheklanishi',
    'Деление амебы': 'Amyobaning boʻlinishi',
    'Амёба — одна клетка, и её деление — клеточный уровень. Она же — целый организм, поэтому засчитывают и организменный.':
      'Amyoba — bitta hujayra va uning boʻlinishi — hujayra darajasi. U ayni paytda yaxlit organizm hamdir, shuning uchun organizm darajasi ham hisobga olinadi.',
    'Строение молекулы ДНК': 'DNK molekulasining tuzilishi',
    'Синтез молекул ДНК и РНК по матрице — молекулярный уровень.':
      'Matritsa boʻyicha DNK va RNK molekulalarining sintezi — molekulyar daraja.',
    'Взаимоотношения между мухоловкой и насекомыми':
      'Pashshaxoʻr va hasharotlar oʻrtasidagi oʻzaro munosabatlar',
    'Митоз в кончике корня': 'Ildiz uchida mitoz',
    'Митоз — деление клетки: клеточный уровень. Засчитывают и тканевый — делятся клетки образовательной ткани корня.':
      'Mitoz — hujayra boʻlinishi: hujayra darajasi. Toʻqima darajasi ham hisobga olinadi — ildizning hosil qiluvchi toʻqimasi hujayralari boʻlinmoqda.',
    'Биогенная миграция атомов': 'Atomlarning biogen migratsiyasi',
    'Атомы переходят из неживой природы в организмы и обратно по всей планете — биосферный уровень.':
      'Atomlar butun sayyora boʻylab jonsiz tabiatdan organizmlarga va aksincha oʻtadi — biosfera darajasi.',
    'Нуклеиновые кислоты, белки клетки': 'Nuklein kislotalar, hujayra oqsillari',
    'Многослойный эпителий': 'Koʻp qavatli epiteliy',
    'Многослойный эпителий — ткань: тканевый уровень.':
      'Koʻp qavatli epiteliy — toʻqima: toʻqima darajasi.',
    'Митохондрия — органоид, часть клетки: клеточный (субклеточный) уровень.':
      'Mitoxondriya — organoid, hujayra qismi: hujayra (subhujayraviy) darajasi.',
    'Поддержание постоянства газового состава атмосферы живым веществом Земли':
      'Yerning tirik moddasi tomonidan atmosfera gaz tarkibi doimiyligining saqlanishi',
    'газового состава атмосферы': 'atmosfera gaz tarkibining',
    'живым веществом Земли': 'Yerning tirik moddasi tomonidan',
    'Газовый состав всей атмосферы поддерживает живое вещество всей планеты — биосферный уровень.':
      'Butun atmosferaning gaz tarkibini butun sayyoraning tirik moddasi saqlab turadi — biosfera darajasi.',
    'Почкующаяся гидра': 'Kurtaklanayotgan gidra',
    'Глобальная экосистема': 'Global ekotizim',
    'Глобальная экосистема — это и есть биосфера: биосферный уровень.':
      'Global ekotizim — bu aynan biosfera: biosfera darajasi.',
    'Одуванчик лекарственный': 'Dorivor qoqi oʻt',
    'Эритроцит — клетка крови: клеточный уровень.':
      'Eritrotsit — qon hujayrasi: hujayra darajasi.',
    'Борщевик Сосновского': 'Sosnovskiy borshchevigi',
    'Симбиоз корней дерева и шляпочного гриба': 'Daraxt ildizlari va qalpoqli zamburugʻ simbiozi',
    'Дерево и гриб — разные виды, их взаимовыгодная связь (микориза) — уровень экосистемы.':
      'Daraxt va zamburugʻ — turli turlar, ularning oʻzaro foydali aloqasi (mikoriza) — ekotizim darajasi.',
    'Сосновый бор': 'Qaragʻayzor',
    'Оболочка Земли, преобразованная деятельностью живых организмов':
      'Tirik organizmlar faoliyati bilan oʻzgartirilgan Yer qobigʻi',
    'Оболочка Земли': 'Yer qobigʻi',
    'Оболочка Земли, преобразованная живыми организмами, — определение биосферы: биосферный уровень.':
      'Tirik organizmlar tomonidan oʻzgartirilgan Yer qobigʻi — biosfera taʼrifi: biosfera darajasi.',
    'Нуклеиновые кислоты, белки': 'Nuklein kislotalar, oqsillar',
    'Нуклеиновые кислоты и белки — молекулы: молекулярный уровень.':
      'Nuklein kislotalar va oqsillar — molekulalar: molekulyar daraja.',
    'Симбиоз березы и подберезовика': 'Qayin va qayinosti qoʻziqorini simbiozi',
    'Процесс трансляции': 'Translyatsiya jarayoni',
    'трансляции': 'translyatsiya',
    'Трансляция — синтез молекулы белка на рибосоме: молекулярный уровень. Засчитывают и клеточный — процесс идёт в клетке.':
      'Translyatsiya — ribosomada oqsil molekulasining sintezi: molekulyar daraja. Hujayra darajasi ham hisobga olinadi — jarayon hujayrada boradi.',
    'Сосуществование лося и волка в одном лесу': 'Bir oʻrmonda los va boʻrining birga yashashi',
    'лося и волка в одном лесу': 'bir oʻrmonda los va boʻrining',
    'Лось и волк — разные виды в одном лесу, жертва и хищник: уровень экосистемы.':
      'Los va boʻri — bir oʻrmondagi turli turlar, oʻlja va yirtqich: ekotizim darajasi.',
    'Естественный отбор и образование новых видов организмов':
      'Tabiiy tanlanish va organizmlarning yangi turlari hosil boʻlishi',
    'Превращение хлоропластов в хромопласты': 'Xloroplastlarning xromoplastlarga aylanishi',
    'хлоропластов в хромопласты': 'xloroplastlarning xromoplastlarga',
    'Пластиды — органоиды, их превращение идёт внутри клетки: клеточный (субклеточный) уровень.':
      'Plastidalar — organoidlar, ularning aylanishi hujayra ichida boradi: hujayra (subhujayraviy) darajasi.',
    'Проявление дальтонизма у ребенка': 'Bolada daltonizmning namoyon boʻlishi',
    'Круговорот кислорода в природе': 'Tabiatda kislorod aylanishi',
    'Круговорот кислорода': 'Kislorod aylanishi',
    'Кислород циркулирует через атмосферу и организмы всей планеты — биосферный уровень. Засчитывают и экосистемный.':
      'Kislorod butun sayyoraning atmosferasi va organizmlari orqali aylanadi — biosfera darajasi. Ekotizim darajasi ham hisobga olinadi.',
    'Слон африканский': 'Afrika fili',
    'Симбиоз рака-отшельника и актинии': 'Zoxid qisqichbaqa va aktiniya simbiozi',
    'рака-отшельника и актинии': 'zoxid qisqichbaqa va aktiniyaning',
    'Рак-отшельник и актиния — разные виды, их взаимовыгодная связь — уровень экосистемы (биоценоза).':
      'Zoxid qisqichbaqa va aktiniya — turli turlar, ularning oʻzaro foydali aloqasi — ekotizim (biotsenoz) darajasi.',
    'Конкуренция дрожжей одного штамма в обедненной питательной среде':
      'Kambagʻallashtirilgan oziq muhitda bitta shtammga mansub achitqilarning raqobati',
    'Закрытый митоз у грибов, не сопровождающийся разрушением ядерной оболочки':
      'Zamburugʻlarda yadro qobigʻining yemirilishi bilan kechmaydigan yopiq mitoz',
    'Закрытый митоз': 'Yopiq mitoz',
    'Митоз — деление клетки, в том числе закрытый: клеточный уровень.':
      'Mitoz — hujayra boʻlinishi, jumladan yopiq mitoz ham: hujayra darajasi.',
    'Развитие плоскоклеточного рака кожи под влиянием ультрафиолетовых лучей':
      'Ultrabinafsha nurlar taʼsirida teri yassi hujayrali saratonining rivojlanishi',
    'Проникновение ультрафиолетовых лучей через озоновые дыры к земной поверхности':
      'Ozon tuynuklari orqali ultrabinafsha nurlarning Yer yuzasiga kirib kelishi',
    'озоновые дыры': 'ozon tuynuklari',
    'Озоновый слой защищает всю планету, его разрушение — глобальная проблема: биосферный уровень.':
      'Ozon qatlami butun sayyorani himoya qiladi, uning yemirilishi — global muammo: biosfera darajasi.',
    'Включение гема с ионом железа в состав миоглобина':
      'Temir ionli gemning mioglobin tarkibiga kirishi',
    'Обмен веществами между корнями растений и гифами гриба в эктомикоризе':
      'Ektomikorizada oʻsimlik ildizlari va zamburugʻ gifalari oʻrtasidagi moddalar almashinuvi',
    'между корнями растений и гифами гриба': 'oʻsimlik ildizlari va zamburugʻ gifalari oʻrtasidagi',
    'Микориза — симбиоз растения и гриба, то есть связь разных видов: уровень экосистемы (биоценоза).':
      'Mikoriza — oʻsimlik va zamburugʻ simbiozi, yaʼni turli turlarning aloqasi: ekotizim (biotsenoz) darajasi.',
    'Снижение частоты встречаемости лишайников при повышении концентрации сернистого газа в воздухе':
      'Havoda oltingugurt gazi konsentratsiyasi oshganda lishayniklar uchrash chastotasining kamayishi',
    'Распространение аллеля темной окраски крыльев березовых пядениц в промышленных районах':
      'Sanoat hududlarida qayin kapalaklari qanotlarining toʻq rangli alleli tarqalishi',
    'Распространение аллеля': 'Allelning tarqalishi',
    'Частота аллеля меняется в популяции под действием отбора — популяционно-видовой уровень (микроэволюция).':
      'Tanlanish taʼsirida populyatsiyada allel chastotasi oʻzgaradi — populyatsiya-tur darajasi (mikroevolyutsiya).',
    'Гепатоцит в печени льва': 'Sher jigaridagi gepatosit',
    'Львиный прайд': 'Sherlar praydi',
    'Прайд — группа львов одного вида, живущих вместе: популяционно-видовой уровень.':
      'Prayd — birga yashaydigan bir turdagi sherlar guruhi: populyatsiya-tur darajasi.',
    'Плесневый гриб мукор': 'Mukor mogʻor zamburugʻi',
    'Флоэма — проводящая ткань': 'Floema — oʻtkazuvchi toʻqima',
    'Флоэма — проводящая ткань растения: тканевый уровень.':
      'Floema — oʻsimlikning oʻtkazuvchi toʻqimasi: toʻqima darajasi.',
    'Кардиомиоциты в сердечной мышце кролика': 'Quyon yurak mushagidagi kardiomiotsitlar',
    'Зародыш семени пшеницы': 'Bugʻdoy urugʻi murtagi',
    'Зародыш семени': 'Urugʻ murtagi',
    'Зародыш семени — будущее растение, организм на ранней стадии: организменный уровень.':
      'Urugʻ murtagi — boʻlajak oʻsimlik, dastlabki bosqichdagi organizm: organizm darajasi.',
    'Вирус иммунодефицита человека': 'Odam immunitet tanqisligi virusi',
    'ВИЧ — вирус: клеток у него нет, это комплекс молекул — молекулярный уровень.':
      'OIV — virus: unda hujayralar yoʻq, bu molekulalar majmui — molekulyar daraja.',
    'Лебедь-шипун': 'Vishildoq oqqush',
    'Совокупность всех клеток гидры': 'Gidraning barcha hujayralari majmui',
    'всех клеток гидры': 'gidraning barcha hujayralari',
    'Все клетки гидры вместе — это вся гидра, целая особь: организменный уровень.':
      'Gidraning barcha hujayralari birgalikda — bu butun gidra, yaxlit individ: organizm darajasi.',
    'Распространение аллеля серповидно-клеточной анемии у людей в районах с высоким риском заражения малярией':
      'Bezgak yuqish xavfi yuqori hududlarda odamlarda oʻroqsimon hujayrali anemiya allelining tarqalishi',
    'Укус человека комаром, зараженным малярийным плазмодием':
      'Bezgak plazmodiysi bilan zararlangan chivinning odamni chaqishi',
    'человека комаром': 'odamni chivin',
    'малярийным плазмодием': 'bezgak plazmodiysi bilan',
    'Человек, комар и плазмодий — разные виды, связанные паразитизмом: уровень экосистемы (биоценоза).':
      'Odam, chivin va plazmodiy — parazitizm bilan bogʻlangan turli turlar: ekotizim (biotsenoz) darajasi.',
    'Рост концентрации парниковых газов': 'Issiqxona gazlari konsentratsiyasining oshishi',
    'Периодические колебания численности обыкновенной цикады':
      'Oddiy sikadalar sonining davriy tebranishlari',
    'колебания численности': 'sonining tebranishlari',
    'Численность — свойство популяции, её колебания — популяционные волны: популяционно-видовой уровень.':
      'Son — populyatsiya xususiyati, uning tebranishlari — populyatsiya toʻlqinlari: populyatsiya-tur darajasi.',
    'Кровь под микроскопом': 'Mikroskop ostidagi qon',
    'Нейрон': 'Neyron',
    'Нейрон — одна нервная клетка: клеточный уровень.':
      'Neyron — bitta nerv hujayrasi: hujayra darajasi.',
    'Денатурация белка при повышении температуры': 'Harorat koʻtarilganda oqsil denaturatsiyasi',
    'Повышение концентрации кислорода в атмосфере протерозоя благодаря фотосинтезу водорослей':
      'Suvoʻtlar fotosintezi tufayli proterozoy atmosferasida kislorod konsentratsiyasining oshishi',
    'кислорода в атмосфере': 'atmosferada kislorodning',
    'Водоросли изменили состав атмосферы всей Земли — биосферный уровень.':
      'Suvoʻtlar butun Yer atmosferasi tarkibini oʻzgartirdi — biosfera darajasi.',
    'Изменение процессов круговорота углерода при сжигании ископаемого топлива':
      'Qazilma yoqilgʻini yoqishda uglerod aylanishi jarayonlarining oʻzgarishi',
    'Однослойный кубический эпителий в почечных канальцах':
      'Buyrak naychalaridagi bir qavatli kubsimon epiteliy',
    'кубический эпителий': 'kubsimon epiteliy',
    'Однослойный кубический эпителий — ткань: тканевый уровень.':
      'Bir qavatli kubsimon epiteliy — toʻqima: toʻqima darajasi.',
    'Стадо саванных зебр в парке Серенгети': 'Serengeti bogʻidagi savanna zebralari podasi',
    'Детеныш зебры в зоопарке': 'Hayvonot bogʻidagi zebra bolasi',
    'Детеныш зебры': 'Zebra bolasi',
    'Один детёныш в зоопарке — отдельная особь: организменный уровень. Стадо в Серенгети — группа особей вида, популяционно-видовой.':
      'Hayvonot bogʻidagi bitta bola — alohida individ: organizm darajasi. Serengetidagi poda — tur individlari guruhi, populyatsiya-tur darajasi.',
    'Деление инфузории митозом': 'Infuzoriyaning mitoz yoʻli bilan boʻlinishi',
    'Деление митохондрий надвое': 'Mitoxondriyalarning ikkiga boʻlinishi',
    'Митохондрии — органоиды, и делятся они внутри клетки: клеточный (субклеточный) уровень.':
      'Mitoxondriyalar — organoidlar va ular hujayra ichida boʻlinadi: hujayra (subhujayraviy) darajasi.',
    'Паразитирование иксодовых клещей на благородных оленях':
      'Iksod kanalarining asl bugʻularda parazitlik qilishi',
    'Брачные турниры благородных оленей': 'Asl bugʻularning juftlashish turnirlari',
    'Брачные турниры': 'Juftlashish turnirlari',
    'Брачные турниры идут между самцами одного вида — это отношения внутри популяции: популяционно-видовой уровень. Клещи на оленях — связь разных видов, биоценотический.':
      'Juftlashish turnirlari bir turdagi erkaklar oʻrtasida kechadi — bu populyatsiya ichidagi munosabatlar: populyatsiya-tur darajasi. Bugʻulardagi kanalar — turli turlar aloqasi, biotsenotik.',
    'Нейрон в гипоталамусе мыши': 'Sichqon gipotalamusidagi neyron',
    'Белок в составе капсида вируса': 'Virus kapsidi tarkibidagi oqsil',
    'Белок — молекула; оболочку вируса собирают такие молекулы: молекулярный уровень.':
      'Oqsil — molekula; virus qobigʻini shunday molekulalar yigʻadi: molekulyar daraja.',
    'Верховое болото': 'Yuqori botqoq',
    'Верховое болото — природная экосистема (биогеоценоз) в конкретном месте: экосистемный уровень.':
      'Yuqori botqoq — muayyan joydagi tabiiy ekotizim (biogeotsenoz): ekotizim darajasi.',
    'Заросток папоротника': 'Qirqquloq oʻsimtasi (zarostok)',
    'Эпидерма — покровная ткань': 'Epiderma — qoplovchi toʻqima',
    'Эпидерма — покровная ткань растения: тканевый уровень.':
      'Epiderma — oʻsimlikning qoplovchi toʻqimasi: toʻqima darajasi.',
    'Рак-отшельник и актиния на его раковине': 'Zoxid qisqichbaqa va uning chigʻanogʻidagi aktiniya',
    'Актиния — одиночный полип': 'Aktiniya — yakka polip',
    'Одна актиния — отдельная особь: организменный уровень. Рак-отшельник вместе с актинией — связь разных видов, поэтому в таблице биоценотический.':
      'Bitta aktiniya — alohida individ: organizm darajasi. Zoxid qisqichbaqa aktiniya bilan birga — turli turlar aloqasi, shuning uchun jadvalda biotsenotik.',
    'Молекула гемоглобина': 'Gemoglobin molekulasi',
    'Гемоглобин — белковая молекула: молекулярный уровень.':
      'Gemoglobin — oqsil molekulasi: molekulyar daraja.',
    'Надпочечники': 'Buyrak usti bezlari',
    'Надпочечник — орган из нескольких тканей: органный уровень.':
      'Buyrak usti bezi — bir nechta toʻqimadan iborat organ: organ darajasi.',
    'Мерцательный эпителий дыхательных путей': 'Nafas yoʻllarining hilpillovchi epiteliysi',
    'Яйца тли в муравейнике': 'Chumoli uyasidagi shira tuxumlari',
    'Муравьи охраняют тлей и питаются их выделениями — связь разных видов в сообществе: уровень экосистемы.':
      'Chumolilar shiralarni qoʻriqlaydi va ularning ajratmalari bilan oziqlanadi — jamoadagi turli turlar aloqasi: ekotizim darajasi.',
    'Функционирование сенсорной системы': 'Sensor tizim faoliyati',
    'Дрейф генов': 'Genlar dreyfi',
    'Дрейф генов — случайное изменение частот аллелей в популяции: популяционно-видовой уровень.':
      'Genlar dreyfi — populyatsiyada allellar chastotasining tasodifiy oʻzgarishi: populyatsiya-tur darajasi.',
    'Эмбрион ланцетника': 'Lansetnik embrioni',
    'Бластомер в эмбрионе ланцетника': 'Lansetnik embrionidagi blastomer',
    'Бластомер': 'Blastomer',
    'Бластомер — одна клетка дробящегося зародыша: клеточный уровень. Весь эмбрион — организм.':
      'Blastomer — maydalanayotgan murtakning bitta hujayrasi: hujayra darajasi. Butun embrion — organizm.',

    // ── Biology Sciences Questions & Explanations (Items 720..985) ──────────
    'Растения в сосудах с водой': 'Suvli idishlardagi oʻsimliklar',
    'Рыхлая волокнистая соединительная ткань': 'Gʻovak tolali biriktiruvchi toʻqima',
    'Рыхлая волокнистая соединительная ткань — объект гистологии, науки о тканях.':
      'Gʻovak tolali biriktiruvchi toʻqima — toʻqimalar haqidagi fan boʻlgan gistologiya obyekti.',
    'Строение клеток организмов разных царств':
      'Turli dunyolarga mansub organizmlar hujayralarining tuzilishi',
    'Закономерности поведения шимпанзе в естественных условиях':
      'Tabiiy sharoitda shimpanzelar xulq-atvorining qonuniyatlari',
    'поведения шимпанзе': 'shimpanzelar xulq-atvorining',
    'Поведение животных в природе изучает этология (греч. ethos — нрав, обычай).':
      'Tabiatdagi hayvonlar xulq-atvorini etologiya (yunoncha ethos — odat, xulq) oʻrganadi.',
    'Влияние условий жизни на здоровье организма':
      'Hayot sharoitlarining organizm salomatligiga taʼsiri',
    'Историческое развитие позвоночных': 'Umurtqalilarning tarixiy rivojlanishi',
    'Историческое развитие': 'Tarixiy rivojlanish',
    'Историческое развитие групп изучает эволюционное учение (филогенетика); по ископаемым его восстанавливает палеонтология — засчитывают и её.':
      'Guruhlarning tarixiy rivojlanishini evolyutsion taʼlimot (filogenetika) oʻrganadi; qazilmalar boʻyicha esa uni paleontologiya tiklaydi — u ham hisobga olinadi.',
    'Зоология': 'Zoologiya',
    'Строение и жизнедеятельность животных, многообразие животного мира':
      'Hayvonlarning tuzilishi va hayot faoliyati, hayvonot dunyosining xilma-xilligi',
    'Условия, благоприятные для сохранения здоровья человека':
      'Inson salomatligini saqlash uchun qulay sharoitlar',
    'сохранения здоровья человека': 'inson salomatligini saqlash',
    'Условия сохранения здоровья человека изучает гигиена. Засчитывают также санитарию, медицину и экологию.':
      'Inson salomatligini saqlash shartlarini gigiyena oʻrganadi. Sanitariya, tibbiyot va ekologiya ham hisobga olinadi.',
    'Размножение растений в пробирках': 'Probirkalarda oʻsimliklarni koʻpaytirish',
    'Круговорот углерода': 'Uglerod aylanishi',
    'Круговорот углерода — связи организмов друг с другом и со средой: это экология.':
      'Uglerod aylanishi — organizmlarning bir-biri va muhit bilan aloqalari: bu ekologiya.',
    'Эволюция человека': 'Inson evolyutsiyasi',
    'Стадии развития зародыша': 'Murtak rivojlanish bosqichlari',
    'Бластула, гаструла, нейрула — стадии развития зародыша: их изучает эмбриология.':
      'Blastula, gastrula, neyrula — murtak rivojlanish bosqichlari: ularni embriologiya oʻrganadi.',
    'Морфология': 'Morfologiya',
    'Внешнее строение белки обыкновенной': 'Oddiy olmaxonning tashqi tuzilishi',
    'Влияние факторов окружающей среды на численность белки обыкновенной':
      'Atrof-muhit omillarining oddiy olmaxon soniga taʼsiri',
    'Влияние факторов окружающей среды': 'Atrof-muhit omillarining taʼsiri',
    'Как условия среды влияют на численность вида, изучает экология.':
      'Muhit sharoitlari tur soniga qanday taʼsir qilishini ekologiya oʻrganadi.',
    'Закономерности поведения': 'Xulq-atvor qonuniyatlari',
    'Распределение организмов по таксономическим категориям':
      'Organizmlarni taksonomik toifalarga taqsimlash',
    'по таксономическим категориям': 'taksonomik toifalarga',
    'Распределением организмов по таксонам — вид, род, семейство… — занимается систематика.':
      'Organizmlarni taksonlar — tur, urugʻ, oila… boʻyicha taqsimlash bilan sistematika shugʻullanadi.',
    'Составление филогенетических рядов организмов':
      'Organizmlarning filogenetik qatorlarini tuzish',
    'Выведение новых высокоурожайных сортов культурных растений':
      'Madaniy oʻsimliklarning yangi serhosil navlarini yaratish',
    'Выведение новых высокоурожайных сортов': 'Yangi serhosil navlarni yaratish',
    'Выведение новых сортов растений — задача селекции.':
      'Yangi oʻsimlik navlarini yaratish — seleksiyaning vazifasi.',
    'Процесс гликолиза': 'Glikoliz jarayoni',
    'Образование и выделение мочи': 'Siydik hosil boʻlishi va ajralishi',
    'Образование мочи — работа почек, функция органа: это физиология.':
      'Siydik hosil boʻlishi — buyraklar ishi, organ funksiyasi: bu fiziologiya.',
    'Принципы классификации живых организмов на основе их родства':
      'Qarindoshligi asosida tirik organizmlarni tasniflash tamoyillari',
    'Регуляция работы половой системы': 'Jinsiy tizim ishining boshqarilishi',
    'Регуляция работы': 'Ishning boshqarilishi',
    'Работу органов и её регуляцию изучает физиология.':
      'Organlarning ishi va uning boshqarilishini fiziologiya oʻrganadi.',
    'Встраивание отдельных генов в молекулы ДНК клеток':
      'Alohida genlarni hujayralar DNK molekulalariga kiritish',
    'Встраивание отдельных генов': 'Alohida genlarni kiritish',
    'Перенос генов в чужую ДНК — генная инженерия; это часть биотехнологии, её тоже засчитывают.':
      'Genlarni begona DNK ga koʻchirish — gen muhandisligi; bu biotexnologiyaning bir qismi, u ham hisobga olinadi.',
    'Грибы: дрожжи и шляпочный гриб': 'Zamburugʻlar: achitqi va qalpoqli zamburugʻ',
    'Строение клетки': 'Hujayra tuzilishi',
    'Строение клетки и её органоидов изучает цитология.':
      'Hujayra va uning organoidlari tuzilishini sitologiya oʻrganadi.',
    'Выведение новых сортов растений и пород животных':
      'Yangi oʻsimlik navlari va hayvon zotlarini yaratish',
    'Историческое и эволюционное становление человека разумного как вида':
      'Aqlli odamning tur sifatida tarixiy va evolyutsion shakllanishi',
    'становление человека разумного': 'aqlli odamning shakllanishi',
    'Происхождение и эволюцию человека изучает антропология.':
      'Insonning kelib chiqishi va evolyutsiyasini antropologiya oʻrganadi.',
    'Клонирование овцы': 'Qoʻyni klonlash',
    'Фотосинтез и дыхание в природе': 'Tabiatda fotosintez va nafas olish',
    'Растения и животные связаны газообменом — фотосинтезом и дыханием. Связи организмов друг с другом и со средой изучает экология.':
      'Oʻsimliklar va hayvonlar gaz almashinuvi — fotosintez va nafas olish bilan bogʻlangan. Organizmlarning bir-biri va muhit bilan aloqalarini ekologiya oʻrganadi.',
    'Иммунология': 'Immunologiya',
    'Антигены и антитела': 'Antigenlar va antitanalar',
    'Ископаемые остатки организмов': 'Organizmlarning qazilma qoldiqlari',
    'Окаменелые остатки древних организмов изучает палеонтология.':
      'Qadimgi organizmlarning toshga aylangan qoldiqlarini paleontologiya oʻrganadi.',
    'Ворона': 'Qargʻa',
    'Дробление зародыша': 'Murtakning maydalanishi',
    'Дробление оплодотворённой яйцеклетки — начало развития зародыша: это эмбриология.':
      'Urugʻlangan tuxum hujayraning maydalanishi — murtak rivojlanishining boshlanishi: bu embriologiya.',
    'Электрокардиограмма': 'Elektrokardiogramma',
    'Межлинейная гибридизация кукурузы': 'Makkajoʻxorini liniyalararo chatishtirish',
    'Скрещивают линии кукурузы А × Б и В × Г и получают урожайные гибриды (гетерозис) — это селекция. Засчитывают и генетику.':
      'Makkajoʻxorining A × B va V × G liniyalari chatishtiriladi va serhosil duragaylar (geterozis) olinadi — bu seleksiya. Genetika ham hisobga olinadi.',
    'Выведение мутантных штаммов актиномицетов': 'Aktinomitsetlarning mutant shtammlarini yaratish',
    'Промышленное получение антибиотиков из мутантных штаммов актиномицетов':
      'Aktinomitsetlarning mutant shtammlaridan sanoatda antibiotiklar olish',
    'Промышленное получение антибиотиков': 'Sanoatda antibiotiklar olish',
    'Получать антибиотики с помощью микроорганизмов в промышленности — задача биотехнологии. Выведение самих штаммов — селекция, она уже в таблице.':
      'Sanoatda mikroorganizmlar yordamida antibiotiklar olish — biotexnologiyaning vazifasi. Shtammlarning oʻzini yaratish — seleksiya, u jadvalda allaqachon bor.',
    'Зародыши позвоночных животных': 'Umurtqali hayvonlarning murtaklari',
    'Жизнедеятельность органов и систем органов организма':
      'Organizm organlari va organlar tizimlarining hayot faoliyati',
    'Жизнедеятельность органов': 'Organlarning hayot faoliyati',
    'Работу органов и систем органов изучает физиология.':
      'Organlar va organlar tizimlarining ishini fiziologiya oʻrganadi.',
    'Агробиология': 'Agrobiologiya',
    'Изучение взаимодействия культурных и дикорастущих растений в агроценозе':
      'Agrotsenozda madaniy va yovvoyi oʻsimliklarning oʻzaro taʼsirini oʻrganish',
    'Сохранение растений с хозяйственноценными признаками в процессе выведения нового сорта':
      'Yangi nav yaratish jarayonida xoʻjalik jihatidan qimmatli belgilarga ega oʻsimliklarni saqlab qolish',
    'выведения нового сорта': 'yangi nav yaratish',
    'Отбор растений с ценными признаками при выведении сорта — селекция.':
      'Nav yaratishda qimmatli belgilarga ega oʻsimliklarni tanlab olish — seleksiya.',
    'Получение новых сортов растений, пород животных и штаммов микроорганизмов':
      'Yangi oʻsimlik navlari, hayvon zotlari va mikroorganizm shtammlarini olish',
    'Систематика, морфология и экология грибов': 'Zamburugʻlarning sistematikasi, morfologiyasi va ekologiyasi',
    'грибов': 'zamburugʻlarning',
    'Грибы — их систематику, строение и экологию — изучает микология (греч. mykes — гриб).':
      'Zamburugʻlarni — ularning sistematikasi, tuzilishi va ekologiyasini — mikologiya (yunoncha mykes — zamburugʻ) oʻrganadi.',
    'Происхождение и развитие человека': 'Insonning kelib chiqishi va rivojlanishi',
    'Строение клетки и её структур': 'Hujayra va uning tuzilmalari tuzilishi',
    'Строение клетки и её структур изучает цитология.':
      'Hujayra va uning tuzilmalari tuzilishini sitologiya oʻrganadi.',
    'Окаменелости и отпечатки ископаемых организмов':
      'Qazilma organizmlarning toshqotgan qoldiqlari va izlari',
    'Окаменелости и отпечатки': 'Toshqotgan qoldiqlar va izlar',
    'Окаменелости и отпечатки древних организмов изучает палеонтология.':
      'Qadimgi organizmlarning toshqotgan qoldiqlari va izlarini paleontologiya oʻrganadi.',
    'Взаимодействие организмов с окружающей средой':
      'Organizmlarning atrof-muhit bilan oʻzaro taʼsiri',
    'Строение внутренних органов человека': 'Odam ichki organlarining tuzilishi',
    'Строение внутренних органов': 'Ichki organlarning tuzilishi',
    'Строение органов изучает анатомия, а их работу — физиология.':
      'Organlar tuzilishini anatomiya, ularning ishini esa fiziologiya oʻrganadi.',
    'Распространение сумчатых млекопитающих': 'Xaltali sutemizuvchilarning tarqalishi',
    'Механизм сокращения бицепса': 'Bitseps qisqarish mexanizmi',
    'Механизм сокращения': 'Qisqarish mexanizmi',
    'Как работает мышца, изучает физиология — наука о функциях организма.':
      'Mushak qanday ishlashini fiziologiya — organizm funksiyalari haqidagi fan oʻrganadi.',
    'Закономерности наследственности': 'Irsiylik qonuniyatlari',
    'Использование биологических процессов и систем в сельском хозяйстве, медицине и промышленности':
      'Biologik jarayonlar va tizimlardan qishloq xoʻjaligi, tibbiyot va sanoatda foydalanish',
    'в сельском хозяйстве, медицине и промышленности':
      'qishloq xoʻjaligi, tibbiyot va sanoatda',
    'Использование организмов и биологических процессов в производстве — биотехнология.':
      'Ishlab chiqarishda organizmlar va biologik jarayonlardan foydalanish — biotexnologiya.',
    'Строение органов, систем органов и организма в целом':
      'Organlar, organlar tizimlari va umuman organizmning tuzilishi',
    'Использование организмов в промышленном производстве продуктов питания и лекарств':
      'Oziq-ovqat mahsulotlari va dori vositalarini sanoatda ishlab chiqarishda organizmlardan foydalanish',
    'в промышленном производстве': 'sanoatda ishlab chiqarishda',
    'Производство продуктов и лекарств с помощью организмов — биотехнология.':
      'Organizmlar yordamida mahsulotlar va dorilar ishlab chiqarish — biotexnologiya.',
    'Закономерности поведения животных в естественных условиях':
      'Tabiiy sharoitda hayvonlar xulq-atvorining qonuniyatlari',
    'Классификация организмов по общности их родства':
      'Organizmlarni qarindoshlik umumiyligi boʻyicha tasniflash',
    'Классификация организмов': 'Organizmlar tasnifi',
    'Классификацией организмов по родству занимается систематика.':
      'Organizmlarni qarindoshligi boʻyicha tasniflash bilan sistematika shugʻullanadi.',
    'Экологическая пирамида': 'Ekologik piramida',
    'Зародыш млекопитающего': 'Sutemizuvchi murtagi',
    'Зародыш млекопитающего — объект эмбриологии, науки о зародышевом развитии.':
      'Sutemizuvchi murtagi — murtak rivojlanishi haqidagi fan boʻlgan embriologiya obyekti.',
    'Строение клеток': 'Hujayralar tuzilishi',
    'Строение клеток любых организмов изучает цитология.':
      'Har qanday organizm hujayralarining tuzilishini sitologiya oʻrganadi.',
    'Закономерности наследственности и изменчивости': 'Irsiylik va oʻzgaruvchanlik qonuniyatlari',
    'Зародыши': 'Murtaklar',
    'Зародыши изучает эмбриология.': 'Murtaklarni embriologiya oʻrganadi.',
    'Ископаемые переходные формы организмов': 'Organizmlarning qazilma oʻtish shakllari',
    'Ископаемые переходные формы': 'Qazilma oʻtish shakllari',
    'Ископаемые переходные формы изучает палеонтология; засчитывают и эволюционное учение (филогенетику).':
      'Qazilma oʻtish shakllarini paleontologiya oʻrganadi; evolyutsion taʼlimot (filogenetika) ham hisobga olinadi.',
    'Особенности организации и разнообразие млекопитающих':
      'Sutemizuvchilarning tuzilish xususiyatlari va xilma-xilligi',
    'Эволюционные связи между отрядами млекопитающих':
      'Sutemizuvchilar turkumlari oʻrtasidagi evolyutsion aloqalar',
    'Эволюционные связи': 'Evolyutsion aloqalar',
    'Эволюционные связи групп изучает филогенетика — часть эволюционного учения. Засчитывают и систематику.':
      'Guruhlarning evolyutsion aloqalarini evolyutsion taʼlimotning bir qismi boʻlgan filogenetika oʻrganadi. Sistematika ham hisobga olinadi.',
    'Строение и функционирование ферментов': 'Fermentlarning tuzilishi va faoliyati',
    'Уровень освещенности как лимитирующий фактор водной среды':
      'Suv muhitining cheklovchi omili sifatida yoritilganlik darajasi',
    'лимитирующий фактор': 'cheklovchi omil',
    'Факторы среды и их влияние на организмы — предмет экологии.':
      'Muhit omillari va ularning organizmlarga taʼsiri — ekologiya predmeti.',
    'Строение каемчатого эпителия тонкой кишки': 'Ingichka ichak hoshiyali epiteliysining tuzilishi',
    'Всасывание аминокислот в тонкой кишке': 'Ingichka ichakda aminokislotalarning soʻrilishi',
    'Всасывание — процесс, работа органа: процессы изучает физиология. Строение ткани кишки — гистология.':
      'Soʻrilish — jarayon, organ ishi: jarayonlarni fiziologiya oʻrganadi. Ichak toʻqimasi tuzilishini — gistologiya.',
    'Разнообразие ксилотрофных грибов': 'Ksilotrof zamburugʻlarning xilma-xilligi',
    'Разнообразие мышевидных грызунов': 'Sichqonsimon kemiruvchilarning xilma-xilligi',
    'мышевидных грызунов': 'sichqonsimon kemiruvchilarning',
    'Грызуны — млекопитающие, а их изучает териология (греч. therion — зверь).':
      'Kemiruvchilar — sutemizuvchilar, ularni esa teriologiya (yunoncha therion — hayvon) oʻrganadi.',
    'Использование штаммов дрожжей для производства кормового белка':
      'Ozuqa oqsili ishlab chiqarish uchun achitqi shtammlaridan foydalanish',
    'Выведение полиплоидных гибридов винограда': 'Uzumning poliploid duragaylarini yaratish',
    'Выведение полиплоидных гибридов': 'Poliploid duragaylarni yaratish',
    'Выведение новых сортов и гибридов растений — задача селекции.':
      'Oʻsimliklarning yangi navlari va duragaylarini yaratish — seleksiyaning vazifasi.',
    'Изучение строения органов человека': 'Odam organlari tuzilishini oʻrganish',
    'Изучение человека как представителя вида Homo sapiens':
      'Odamni Homo sapiens turi vakili sifatida oʻrganish',
    'человека как представителя вида': 'odamni tur vakili sifatida',
    'Человека как биологический вид изучает антропология.':
      'Odamni biologik tur sifatida antropologiya oʻrganadi.',
    'Особенности организации различных моллюсков': 'Turli mollyuskalarning tuzilish xususiyatlari',
    'Изучение раковин мезозойских аммонитов': 'Mezozoy ammonitlari chigʻanoqlarini oʻrganish',
    'мезозойских аммонитов': 'mezozoy ammonitlari',
    'Аммониты давно вымерли, от них остались окаменелые раковины — это палеонтология.':
      'Ammonitlar allaqachon qirilib ketgan, ulardan toshga aylangan chigʻanoqlar qolgan — bu paleontologiya.',
    'Разнообразие и особенности биологии рептилий':
      'Reptiliyalarning xilma-xilligi va biologik xususiyatlari',
    'Разнообразие и особенности биологии рыб':
      'Baliqlarning xilma-xilligi va biologik xususiyatlari',
    'рыб': 'baliqlarning',
    'Рыб изучает ихтиология (греч. ichthys — рыба).':
      'Baliqlarni ixtiologiya (yunoncha ichthys — baliq) oʻrganadi.',
    'Разнообразие и особенности биологии моллюсков':
      'Mollyuskalarning xilma-xilligi va biologik xususiyatlari',
    'рептилий': 'reptiliyalarning',
    'Пресмыкающихся и земноводных изучает герпетология (греч. herpeton — пресмыкающееся).':
      'Sudralib yuruvchilar va suvda ham quruqlikda yashovchilarni gerpetologiya (yunoncha herpeton — sudralib yuruvchi) oʻrganadi.',
    'Разнообразие и особенности биологии ракообразных':
      'Qisqichbaqasimonlarning xilma-xilligi va biologik xususiyatlari',
    'моллюсков': 'mollyuskalarning',
    'Моллюсков изучает малакология (греч. malakos — мягкий).':
      'Mollyuskalarni malakologiya (yunoncha malakos — yumshoq) oʻrganadi.',
    'Разнообразие и особенности биологии паукообразных':
      'Oʻrgimchaksimonlarning xilma-xilligi va biologik xususiyatlari',
    'ракообразных': 'qisqichbaqasimonlarning',
    'Ракообразных изучает карцинология (греч. karkinos — рак).':
      'Qisqichbaqasimonlarni karsinologiya (yunoncha karkinos — qisqichbaqa) oʻrganadi.',
    'Разнообразие и особенности биологии насекомых':
      'Hasharotlarning xilma-xilligi va biologik xususiyatlari',
    'паукообразных': 'oʻrgimchaksimonlarning',
    'Паукообразных изучает арахнология (греч. arachne — паук).':
      'Oʻrgimchaksimonlarni araxnologiya (yunoncha arachne — oʻrgimchak) oʻrganadi.',
    'Разнообразие и особенности биологии червей-паразитов':
      'Parazit chuvalchanglarning xilma-xilligi va biologik xususiyatlari',
    'насекомых': 'hasharotlarning',
    'Насекомых изучает энтомология (греч. entomon — насекомое).':
      'Hasharotlarni entomologiya (yunoncha entomon — hasharot) oʻrganadi.',
    'Разнообразие и особенности биологии млекопитающих':
      'Sutemizuvchilarning xilma-xilligi va biologik xususiyatlari',
    'червей-паразитов': 'parazit chuvalchanglarning',
    'Паразитических червей изучает гельминтология (греч. helmins — червь).':
      'Parazit chuvalchanglarni gelmintologiya (yunoncha helmins — chuvalchang) oʻrganadi.',
    'Функции и строение рибозимов (РНК с каталитическими свойствами)':
      'Ribozimlarning (katalitik xususiyatli RNK) funksiyalari va tuzilishi',
    'Эндемичные виды черепах на Галапагосских островах':
      'Galapagos orollaridagi endemik toshbaqa turlari',
    'на Галапагосских островах': 'Galapagos orollaridagi',
    'Эндемичные виды': 'Endemik turlar',
    'Где и почему обитают виды, в том числе эндемики островов, изучает биогеография.':
      'Turlar, jumladan orol endemiklari qayerda va nima uchun yashashini biogeografiya oʻrganadi.',
    'Переходный эпителий мочевого пузыря': 'Siydik pufagining oʻtuvchi epiteliysi',
    'Гаструляция у гребенчатого тритона': 'Taroqli tritonda gastrulyatsiya',
    'Гаструляция — стадия развития зародыша: это эмбриология.':
      'Gastrulyatsiya — murtak rivojlanish bosqichi: bu embriologiya.',
    'Интенсивность сердечных сокращений при изменении концентрации ионов кальция':
      'Kalsiy ionlari konsentratsiyasi oʻzgarganda yurak qisqarishlari jadalligi',
    'Строение поперечно-полосатой сердечной мышечной ткани':
      'Koʻndalang-targʻil yurak mushak toʻqimasining tuzilishi',
    'мышечной ткани': 'mushak toʻqimasining',
    'Строение ткани — предмет гистологии. Как работает сердце — физиология, она уже в таблице.':
      'Toʻqima tuzilishi — gistologiya predmeti. Yurak qanday ishlashi — fiziologiya, u jadvalda allaqachon bor.',
    'Наследование окраски шерсти у морских свинок':
      'Dengiz choʻchqachalarida jun rangining irsiylanishi',
    'Выведение бесшерстной породы морских свинок': 'Dengiz choʻchqachalarining junsiz zotini yaratish',
    'Выведение бесшерстной породы': 'Junsiz zotni yaratish',
    'Выведение новой породы — селекция.': 'Yangi zot yaratish — seleksiya.',
    'Сорта капусты от одного предка': 'Bitta ajdoddan kelib chiqqan karam navlari',
    'Первый закон Менделя': 'Mendelning birinchi qonuni',
    'Скрещивание и единообразие гибридов первого поколения — первый закон Менделя: это генетика.':
      'Chatishtirish va birinchi avlod duragaylarining bir xilligi — Mendelning birinchi qonuni: bu genetika.',
    'Опыт И. П. Павлова с мнимым кормлением': 'I. P. Pavlovning soxta oziqlantirish tajribasi',
    'Зарастание водоёма': 'Suv havzasining oʻt bosib ketishi',
    'Водоём зарастает и сменяется сообществом суши — сукцессия: её изучает экология.':
      'Suv havzasi oʻsib toʻladi va quruqlik jamoasi bilan almashinadi — suksessiya: uni ekologiya oʻrganadi.',
    'Плесневый гриб пеницилл': 'Penitsill mogʻor zamburugʻi',
    'Пеницилл — плесневый гриб, а грибы изучает микология.':
      'Penitsill — mogʻor zamburugʻi, zamburugʻlarni esa mikologiya oʻrganadi.',
    'Эволюция конечности лошади': 'Ot oyogʻining evolyutsiyasi',
    'Гетерозис у кукурузы': 'Makkajoʻxorida geterozis',
    'Гибрид кукурузы крупнее родителей — гетерозис. Гибридизацию сортов использует селекция.':
      'Makkajoʻxori duragayi ota-onalaridan yirikroq — geterozis. Navlarni duragaylashdan seleksiya foydalanadi.',
    'Эволюция представителей рода Homo': 'Homo urugʻi vakillarining evolyutsiyasi',
    'Окаменевшие яйца динозавров': 'Dinozavrlarning toshga aylangan tuxumlari',
    'Окаменевшие': 'Toshga aylangan',
    'Окаменевшие яйца — ископаемые остатки организмов: их изучает палеонтология.':
      'Toshga aylangan tuxumlar — organizmlarning qazilma qoldiqlari: ularni paleontologiya oʻrganadi.',
    'Анализ видового разнообразия грибов': 'Zamburugʻlarning tur xilma-xilligi tahlili',
    'Изучение жизненного цикла фага лямбда': 'Lyambda fagining hayotiy siklini oʻrganish',
    'фага лямбда': 'lyambda fagining',
    'Фаг лямбда — вирус бактерий, его изучает вирусология.':
      'Lyambda fagi — bakteriya virusi, uni virusologiya oʻrganadi.',
    'Распространение эндемичных видов лемуров': 'Endemik lemur turlarining tarqalishi',
    'Трофические связи лемуров и мадагаскарских виверр':
      'Lemurlar va Madagaskar viverralarining trofik aloqalari',
    'Трофические связи': 'Trofik aloqalar',
    'Кто кого ест — связи организмов между собой: это экология. Где обитают виды — биогеография.':
      'Kim kimni yeyishi — organizmlarning oʻzaro aloqalari: bu ekologiya. Turlar qayerda yashashi — biogeografiya.',
    'Видовой состав мхов': 'Yoʻsinlarning tur tarkibi',
    'Строение и разнообразие лишайников': 'Lishayniklarning tuzilishi va xilma-xilligi',
    'лишайников': 'lishayniklarning',
    'Лишайники изучает лихенология (лат. lichen — лишайник).':
      'Lishayniklarni lixenologiya (lotincha lichen — lishaynik) oʻrganadi.',
    'Эволюция рода Человек': 'Odam urugʻining evolyutsiyasi',
    'Строение и разнообразие птиц': 'Qushlarning tuzilishi va xilma-xilligi',
    'птиц': 'qushlarning',
    'Птиц изучает орнитология (греч. ornis — птица).':
      'Qushlarni ornitologiya (yunoncha ornis — qush) oʻrganadi.',
    'Разнообразие и особенности биологии птиц':
      'Qushlarning xilma-xilligi va biologik xususiyatlari',
    'млекопитающих': 'sutemizuvchilarning',
    'Млекопитающих изучает териология (маммалогия) — так же, как птиц изучает орнитология.':
      'Sutemizuvchilarni teriologiya (mammalogiya) oʻrganadi — xuddi qushlarni ornitologiya oʻrganganidek.',
    'Вариационный ряд листьев': 'Barglarning variatsion qatori',
    'Листья одного растения разной длины — вариационный ряд, модификационная изменчивость. Изменчивость изучает генетика.':
      'Bitta oʻsimlikning har xil uzunlikdagi barglari — variatsion qator, modifikatsion oʻzgaruvchanlik. Oʻzgaruvchanlikni genetika oʻrganadi.',
    'Формула НАДФ': 'NADF formulasi',
    'Хлоропласт под электронным микроскопом': 'Elektron mikroskop ostidagi xloroplast',
    'Хлоропласт — органоид клетки, его строение изучает цитология.':
      'Xloroplast — hujayra organoidi, uning tuzilishini sitologiya oʻrganadi.',
    'Электрокардиограмма отражает работу сердца — это физиология.':
      'Elektrokardiogramma yurak ishini aks ettiradi — bu fiziologiya.',
    'Разделение органоидов центрифугированием': 'Sentrifugalash orqali organoidlarni ajratish',
    'Перенос гена в растение через плазмиду': 'Plazmida orqali genni oʻsimlikka koʻchirish',
    'Ген встраивают в плазмиду бактерии, а она переносит его в растение — генная инженерия. Засчитывают биотехнологию и селекцию.':
      'Genni bakteriya plazmidasiga kiritishadi, u esa uni oʻsimlikka oʻtkazadi — gen muhandisligi. Biotexnologiya va seleksiya ham hisobga olinadi.',
    'Внутреннее строение легкого коровы': 'Sigir oʻpkasining ichki tuzilishi',
    'Мерцательный эпителий верхних дыхательных путей':
      'Yuqori nafas yoʻllarining hilpillovchi epiteliysi',
    'Мерцательный эпителий': 'Hilpillovchi epiteliy',
    'Мерцательный эпителий — ткань, а ткани изучает гистология. Строение органа, лёгкого, — анатомия.':
      'Hilpillovchi epiteliy — toʻqima, toʻqimalarni esa gistologiya oʻrganadi. Organ — oʻpka tuzilishini esa — anatomiya.',

    // ── Biology Methods Questions & Explanations (Items 986..1394) ──────────
    'Создание генетически модифицированных организмов':
      'Genetik modifikatsiyalangan organizmlarni yaratish',
    'Изучение поведения шимпанзе в естественных условиях обитания':
      'Tabiiy yashash sharoitida shimpanzelar xulq-atvorini oʻrganish',
    'в естественных условиях обитания': 'tabiiy yashash sharoitida',
    'Шимпанзе изучают в природе, не вмешиваясь, — наблюдение; засчитывают и описание.':
      'Shimpanzelarni tabiatda aralashmasdan oʻrganishadi — kuzatish; tavsiflash ham hisobga olinadi.',
    'Искусственный перенос участка ДНК организма одного вида в ДНК организма другого вида':
      'Bir tur organizmi DNK qismini boshqa tur organizmi DNK siga sunʼiy koʻchirish',
    'Близкородственное скрещивание организмов в селекции для получения чистых линий':
      'Seleksiyada sof liniyalar olish uchun organizmlarni yaqin qarindosh chatishtirish',
    'Близкородственное скрещивание': 'Yaqin qarindosh chatishtirish',
    'Близкородственное скрещивание ради чистых линий — инбридинг. Засчитывают и гибридизацию.':
      'Sof liniyalar olish maqsadidagi yaqin qarindosh chatishtirish — inbriding. Gibridizatsiya ham hisobga olinadi.',
    'Получение удвоенного набора хромосом': 'Ikki baravar orttirilgan xromosomalar toʻplamini olish',
    'Изучение удвоенного набора хромосом': 'Ikki baravar orttirilgan xromosomalar toʻplamini oʻrganish',
    'Набор хромосом изучают цитогенетическим методом — кариотипированием под микроскопом (микроскопию тоже засчитывают).':
      'Xromosomalar toʻplamini sitogenetik usul bilan — mikroskop ostida kariotipiyalash orqali oʻrganishadi (mikroskopiya ham hisobga olinadi).',
    'Измерение пропорций тела': 'Tana proporsiyalarini oʻlchash',
    'Черенки с листьями и без листьев': 'Bargli va bargsiz qalamchalar',
    'Черенки ставят в воду с листьями и без и сравнивают результат: условия задаёт исследователь — эксперимент.':
      'Qalamchalar bargli va bargsiz holda suvga qoʻyiladi va natija solishtiriladi: sharoitni tadqiqotchi belgilaydi — eksperiment.',
    'Фотографирование окрашенных метафазных хромосом и расположение их парами согласно стандарту':
      'Boʻyalgan metafaza xromosomalarini suratga olish va standartga muvofiq juftlab joylashtirish',
    'Осаждение структур клеток на основе различной удельной плотности':
      'Turli solishtirma zichlik asosida hujayra tuzilmalarini choʻktirish',
    'Осаждение': 'Choʻktirish',
    'удельной плотности': 'solishtirma zichlik',
    'Структуры клетки оседают в центрифуге по-разному — в зависимости от плотности: центрифугирование.':
      'Hujayra tuzilmalari sentrifugada zichligiga qarab turlicha choʻkadi: sentrifugalash.',
    'Рентгенограмма': 'Rentgenogramma',
    'Кольцо на лапке птицы': 'Qush oyogʻidagi halqa',
    'На лапку птицы надевают кольцо с номером, а по встречам окольцованных птиц узнают о миграциях и сроках жизни — кольцевание.':
      'Qush oyogʻiga raqamli halqa taqiladi, halqalangan qushlarni uchratish orqali esa migratsiyalar va umr davomiyligi haqida bilib olinadi — halqalash.',
    'Модель «хищник — жертва»': '«Yirtqich — oʻlja» modeli',
    'Учёный наблюдает и записывает': 'Olim kuzatadi va yozib boradi',
    'Учёный смотрит в бинокль и записывает увиденное, не вмешиваясь, — наблюдение и описание.':
      'Olim durbindan qaraydi va koʻrganlarini aralashmasdan yozib oladi — kuzatish va tavsiflash.',
    'Хромосомы, разложенные по парам, — кариотип: его изучает цитогенетический метод (кариотипирование).':
      'Juftlab terilgan xromosomalar — kariotip: uni sitogenetik usul (kariotipiyalash) oʻrganadi.',
    'Определение роли факторов среды в формировании фенотипа человека':
      'Odam fenotipining shakllanishida muhit omillarining rolini aniqlash',
    'Изучение особенностей фаз митоза на фиксированном препарате':
      'Fiksatsiyalangan preparatda mitoz fazalari xususiyatlarini oʻrganish',
    'на фиксированном препарате': 'fiksatsiyalangan preparatda',
    'Фазы митоза на окрашенном препарате рассматривают под микроскопом — микроскопия.':
      'Boʻyalgan preparatdagi mitoz fazalari mikroskop ostida koʻriladi — mikroskopiya.',
    'Изучение клеточного строения кожицы лука': 'Piyoz poʻstining hujayraviy tuzilishini oʻrganish',
    'Получение эмбрионов животных, генетически идентичных материнскому организму':
      'Ona organizmiga genetik jihatdan aynan oʻxshash hayvon embrionlarini olish',
    'генетически идентичных материнскому организму': 'ona organizmiga genetik jihatdan aynan oʻxshash',
    'Эмбрионы, генетически идентичные материнскому организму, получают клонированием — пересадкой ядра соматической клетки в яйцеклетку.':
      'Ona organizmiga genetik jihatdan aynan oʻxshash embrionlar klonlash — somatik hujayra yadrosini tuxum hujayraga koʻchirib oʻtkazish orqali olinadi.',
    'Работа с микроскопом': 'Mikroskop bilan ishlash',
    'Учёный рассматривает препарат в микроскоп — микроскопия.':
      'Olim preparatni mikroskopda koʻrmoqda — mikroskopiya.',
    'Измерение коровы': 'Sigirni oʻlchash',
    'Опыт Ф. Реди с банками': 'F. Redining bankalar bilan tajribasi',
    'Опыт Ф. Реди: личинки мух появились только в открытых банках с мясом. Условия задаёт исследователь — эксперимент.':
      'F. Redi tajribasi: pashsha lichinkalari faqat goʻshtli ochiq bankalarda paydo boʻlgan. Sharoitni tadqiqotchi belgilaydi — eksperiment.',
    'Опыт с прорастанием семян': 'Urugʻlarning unib chiqishi boʻyicha tajriba',
    'Экспериментатор создаёт семенам разные условия и считает, сколько проросло, — эксперимент.':
      'Tajribachi urugʻlarga turlicha sharoit yaratadi va nechtasi unib chiqqanini sanaydi — eksperiment.',
    'Определение вероятности распространения признака в популяции человека':
      'Odam populyatsiyasida belgining tarqalish ehtimolini aniqlash',
    'Скрещивание чистых линий организмов с альтернативными признаками в целях анализа потомства':
      'Avlodni tahlil qilish maqsadida muqobil belgilarga ega sof liniya organizmlarini chatishtirish',
    'Скрещивание чистых линий': 'Sof liniyalarni chatishtirish',
    'анализа потомства': 'avlodni tahlil qilish',
    'Скрещивание чистых линий с альтернативными признаками и анализ потомства — гибридологический метод Менделя.':
      'Muqobil belgilarga ega sof liniyalarni chatishtirish va avlodni tahlil qilish — Mendelning gibridologik usuli.',
    'Разрушение клетки и разделение клеточных структур':
      'Hujayrani parchalash va hujayra tuzilmalarini ajratish',
    'Изучение клеток крови под увеличительным прибором':
      'Qon hujayralarini kattalashtiruvchi asbob ostida oʻrganish',
    'под увеличительным прибором': 'kattalashtiruvchi asbob ostida',
    'Клетки крови рассматривают под увеличительным прибором — микроскопия.':
      'Qon hujayralari kattalashtiruvchi asbob ostida koʻriladi — mikroskopiya.',
    'Наблюдение в бинокль': 'Durbinda kuzatish',
    'Человек смотрит в бинокль, ничего не меняя, — наблюдение; засчитывают и описание.':
      'Odam hech narsani oʻzgartirmasdan durbindan qaraydi — kuzatish; tavsiflash ham hisobga olinadi.',
    'Выявление геномных заболеваний человека': 'Odamning genom kasalliklarini aniqlash',
    'Описание флоры и фауны островов для установления хода эволюционного процесса':
      'Evolyutsion jarayon borishini aniqlash uchun orollar florasi va faunasini tavsiflash',
    'флоры и фауны островов': 'orollar florasi va faunasini',
    'Флору и фауну островов сравнивают, чтобы понять ход эволюции, — биогеографический метод.':
      'Evolyutsiya borishini tushunish uchun orollar florasi va faunasi taqqoslanadi — biogeografik usul.',
    'Рентгенограмма ДНК': 'DNK rentgenogrammasi',
    'Родословная — квадраты и кружки по поколениям: генеалогический метод.':
      'Shajara — avlodlar boʻyicha kvadratlar va doiralar: genealogik usul.',
    'Близнецы: роль генотипа и среды': 'Egizaklar: genotip va muhitning roli',
    'Срез листа под микроскопом': 'Mikroskop ostidagi barg kesimi',
    'Срез листа рассматривают под микроскопом — микроскопия.':
      'Barg kesimi mikroskop ostida koʻriladi — mikroskopiya.',
    'Разделение и анализ смесей веществ': 'Moddalar aralashmalarini ajratish va tahlil qilish',
    'Создание копии оригинального организма': 'Asl organizmning nusxasini yaratish',
    'копии оригинального организма': 'asl organizmning nusxasini',
    'Создать генетическую копию организма — клонирование.':
      'Organizmning genetik nusxasini yaratish — klonlash.',
    'Лист и линейка': 'Barg va chizgʻich',
    'Длину листа меряют линейкой — измерение.':
      'Barg uzunligi chizgʻich bilan oʻlchanadi — oʻlchash.',
    'Получение потомства, генетически идентичного материнскому организму':
      'Ona organizmiga genetik jihatdan aynan oʻxshash avlod olish',
    'Изучение формы эритроцитов человека с серповидно-клеточной анемией':
      'Oʻroqsimon hujayrali anemiyaga chalingan odam eritrotsitlari shaklini oʻrganish',
    'формы эритроцитов': 'eritrotsitlar shaklini',
    'Форма эритроцитов при серповидноклеточной анемии видна в микроскоп — микроскопия.':
      'Oʻroqsimon hujayrali anemiyada eritrotsitlar shakli mikroskopda koʻrinadi — mikroskopiya.',
    'Анализ содержания химических соединений в клетках различных организмов':
      'Turli organizmlar hujayralaridagi kimyoviy birikmalar miqdorini tahlil qilish',
    'Разделение органоидов клетки по массе': 'Hujayra organoidlarini massasi boʻyicha ajratish',
    'Органоиды разной массы оседают при разной скорости вращения центрифуги — центрифугирование.':
      'Har xil massali organoidlar sentrifuganing turli aylanish tezligida choʻkadi — sentrifugalash.',
    'Хроматографическая колонка': 'Xromatografik kolonna',
    'Клонирование овцы Долли': 'Dolli qoʻyini klonlash',
    'Ядро клетки одной овцы переносят в яйцеклетку без ядра — рождается её генетическая копия: клонирование.':
      'Bir qoʻy hujayrasining yadrosi yadrosiz tuxum hujayraga koʻchiriladi — uning genetik nusxasi tugʻiladi: klonlash.',
    'Определение глюкозы в крови': 'Qondagi glyukozani aniqlash',
    'Разделение структур в центрифуге': 'Sentrifugada tuzilmalarni ajratish',
    'После центрифуги структуры разной плотности осели в пробирке слоями — центрифугирование.':
      'Sentrifugadan soʻng zichligi turlicha tuzilmalar probirkada qatlamlar boʻlib choʻkdi — sentrifugalash.',
    'Ткань под микроскопом': 'Mikroskop ostidagi toʻqima',
    'Опыт И. П. Павлова': 'I. P. Pavlov tajribasi',
    'Опыт И. П. Павлова с мнимым кормлением собаки: условия создаёт исследователь — эксперимент.':
      'I. P. Pavlovning itni soxta oziqlantirish tajribasi: sharoitni tadqiqotchi yaratadi — eksperiment.',
    'Отпечаток археоптерикса': 'Arxeopteriks izi',
    'Сравнение хромосом разных видов': 'Turli turlarning xromosomalarini taqqoslash',
    'Хромосомы разных видов сравнивают по рисунку полос — цитогенетический метод: по сходству кариотипов видно родство.':
      'Turli turlarning xromosomalari yoʻl-yoʻl chiziqlari boʻyicha taqqoslanadi — sitogenetik usul: kariotiplar oʻxshashligidan qarindoshlik koʻrinadi.',
    'Получение трансгенного растения': 'Transgen oʻsimlik olish',
    'Ген встраивают в плазмиду и переносят в клетки растения, а из них выращивают растение — генная инженерия; засчитывают и клеточную.':
      'Genni plazmidaga kiritishadi va oʻsimlik hujayralariga oʻtkazishadi, ulardan esa oʻsimlik oʻstiriladi — gen muhandisligi; hujayra muhandisligi ham hisobga olinadi.',
    'Установление филогенетического родства на основе зародышевого сходства':
      'Murtak oʻxshashligi asosida filogenetik qarindoshlikni aniqlash',
    'Изучение хромосомного набора организма': 'Organizmning xromosoma toʻplamini oʻrganish',
    'хромосомного набора': 'xromosoma toʻplamini',
    'Хромосомный набор изучают цитогенетическим методом — кариотипированием.':
      'Xromosoma toʻplamini sitogenetik usul — kariotipiyalash bilan oʻrganishadi.',
    'Изучение реликтовых форм для установления эволюции организмов':
      'Organizmlar evolyutsiyasini aniqlash uchun relikt shakllarni oʻrganish',
    'Подбор родительских пар для скрещивания и анализ потомства':
      'Chatishtirish uchun ota-ona juftlarini tanlash va avlodni tahlil qilish',
    'Подбор родительских пар для скрещивания': 'Chatishtirish uchun ota-ona juftlarini tanlash',
    'Подбор родителей для скрещивания и анализ потомства — гибридологический метод.':
      'Chatishtirish uchun ota-onalarni tanlash va avlodni tahlil qilish — gibridologik usul.',
    'Изучение структуры хромосом': 'Xromosomalar tuzilishini oʻrganish',
    'Изучение зародышей организмов для установления их филогенетического родства':
      'Organizmlarning filogenetik qarindoshligini aniqlash uchun ularning murtaklarini oʻrganish',
    'Изучение зародышей': 'Murtaklarni oʻrganish',
    'Зародыши сравнивают, чтобы установить родство, — эмбриологический метод (закон Бэра).':
      'Qarindoshlikni aniqlash uchun murtaklar taqqoslanadi — embriologik usul (Ber qonuni).',
    'Изучение активности фермента': 'Ferment faolligini oʻrganish',
    'Определение структуры митохондрии': 'Mitoxondriya tuzilishini aniqlash',
    'структуры митохондрии': 'mitoxondriya tuzilishini',
    'Строение митохондрии видно в электронный микроскоп — микроскопия.':
      'Mitoxondriya tuzilishi elektron mikroskopda koʻrinadi — mikroskopiya.',
    'Изучение молекулы ДНК': 'DNK molekulasini oʻrganish',
    'Разделение клеточных структур': 'Hujayra tuzilmalarini ajratish',
    'Клеточные структуры разделяют по массе и плотности — центрифугирование.':
      'Hujayra tuzilmalari massa va zichlik boʻyicha ajratiladi — sentrifugalash.',
    'Исследование хромосомных и геномных мутаций':
      'Xromosoma va genom mutatsiyalarini tadqiq etish',
    'Изучение характера наследования признаков человека':
      'Odam belgilarining irsiylanish xususiyatini oʻrganish',
    'характера наследования признаков человека': 'odam belgilarining irsiylanish xususiyatini',
    'Как наследуются признаки человека, узнают по родословной — генеалогический метод.':
      'Odam belgilari qanday irsiylanishini shajara boʻyicha bilib olishadi — genealogik usul.',
    'Изучение распространения признака в популяции': 'Populyatsiyada belgining tarqalishini oʻrganish',
    'Определение количества сахара в крови': 'Qondagi qand miqdorini aniqlash',
    'количества сахара в крови': 'qondagi qand miqdorini',
    'Количество сахара в крови определяют биохимическим анализом.':
      'Qondagi qand miqdorini biokimyoviy tahlil orqali aniqlashadi.',
    'Скрещивание гороха': 'Noʻxatni chatishtirish',
    'Скрещивают горох и изучают потомство — гибридологический метод (гибридизация).':
      'Noʻxat chatishtiriladi va avlod oʻrganiladi — gibridologik usul (gibridizatsiya).',
    'Выбраковка мелких крольчат в потомстве кроликов с крупным размером особей':
      'Yirik individli quyonlar avlodida mayda quyonchalarni yaroqsizga chiqarish',
    'Определение характера наследования дальтонизма у человека в ряду поколений':
      'Odamda avlodlar davomida daltonizmning irsiylanish xususiyatini aniqlash',
    'в ряду поколений': 'avlodlar davomida',
    'Наследование дальтонизма в ряду поколений устанавливают по родословной — генеалогический метод.':
      'Avlodlar davomida daltonizmning irsiylanishini shajara boʻyicha aniqlashadi — genealogik usul.',
    'Разделение пигментов из экстракта листьев': 'Barglar ekstraktidan pigmentlarni ajratish',
    'Разделение пигментов': 'Pigmentlarni ajratish',
    'Пигменты листа разделяют на адсорбенте — хроматография.':
      'Barg pigmentlari adsorbentda ajratiladi — xromatografiya.',
    'Изучение наследования аномальных признаков в поколениях человека':
      'Odam avlodlarida anomal belgilarning irsiylanishini oʻrganish',
    'Целенаправленное длительное изучение объекта или явления без вмешательства извне':
      'Tashqaridan aralashuvisiz obyekt yoki hodisani maqsadli uzoq muddat oʻrganish',
    'без вмешательства извне': 'tashqaridan aralashuvisiz',
    'Длительное целенаправленное изучение объекта без вмешательства — это определение наблюдения.':
      'Obyektni aralashuvisiz uzoq muddat maqsadli oʻrganish — bu kuzatish taʼrifi.',
    'Анализ содержания химических элементов в клетках различных организмов':
      'Turli organizmlar hujayralaridagi kimyoviy elementlar miqdorini tahlil qilish',
    'Изучение поведения животных в естественных условиях':
      'Tabiiy sharoitda hayvonlar xulq-atvorini oʻrganish',
    'в естественных условиях': 'tabiiy sharoitda',
    'Поведение животных в природе изучают, не вмешиваясь, — наблюдение.':
      'Tabiatda hayvonlar xulq-atvorini aralashmasdan oʻrganishadi — kuzatish.',
    'Определение чистопородности собаки': 'Itning zotdorligini aniqlash',
    'Кратное увеличение числа хромосом у гибрида': 'Duragayda xromosomalar sonining karrali ortishi',
    'Кратное увеличение числа хромосом': 'Xromosomalar sonining karrali ortishi',
    'Кратное увеличение числа хромосом — полиплоидизация; засчитывают и искусственный мутагенез.':
      'Xromosomalar sonining karrali ortishi — poliploidizatsiya; sunʼiy mutagenez ham hisobga olinadi.',
    'Скрещивание организмов с альтернативными признаками':
      'Muqobil belgilarga ega organizmlarni chatishtirish',
    'Систематизация организмов на основе их сравнения и объединения в группы':
      'Organizmlarni taqqoslash va guruhlarga birlashtirish asosida tizimlashtirish',
    'Систематизация организмов': 'Organizmlarni tizimlashtirish',
    'объединения в группы': 'guruhlarga birlashtirish',
    'Объединение организмов в группы на основе сравнения — классификация.':
      'Organizmlarni taqqoslash asosida guruhlarga birlashtirish — tasniflash.',
    'Изучение особенностей фаз митоза': 'Mitoz fazalarining xususiyatlarini oʻrganish',
    'Скрещивание представителей чистых линий для определения доминантных признаков':
      'Dominant belgilarni aniqlash uchun sof liniya vakillarini chatishtirish',
    'Скрещивание чистых линий для выявления доминантного признака — гибридологический метод Менделя.':
      'Dominant belgini aniqlash uchun sof liniyalarni chatishtirish — Mendelning gibridologik usuli.',
    'Неродственное (межлинейное) скрещивание организмов одного вида для получения эффекта гетерозиса':
      'Geterozis samarasini olish uchun bir tur organizmlarini qarindosh boʻlmagan (liniyalararo) chatishtirish',
    'Неродственное (межлинейное) скрещивание': 'Qarindosh boʻlmagan (liniyalararo) chatishtirish',
    'эффекта гетерозиса': 'geterozis samarasini',
    'Неродственное скрещивание ради гетерозиса — аутбридинг; засчитывают и гибридизацию.':
      'Geterozis uchun qarindosh boʻlmagan chatishtirish — autbriding; gibridizatsiya ham hisobga olinadi.',
    'Изучение скорости распространения признака в популяции':
      'Populyatsiyada belgining tarqalish tezligini oʻrganish',
    'Определение числа хромосом в кариотипе': 'Kariotipdagi xromosomalar sonini aniqlash',
    'числа хромосом в кариотипе': 'kariotipdagi xromosomalar sonini',
    'Число хромосом в кариотипе определяют цитогенетическим методом — кариотипированием.':
      'Kariotipdagi xromosomalar sonini sitogenetik usul — kariotipiyalash bilan aniqlashadi.',
    'Скрещивание дрозофил': 'Drozofillalarni chatishtirish',
    'Образование тетраплоидной клетки': 'Tetraploid hujayraning hosil boʻlishi',
    'Клетка 2n становится 4n — набор хромосом увеличивается кратно: полиплоидизация.':
      '2n hujayra 4n ga aylanadi — xromosomalar toʻplami karrali ortadi: poliploidizatsiya.',
    'Клетки под микроскопом': 'Mikroskop ostidagi hujayralar',
    'Кровь после центрифугирования': 'Sentrifugalashdan keyingi qon',
    'Кровь в пробирке разделилась на плазму и форменные элементы — так работает центрифугирование.':
      'Probirkadagi qon plazma va shaklli elementlarga ajraldi — sentrifugalash shunday ishlaydi.',
    'Хроматография на колонках': 'Kolonkalarda xromatografiya',
    'Хромосомы комара': 'Chivin xromosomalari',
    'Хромосомы комара под микроскопом: число и форму хромосом изучает цитогенетический метод.':
      'Mikroskop ostidagi chivin xromosomalari: xromosomalar soni va shaklini sitogenetik usul oʻrganadi.',
    'Скрещивание растений': 'Oʻsimliklarni chatishtirish',
    'Скрещивают растения с пурпурными и белыми цветками и смотрят на потомство — гибридологический метод.':
      'Toʻq qizil va oq gulli oʻsimliklar chatishtiriladi va avlodga qaraladi — gibridologik usul.',
    'Восстановление филогенетического ряда предков усатых китов':
      'Moʻylovli kitlar ajdodlarining filogenetik qatorini tiklash',
    'Сравнение фауны сумчатых млекопитающих на разных континентах для установления хода эволюции':
      'Evolyutsiya borishini aniqlash uchun turli qitʼalardagi xaltali sutemizuvchilar faunasini taqqoslash',
    'на разных континентах': 'turli qitʼalardagi',
    'Сумчатых разных континентов сравнивают, чтобы понять ход эволюции, — биогеографический метод.':
      'Evolyutsiya borishini tushunish uchun turli qitʼalardagi xaltalilar taqqoslanadi — biogeografik usul.',
    'Разделение белков путем пропускания раствора через ионообменную колонку':
      'Eritmani ion almashinuvchi kolonkadan oʻtkazish orqali oqsillarni ajratish',
    'Разделение изоформ лактатдегидрогеназы в электрическом поле по величине их заряда':
      'Laktatdegidrogenaza izoformalarini elektr maydonida zaryadi kattaligi boʻyicha ajratish',
    'в электрическом поле': 'elektr maydonida',
    'Изоформы фермента разделяют в электрическом поле по заряду — электрофорез.':
      'Ferment izoformalarini elektr maydonida zaryadi boʻyicha ajratishadi — elektroforez.',
    'Разделение хлорофилла a и b из экстракта листьев шпината':
      'Ismaloq barglari ekstraktidan a va b xlorofillarni ajratish',
    'Обнаружение простейших рода Бабезия в эритроцитах зараженных собак':
      'Zararlangan itlar eritrotsitlarida Babeziya urugʻiga mansub sodda hayvonlarni aniqlash',
    'в эритроцитах': 'eritrotsitlarda',
    'Простейших в эритроцитах находят, рассматривая мазок крови в микроскоп.':
      'Eritrotsitlardagi sodda hayvonlar qon surtmasini mikroskopda koʻrish orqali topiladi.',
    'Определение среднего размера листьев лавровишни':
      'Lavrolcha barglarining oʻrtacha oʻlchamini aniqlash',
    'Исследование транспирации листьев сои при разном уровне увлажнения почвы':
      'Tuproq namligining turli darajalarida soya barglari transpiratsiyasini tadqiq etish',
    'при разном уровне увлажнения почвы': 'tuproq namligining turli darajalarida',
    'Сою выращивают при разной влажности почвы и сравнивают транспирацию: условия задаёт исследователь — эксперимент.':
      'Soya turli tuproq namligida oʻstiriladi va transpiratsiya taqqoslanadi: sharoitni tadqiqotchi belgilaydi — eksperiment.',
    'Смесь веществ, проходя через адсорбент в колонке, разделяется на цветные полосы — хроматография.':
      'Moddalar aralashmasi kolonkada adsorbentdan oʻtib rangli chiziqlarga ajraladi — xromatografiya.',
    'Разделение альбуминов сыворотки крови': 'Qon zardobi albuminlarini ajratish',
    'Выделение 80S рибосом из цитоплазмы животной клетки':
      'Hayvon hujayrasi sitoplazmasidan 80S ribosomalarni ajratib olish',
    'Выделение 80S рибосом': '80S ribosomalarni ajratib olish',
    'Рибосомы выделяют из цитоплазмы ультрацентрифугированием — по массе и плотности.':
      'Ribosomalarni sitoplazmadan ultrasentrifugalash orqali — massa va zichlik boʻyicha ajratib olishadi.',
    'Увеличение концентрации фрагментов вирусной ДНК в пробе':
      'Namuna tarkibidagi virus DNK si fragmentlari konsentratsiyasini oshirish',
    'Определение нуклеотидной последовательности плазмиды кишечной палочки':
      'Ichak tayoqchasi plazmidasining nukleotidlar ketma-ketligini aniqlash',
    'нуклеотидной последовательности': 'nukleotidlar ketma-ketligini',
    'Последовательность нуклеотидов определяют секвенированием.':
      'Nukleotidlar ketma-ketligi sekvenirlash orqali aniqlanadi.',
    'Обнаружение перемещения хлоропластов в клетке элодеи':
      'Elodeya hujayrasida xloroplastlarning siljishini aniqlash',
    'Получение генетически идентичной особи при трансплантации ядра клетки':
      'Hujayra yadrosini transplantatsiya qilishda genetik jihatdan aynan oʻxshash individ olish',
    'генетически идентичной особи': 'genetik jihatdan aynan oʻxshash individ',
    'трансплантации ядра': 'yadro transplantatsiyasi',
    'Ядро соматической клетки пересаживают в яйцеклетку без ядра — получается генетическая копия особи: клонирование.':
      'Somatik hujayra yadrosi yadrosiz tuxum hujayraga koʻchiriladi — individning genetik nusxasi hosil boʻladi: klonlash.',
    'Выделение различных типов хлорофиллов из клеток зеленых водорослей':
      'Yashil suvoʻtlar hujayralaridan turli xildagi xlorofillarni ajratib olish',
    'Изучение распределения атомов ³²P по проводящим тканям гороха':
      'Noʻxatning oʻtkazuvchi toʻqimalari boʻylab ³²P atomlarining taqsimlanishini oʻrganish',
    'атомов ³²P': '³²P atomlarining',
    'Радиоактивный ³²P — метка: по ней видно, куда идёт фосфор, — метод меченых атомов.':
      'Radioaktiv ³²P — nishon: u orqali fosfor qayerga ketayotgani koʻrinadi — nishonlangan atomlar usuli.',
    'Отделение форменных элементов от плазмы крови':
      'Qon plazmasidan shaklli elementlarni ajratish',
    'Обнаружение малярийных плазмодиев в мазке крови человека':
      'Odam qon surtmasida bezgak plazmodiylarini aniqlash',
    'в мазке крови': 'qon surtmasida',
    'Плазмодий видно в мазке крови под микроскопом — микроскопия.':
      'Plazmodiy mikroskop ostida qon surtmasida koʻrinadi — mikroskopiya.',
    'Обучение гориллы языку жестов': 'Gorillani imo-ishora tiliga oʻrgatish',
    'Фиксация особенностей брачного поведения горилл в лесу':
      'Oʻrmonda gorillalarning juftlashish xulq-atvori xususiyatlarini qayd etish',
    'Фиксация особенностей брачного поведения': 'Juftlashish xulq-atvori xususiyatlarini qayd etish',
    'Поведение горилл фиксируют в природе, не вмешиваясь, — наблюдение.':
      'Gorillalar xulq-atvori tabiatda aralashmasdan qayd etiladi — kuzatish.',
    'Разделение фрагментов ДНК в агарозном геле при действии электрического тока':
      'Elektr toki taʼsirida agaroz gelida DNK fragmentlarini ajratish',
    'Получение множества копий генов кишечной палочки':
      'Ichak tayoqchasi genlarining koʻplab nusxalarini olish',
    'множества копий генов': 'genlarning koʻplab nusxalarini',
    'Множество копий гена получают полимеразной цепной реакцией (ПЦР).':
      'Genning koʻplab nusxalari polimeraza zanjir reaksiyasi (PSR) orqali olinadi.',
    'Изучение поведения стаи шимпанзе в дикой природе':
      'Yovvoyi tabiatda shimpanzelar galasining xulq-atvorini oʻrganish',
    'Опровержение Л. Пастером возможности самозарождения микроорганизмов':
      'L. Paster tomonidan mikroorganizmlarning oʻz-oʻzidan paydo boʻlish ehtimolini rad etish',
    'Опровержение Л. Пастером': 'L. Paster tomonidan rad etish',
    'Л. Пастер кипятил бульон в колбах с S-образным горлышком и показал, что микробы сами не возникают, — эксперимент.':
      'L. Paster S-simon boʻyinli kolbalarda bulyonni qaynatgan va mikroblar oʻz-oʻzidan paydo boʻlmasligini koʻrsatgan — eksperiment.',
    'Введение тимидина, содержащего изотоп трития, в состав клетки':
      'Hujayra tarkibiga tritiy izotopini saqlovchi timidini kiritish',
    'Разделение смеси веществ при прохождении через адсорбент':
      'Moddalar aralashmasini adsorbent orqali oʻtkazishda ajratish',
    'через адсорбент': 'adsorbent orqali',
    'Разделение смеси при прохождении через адсорбент — хроматография.':
      'Aralashmani adsorbent orqali oʻtkazishda ajratish — xromatografiya.',
    'Определение скорости фотосинтеза при различной концентрации углекислого газа в теплице':
      'Issiqxonada karbonat angidridning turli konsentratsiyalarida fotosintez tezligini aniqlash',
    'Компьютерная симуляция эволюции при появлении в популяции полезной мутации':
      'Populyatsiyada foydali mutatsiya paydo boʻlganda evolyutsiyaning kompyuter simulyatsiyasi',
    'Компьютерная симуляция': 'Kompyuter simulyatsiyasi',
    'Компьютерная симуляция — разновидность моделирования.':
      'Kompyuter simulyatsiyasi — modellashtirishning bir turi.',
    'Фенологические исследования': 'Fenologik tadqiqotlar',
    'Выработка у крыс условного пищевого рефлекса':
      'Kalamushlarda shartli oziqlanish refleksini hosil qilish',
    'Условный рефлекс у крыс вырабатывают в созданных исследователем условиях — эксперимент.':
      'Kalamushlarda shartli refleks tadqiqotchi yaratgan sharoitda hosil qilinadi — eksperiment.',
    'Разделение молекул ДНК в градиенте плотности хлористого цезия':
      'Seziy xlorid zichlik gradientida DNK molekulalarini ajratish',
    'Разделение молекул белков в электрическом поле в зависимости от молекулярной массы':
      'Molekulyar massasiga qarab oqsil molekulalarini elektr maydonida ajratish',
    'Белки разделяют в электрическом поле по массе — электрофорез.':
      'Oqsillar elektr maydonida massasi boʻyicha ajratiladi — elektroforez.',
    'Прогнозирование экологического кризиса при строительстве водохранилища на реке Енисейского бассейна':
      'Yenisey havzasi daryosida suv ombori qurilishida ekologik inqirozni prognozlash',
    'Наблюдение, оценка и прогноз качества окружающей среды после строительства полигона твердых бытовых отходов':
      'Qattiq maishiy chiqindilar poligoni qurilgandan keyin atrof-muhit sifatini kuzatish, baholash va prognozlash',
    'Наблюдение, оценка и прогноз качества окружающей среды':
      'Atrof-muhit sifatini kuzatish, baholash va prognozlash',
    'Наблюдение, оценка и прогноз состояния среды — экологический мониторинг.':
      'Muhit holatini kuzatish, baholash va prognozlash — ekologik monitoring.',
    'Фиксация поведения собаки при встрече с хозяином':
      'Egasi bilan uchrashganda itning xulq-atvorini qayd etish',
    'Определение частоты дыхания собаки при изменении температуры в помещении':
      'Xonadagi harorat oʻzgarganda itning nafas olish chastotasini aniqlash',
    'при изменении температуры в помещении': 'xonadagi harorat oʻzgarganda',
    'Температуру в помещении меняет исследователь и следит за дыханием собаки — эксперимент.':
      'Xona haroratini tadqiqotchi oʻzgartiradi va itning nafas olishini kuzatadi — eksperiment.',
    'Фаги под электронным микроскопом': 'Elektron mikroskop ostidagi faglar',
    'Рентгенограмма ДНК — картина рассеяния рентгеновских лучей: рентгеноструктурный анализ.':
      'DNK rentgenogrammasi — rentgen nurlarining sochilish manzarasi: rentgenstrukturaviy tahlil.',
    'Скрещивание кур разных пород для получения бройлеров':
      'Broylerlar olish uchun turli zotdagi tovuqlarni chatishtirish',
    'Получение тетраплоидного сорта томата с крупными плодами':
      'Yirik mevali tetraploid pomidor navini olish',
    'тетраплоидного сорта': 'tetraploid navini',
    'Тетраплоидный сорт томата получают, умножая наборы хромосом, — полиплоидизация.':
      'Tetraploid pomidor navi xromosomalar toʻplamini koʻpaytirish orqali olinadi — poliploidizatsiya.',
    'Анализ передачи признака близорукости через поколение в одной семье':
      'Bir oilada avlod osha yaqindan koʻra olmaslik belgisining oʻtishini tahlil qilish',
    'Изучение сходства монозиготных сибсов, разлучённых в раннем возрасте и никогда не встречавшихся после':
      'Erta yoshda ajratilgan va keyin hech qachon uchrashmagan monozigot egizaklarning oʻxshashligini oʻrganish',
    'монозиготных сибсов, разлучённых в раннем возрасте':
      'erta yoshda ajratilgan monozigot egizaklarning',
    'Однояйцевые близнецы, выросшие порознь, показывают роль среды и наследственности — близнецовый метод.':
      'Alohida oʻsgan bir tuxumli egizaklar muhit va irsiyat rolini koʻrsatadi — egizaklar usuli.',
    'Разделение иммуноглобулинов при их взаимодействии с иммобилизованными на адсорбенте антигенами':
      'Adsorbentga immobilizatsiya qilingan antigenlar bilan oʻzaro taʼsirlashuvida immunoglobulinlarni ajratish',
    'Изучение азотистого обмена у растений с помощью легких и тяжелых изотопов азота':
      'Azotning yengil va ogʻir izotoplari yordamida oʻsimliklarda azot almashinuvini oʻrganish',
    'легких и тяжелых изотопов азота': 'azotning yengil va ogʻir izotoplaridan',
    'Лёгкие и тяжёлые изотопы азота — метки: по ним прослеживают обмен азота, — метод меченых атомов.':
      'Azotning yengil va ogʻir izotoplari — nishonlar: ular orqali azot almashinuvi kuzatiladi — nishonlangan atomlar usuli.',
    'Кариотип женщины с одной X-хромосомой': 'Bitta X-xromosomali ayol kariotipi',
    'Разделение структур клетки в центрифуге': 'Sentrifugada hujayra tuzilmalarini ajratish',
    'Структуры клетки разделяются в пробирке на слои по плотности — центрифугирование.':
      'Hujayra tuzilmalari probirkada zichligi boʻyicha qatlamlarga ajraladi — sentrifugalash.',
    'Научное предвидение вероятных состояний экосистем и окружающей среды':
      'Ekotizimlar va atrof-muhitning ehtimoliy holatlarini ilmiy oldindan koʻra bilish',
    'Установление источника кислорода для синтеза глюкозы при фотосинтезе':
      'Fotosintezda glyukoza sintezi uchun kislorod manbaini aniqlash',
    'источника кислорода': 'kislorod manbaini',
    'По изотопу-метке кислорода выясняют, из какого вещества он берётся, — метод меченых атомов; засчитывают и эксперимент.':
      'Kislorodning izotop-nishoni orqali uning qaysi moddadan olinishi aniqlanadi — nishonlangan atomlar usuli; eksperiment ham hisobga olinadi.',
    'Позволяет рассчитать вероятность передачи признака в поколениях':
      'Avlodlarda belgining oʻtish ehtimolini hisoblash imkonini beradi',
    'Применяется для выявления геномных мутаций':
      'Genom mutatsiyalarini aniqlash uchun qoʻllaniladi',
    'геномных мутаций': 'genom mutatsiyalarini',
    'Геномные мутации — изменение числа хромосом; их выявляют цитогенетическим методом по кариотипу.':
      'Genom mutatsiyalari — xromosomalar sonining oʻzgarishi; ular kariotip boʻyicha sitogenetik usulda aniqlanadi.',
    'Хроматография пигментов': 'Pigmentlar xromatografiyasi',
    'Растительные клетки под микроскопом': 'Mikroskop ostidagi oʻsimlik hujayralari',
    'Клетки растительной ткани видны под микроскопом — микроскопия.':
      'Oʻsimlik toʻqimasi hujayralari mikroskop ostida koʻrinadi — mikroskopiya.',
    'Кариограмма': 'Kariogramma',
    'Кариограмма — хромосомы по парам: их число и строение изучает цитогенетический метод.':
      'Kariogramma — juftlangan xromosomalar: ularning soni va tuzilishini sitogenetik usul oʻrganadi.',
    'Изучение нарушений в наборе половых хромосом у больных синдромом Клайнфельтера':
      'Klaynfelter sindromli bemorlarda jinsiy xromosomalar toʻplamidagi buzilishlarni oʻrganish',
    'Изучение аутосомно-рецессивного характера наследования фенилкетонурии':
      'Fenilketonuriyaning autosoma-retsessiv irsiylanish xususiyatini oʻrganish',
    'характера наследования': 'irsiylanish xususiyatini',
    'Тип наследования фенилкетонурии устанавливают по родословной — генеалогический метод.':
      'Fenilketonuriyaning irsiylanish turi shajara boʻyicha aniqlanadi — genealogik usul.',
    'Определение концентрации глюкозы в венозной крови человека':
      'Odam venoz qonida glyukoza konsentratsiyasini aniqlash',
    'Изучение хромосомного набора плодовой мушки дрозофилы':
      'Meva pashshasi drozofilaning xromosoma toʻplamini oʻrganish',
    'Хромосомный набор дрозофилы изучают цитогенетическим методом.':
      'Drozofilaning xromosoma toʻplami sitogenetik usul bilan oʻrganiladi.',
    'Разделение смеси пигментов с помощью адсорбента':
      'Adsorbent yordamida pigmentlar aralashmasini ajratish',
    'Отделение форменных элементов крови от плазмы':
      'Qonning shaklli elementlarini plazmadan ajratish',
    'форменных элементов крови от плазмы': 'qonning shaklli elementlarini plazmadan',
    'Форменные элементы тяжелее плазмы и оседают в центрифуге — центрифугирование.':
      'Shaklli elementlar plazmadan ogʻirroq va sentrifugada choʻkadi — sentrifugalash.',
    'Получение рекомбинантных вакцин': 'Rekombinant vaksinalar olish',
    'Получение гибридных клеток путем переноса органоидов':
      'Organoidlarni koʻchirish yoʻli bilan gibrid hujayralar olish',
    'гибридных клеток': 'gibrid hujayralar',
    'переноса органоидов': 'organoidlarni koʻchirish',
    'Гибридные клетки, перенос ядер и органоидов — клеточная инженерия.':
      'Gibrid hujayralar, yadro va organoidlarni koʻchirish — hujayra muhandisligi.',
    'Скрещивание организмов разных сортов растений':
      'Turli oʻsimlik navlariga mansub organizmlarni chatishtirish',
    'Получение сорта растения с тройным набором хромосом в соматических клетках':
      'Somatik hujayralarida uch karra xromosoma toʻplamiga ega oʻsimlik navini olish',
    'с тройным набором хромосом': 'uch karra xromosoma toʻplamiga ega',
    'Сорт с тройным набором хромосом — результат полиплоидизации.':
      'Uch karra xromosoma toʻplamiga ega nav — poliploidizatsiya natijasi.',
    'Фиксация этапов развития проростка фасоли':
      'Loviya niholining rivojlanish bosqichlarini qayd etish',
    'Изучение влияния низкой и высокой температуры на рост проростка фасоли':
      'Past va yuqori haroratning loviya niholi oʻsishiga taʼsirini oʻrganish',
    'низкой и высокой температуры': 'past va yuqori haroratning',
    'Проростки выращивают при разной температуре и сравнивают — эксперимент.':
      'Nihollar turli haroratda oʻstiriladi va taqqoslanadi — eksperiment.',
    'Разделение фрагментов ДНК в агарозном геле под действием электрического тока':
      'Elektr toki taʼsirida agaroz gelida DNK fragmentlarini ajratish',
    'Изучение распределения тяжелого изотопа йода по органам лабораторного животного':
      'Laboratoriya hayvonining organlari boʻylab ogʻir yod izotopining taqsimlanishini oʻrganish',
    'тяжелого изотопа йода': 'ogʻir yod izotopining',
    'Тяжёлый изотоп йода — метка: по нему видно, в какие органы попадает йод, — метод меченых атомов.':
      'Ogʻir yod izotopi — nishon: u orqali yod qaysi organlarga tushishi koʻrinadi — nishonlangan atomlar usuli.',
    'Изучение реакций фотосинтеза с применением тяжелого изотопа углерода':
      'Ogʻir uglerod izotopini qoʻllagan holda fotosintez reaksiyalarini oʻrganish',
    'Определение последовательности митохондриальной ДНК неандертальца':
      'Neandertalning mitoxondrial DNK ketma-ketligini aniqlash',
    'последовательности митохондриальной ДНК': 'mitoxondrial DNK ketma-ketligini',
    'Последовательность ДНК неандертальца прочитали секвенированием.':
      'Neandertal DNK ketma-ketligi sekvenirlash orqali oʻqilgan.',
    'Распределение организмов на группы в зависимости от таксономического положения':
      'Taksonomik oʻrniga qarab organizmlarni guruhlarga taqsimlash',
    'Изучение сезонных изменений в поведении сурков':
      'Sugʻurlarning xulq-atvoridagi mavsumiy oʻzgarishlarni oʻrganish',
    'сезонных изменений в поведении': 'xulq-atvoridagi mavsumiy oʻzgarishlarni',
    'Сезонное поведение сурков изучают в природе, не вмешиваясь, — наблюдение.':
      'Sugʻurlarning mavsumiy xulq-atvorini tabiatda aralashmasdan oʻrganishadi — kuzatish.',
    'Изучение влияния факторов среды на фенотипические признаки':
      'Muhit omillarining fenotipik belgilarga taʼsirini oʻrganish',
    'Изучение наследования ахондроплазии в ряду поколений одной семьи':
      'Bir oilaning avlodlari davomida axondroplaziyaning irsiylanishini oʻrganish',
    'в ряду поколений одной семьи': 'bir oilaning avlodlari davomida',
    'Наследование ахондроплазии в ряду поколений одной семьи прослеживают по родословной — генеалогический метод.':
      'Bir oilaning avlodlari davomida axondroplaziya irsiylanishi shajara boʻyicha kuzatiladi — genealogik usul.',
    'Наблюдение за движением хлоропластов в клетках элодеи':
      'Elodeya hujayralarida xloroplastlar harakatini kuzatish',
    'Выделение фотосинтетических пигментов из листа герани':
      'Geran bargidan fotosintetik pigmentlarni ajratib olish',
    'фотосинтетических пигментов': 'fotosintetik pigmentlarni',
    'Пигменты листа разделяют хроматографией.':
      'Barg pigmentlari xromatografiya bilan ajratiladi.',
    'Изучение жизни прудовой лягушки в естественной среде обитания':
      'Hovuz baqasining tabiiy yashash muhitidagi hayotini oʻrganish',
    'Изучение действия температуры и освещённости на рост и развитие личинок травяной лягушки':
      'Harorat va yoritilganlikning oʻt baqasi lichinkalari oʻsishi hamda rivojlanishiga taʼsirini oʻrganish',
    'действия температуры и освещённости': 'harorat va yoritilganlik taʼsirini',
    'Температуру и освещённость задаёт исследователь и смотрит, что изменится, — это эксперимент. Наблюдение — без вмешательства, в природе.':
      'Harorat va yoritilganlikni tadqiqotchi belgilaydi va nima oʻzgarishini kuzatadi — bu eksperiment. Kuzatish — aralashmasdan, tabiatda.',
    'Определение нуклеотидной последовательности фрагмента ДНК':
      'DNK fragmentining nukleotidlar ketma-ketligini aniqlash',
    'Использование радиоактивных изотопов для изучения физиологических процессов':
      'Fiziologik jarayonlarni oʻrganish uchun radioaktiv izotoplardan foydalanish',
    'радиоактивных изотопов': 'radioaktiv izotoplardan',
    'Радиоактивный изотоп служит меткой: по нему прослеживают путь вещества в организме. Это метод меченых атомов (авторадиография).':
      'Radioaktiv izotop nishon vazifasini bajaradi: u orqali organizmdagi modda yoʻli kuzatiladi. Bu nishonlangan atomlar usuli (avtoradiografiya).',
    'Наблюдение движения хлоропластов в клетках листа элодеи':
      'Elodeya bargi hujayralarida xloroplastlar harakatini kuzatish',
    'Анализ допинг-пробы спортсмена': 'Sportchining doping-sinamasini tahlil qilish',
    'допинг-пробы': 'doping-sinamasini',
    'Допинг-пробу проверяют на содержание веществ — биохимический метод.':
      'Doping-sinama moddalar tarkibiga tekshiriladi — biokimyoviy usul.',
    'Анализ состава крови и мочи больного порфирией, вызванной нарушением биосинтеза гема':
      'Gem biosintezi buzilishidan kelib chiqqan porfiriya bilan kasallangan bemor qon va siydik tarkibini tahlil qilish',
    'Изучение наследования порфирии (“синдрома вампира”) в ряду поколений потомков английского короля Георга III':
      'Angliya qiroli Georg III avlodlari qatorida porfiriya (“vampir sindromi”) irsiylanishini oʻrganish',
    'в ряду поколений потомков': 'avlodlar qatorida',
    'Наследование порфирии у потомков Георга III прослеживают по родословной — генеалогический метод.':
      'Georg III avlodlarida porfiriya irsiylanishi shajara boʻyicha kuzatiladi — genealogik usul.',
    'Хромосомы человека и шимпанзе': 'Odam va shimpanze xromosomalari',
    'Крылья насекомого и птицы': 'Hasharot va qush qanotlari',
    'Сравнивают строение крыльев насекомого и птицы — сравнительно-анатомический метод.':
      'Hasharot va qush qanotlarining tuzilishi taqqoslanadi — qiyosiy-anatomik usul.',
    'Полиплоидная клубника': 'Poliploid qulupnay',
    'Моногибридное скрещивание': 'Monogibrid chatishtirish',
    'Скрещивают особи с разными признаками и анализируют потомство — гибридологический метод.':
      'Turli belgilarga ega individlar chatishtiriladi va avlod tahlil qilinadi — gibridologik usul.',
    'Зародыши позвоночных': 'Umurtqalilarning murtaklari',
    'Сравнивают зародыши разных позвоночных: на ранних стадиях они похожи — эмбриологический метод.':
      'Turli umurtqalilarning murtaklari taqqoslanadi: dastlabki bosqichlarda ular oʻxshash — embriologik usul.',
    'Передние конечности млекопитающих': 'Sutemizuvchilarning oldingi oyoqlari',
    'Филогенетический ряд лошади': 'Otning filogenetik qatori',
    'Ряд ископаемых предков лошади — палеонтологический метод.':
      'Otning qazilma ajdodlari qatori — paleontologik usul.',
    'Схема моногибридного скрещивания': 'Monogibrid chatishtirish sxemasi',
    'Родословная с больными и здоровыми членами семьи в поколениях — генеалогический метод.':
      'Avlodlarda kasal va sogʻlom oila aʼzolari koʻrsatilgan shajara — genealogik usul.',
    'Митохондрия под электронным микроскопом': 'Elektron mikroskop ostidagi mitoxondriya',
    'Митохондрия на снимке электронного микроскопа — микроскопия.':
      'Elektron mikroskop tasviridagi mitoxondriya — mikroskopiya.',
    'Электрофорез в геле': 'Gelda elektroforez',
    'Молекулы разделяются в геле в электрическом поле — электрофорез.':
      'Molekulalar gelda elektr maydonida ajraladi — elektroforez.',
    'Изучение наследования признаков в родословной породистых лошадей':
      'Zotdor otlar shajarasida belgilarning irsiylanishini oʻrganish',
    'Анализ частоты встречаемости аллелей и генотипов в человеческих популяциях':
      'Odam populyatsiyalarida allellar va genotiplar uchrash chastotasini tahlil qilish',
    'частоты встречаемости аллелей и генотипов': 'allellar va genotiplar uchrash chastotasini',
    'Частоты аллелей и генотипов в популяциях изучает популяционно-статистический метод.':
      'Populyatsiyalarda allellar va genotiplar chastotasini populyatsion-statistik usul oʻrganadi.',
    'Разрезание цепи ДНК ферментами бактериального происхождения':
      'Bakterial kelib chiqishga ega fermentlar yordamida DNK zanjirini kesish',
    'Определение последовательности нуклеотидов ДНК': 'DNK nukleotidlari ketma-ketligini aniqlash',
    'последовательности нуклеотидов': 'nukleotidlar ketma-ketligini',
    'Порядок нуклеотидов в ДНК определяют секвенированием. Рестрикция только режет ДНК на фрагменты.':
      'DNK dagi nukleotidlar tartibi sekvenirlash orqali aniqlanadi. Restriksiya faqat DNK ni fragmentlarga kesadi.',
    'Скрещивание родственных организмов для получения желаемого признака в потомстве':
      'Avlodda kerakli belgini olish uchun qarindosh organizmlarni chatishtirish',
    'Определение вероятности распространения серповидно-клеточной анемии в популяции жителей Африки':
      'Afrika aholisi populyatsiyasida oʻroqsimon hujayrali anemiyaning tarqalish ehtimolini aniqlash',
    'вероятности распространения': 'tarqalish ehtimolini',
    'Вероятность распространения признака в популяции рассчитывают популяционно-статистическим методом.':
      'Populyatsiyada belgining tarqalish ehtimoli populyatsion-statistik usul bilan hisoblanadi.',

    // Missing minor strings from DOM/JS audit
    'Обмен веществ и энергии': 'Moddalar va energiya almashinuvi',
    'Клеточный': 'Hujayra darajasi',
    'Органоидный': 'Organoid darajasi',
    'Общие признаки биологических систем': 'Biologik tizimlarning umumiy belgilari',
    'Растяжение растительной клетки': 'Oʻsimlik hujayrasining choʻzilishi',
    'филогенетика, палеонтология, палеозоология, зоология позвоночных, теория эволюции, эволюция, эволюционное учение, эволюционная биология':
      'filogenetika, paleontologiya, paleozoologiya, umurtqalilar zoologiyasi, evolyutsiya nazariyasi, evolyutsiya, evolyutsion taʼlimot, evolyutsion biologiya',
    'Условия сохранения здоровья человека': 'Odam salomatligini saqlash shartlari',
    'Скрещивание представителей чистых линий': 'Sof liniya vakillarini chatishtirish',
    'Скрещивание чистых линий для выявления доминантного признака — гибридологический метод.':
      'Dominant belgini aniqlash uchun sof liniyalarni chatishtirish — gibridologik usul.'
  };

  function trList(str, sep) {
    return String(str || '')
      .split(sep)
      .map(function (part) {
        var s = part.trim();
        return s ? tr(s) : '';
      })
      .filter(Boolean)
      .join(sep === '; ' ? '; ' : ', ');
  }

  var REGEX = [
    [/^Задание ФИПИ(?::\s*(.*))?$/, function (_, w) {
      return w ? 'FIPI topshirigʻi: ' + tr(w) : 'FIPI topshirigʻi';
    }],
    [/^ФИПИ(.*)$/, 'FIPI$1'],
    [/^<div class="tbl"><div class="tcap">Таблица <b>«([^<]+)»<\/b><\/div>(.*)$/, function (_, cap, rest) {
      return '<div class="tbl"><div class="tcap"><b>«' + tr(cap) + '»</b> jadvali</div>' + rest;
    }],
    [/^Таблица\s+<b>«([^<]+)»<\/b>$/, function (_, cap) {
      return '<b>«' + tr(cap) + '»</b> jadvali';
    }],
    [/^<div class="alt">Засчитают и «([^»]+)»,\s*основной ответ\s*—\s*<b>«([^»]+)»<\/b>\.<\/div>$/, function (_, alt, main) {
      return '<div class="alt">«' + tr(alt) + '» ham hisobga olinadi, asosiy javob — <b>«' + tr(main) + '»</b>.</div>';
    }],
    [/^<div class="also caps">Рисунки:\s*<b>([^<]+)<\/b><\/div>$/, function (_, list) {
      return '<div class="also caps">Rasmlar: <b>' + trList(list, '; ') + '</b></div>';
    }],
    [/^<div class="also">Засчитывают также:\s*<b>([^<]+)<\/b><\/div>$/, function (_, list) {
      return '<div class="also">Shuningdek hisobga olinadi: <b>' + trList(list, ',') + '</b></div>';
    }],
    [/^(\d+)\s*<small>из\s*(\d+)\s*пример[а-я]*\s*верно<\/small>$/, '$1 <small>/ $2 misol toʻgʻri</small>'],
    [/^([^:]+):\s*(\d+)\s+из\s+(\d+)$/, function (_, topic, ok, all) {
      return tr(topic) + ': ' + ok + ' / ' + all;
    }],
    [/^—\s*верно\s*(\d+),\s*ошибок\s*(\d+)$/, ' — toʻgʻri $1, xato $2'],
    [/^·\s*(\d+)\s+пример[а-я]*(?:\s*·\s*верно\s*(\d+),\s*встречалось\s*(\d+))?$/, function (_, tot, good, seen) {
      if (good !== undefined && seen !== undefined) {
        return '· ' + tot + ' ta misol · toʻgʻri ' + good + ', uchradi ' + seen;
      }
      return '· ' + tot + ' ta misol';
    }],
    [/^Верно без ошибок:\s*(\d+)\s*·\s*были ошибки:\s*(\d+)\s*·\s*не встречались:\s*(\d+)$/,
      'Xatosiz toʻgʻri: $1 · xatolar boʻlgan: $2 · uchramagan: $3']
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
