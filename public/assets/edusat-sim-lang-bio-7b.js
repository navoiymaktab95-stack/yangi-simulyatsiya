/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 7B
   Covers: data-analysis (50 EGE Task 2 graphs, diagrams & tables + UI).
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  var DICT = {
    // ── DOM, Attributes, Controls & Dynamic UI ──────────────────────────────
    'Задания — из банка заданий NeoFamily ·': 'Topshiriqlar — EduSAT Academy topshiriqlar bankidan ·',
    'Задания — из банка заданий EduSAT Academy ·': 'Topshiriqlar — EduSAT Academy topshiriqlar bankidan ·',
    'Значок: график и отметка': 'Belgisi: grafik va belgi',
    'Набор заданий': 'Topshiriqlar toʻplami',
    'Следует ли утверждение из данных': 'Mulohaza maʼlumotlardan kelib chiqadimi',
    '1: следует из данных': '1: maʼlumotlardan kelib chiqadi',
    '2: не следует из данных': '2: maʼlumotlardan kelib chiqmaydi',
    'Ответ задания: две цифры': 'Topshiriq javobi: ikkita raqam',
    'Следует из данных': 'Maʼlumotlardan kelib chiqadi',
    'Противоречит данным': 'Maʼlumotlarga zid',
    'противоречит': 'zid',
    'Нет в данных': 'Maʼlumotlarda yoʻq',
    'нет в данных': 'maʼlumotlarda yoʻq',
    'Верно, но не из данных': 'Toʻgʻri, lekin maʼlumotlardan kelib chiqmaydi',
    'верно, но не из данных': 'toʻgʻri, lekin maʼlumotlardan kelib chiqmaydi',
    'в наборе: ': 'toʻplamda: ',
    'заданий': 'ta topshiriq',
    'Таблица: ': 'Jadval: ',
    'Диаграмма: ': 'Diagramma: ',
    'График: ': 'Grafik: ',
    '<span class="cap">Утверждения</span>': '<span class="cap">Mulohazalar</span>',
    'Графики и диаграммы': 'Grafiklar va diagrammalar',
    'Таблицы': 'Jadvallar',
    'Следующее задание →': 'Keyingi topshiriq →',
    'Повторить ошибки ↻': 'Xatolarni takrorlash ↻',
    'Новый раунд ↻': 'Yangi bosqich ↻',
    'Без единой ошибки. Новый раунд подберёт задания, которые встречались реже.':
      'Birorta ham xatosiz. Yangi bosqich kamroq uchragan topshiriqlarni tanlab beradi.',
    'Главная ловушка — «верно, но не из данных»: выбираем только то, что видно в самих данных. ':
      'Asosiy tuzoq — «toʻgʻri, lekin maʼlumotlardan kelib chiqmaydi»: faqat maʼlumotlarning oʻzida koʻrinib turganini tanlaymiz. ',
    'Задания с ошибками — ниже; «Повторить ошибки» — ещё раз только они.':
      'Xato qilingan topshiriqlar quyida; «Xatolarni takrorlash» — yana faqat oʻshalarni ishlash.',
    'Нажмите на задание, чтобы решить его. Прогресс сохраняется в этом браузере.':
      'Uni yechish uchun topshiriqqa bosing. Jarayon ushbu brauzerda saqlanadi.',
    'Сбросить сохранённую статистику по всем заданиям?':
      'Barcha topshiriqlar boʻyicha saqlangan statistikani tiklaysizmi?',

    // ── Chart 1: Photosynthesis & Respiration ───────────────────────────────
    'Фотосинтез и дыхание': 'Fotosintez va nafas olish',
    'Влияние температуры воздуха на интенсивность дыхания и фотосинтеза':
      'Havo haroratining nafas olish va fotosintez jadalligiga taʼsiri',
    'Температура, °С': 'Harorat, °C',
    'Интенсивность процессов': 'Jarayonlar jadalligi',
    'Оптимальная температура воздуха для дыхания растения составляет +30 °С.':
      'Oʻsimlikning nafas olishi uchun maqbul havo harorati +30 °C ni tashkil etadi.',
    'Пик дыхания (пунктир) — около 53 °С, а при 30 °С дыхание ещё слабое.':
      'Nafas olish choʻqqisi (punktir) — 53 °C atrofida, 30 °C da esa nafas olish hali kuchsiz.',
    '≈ 53 °С': '≈ 53 °C',
    'Максимальная температура, при которой будет происходить увеличение массы растения, составляет +60 °С.':
      'Oʻsimlik massasining ortishi sodir boʻladigan eng yuqori harorat +60 °C ni tashkil etadi.',
    'Массу растения не измеряли: на графике только интенсивность фотосинтеза и дыхания.':
      'Oʻsimlik massasi oʻlchanmagan: grafikda faqat fotosintez va nafas olish jadalligi koʻrsatilgan.',
    'Наибольшая интенсивность фотосинтеза наблюдается при более низких температурах, чем максимальная интенсивность дыхания.':
      'Fotosintezning eng yuqori jadalligi nafas olishning maksimal jadalligiga qaraganda pastroq haroratlarda kuzatiladi.',
    'Пик фотосинтеза — около 28 °С, пик дыхания — около 53 °С.':
      'Fotosintez choʻqqisi — 28 °C atrofida, nafas olish choʻqqisi — 53 °C atrofida.',
    '≈ 28 °С': '≈ 28 °C',
    'Процесс дыхания прекращается при температуре ниже 0 °С.':
      'Nafas olish jarayoni 0 °C dan past haroratda toʻxtaydi.',
    'Пунктир дыхания начинается у −2 °С, чуть ниже нуля: при более низкой температуре дыхания нет.':
      'Nafas olish punktiri −2 °C da, noldan biroz pastda boshlanadi: undan past haroratda nafas olish yoʻq.',
    '−2 °С': '−2 °C',
    'Температура +48 °С оптимальна для каждого из процессов.':
      '+48 °C harorat har bir jarayon uchun maqbul.',
    'При 48 °С фотосинтез уже резко падает, а дыхание ещё не дошло до максимума.':
      '48 °C da fotosintez allaqachon keskin pasaymoqda, nafas olish esa hali maksimumga yetmagan.',

    // ── Chart 2: Enzymes & pH ───────────────────────────────────────────────
    'Ферменты и pH': 'Fermentlar va pH',
    'Активность ферментов при разных значениях pH среды':
      'Muhit pH ning turli qiymatlarida fermentlar faolligi',
    'Активность фермента, %': 'Ferment faolligi, %',
    'солодовая амилаза': 'solod amilazasi',
    'амилаза': 'amilaza',
    'Слабокислая среда оптимальная для всех исследуемых ферментов.':
      'Kuchsiz kislotali muhit tadqiq etilayotgan barcha fermentlar uchun maqbul.',
    'Оптимумы разные: у пепсина pH ≈ 2, у амилазы ≈ 5, у трипсина ≈ 8 — общего нет.':
      'Optimumlar har xil: pepsinda pH ≈ 2, amilazada ≈ 5, tripsinda ≈ 8 — umumiy optimum yoʻq.',
    'При повышении рН среды до 14 произойдёт денатурация всех ферментов.':
      'Muhit pH i 14 gacha oshirilganda barcha fermentlar denaturatsiyaga uchraydi.',
    'График кончается около pH 11: что будет при pH 14, по нему не узнать, а денатурацию не изучали.':
      'Grafik pH 11 atrofida tugaydi: pH 14 da nima boʻlishini undan bilib boʻlmaydi, denaturatsiya esa oʻrganilmagan.',
    'Наибольшая активность трипсина наблюдается в слабощелочной среде.':
      'Tripsinning eng yuqori faolligi kuchsiz ishqoriy muhitda kuzatiladi.',
    'Пик трипсина — при pH ≈ 8, это слабощелочная среда.':
      'Tripsin choʻqqisi — pH ≈ 8 da, bu kuchsiz ishqoriy muhit.',
    'Амилаза активна при близких к нейтральным значениям рН.':
      'Amilaza neytralga yaqin pH qiymatlarida faol.',
    'При pH 6–7 активность амилазы — примерно 35–65 %: фермент работает.':
      'pH 6–7 da amilaza faolligi — taxminan 35–65 %: ferment ishlaydi.',
    'Пепсин входит в состав желудочного сока.': 'Pepsin meʼda shirasi tarkibiga kiradi.',
    'Это правда, но график показывает только, как активность зависит от pH. Где фермент работает в организме, на нём нет.':
      'Bu toʻgʻri, lekin grafik faqat faollikning pH ga bogʻliqligini koʻrsatadi. Ferment organizmda qayerda ishlashi unda yoʻq.',

    // ── Chart 3: Malaria Fever ──────────────────────────────────────────────
    'Температура при малярии': 'Bezgakda tana harorati',
    'Температура тела больного малярией в течение болезни':
      'Kasallik davomida bezgak bilan ogʻrigan bemorning tana harorati',
    'Продолжительность болезни, сутки': 'Kasallik davomiyligi, sutka',
    'Температура тела, °С': 'Tana harorati, °C',
    'Для данной формы малярии характерен 48-часовой цикл наступления приступов.':
      'Bezgakning ushbu shakli uchun xurujlarning 48 soatlik boshlanish sikli xos.',
    'Пики температуры — на 1, 3, 5, 7 и 9-е сутки: приступ раз в двое суток, то есть каждые 48 часов.':
      'Harorat choʻqqilari — 1-, 3-, 5-, 7- va 9-sutkalarda: ikki sutkada bir marta xuruj, yaʼni har 48 soatda.',
    'Малярия широко распространена в экваториальной и субэкваториальной зонах.':
      'Bezgak ekvatorial va subekvatorial mintaqalarda keng tarqalgan.',
    'Это правда, но на графике — температура одного больного по дням. Где распространена малярия, он не показывает.':
      'Bu toʻgʻri, lekin grafikda — bitta bemorning kunlar boʻyicha harorati. Bezgak qayerda tarqalganini u koʻrsatmaydi.',
    'Человек — промежуточный хозяин малярийного плазмодия.':
      'Odam — bezgak plazmodiysining oraliq xoʻjayini.',
    'Верно (основной хозяин — комар), но о жизненном цикле плазмодия график ничего не говорит.':
      'Toʻgʻri (asosiy xoʻjayin — chivin), lekin plazmodiyning hayotiy sikli haqida grafik hech narsa demaydi.',
    'По мере развития болезни наблюдается тенденция к нарастанию лихорадки.':
      'Kasallik rivojlanishi bilan isitmaning kuchayish tendensiyasi kuzatiladi.',
    'Пики в целом всё выше: около 40 °С в начале болезни и почти 42 °С на 9-е сутки.':
      'Choʻqqilar umuman tobora balandroq: kasallik boshida 40 °C atrofida va 9-sutkada deyarli 42 °C.',
    'Состояния лихорадки наступают при выходе плазмодиев из эритроцитов.':
      'Isitma holatlari plazmodiylarning eritrotsitlardan chiqishida boshlanadi.',
    'Так и есть, но на графике только температура тела — ни плазмодиев, ни эритроцитов на нём нет.':
      'Haqiqatan ham shunday, lekin grafikda faqat tana harorati bor — unda na plazmodiylar, na eritrotsitlar koʻrsatilgan.',

    // ── Chart 4: Larva Growth ───────────────────────────────────────────────
    'Рост личинки': 'Lichinkaning oʻsishi',
    'Длина тела личинки насекомого в зависимости от времени':
      'Hasharot lichinkasi tana uzunligining vaqtga bogʻliqligi',
    'Время, дни': 'Vaqt, kunlar',
    'Длина тела, см': 'Tana uzunligi, sm',
    'стадии личинки': 'lichinka bosqichlari',
    'Насекомые живут 46 дней.': 'Hasharotlar 46 kun yashaydi.',
    '46 дней — просто конец графика. Сколько живёт взрослое насекомое дальше, не показано.':
      '46 kun — shunchaki grafikning oxiri. Voyaga yetgan hasharot keyin qancha yashashi koʻrsatilmagan.',
    'Рост личинки происходит скачкообразно.': 'Lichinkaning oʻsishi sakrashsimon tarzda kechadi.',
    'Длина подолгу не меняется, а потом за день-два резко растёт — график идёт ступеньками.':
      'Uzunlik uzoq vaqt oʻzgarmaydi, keyin esa bir-ikki kunda keskin oʻsadi — grafik zinapoya shaklida boradi.',
    'У личинки в процессе роста происходят внутренние изменения в строении.':
      'Oʻsish jarayonida lichinkaning tuzilishida ichki oʻzgarishlar yuz beradi.',
    'Внутреннее строение не изучали: на графике только длина тела.':
      'Ichki tuzilish oʻrganilmagan: grafikda faqat tana uzunligi bor.',
    'Длина тела личинки на большинстве стадий развития увеличивается в интервале 0,4–0,6 см.':
      'Koʻpgina rivojlanish bosqichlarida lichinka tana uzunligi 0,4–0,6 sm oraligʻida ortadi.',
    'Скачки длины: 1,35 → 1,8 → 2,3 → 2,85 → 3,35 см — каждый около 0,5 см.':
      'Uzunlik sakrashlari: 1,35 → 1,8 → 2,3 → 2,85 → 3,35 sm — har biri taxminan 0,5 sm.',
    'Рост личинки сопровождается линькой.': 'Lichinkaning oʻsishi tullash bilan kechadi.',
    'Верно: скачки роста связаны с линьками. Но на графике видна только длина тела — линек на нём нет.':
      'Toʻgʻri: oʻsish sakrashlari tullashlar bilan bogʻliq. Lekin grafikda faqat tana uzunligi koʻrinadi — unda tullashlar yoʻq.',

    // ── Chart 5: Fetal vs Maternal Hemoglobin ───────────────────────────────
    'Гемоглобин плода и матери': 'Homila va ona gemoglobini',
    'Насыщение гемоглобина кислородом у плода и матери':
      'Homila va onada gemoglobinning kislorod bilan toʻyinishi',
    'Давление кислорода, мм рт. ст.': 'Kislorod bosimi, mm sim. ust.',
    'Насыщение гемоглобина O₂, %': 'Gemoglobinning O₂ bilan toʻyinishi, %',
    'Насыщенность гемоглобина кислородом у плода выше благодаря наличию фетального гемоглобина.':
      'Homilada gemoglobinning kislorod bilan toʻyinganligi fetal gemoglobin mavjudligi tufayli yuqoriroq.',
    'Причина и правда в фетальном гемоглобине, но график показывает только, что насыщение у плода выше, — почему, не сказано.':
      'Sabab chindan ham fetal gemoglobinda, lekin grafik faqat homilada toʻyinish yuqori ekanligini koʻrsatadi — nima uchunligi aytilmagan.',
    'При достижении давления кислорода, равного 100 мм рт. ст., эритроциты лопаются.':
      'Kislorod bosimi 100 mm sim. ust. ga yetganda eritrotsitlar yoriladi.',
    'Кривые кончаются раньше 100 мм рт. ст., а эритроциты не наблюдали.':
      'Egri chiziqlar 100 mm sim. ust. dan oldin tugaydi, eritrotsitlar esa kuzatilmagan.',
    'Насыщенность гемоглобина кислородом до 80 % у плода достигается при меньшем в полтора раза давлении кислорода, чем у матери.':
      'Homilada gemoglobinning kislorod bilan 80 % gacha toʻyinishiga onanikiga qaraganda bir yarim baravar kam kislorod bosimida erishiladi.',
    '80 % у плода — при 40 мм рт. ст., у матери — при 60: давление в полтора раза меньше.':
      'Homilada 80 % — 40 mm sim. ust. da, onada — 60 da: bosim bir yarim baravar kam.',
    'При увеличении давления кислорода в два раза насыщенность гемоглобина матери кислородом всегда увеличивается в три раза.':
      'Kislorod bosimi ikki baravar oshganda ona gemoglobinining kislorod bilan toʻyinganligi doimo uch baravar ortadi.',
    'С 40 до 80 мм рт. ст. насыщение у матери растёт примерно с 55 до 95 % — даже не вдвое.':
      '40 dan 80 mm sim. ust. gacha onada toʻyinish taxminan 55 dan 95 % gacha oʻsadi — hatto ikki baravar ham emas.',
    'При давлении кислорода, равном 80 мм рт. ст., у матери насыщенность гемоглобина кислородом превышает 90 %.':
      'Kislorod bosimi 80 mm sim. ust. ga teng boʻlganda onada gemoglobinning kislorod bilan toʻyinganligi 90 % dan oshadi.',
    'При 80 мм рт. ст. насыщение у матери — около 95 %.':
      '80 mm sim. ust. da onada toʻyinish — taxminan 95 %.',

    // ── Chart 6: Forgetting Curve ───────────────────────────────────────────
    'Кривая забывания': 'Unutish egri chizigʻi',
    'Кривая забывания по Эббингаузу': 'Ebbingauz boʻyicha unutish egri chizigʻi',
    'Участники заучивали незнакомые слова или текст, а Эббингауз измерял, сколько материала сохраняется в памяти со временем.':
      'Ishtirokchilar notanish soʻzlar yoki matnni yodlashgan, Ebbingauz esa vaqt oʻtishi bilan xotirada qancha material saqlanib qolishini oʻlchagan.',
    '20 минут': '20 daqiqa',
    '1 час': '1 soat',
    '1 день': '1 kun',
    '2 дня': '2 kun',
    '3 дня': '3 kun',
    '1 месяц': '1 oy',
    'Время после заучивания': 'Yodlashdan keyingi vaqt',
    'Сохранение материала, %': 'Materialning saqlanishi, %',
    'Через 20 минут после заучивания испытуемые помнят лишь 60 % информации.':
      'Yodlashdan 20 daqiqa oʻtgach, sinaluvchilar maʼlumotning atigi 60 % ini eslab qoladilar.',
    'Точка «20 минут» — на 60 %.': '«20 daqiqa» nuqtasi — 60 % da.',
    'Чем старше испытуемый, тем быстрее происходит забывание.':
      'Sinaluvchi qanchalik katta boʻlsa, unutish shunchalik tez kechadi.',
    'Возраст испытуемых не указан и не сравнивался.':
      'Sinaluvchilarning yoshi koʻrsatilmagan va taqqoslanmagan.',
    'Через месяц в памяти сохраняется пятая часть заученного текста.':
      'Bir oydan keyin xotirada yodlangan matnning beshdan bir qismi saqlanadi.',
    'Через месяц сохраняется около 20 % — это пятая часть.':
      'Bir oydan keyin taxminan 20 % saqlanadi — bu beshdan bir qism.',
    'В течение одного дня забывается 90 % заученного материала.':
      'Bir kun davomida yodlangan materialning 90 % i unutiladi.',
    'Через день в памяти около 33 %: забыто примерно две трети, а не 90 %.':
      'Bir kundan keyin xotirada taxminan 33 %: taxminan uchdan ikki qismi unutilgan, 90 % emas.',
    'Повторение способствует лучшему запоминанию.':
      'Takrorlash yaxshiroq eslab qolishga yordam beradi.',
    'Верно, но повторений в опыте не было: график показывает только забывание.':
      'Toʻgʻri, lekin tajribada takrorlashlar boʻlmagan: grafik faqat unutishni koʻrsatadi.',

    // ── Chart 7: Measles Antibodies ─────────────────────────────────────────
    'Антитела при кори': 'Qizamiqda antitanalar',
    'Выработка антител против возбудителя кори':
      'Qizamiq qoʻzgʻatuvchisiga qarshi antitanalarning ishlab chiqarilishi',
    'Недели после появления сыпи': 'Toshma paydo boʻlganidan keyingi haftalar',
    'Относительный уровень антител': 'Antitanalarning nisbiy darajasi',
    'сыпь': 'toshma',
    'Выработка антител против кори начинается через неделю после появления симптомов болезни.':
      'Qizamiqqa qarshi antitanalar ishlab chiqarilishi kasallik alomatlari paydo boʻlganidan bir hafta oʻtgach boshlanadi.',
    'Обе кривые начинают расти сразу с появлением сыпи — на нулевой неделе.':
      'Ikkala egri chiziq ham toshma paydo boʻlishi bilanoq — nol-haftadan boshlab oʻsa boshlaydi.',
    'Наибольшая концентрация IgM отмечается через пять недель после появления сыпи.':
      'IgM ning eng yuqori konsentratsiyasi toshma paydo boʻlganidan besh hafta oʻtgach qayd etiladi.',
    'Пик IgM — около 2-й недели. Через пять недель максимален IgG.':
      'IgM choʻqqisi — 2-hafta atrofida. Besh haftadan keyin IgG maksimal boʻladi.',
    'пик IgM': 'IgM choʻqqisi',
    'Введение вакцины от кори приводит к образованию двух типов антител.':
      'Qizamiqqa qarshi vaksina yuborish ikki turdagi antitanalarning hosil boʻlishiga olib keladi.',
    'Прививка и правда вызывает выработку IgM и IgG, но этот график — о болезни, а не о вакцине.':
      'Emlash chindan ham IgM va IgG ishlab chiqarilishini keltirib chiqaradi, lekin bu grafik vaksina emas, kasallik haqida.',
    'После второй недели с начала заболевания концентрация IgM начинает снижаться.':
      'Kasallik boshlanganidan ikkinchi haftadan keyin IgM konsentratsiyasi pasaya boshlaydi.',
    'Пик IgM — около 2-й недели, дальше кривая идёт вниз.':
      'IgM choʻqqisi — 2-hafta atrofida, keyin egri chiziq pastga tushadi.',
    'IgG сохраняются в крови переболевшего корью дольше, чем IgM.':
      'Qizamiq bilan kasallangan odam qonida IgG IgM ga qaraganda uzoqroq saqlanadi.',
    'К 9-й неделе IgM почти нет, а IgG держится высоко до конца графика.':
      '9-haftaga kelib IgM deyarli qolmaydi, IgG esa grafik oxirigacha yuqori darajada saqlanadi.',

    // ── Chart 8: Lactase & Age ──────────────────────────────────────────────
    'Лактаза и возраст': 'Laktaza va yosh',
    'Выработка фермента лактазы у людей разного возраста':
      'Turli yoshdagi odamlarda laktaza fermentining ishlab chiqarilishi',
    'Лактаза — фермент, расщепляющий молочный сахар (лактозу).':
      'Laktaza — sut qandini (laktozani) parchalaydigan ferment.',
    'Возраст, лет': 'Yosh, yillar',
    'Выработка лактазы, %': 'Laktaza ishlab chiqarilishi, %',
    'Чем старше человек, тем меньше лактазы у него вырабатывается.':
      'Odam qanchalik katta boʻlsa, unda laktaza shunchalik kam ishlab chiqariladi.',
    'После 4–5 лет кривая всё время идёт вниз: со 100 до 10 % к 61 году.':
      '4–5 yoshdan keyin egri chiziq doimo pastga tushadi: 100 dan 61 yoshga kelib 10 % gacha.',
    'В первый год жизни человека выработка лактазы максимальна.':
      'Odam hayotining birinchi yilida laktaza ishlab chiqarilishi maksimal boʻladi.',
    'В 1 год — 100 %, это максимум графика.': '1 yoshda — 100 %, bu grafikning maksimumi.',
    '1 год: 100 %': '1 yosh: 100 %',
    'В возрасте старше 21 года употребление молока в пищу нежелательно.':
      '21 yoshdan katta yoshda ovqatga sut isteʼmol qilish maqsadga muvofiq emas.',
    'О пользе или вреде молока график ничего не говорит.':
      'Sutning foydasi yoki zarari haqida grafik hech narsa demaydi.',
    'Выработка фермента зависит от количества молока в рационе.':
      'Ferment ishlab chiqarilishi ratsiondagi sut miqdoriga bogʻliq.',
    'Рацион не изучали: на графике только возраст и выработка лактазы.':
      'Ratsion oʻrganilmagan: grafikda faqat yosh va laktaza ishlab chiqarilishi bor.',
    'С возрастом у человека уменьшается потребность в лактазе.':
      'Yosh oʻtishi bilan odamda laktazaga boʻlgan ehtiyoj kamayadi.',
    'Снижается выработка лактазы, а о потребности в ней данных нет.':
      'Laktaza ishlab chiqarilishi kamayadi, unga boʻlgan ehtiyoj haqida esa maʼlumot yoʻq.',

    // ── Chart 9: Hip Fracture & Diabetes ────────────────────────────────────
    'Перелом шейки бедра': 'Son boʻyni sinishi',
    'Доля людей с переломом шейки бедра от общего числа людей возрастной группы':
      'Yosh guruhidagi umumiy odamlar sonidan son boʻyni singan odamlar ulushi',
    'Возрастная группа, лет': 'Yosh guruhi, yillar',
    'Доля имевших перелом, %': 'Singanlar ulushi, %',
    'с диабетом': 'diabeti bor',
    'без диабета': 'diabetsiz',
    'Женщины': 'Ayollar',
    'Мужчины': 'Erkaklar',
    'Женщины с диабетом': 'Diabeti bor ayollar',
    'Женщины без диабета': 'Diabetsiz ayollar',
    'Мужчины с диабетом': 'Diabeti bor erkaklar',
    'Мужчины без диабета': 'Diabetsiz erkaklar',
    'Диабет вызывает нарушение усвоения коллагена.':
      'Diabet kollagenning oʻzlashtirilishi buzilishini keltirib chiqaradi.',
    'Коллаген не изучали: на графике только доля людей с переломом.':
      'Kollagen oʻrganilmagan: grafikda faqat sinishga uchragan odamlar ulushi bor.',
    'С возрастом вероятность перелома шейки бедра увеличивается.':
      'Yosh oʻtishi bilan son boʻyni sinishi ehtimoli ortadi.',
    'Все четыре линии с возрастом идут вверх.':
      'Toʻrtala chiziq ham yosh oʻtishi bilan yuqoriga koʻtariladi.',
    'У мужчин кости прочнее, чем у женщин.':
      'Erkaklarda suyaklar ayollarnikiga qaraganda mustahkamroq.',
    'Прочность костей не измеряли — только как часто случается перелом.':
      'Suyaklar mustahkamligi oʻlchanmagan — faqat sinish qanchalik tez-tez sodir boʻlishi.',
    'У женщин, страдающих диабетом, после 50 лет перелом шейки бедра случается чаще, чем у остальных исследованных.':
      'Diabet bilan ogʻrigan ayollarda 50 yoshdan keyin son boʻyni sinishi boshqa tekshirilganlarga qaraganda tez-tez uchraydi.',
    'С 50–59 лет линия женщин с диабетом выше всех остальных.':
      '50–59 yoshdan boshlab diabeti bor ayollar chizigʻi boshqalarning barchasidan yuqorida.',
    'С возрастом увеличивается хрупкость костей.':
      'Yosh oʻtishi bilan suyaklar moʻrtligi ortadi.',
    'Это правда, но хрупкость костей не измеряли: график показывает, как часто бывает перелом, а не почему.':
      'Bu toʻgʻri, lekin suyaklar moʻrtligi oʻlchanmagan: grafik sinish qanchalik tez-tez boʻlishini koʻrsatadi, nima uchunligini emas.',

    // ── Chart 10: Fish Fry Light/Dark ───────────────────────────────────────
    'Мальки на свету и в темноте': 'Chavoqlar yorugʻlikda va qorongʻuda',
    'Средняя скорость движения мальков рыбок на свету и в темноте':
      'Baliq chavoqlarining yorugʻlikda va qorongʻuda oʻrtacha harakatlanish tezligi',
    'Периоды темноты и света чередовались — они отмечены под осью.':
      'Qorongʻulik va yorugʻlik davrlari almashinib turgan — ular oʻq ostida belgilangan.',
    'темнота': 'qorongʻulik',
    'Средняя скорость, мм/с': 'Oʻrtacha tezlik, mm/s',
    'Чем ярче свет, тем менее подвижны мальки рыбок.':
      'Yorugʻlik qanchalik yorqin boʻlsa, baliq chavoqlari shunchalik kam harakatchan.',
    'Яркость света не меняли: в опыте только «свет» и «темнота».':
      'Yorugʻlik yorqinligi oʻzgartirilmagan: tajribada faqat «yorugʻlik» va «qorongʻulik» bor.',
    'Мальки рыбок неподвижны на свету.': 'Baliq chavoqlari yorugʻlikda harakatsiz.',
    'На свету скорость около 1 мм/с — мальки двигаются, только медленнее.':
      'Yorugʻlikda tezlik 1 mm/s atrofida — chavoqlar harakatlanadi, faqat sekinroq.',
    'Хищники, питающиеся мальками рыбок, в основном активны днём.':
      'Baliq chavoqlari bilan oziqlanadigan yirtqichlar asosan kunduzi faol.',
    'Хищников в опыте не было — только мальки.':
      'Tajribada yirtqichlar boʻlmagan — faqat chavoqlar.',
    'С течением времени разница в скорости движения мальков между дневными и ночными периодами сокращается.':
      'Vaqt oʻtishi bilan chavoqlarning kunduzgi va tungi davrlardagi harakat tezligi farqi qisqaradi.',
    'Пики в темноте всё ниже: 3,6 → 3,2 → 2,7 мм/с, а на свету скорость всё время около 1 мм/с.':
      'Qorongʻudagi choʻqqilar tobora pastroq: 3,6 → 3,2 → 2,7 mm/s, yorugʻlikda esa tezlik doimo 1 mm/s atrofida.',
    'Мальки рыбок проявляют наивысшую активность в темноте.':
      'Baliq chavoqlari eng yuqori faollikni qorongʻuda namoyon etadi.',
    'Все пики скорости — в периоды темноты.':
      'Tezlikning barcha choʻqqilari — qorongʻulik davrlarida.',

    // ── Chart 11: Skin & Cold Object ────────────────────────────────────────
    'Кожа и холодный предмет': 'Teri va sovuq jism',
    'Температура кожи человека при контакте с холодным предметом':
      'Sovuq jism bilan teginganda odam terisining harorati',
    'Время, с': 'Vaqt, s',
    'Температура кожи, °С': 'Teri harorati, °C',
    'Температура кожи при контакте с холодным предметом изменяется.':
      'Sovuq jism bilan teginganda teri harorati oʻzgaradi.',
    'Температура кожи падает с 36,5 до 35,1 °С.':
      'Teri harorati 36,5 dan 35,1 °C gacha pasayadi.',
    'Кожа принимает участие в теплорегуляции.': 'Teri issiqlik boshqarilishida ishtirok etadi.',
    'Верно, но график показывает только, как остывает кожа, — о теплорегуляции на нём ничего нет.':
      'Toʻgʻri, lekin grafik faqat terining qanday sovishini koʻrsatadi — unda issiqlik boshqarilishi haqida hech narsa yoʻq.',
    'Чем длительнее воздействие холодного предмета на кожу, тем ниже её температура.':
      'Sovuq jismning teriga taʼsiri qanchalik uzoq davom etsa, uning harorati shunchalik past boʻladi.',
    'Кривая всё время идёт вниз: чем дольше контакт, тем холоднее кожа.':
      'Egri chiziq doimo pastga tushadi: kontakt qanchalik uzoq boʻlsa, teri shunchalik sovuq.',
    'С течением времени предмет нагревается от кожи.':
      'Vaqt oʻtishi bilan jism teridan isiydi.',
    'Скорее всего, так и есть, но температуру предмета не измеряли — только кожи.':
      'Ehtimol shundaydir, lekin jism harorati oʻlchanmagan — faqat teriniki.',
    'Температура кожи равномерно снижается в течение семи минут.':
      'Yetti daqiqa davomida teri harorati bir tekisda pasayadi.',
    'Неравномерно: с 60 до 120 с кожа почти не остывает, а потом остывает быстрее.':
      'Bir tekisda emas: 60 dan 120 s gacha teri deyarli sovimaydi, keyin esa tezroq soviydi.',
    'почти не меняется': 'deyarli oʻzgarmaydi',

    // ── Chart 12: Sucrose in Phloem ─────────────────────────────────────────
    'Сахароза во флоэме': 'Floemadagi saxaroza',
    'Концентрация сахарозы во флоэмном соке растения при разной интенсивности света':
      'Turli yorugʻlik jadalligida oʻsimlik floema shirasidagi saxaroza konsentratsiyasi',
    'Интенсивность света, усл. ед.': 'Yorugʻlik jadalligi, shartli birl.',
    'Концентрация сахарозы, моль/л': 'Saxaroza konsentratsiyasi, mol/l',
    'При повышении интенсивности света концентрация сахарозы растёт в линейной зависимости.':
      'Yorugʻlik jadalligi oshganda saxaroza konsentratsiyasi chiziqli bogʻliqlikda oʻsadi.',
    'До 100 усл. ед. концентрация растёт круто, потом всё медленнее и выходит на плато — это не прямая.':
      '100 shartli birlikgacha konsentratsiya keskin oʻsadi, keyin tobora sekinroq va platoga chiqadi — bu toʻgʻri chiziq emas.',
    'Концентрация сахарозы во флоэмном соке растений не может превышать 0,8 ммоль/л.':
      'Oʻsimliklar floema shirasidagi saxaroza konsentratsiyasi 0,8 mmol/l dan oshishi mumkin emas.',
    'График кончается на 300 усл. ед.: при другом освещении и у других растений не измеряли.':
      'Grafik 300 shartli birlikda tugaydi: boshqa yoritishda va boshqa oʻsimliklarda oʻlchanmagan.',
    'Сахароза является одним из продуктов темновой фазы фотосинтеза.':
      'Saxaroza fotosintez qorongʻulik fazasining mahsulotlaridan biridir.',
    'В учебнике так и есть, но график показывает только концентрацию сахарозы при разном свете — реакций фотосинтеза на нём нет.':
      'Darslikda shunday, lekin grafik faqat turli yorugʻlikdagi saxaroza konsentratsiyasini koʻrsatadi — unda fotosintez reaksiyalari yoʻq.',
    'Повышение интенсивности света от 250 до 300 усл. ед. не приводит к росту концентрации сахарозы во флоэмном соке.':
      'Yorugʻlik jadalligini 250 dan 300 shartli birlikkacha oshirish floema shirasida saxaroza konsentratsiyasining ortishiga olib kelmaydi.',
    'От 250 до 300 усл. ед. кривая горизонтальна — около 0,76 моль/л.':
      '250 dan 300 shartli birlikkacha egri chiziq gorizontal — 0,76 mol/l atrofida.',
    'Наибольший прирост концентрации сахарозы наблюдается в диапазоне интенсивности света от 0 до 100 усл. ед.':
      'Saxaroza konsentratsiyasining eng katta ortishi yorugʻlik jadalligining 0 dan 100 shartli birlikkacha boʻlgan diapazonida kuzatiladi.',
    'От 0 до 100 усл. ед. — с 0 до 0,65 моль/л, дальше прибавки маленькие.':
      '0 dan 100 shartli birlikkacha — 0 dan 0,65 mol/l gacha, keyingi ortishlar kichik.',

    // ── Chart 13: Plague Strains ────────────────────────────────────────────
    'Штаммы возбудителя чумы': 'Oʻlat qoʻzgʻatuvchisi shtammlari',
    'Кривые роста численности двух штаммов возбудителя чумы при различных температурах':
      'Turli haroratlarda oʻlat qoʻzgʻatuvchisining ikki shtammi soni oʻsish egri chiziqlari',
    'Численность возбудителей, у. е.': 'Qoʻzgʻatuvchilar soni, sh. b.',
    'штамм К': 'K shtammi',
    'штамм М': 'M shtammi',
    '28 °С': '28 °C',
    '37 °С': '37 °C',
    'К, 28 °С': 'K, 28 °C',
    'М, 28 °С': 'M, 28 °C',
    'К, 37 °С': 'K, 37 °C',
    'М, 37 °С': 'M, 37 °C',
    'При температуре 37 °С разница в скорости роста численности штаммов меньше, чем при температуре 28 °С.':
      '37 °C haroratda shtammlar sonining oʻsish tezligidagi farq 28 °C haroratdagiga qaraganda kichikroq.',
    'При 37 °С линии штаммов идут почти рядом, а при 28 °С штамм К растёт заметно раньше и круче, чем М.':
      '37 °C da shtammlar chiziqlari deyarli yonma-yon boradi, 28 °C da esa K shtammi M ga qaraganda sezilarli darajada ertaroq va tikroq oʻsadi.',
    'Чем ниже температура, тем интенсивнее размножается возбудитель чумы.':
      'Harorat qanchalik past boʻlsa, oʻlat qoʻzgʻatuvchisi shunchalik jadal koʻpayadi.',
    'Опыт ставили только при 28 и 37 °С: что будет при более низкой температуре, неизвестно.':
      'Tajriba faqat 28 va 37 °C da oʻtkazilgan: pastroq haroratda nima boʻlishi nomaʼlum.',
    'Мутация, обнаруженная у штамма М, снижает вирулентность возбудителя чумы.':
      'M shtammida aniqlangan mutatsiya oʻlat qoʻzgʻatuvchisining virulentligini pasaytiradi.',
    'Мутации и вирулентность не изучали — только численность возбудителей.':
      'Mutatsiyalar va virulentlik oʻrganilmagan — faqat qoʻzgʻatuvchilar soni.',
    'Штамм К размножается быстрее, чем штамм М, при обоих значениях температуры.':
      'K shtammi har ikkala harorat qiymatida ham M shtammiga qaraganda tezroq koʻpayadi.',
    'И при 28, и при 37 °С сплошная линия штамма К идёт выше штриховой линии штамма М.':
      'Ham 28, ham 37 °C da K shtammining uzluksiz chizigʻi M shtammining shtrix chizigʻidan yuqorida boradi.',
    'При температуре выше 37 °С оба штамма перестают размножаться.':
      '37 °C dan yuqori haroratda ikkala shtamm ham koʻpayishdan toʻxtaydi.',
    'Выше 37 °С опыт не ставили.': '37 °C dan yuqorida tajriba oʻtkazilmagan.',

    // ── Chart 14: Water Use Efficiency ──────────────────────────────────────
    'Эффективность использования воды': 'Suvdan foydalanish samaradorligi',
    'Изменение эффективности использования воды травянистым и кустарниковым ярусом экосистемы':
      'Ekotizimning oʻtsimon va buta qatlamlarida suvdan foydalanish samaradorligining oʻzgarishi',
    'Дни года': 'Yil kunlari',
    'Эффективность использования воды, г углерода / кг воды':
      'Suvdan foydalanish samaradorligi, g uglerod / kg suv',
    'Кустарниковый ярус': 'Buta qatlami',
    'Травянистый ярус': 'Oʻtsimon qatlam',
    'Эффективность использования воды растениями травянистого яруса на протяжении периода измерений в целом снижается.':
      'Oʻtsimon qatlam oʻsimliklarining suvdan foydalanish samaradorligi oʻlchash davri mobaynida umuman pasayadi.',
    'У трав — с 3,7 г/кг в начале измерений до 0 в конце.':
      'Oʻtlarda — oʻlchash boshida 3,7 g/kg dan oxirida 0 gacha.',
    'Все травянистые растения в исследуемой экосистеме однолетние.':
      'Tadqiq etilayotgan ekotizimdagi barcha oʻtsimon oʻsimliklar bir yillik.',
    'Какие это растения, не сказано: измеряли только эффективность использования воды.':
      'Bular qanday oʻsimliklar ekanligi aytilmagan: faqat suvdan foydalanish samaradorligi oʻlchangan.',
    'Эффективность использования воды во второй половине года кустарниковыми растениями выше, чем травянистыми растениями.':
      'Yilning ikkinchi yarmida buta oʻsimliklarining suvdan foydalanish samaradorligi oʻtsimon oʻsimliklarnikidan yuqori.',
    'Со 182-го дня (июль) и до конца измерений точки кустарников всё время выше точек трав.':
      '182-kundan (iyul) oʻlchashlar oxirigacha butalar nuqtalari doimo oʻtlar nuqtalaridan yuqorida.',
    'Продуктивность кустарникового яруса в начале года меньше, а в конце года больше, чем травянистого.':
      'Buta qatlamining mahsuldorligi yil boshida oʻtsimon qatlamnikidan kichik, yil oxirida esa katta.',
    'Продуктивность не измеряли: эффективность использования воды — другая величина.':
      'Mahsuldorlik oʻlchanmagan: suvdan foydalanish samaradorligi — boshqa kattalik.',
    'Растения кустарникового яруса используют воду с одинаковой эффективностью на протяжении всего периода измерений.':
      'Buta qatlami oʻsimliklari butun oʻlchash davri mobaynida suvdan bir xil samaradorlik bilan foydalanadi.',
    'Эффективность у кустарников всё время меняется — от 1,3 до 2,4 г/кг.':
      'Butalarda samaradorlik doimo oʻzgarib turadi — 1,3 dan 2,4 g/kg gacha.',

    // ── Chart 15: King Crab Larvae ──────────────────────────────────────────
    'Личинки камчатского краба': 'Kamchatka qisqichbaqasi lichinkalari',
    'Выживаемость личинок камчатского краба в контролируемых заводских условиях':
      'Nazorat qilinadigan zavod sharoitida Kamchatka qisqichbaqasi lichinkalarining yashovchanligi',
    'Возраст, мес.': 'Yosh, oy',
    'Число личинок': 'Lichinkalar soni',
    'До возраста 18 месяцев доживают 20 личинок.': '18 oylik yoshgacha 20 ta lichinka yashab qoladi.',
    'График кончается на 13 месяцах: сколько личинок доживёт до 18, неизвестно.':
      'Grafik 13 oyda tugaydi: 18 oygacha nechta lichinka yashab qolishi nomaʼlum.',
    'К четырём месяцам погибает более половины личинок камчатского краба.':
      'Toʻrt oyga kelib Kamchatka qisqichbaqasi lichinkalarining yarmidan koʻpi nobud boʻladi.',
    'Из 400 личинок к 4 месяцам осталось 188 — меньше половины: погибло больше половины.':
      '400 ta lichinkadan 4 oyga kelib 188 tasi qolgan — yarmidan kam: yarmidan koʻpi nobud boʻlgan.',
    'После девяти месяцев резко снижается смертность личинок камчатского краба.':
      'Toʻqqiz oydan keyin Kamchatka qisqichbaqasi lichinkalarining oʻlimi keskin kamayadi.',
    'До 9 месяцев число личинок падает круто, а после почти не меняется: 37 → 34 → 32 → 28.':
      '9 oygacha lichinkalar soni keskin tushadi, undan keyin esa deyarli oʻzgarmaydi: 37 → 34 → 32 → 28.',
    'Максимальное количество яйцеклеток, образованных самкой камчатского краба, не превышает 400.':
      'Kamchatka qisqichbaqasi urgʻochisi hosil qilgan tuxum hujayralarning maksimal soni 400 tadan oshmaydi.',
    'Яйцеклетки не считали, и не сказано, что все личинки — от одной самки.':
      'Tuxum hujayralar sanalmagan va barcha lichinkalar bitta urgʻochidan ekanligi aytilmagan.',
    'В 13 месяцев личинки камчатского краба превращаются во взрослых особей.':
      '13 oyda Kamchatka qisqichbaqasi lichinkalari voyaga yetgan individlarga aylanadi.',
    'Когда личинки становятся взрослыми, на графике не показано.':
      'Lichinkalar qachon voyaga yetishi grafikda koʻrsatilmagan.',

    // ── Chart 16: Gastric Secretion Phases ──────────────────────────────────
    'Фазы желудочной секреции': 'Meʼda sekretsiyasi fazalari',
    'Фазы желудочной секреции у человека': 'Odamda meʼda sekretsiyasi fazalari',
    'Желудочная секреция, усл. ед.': 'Meʼda sekretsiyasi, shartli birl.',
    'Нервная фаза': 'Nerv fazasi',
    'Гуморальная фаза': 'Gumoral faza',
    'Четыре часа — максимальное время переваривания пищи в желудке.':
      'Toʻrt soat — oshqozonda ovqat hazm boʻlishining maksimal vaqti.',
    'Переваривание пищи не изучали: на графике только выделение желудочного сока.':
      'Ovqat hazm boʻlishi oʻrganilmagan: grafikda faqat meʼda shirasi ajralishi koʻrsatilgan.',
    'Наиболее продолжительная секреция желудочного сока происходит под действием гормонов.':
      'Meʼda shirasining eng uzoq davom etadigan sekretsiyasi gormonlar taʼsirida sodir boʻladi.',
    'Гуморальная фаза — это секреция под действием гормонов, и она длится намного дольше нервной.':
      'Gumoral faza — bu gormonlar taʼsiridagi sekretsiya va u nerv fazasiga qaraganda ancha uzoq davom etadi.',
    'Интенсивность секреции желудочного сока максимальна при нервной регуляции.':
      'Meʼda shirasi sekretsiyasi jadalligi nerv boshqaruvida maksimal boʻladi.',
    'Пик нервной фазы выше пика гуморальной.': 'Nerv fazasi choʻqqisi gumoral faza choʻqqisidan balandroq.',
    'пик': 'choʻqqi',
    'Секреция желудочного сока начинается при растяжении стенок желудка.':
      'Meʼda shirasi sekretsiyasi oshqozon devorlari choʻzilganda boshlanadi.',
    'Растяжения стенок желудка на графике нет — только то, как идёт секреция во времени.':
      'Grafikda oshqozon devorlari choʻzilishi yoʻq — faqat vaqt davomida sekretsiya qanday kechishi.',
    'Интенсивность желудочной секреции прямо пропорциональна времени нахождения пищи в желудке.':
      'Meʼda sekretsiyasi jadalligi ovqatning oshqozonda boʻlish vaqtiga toʻgʻri proporsional.',
    'Время нахождения пищи в желудке не измеряли — только то, как идёт секреция.':
      'Ovqatning oshqozonda boʻlish vaqti oʻlchanmagan — faqat sekretsiya qanday kechishi.',

    // ── Chart 17: Drug vs Placebo ───────────────────────────────────────────
    'Лекарство и плацебо': 'Dori va platsebo',
    'Доля пациентов, у которых не вернулись симптомы гипертонии':
      'Gipertoniya alomatlari qaytmagan bemorlar ulushi',
    'Пациентам с гипертонией провели терапию — симптомы исчезли. Затем несколько лет одна группа получала лекарство Y в таблетках, другая — плацебо: такие же таблетки, но без лекарства.':
      'Gipertoniyali bemorlarga terapiya oʻtkazildi — alomatlar yoʻqoldi. Keyin bir necha yil davomida bir guruh tabletka koʻrinishidagi Y dorisini, ikkinchisi esa platsebo — xuddi shunday, lekin dorisiz tabletkalarni qabul qildi.',
    'Месяцы': 'Oylar',
    'Доля пациентов без симптомов гипертонии': 'Gipertoniya alomatlarisiz bemorlar ulushi',
    'Лекарство Y': 'Y dorisi',
    'Плацебо': 'Platsebo',
    'Гипертонию вылечить не удалось ни в одной из групп пациентов.':
      'Bemorlarning hech bir guruhida gipertoniyani davolab boʻlmadi.',
    'В обеих группах доля пациентов без симптомов падает: симптомы возвращались и с лекарством, и с плацебо.':
      'Ikkala guruhda ham alomatlarsiz bemorlar ulushi pasayadi: alomatlar dori bilan ham, platsebo bilan ham qaytgan.',
    'Симптомы гипертонии успешно контролируются как лекарством Y, так и плацебо.':
      'Gipertoniya alomatlari Y dorisi bilan ham, platsebo bilan ham muvaffaqiyatli nazorat qilinadi.',
    'Обе линии падают почти до нуля: ни лекарство, ни плацебо не удерживают симптомы надолго.':
      'Ikkala chiziq ham deyarli nolga tushadi: na dori, na platsebo alomatlarni uzoq ushlab turolmaydi.',
    'Плацебо работает лучше, чем лекарство Y.': 'Platsebo Y dorisidan yaxshiroq ishlaydi.',
    'Наоборот: с плацебо доля пациентов без симптомов почти всё время ниже.':
      'Aksincha: platsebo bilan alomatlarsiz bemorlar ulushi deyarli doimo pastroq.',
    'Не наблюдается достоверного эффекта от применения лекарства Y в таблетках.':
      'Tabletka koʻrinishidagi Y dorisini qoʻllashdan ishonchli samara kuzatilmaydi.',
    'Эффект есть: с лекарством Y без симптомов остаётся заметно больше пациентов, чем с плацебо.':
      'Samara bor: Y dorisi bilan platseboga qaraganda sezilarli darajada koʻproq bemor alomatlarsiz qoladi.',
    'Плацебо менее эффективно, чем лекарство Y в таблетках.':
      'Platsebo tabletka koʻrinishidagi Y dorisidan kamroq samarali.',
    'Линия плацебо ниже: без лекарства симптомы возвращаются раньше.':
      'Platsebo chizigʻi pastroq: dorisiz alomatlar ertaroq qaytadi.',

    // ── Chart 18: Cortisol, Melatonin & Temp ────────────────────────────────
    'Кортизол, мелатонин и температура': 'Kortizol, melatonin va harorat',
    'Синхронизация температуры тела человека с уровнем гормонов кортизола и мелатонина в течение дня':
      'Kun davomida odam tana haroratining kortizol va melatonin gormonlari darajasi bilan sinxronlashuvi',
    'У каждой линии свой масштаб, поэтому чисел на оси нет: видно, когда показатель растёт и когда падает.':
      'Har bir chiziqning oʻz masshtabi bor, shuning uchun oʻqda sonlar yoʻq: koʻrsatkich qachon oʻsishi va qachon tushishi koʻrinadi.',
    'Время суток': 'Sutka vaqti',
    'Уровень показателя': 'Koʻrsatkich darajasi',
    'период сна': 'uyqu davri',
    'температура тела': 'tana harorati',
    'кортизол': 'kortizol',
    'мелатонин': 'melatonin',
    'В ночные часы риск переохлаждения организма выше из-за низкой температуры тела человека.':
      'Tungi soatlarda odam tana haroratining pastligi tufayli organizmning sovub ketish xavfi yuqoriroq.',
    'Риск переохлаждения не изучали: видно только, что ночью температура тела ниже.':
      'Sovub ketish xavfi oʻrganilmagan: faqat tunda tana harorati pastroq ekani koʻrinadi.',
    'В дневное время низкий уровень мелатонина влияет на температуру тела.':
      'Kunduzgi vaqtda melatoninning past darajasi tana haroratiga taʼsir qiladi.',
    'Днём мелатонина мало, а температура выше, но влияет ли одно на другое, график не показывает.':
      'Kunduzi melatonin kam, harorat esa yuqoriroq, lekin biri ikkinchisiga taʼsir qiladimi-yoʻqmi, grafik koʻrsatmaydi.',
    'Самый высокий уровень кортизола наблюдается спустя небольшое время после пробуждения человека.':
      'Kortizolning eng yuqori darajasi odam uygʻonganidan biroz vaqt oʻtgach kuzatiladi.',
    'Сон кончается около 7:00, а пик кортизола — около 8:00, вскоре после пробуждения.':
      'Uyqu soat 7:00 atrofida tugaydi, kortizol choʻqqisi esa 8:00 atrofida, uygʻonishdan koʻp oʻtmay.',
    'В предрассветные часы на фоне повышения уровня кортизола происходит снижение уровня мелатонина.':
      'Tongoldi soatlarda kortizol darajasi oshishi fonida melatonin darajasining pasayishi sodir boʻladi.',
    'С 3:00 до 7:00 кортизол растёт, а мелатонин падает.':
      '3:00 dan 7:00 gacha kortizol oʻsadi, melatonin esa pasayadi.',
    'Кортизол подавляет выработку мелатонина в вечерние часы.':
      'Kortizol kechki soatlarda melatonin ishlab chiqarilishini bostiradi.',
    'Вечером кортизол падает, а мелатонин растёт, но подавляет ли один гормон другой, график не показывает.':
      'Kechqurun kortizol pasayadi, melatonin esa oʻsadi, lekin bir gormon ikkinchisini bostiradimi-yoʻqmi, grafik koʻrsatmaydi.',

    // ── Chart 19: Daily Glucose ─────────────────────────────────────────────
    'Глюкоза в течение суток': 'Sutka davomidagi glyukoza',
    'Суточные изменения концентрации глюкозы в крови':
      'Qondagi glyukoza konsentratsiyasining sutkalik oʻzgarishlari',
    'Концентрация глюкозы в крови, ммоль/л': 'Qondagi glyukoza konsentratsiyasi, mmol/l',
    'приём пищи': 'ovqatlanish',
    'еда': 'ovqat',
    'В дневной приём пищи человек потребляет наибольшее количество углеводов.':
      'Kunduzgi ovqatlanishda odam eng koʻp uglevodlar isteʼmol qiladi.',
    'Что и сколько человек ел, не указано — отмечено только время приёма пищи.':
      'Odam nima va qancha yeganligi koʻrsatilmagan — faqat ovqatlanish vaqti belgilangan.',
    'После вечернего приёма пищи уровень глюкозы снижается медленнее, чем после утреннего и дневного.':
      'Kechki ovqatlanishdan keyin glyukoza darajasi ertalabki va kunduzgiga qaraganda sekinroq pasayadi.',
    'После ужина глюкоза снижается часов семь, а после завтрака и обеда — примерно за час.':
      'Kechki ovqatdan keyin glyukoza yetti soatcha pasayadi, nonushta va tushlikdan keyin esa taxminan bir soatda.',
    'Физиологические пределы колебаний уровня глюкозы — от 5 до 8 ммоль/л.':
      'Glyukoza darajasi tebranishlarining fiziologik chegaralari — 5 dan 8 mmol/l gacha.',
    'За сутки глюкоза менялась примерно от 3,6 до 8,8 ммоль/л — шире, чем от 5 до 8.':
      'Sutka davomida glyukoza taxminan 3,6 dan 8,8 mmol/l gacha oʻzgargan — 5 dan 8 gachadan kengroq.',
    'Глюкоза поступает в кровь через некоторое время после приёма пищи.':
      'Glyukoza qonga ovqatlangandan biroz vaqt oʻtgach tushadi.',
    'Каждый пик глюкозы — не сразу, а через некоторое время после приёма пищи.':
      'Glyukozaning har bir choʻqqisi — darhol emas, ovqatlangandan biroz vaqt oʻtgach.',
    'В интервале времени 5:00–7:00 уровень глюкозы не меняется.':
      '5:00–7:00 vaqt oraligʻida glyukoza darajasi oʻzgarmaydi.',
    'График идёт с 07:00 до 05:00: между 05:00 и 07:00 измерений нет.':
      'Grafik 07:00 dan 05:00 gacha boradi: 05:00 va 07:00 oraligʻida oʻlchovlar yoʻq.',

    // ── Chart 20: Microorganism Growth ──────────────────────────────────────
    'Рост микроорганизмов': 'Mikroorganizmlarning oʻsishi',
    'Кривые роста микроорганизмов': 'Mikroorganizmlarning oʻsish egri chiziqlari',
    'Время инкубации, ч': 'Inkubatsiya vaqti, soat',
    'Количество микроорганизмов, тыс.': 'Mikroorganizmlar soni, ming',
    'кишечная палочка': 'ichak tayoqchasi',
    'дрожжи': 'achitqilar',
    'туберкулёзная палочка': 'sil tayoqchasi',
    'Для всех изучаемых культур в указанном диапазоне времени инкубации наблюдается увеличение количества микроорганизмов.':
      'Koʻrsatilgan inkubatsiya vaqti oraligʻida oʻrganilayotgan barcha kulturalar uchun mikroorganizmlar sonining ortishi kuzatiladi.',
    'Все три линии всё время идут вверх.': 'Uchala chiziq ham doimo yuqoriga koʻtariladi.',
    'Через 16 часов инкубации рост количества микроорганизмов останавливается.':
      '16 soatlik inkubatsiyadan keyin mikroorganizmlar sonining oʻsishi toʻxtaydi.',
    'График кончается на 16 часах: что будет дальше, неизвестно. До 16 ч все линии ещё растут.':
      'Grafik 16 soatda tugaydi: keyin nima boʻlishi nomaʼlum. 16 soatgacha barcha chiziqlar hali oʻsmoqda.',
    'Совместное выращивание трёх культур замедляет прирост живой массы.':
      'Uchta kulturani birgalikda oʻstirish tirik massaning ortishini sekinlashtiradi.',
    'Культуры вместе не выращивали — у каждой своя кривая. Живую массу тоже не измеряли.':
      'Kulturalar birga oʻstirilmagan — har birining oʻz egri chizigʻi bor. Tirik massa ham oʻlchanmagan.',
    'Наибольшей скоростью роста обладает туберкулёзная палочка.':
      'Eng yuqori oʻsish tezligiga sil tayoqchasi ega.',
    'Туберкулёзная палочка растёт медленнее всех: за 16 ч — до 135 тыс., кишечная — до 1085 тыс.':
      'Sil tayoqchasi hammasidan sekin oʻsadi: 16 soatda — 135 minggacha, ichak tayoqchasi — 1085 minggacha.',
    'Наибольшее увеличение количества кишечной палочки произошло в первые 8 часов наблюдений.':
      'Ichak tayoqchasi sonining eng katta ortishi kuzatishlarning dastlabki 8 soatida sodir boʻlgan.',
    'За первые 8 ч — с 0 до 680 тыс., за следующие 8 ч — ещё около 400 тыс.':
      'Dastlabki 8 soatda — 0 dan 680 minggacha, keyingi 8 soatda — yana 400 mingga yaqin.',

    // ── Chart 21: Untreated HIV ─────────────────────────────────────────────
    'ВИЧ-инфекция без лечения': 'Davolanmagan OIV infeksiyasi',
    'Развитие ВИЧ-инфекции без лечения': 'Davolanmagan holda OIV infeksiyasining rivojlanishi',
    'По оси — концентрация Т-хелперов (клеток в 1 мм³). Для ВИЧ и антител к нему дана относительная концентрация, без единиц.':
      'Oʻqda — T-xelperlar konsentratsiyasi (1 mm³ dagi hujayralar). OIV va unga qarshi antitanalar uchun birliksiz nisbiy konsentratsiya berilgan.',
    'Время с момента инфицирования, годы': 'Infeksiyalanish paytidan oʻtgan vaqt, yillar',
    'Т-хелперы в крови, клеток/мм³': 'Qondagi T-xelperlar, hujayra/mm³',
    'латентный период': 'latent davr',
    'Т-хелперы': 'T-xelperlar',
    'антитела к ВИЧ': 'OIV ga qarshi antitanalar',
    'В латентный период концентрация антител против антигенов ВИЧ сохраняется на постоянном уровне.':
      'Latent davrda OIV antigenlariga qarshi antitanalar konsentratsiyasi doimiy darajada saqlanadi.',
    'Весь латентный период линия антител идёт горизонтально.':
      'Butun latent davr mobaynida antitanalar chizigʻi gorizontal boradi.',
    'На пятый год после заражения концентрации Т-хелперных клеток и ВИЧ в организме выравниваются.':
      'Zararlanishdan keyingi beshinchi yilda organizmda T-xelper hujayralar va OIV konsentratsiyalari tenglashadi.',
    'Для ВИЧ дана относительная концентрация, без единиц: сравнивать её с числом клеток нельзя.':
      'OIV uchun birliksiz nisbiy konsentratsiya berilgan: uni hujayralar soni bilan solishtirib boʻlmaydi.',
    'Наибольшая скорость роста концентрации ВИЧ отмечается с 6 по 8 год после заражения.':
      'OIV konsentratsiyasi oʻsishining eng yuqori tezligi zararlanishdan keyin 6- dan 8-yilgacha qayd etiladi.',
    'Круче всего ВИЧ растёт в первые месяцы после заражения, а не с 6-го по 8-й год.':
      'OIV eng keskin zararlanishdan keyingi dastlabki oylarda oʻsadi, 6- dan 8-yilgacha emas.',
    'Относительная концентрация ВИЧ в организме непрерывно растёт в течение первого года после заражения.':
      'Zararlanishdan keyingi birinchi yil davomida organizmda OIV ning nisbiy konsentratsiyasi uzluksiz oʻsadi.',
    'В первый год концентрация ВИЧ сначала растёт, а примерно через полгода резко падает.':
      'Birinchi yilda OIV konsentratsiyasi avval oʻsadi, keyin taxminan yarim yildan soʻng keskin pasayadi.',
    'При развитии СПИДа концентрация Т-хелперов в крови минимальна, а концентрация ВИЧ — максимальна относительно латентного периода.':
      'OITS rivojlanganda qonda T-xelperlar konsentratsiyasi minimal, OIV konsentratsiyasi esa latent davrga nisbatan maksimal boʻladi.',
    'В период СПИДа Т-хелперов меньше всего, а ВИЧ — больше всего.':
      'OITS davrida T-xelperlar eng kam, OIV esa eng koʻp.',

    // ── Chart 22: Sea Urchin Protein Synthesis ──────────────────────────────
    'Синтез белка у морского ежа': 'Dengiz tipratikanida oqsil sintezi',
    'Синтез белка (по включению ¹⁴C-лейцина) в оплодотворённых и неоплодотворённых яйцах морского ежа':
      'Dengiz tipratikanining urugʻlangan va urugʻlanmagan tuxumlarida (¹⁴C-leytsin qoʻshilishi boʻyicha) oqsil sintezi',
    'Время после добавления спермы, мин': 'Sperma qoʻshilganidan keyingi vaqt, daq',
    'Радиоактивность аминокислот в белках, усл. ед.': 'Oqsillardagi aminokislotalar radioaktivligi, shartli birl.',
    'неоплодотворённые яйца': 'urugʻlanmagan tuxumlar',
    'оплодотворённые яйца': 'urugʻlangan tuxumlar',
    'линия н': 'u-siz chiziq',
    'линия о': 'u-li chiziq',
    'В оплодотворённых яйцах активность синтеза белка нарастает в течение всего периода эмбрионального развития.':
      'Urugʻlangan tuxumlarda oqsil sintezi faolligi butun embrional rivojlanish davri mobaynida ortib boradi.',
    'Опыт длился 56 минут — это только самое начало развития.':
      'Tajriba 56 daqiqa davom etgan — bu faqat rivojlanishning eng boshlanishi.',
    'В оплодотворённых яйцах синтезируемые белки используются для питания и развития зародыша.':
      'Urugʻlangan tuxumlarda sintezlanadigan oqsillar murtakning oziqlanishi va rivojlanishi uchun ishlatiladi.',
    'Для чего нужны эти белки, на графике не показано — только сколько их синтезируется.':
      'Bu oqsillar nima uchun kerakligi grafikda koʻrsatilmagan — faqat ularning qancha sintezlanishi.',
    'После 16-й минуты от внесения спермы активность синтеза белка в оплодотворённых яйцах морского ежа нарастает прямо пропорционально.':
      'Sperma kiritilganidan 16-daqiqadan keyin dengiz tipratikanining urugʻlangan tuxumlarida oqsil sintezi faolligi toʻgʻri proporsional ravishda ortadi.',
    'После 16-й минуты точки оплодотворённых яиц ложатся почти на прямую: синтез растёт равномерно.':
      '16-daqiqadan keyin urugʻlangan tuxumlar nuqtalari deyarli toʻgʻri chiziqqa tushadi: sintez bir tekisda oʻsadi.',
    'Первые 10 минут после внесения спермы активность включения ¹⁴C-лейцина в белки в оплодотворённых и неоплодотворённых яйцах находится примерно на одном уровне.':
      'Sperma kiritilganidan keyingi dastlabki 10 daqiqada urugʻlangan va urugʻlanmagan tuxumlarda ¹⁴C-leytsinning oqsillarga qoʻshilish faolligi taxminan bir xil darajada.',
    'Первые 10 минут точки обеих групп лежат вперемешку — почти на одном уровне.':
      'Dastlabki 10 daqiqada ikkala guruh nuqtalari aralashib yotadi — deyarli bir darajada.',
    'Радиоактивный углерод в составе лейцина проникает в яйцеклетки морского ежа в момент оплодотворения.':
      'Leytsin tarkibidagi radioaktiv uglerod dengiz tipratikanining tuxum hujayralariga urugʻlanish paytida kiradi.',
    'Когда лейцин проникает в яйца, не изучали. Видно только, что он включается в белки и у неоплодотворённых яиц.':
      'Leytsin tuxumlarga qachon kirishi oʻrganilmagan. Faqat u urugʻlanmagan tuxumlarda ham oqsillarga qoʻshilishi koʻrinadi.',

    // ── Chart 23: Body Length Growth ────────────────────────────────────────
    'Прирост длины тела': 'Tana uzunligining ortishi',
    'Ежегодный прирост длины тела человека в зависимости от возраста':
      'Yoshga qarab odam tana uzunligining yillik ortishi',
    'Ежегодный прирост длины тела, см/год': 'Tana uzunligining yillik ortishi, sm/yil',
    'Мальчики': 'Oʻgʻil bolalar',
    'Девочки': 'Qiz bolalar',
    'У девушек после 13 лет рост может снижаться.':
      '13 yoshdan keyin qizlarda boʻy pasayishi mumkin.',
    'После 13 лет у девушек снижается прирост, но он больше нуля: они продолжают расти, только медленнее.':
      '13 yoshdan keyin qizlarda oʻsish surʼati pasayadi, lekin u noldan katta: ular oʻsishda davom etadi, faqat sekinroq.',
    'Наибольшие темпы роста наблюдаются у людей в подростковом возрасте.':
      'Eng yuqori oʻsish surʼatlari odamlarda oʻsmirlik yoshida kuzatiladi.',
    'Быстрее всего растут дети до года — больше 20 см в год. У подростков пик — около 10–12 см.':
      'Eng tez bir yoshgacha boʻlgan bolalar oʻsadi — yiliga 20 sm dan koʻp. Oʻsmirlarda choʻqqi — 10–12 sm atrofida.',
    'У девочек ежегодный прирост длины тела примерно одинаковый в 3 года и 11 лет.':
      'Qizlarda tana uzunligining yillik ortishi 3 yoshda va 11 yoshda taxminan bir xil.',
    'В 3 года и в 11 лет прирост у девочек — около 7,5–8 см в год.':
      '3 yoshda va 11 yoshda qizlarda ortish — yiliga 7,5–8 sm atrofida.',
    'Пятнадцатилетние мальчики в среднем растут быстрее, чем их ровесницы.':
      'Oʻn besh yoshli oʻgʻil bolalar oʻrtacha tengdosh qizlariga qaraganda tezroq oʻsadi.',
    'В 15 лет прирост у мальчиков — около 10 см в год, у девочек — около 3.':
      '15 yoshda oʻgʻil bolalarda ortish — yiliga 10 sm atrofida, qizlarda — 3 atrofida.',
    'С 5 до 9 лет рост ребёнка меняется незначительно.':
      '5 dan 9 yoshgacha bolaning boʻyi sezilarli darajada oʻzgarmaydi.',
    'С 5 до 9 лет ребёнок вырастает на 5,5–7 см каждый год — почти на 25 см за четыре года.':
      '5 dan 9 yoshgacha bola har yili 5,5–7 sm ga — toʻrt yilda deyarli 25 sm ga oʻsadi.',

    // ── Chart 24: Enzyme & Temperature ──────────────────────────────────────
    'Фермент и температура': 'Ferment va harorat',
    'Скорость ферментативной реакции в зависимости от температуры тела собаки':
      'It tana haroratiga qarab fermentativ reaksiya tezligi',
    'Скорость химической реакции, усл. ед.': 'Kimyoviy reaksiya tezligi, shartli birl.',
    'Скорость ферментативной реакции всегда прямо пропорциональна изменению температуры тела.':
      'Fermentativ reaksiya tezligi har doim tana harorati oʻzgarishiga toʻgʻri proporsional.',
    'До 38 °С скорость растёт, а выше — падает: прямой пропорциональности нет.':
      '38 °C gacha tezlik oʻsadi, undan yuqorida — pasayadi: toʻgʻri proporsionallik yoʻq.',
    'растёт': 'oʻsadi',
    'падает': 'pasayadi',
    'Скорость ферментативной реакции повышается при повышении температуры тела до 38 °С.':
      'Tana harorati 38 °C gacha koʻtarilganda fermentativ reaksiya tezligi oshadi.',
    'До 38 °С кривая идёт вверх.': '38 °C gacha egri chiziq yuqoriga koʻtariladi.',
    '≈ 38 °С': '≈ 38 °C',
    'Скорость ферментативной реакции минимальна при температуре тела, равной 30 °С.':
      'Fermentativ reaksiya tezligi tana harorati 30 °C ga teng boʻlganda minimal.',
    'При 30 °С скорость — 12,5 усл. ед., а при 45 °С она ещё меньше — около 7.':
      '30 °C da tezlik — 12,5 shartli birl., 45 °C da esa u yanada kichikroq — 7 atrofida.',
    'Скорость ферментативной реакции изменяется в зависимости от температуры.':
      'Fermentativ reaksiya tezligi haroratga qarab oʻzgaradi.',
    'Скорость меняется с температурой: растёт до 38 °С и падает выше.':
      'Tezlik harorat bilan oʻzgaradi: 38 °C gacha oʻsadi va undan yuqorida pasayadi.',
    'Скорость ферментативной реакции замедляется, когда фермент денатурирует.':
      'Ferment denaturatsiyalanganda fermentativ reaksiya tezligi sekinlashadi.',
    'Это правда, но денатурацию фермента не изучали: на графике только скорость реакции.':
      'Bu toʻgʻri, lekin ferment denaturatsiyasi oʻrganilmagan: grafikda faqat reaksiya tezligi.',

    // ── Chart 25: Baleen Whales ─────────────────────────────────────────────
    'Усатые киты': 'Moʻylovli kitlar',
    'Численность крупных усатых китов в 1920–1990 гг.':
      '1920–1990-yillarda yirik moʻylovli kitlar soni',
    'Годы': 'Yillar',
    'Численность крупных усатых китов, тыс. особей':
      'Yirik moʻylovli kitlar soni, ming individ',
    'Популяция синего кита в 1920 г. составляла около 800 тысяч особей.':
      '1920-yilda koʻk kit populyatsiyasi taxminan 800 ming individni tashkil etgan.',
    'На графике все крупные усатые киты вместе — сколько из них синих, неизвестно.':
      'Grafikda barcha yirik moʻylovli kitlar birgalikda — ulardan nechtasi koʻk kit ekanligi nomaʼlum.',
    'Мораторий на китобойный промысел привёл к росту численности китообразных.':
      'Kit ovlashga qoʻyilgan moratoriy kitsimonlar sonining ortishiga olib keldi.',
    'О моратории на графике ничего нет — только численность по годам.':
      'Grafikda moratoriy haqida hech narsa yoʻq — faqat yillar boʻyicha son.',
    'Численность китов на протяжении XX века не поднималась выше 800 тысяч особей.':
      'XX asr davomida kitlar soni 800 ming individdan yuqoriga koʻtarilmagan.',
    'График начинается в 1920 и кончается в 1990 году: про 1900–1919 и 1991–2000 годы данных нет.':
      'Grafik 1920-yilda boshlanadi va 1990-yilda tugaydi: 1900–1919 va 1991–2000-yillar haqida maʼlumot yoʻq.',
    'С 1970 по 1990 гг. отмечался медленный прирост численности крупных китообразных.':
      '1970-yildan 1990-yilgacha yirik kitsimonlar sonining sekin ortishi qayd etilgan.',
    'С 1970 по 1990 год — примерно со 150 до 180 тыс.: численность растёт медленно.':
      '1970-yildan 1990-yilgacha — taxminan 150 dan 180 minggacha: son sekin oʻsmoqda.',
    'В конце XX века численность крупных усатых китов была в несколько раз ниже их численности в начале XX века.':
      'XX asr oxirida yirik moʻylovli kitlar soni XX asr boshidagi sonidan bir necha baravar past boʻlgan.',
    'В 1990 году — около 180 тыс., в 1920-м — около 785 тыс.: в четыре с лишним раза меньше.':
      '1990-yilda — taxminan 180 ming, 1920-yilda — taxminan 785 ming: toʻrt baravardan koʻproq kam.',

    // ── Chart 26: Soil Humus ────────────────────────────────────────────────
    'Гумус в почве': 'Tuproqdagi gumus',
    'Содержание гумуса на разной глубине в дерново-подзолистой почве и чернозёме':
      'Chimli-podzol tuproq va qoratuproqda turli chuqurlikdagi gumus miqdori',
    'Глубина почвы, см': 'Tuproq chuqurligi, sm',
    'Содержание гумуса, %': 'Gumus miqdori, %',
    'чернозём': 'qoratuproq',
    'дерново-подзолистая почва': 'chimli-podzol tuproq',
    'Урожайность растений на чернозёме будет выше, чем на дерново-подзолистой почве.':
      'Qoratuproqda oʻsimliklar hosildorligi chimli-podzol tuproqdagiga qaraganda yuqoriroq boʻladi.',
    'Чернозём и правда плодороднее, но урожайность не измеряли — только содержание гумуса.':
      'Qoratuproq chindan ham unumdorroq, lekin hosildorlik oʻlchanmagan — faqat gumus miqdori.',
    'С глубиной содержание гумуса в обоих типах почв снижается.':
      'Chuqurlashgan sari har ikki turdagi tuproqda gumus miqdori pasayadi.',
    'Обе линии с глубиной идут вниз.': 'Ikkala chiziq ham chuqurlashgan sari pastga tushadi.',
    'Содержание гумуса в поверхностном слое чернозёма более чем в два раза превышает содержание гумуса в дерново-подзолистой почве.':
      'Qoratuproqning yuza qatlamidagi gumus miqdori chimli-podzol tuproqdagi gumus miqdoridan ikki baravardan koʻproq oshadi.',
    'У поверхности в чернозёме 7,1 % гумуса, в дерново-подзолистой почве — 3,4 %: больше чем вдвое.':
      'Yuzada qoratuproqda 7,1 % gumus, chimli-podzol tuproqda — 3,4 %: ikki baravardan koʻproq.',
    'Мощность гумусового горизонта в чернозёме намного больше, чем в дерново-подзолистой почве.':
      'Qoratuproqda gumus gorizontining qalinligi chimli-podzol tuproqdagidan ancha katta.',
    'Это правда, но границ почвенных горизонтов на графике нет — только содержание гумуса на разной глубине.':
      'Bu toʻgʻri, lekin grafikda tuproq gorizontlari chegaralari yoʻq — faqat turli chuqurlikdagi gumus miqdori.',
    'Снижение содержания гумуса связано с уменьшением количества корней растений и бактерий с глубиной.':
      'Gumus miqdorining pasayishi chuqurlik bilan oʻsimlik ildizlari va bakteriyalar sonining kamayishi bilan bogʻliq.',
    'Скорее всего, так и есть, но корни и бактерии не изучали.':
      'Ehtimol shundaydir, lekin ildizlar va bakteriyalar oʻrganilmagan.',

    // ── Chart 27: Atmospheric CO2 ───────────────────────────────────────────
    'CO₂ в атмосфере': 'Atmosferadagi CO₂',
    'Концентрация углекислого газа в атмосфере (по данным обсерватории Мауна-Лоа)':
      'Atmosferadagi karbonat angidrid konsentratsiyasi (Mauna-Loa rasadxonasi maʼlumotlari boʻyicha)',
    'ppm — миллионная доля; 1 ppm = 0,0001 %.': 'ppm — milliondan bir ulush; 1 ppm = 0,0001 %.',
    'Год': 'Yil',
    'На планете наблюдается усиление парникового эффекта из-за повышения концентрации углекислого газа.':
      'Sayyorada karbonat angidrid konsentratsiyasi oshishi tufayli issiqxona effektining kuchayishi kuzatilmoqda.',
    'Это правда, но температуру и парниковый эффект график не показывает — только концентрацию CO₂.':
      'Bu toʻgʻri, lekin grafik harorat va issiqxona effektini koʻrsatmaydi — faqat CO₂ konsentratsiyasini.',
    'На протяжении XX века концентрация углекислого газа не поднималась выше 370 ppm.':
      'XX asr davomida karbonat angidrid konsentratsiyasi 370 ppm dan yuqoriga koʻtarilmagan.',
    'Измерения начинаются в 1958 году: что было с 1900 по 1957 год, неизвестно.':
      'Oʻlchovlar 1958-yilda boshlanadi: 1900-yildan 1957-yilgacha nima boʻlgani nomaʼlum.',
    'К 2020 году концентрация углекислого газа в атмосфере стала выше 0,041 %.':
      '2020-yilga kelib atmosferada karbonat angidrid konsentratsiyasi 0,041 % dan yuqori boʻldi.',
    'В 2020 году — около 413 ppm, то есть 0,0413 %: больше 0,041 %.':
      '2020-yilda — taxminan 413 ppm, yaʼni 0,0413 %: 0,041 % dan katta.',
    'На протяжении всего периода наблюдений наблюдается рост концентрации углекислого газа.':
      'Butun kuzatish davri mobaynida karbonat angidrid konsentratsiyasining oʻsishi kuzatiladi.',
    'Кривая всё время идёт вверх: с 315 ppm в 1958 году до 413 в 2020-м.':
      'Egri chiziq doimo yuqoriga koʻtariladi: 1958-yildagi 315 ppm dan 2020-yildagi 413 gacha.',
    'Рост концентрации CO₂ свидетельствует об усилении техногенного загрязнения воздуха.':
      'CO₂ konsentratsiyasining oʻsishi havoning texnogen ifloslanishi kuchayganidan dalolat beradi.',
    'Скорее всего, так и есть, но источников углекислого газа на графике нет.':
      'Ehtimol shundaydir, lekin grafikda karbonat angidrid manbalari koʻrsatilmagan.',

    // ── Chart 28: Cockroach Resistance ──────────────────────────────────────
    'Устойчивость тараканов': 'Suvaraklar chidamliligi',
    'Формирование устойчивости популяции рыжего таракана к инсектициду хлорпирифосу':
      'Sariq suvarak populyatsiyasida xlorpirifos insektitsidiga chidamlilikning shakllanishi',
    'Срок наблюдения, лет': 'Kuzatish muddati, yillar',
    'Доля устойчивых особей, %': 'Chidamli individlar ulushi, %',
    'применяли инсектицид': 'insektitsid qoʻllanilgan',
    'Применение хлорпирифоса вызывает возникновение мутаций, приводящих к устойчивости тараканов к пестициду.':
      'Xlorpirifosni qoʻllash suvaraklarda pestitsidga chidamlilikka olib keluvchi mutatsiyalar paydo boʻlishini keltirib chiqaradi.',
    'Мутации не изучали. К тому же инсектицид не вызывает мутации, а отбирает тех, кто уже устойчив.':
      'Mutatsiyalar oʻrganilmagan. Qolaversa, insektitsid mutatsiyalarni keltirib chiqarmaydi, balki allaqachon chidamli boʻlganlarini saralab oladi.',
    'После начала применения инсектицида доля устойчивых к нему особей выросла за 6 месяцев более чем в 40 раз.':
      'Insektitsidni qoʻllash boshlangandan soʻng unga chidamli individlar ulushi 6 oy ichida 40 baravardan koʻproq oshdi.',
    'На 2-й год — около 1,5 % устойчивых, через полгода (2,5) — 84 %: больше чем в 40 раз.':
      '2-yilda — taxminan 1,5 % chidamlilar, yarim yildan keyin (2,5) — 84 %: 40 baravardan koʻproq.',
    'Инсектицид перестали применять вследствие его низкой эффективности в данной популяции тараканов.':
      'Ushbu suvaraklar populyatsiyasida samaradorligi past boʻlgani sababli insektitsidni qoʻllash toʻxtatildi.',
    'Почему перестали применять, не сказано — на диаграмме только доля устойчивых.':
      'Nima uchun qoʻllash toʻxtatilgani aytilmagan — diagrammada faqat chidamlilar ulushi.',
    'После окончания применения пестицида доля устойчивых к нему тараканов неуклонно снижалась в течение года.':
      'Pestitsidni qoʻllash tugaganidan keyin bir yil davomida unga chidamli suvaraklar ulushi ogʻishmay pasayib bordi.',
    'С 3-го по 4-й год: 78 → 70 → 67 → 50 → 24 % — каждый раз меньше.':
      '3-yildan 4-yilgacha: 78 → 70 → 67 → 50 → 24 % — har safar kamroq.',
    'Количество устойчивых к хлорпирифосу насекомых было самым высоким через 9 месяцев после начала применения препарата.':
      'Xlorpirifosga chidamli hasharotlar soni preparat qoʻllanilish boshlanganidan 9 oy oʻtgach eng yuqori boʻlgan.',
    'Через 9 месяцев была наибольшей доля устойчивых, а их число не считали: размер популяции неизвестен.':
      '9 oydan keyin chidamlilar ulushi eng katta boʻlgan, ularning soni esa sanalmagan: populyatsiya hajmi nomaʼlum.',

    // ── Chart 29: Malaria Men & Women ───────────────────────────────────────
    'Малярия у мужчин и женщин': 'Erkaklar va ayollarda bezgak',
    'Заболеваемость малярией с учётом пола в странах Юго-Восточной Азии':
      'Janubi-Sharqiy Osiyo mamlakatlarida jinsni hisobga olgan holda bezgak bilan kasallanish',
    'Бангладеш': 'Bangladesh',
    'КНДР': 'KXDR',
    'Индия': 'Hindiston',
    'Мьянма': 'Myanma',
    'Непал': 'Nepal',
    'Таиланд': 'Tailand',
    'Доля среди заболевших, %': 'Kasallanganlar orasidagi ulush, %',
    'Во всех представленных странах региона доля мужчин среди заболевших малярией превышает долю женщин.':
      'Mintaqaning taqdim etilgan barcha mamlakatlarida bezgak bilan kasallanganlar orasida erkaklar ulushi ayollar ulushidan oshadi.',
    'Мужчин среди заболевших везде больше половины — от 57 до 93 %.':
      'Kasallanganlar orasida hamma joyda erkaklar yarmidan koʻp — 57 dan 93 % gacha.',
    'Наименьшее количество случаев заболевания малярией среди женщин отмечается в Непале.':
      'Ayollar orasida bezgak bilan kasallanishning eng kam holatlari Nepalda qayd etiladi.',
    'В Непале самая маленькая доля женщин среди заболевших — 7,5 %. Но число случаев на диаграмме не дано.':
      'Nepalda kasallanganlar orasida ayollar ulushi eng kichik — 7,5 %. Lekin holatlar soni diagrammada berilmagan.',
    'Среди рассмотренных стран наименьшая разница в заболеваемости между мужчинами и женщинами наблюдается в Индии.':
      'Koʻrib chiqilgan mamlakatlar orasida erkaklar va ayollar oʻrtasida kasallanishdagi eng kichik farq Hindistonda kuzatiladi.',
    'В Индии 57,3 и 42,7 % — разница 14,6 %, меньше, чем в других странах.':
      'Hindistonda 57,3 va 42,7 % — farq 14,6 %, boshqa mamlakatlarnikidan kichik.',
    'Более высокий риск заболевания мужчин малярией связан с их работой на открытом воздухе.':
      'Erkaklarning bezgak bilan kasallanish xavfi yuqoriroq boʻlishi ularning ochiq havoda ishlashi bilan bogʻliq.',
    'Причины на диаграмме не указаны — только доли мужчин и женщин среди заболевших.':
      'Diagrammada sabablar koʻrsatilmagan — faqat kasallanganlar orasidagi erkaklar va ayollar ulushi.',
    'Женщины чаще мужчин используют средства защиты от малярийных комаров.':
      'Ayollar erkaklarga qaraganda bezgak chivinlaridan himoya vositalaridan tez-tez foydalanadi.',
    'Средства защиты не изучали.': 'Himoya vositalari oʻrganilmagan.',

    // ── Chart 30: Glucose & Stress ──────────────────────────────────────────
    'Глюкоза и стресс': 'Glyukoza va stress',
    'Концентрация глюкозы в крови мышей разных линий до и после стресса':
      'Stressdan oldin va keyin turli liniyadagi sichqonlar qonidagi glyukoza konsentratsiyasi',
    'Дикий тип': 'Yovvoyi tur',
    'Нокаут по переносчику\nнорадреналина': 'Noradrenalin tashuvchisi\nboʻyicha nokaut',
    'Концентрация глюкозы, мг/дл': 'Glyukoza konsentratsiyasi, mg/dl',
    'до стресса': 'stressdan oldin',
    'после стресса': 'stressdan keyin',
    'Концентрация глюкозы в крови мышей дикого типа возрастает после стресса.':
      'Yovvoyi turdagi sichqonlar qonida glyukoza konsentratsiyasi stressdan keyin ortadi.',
    'У дикого типа — около 145 мг/дл до стресса и 160 после.':
      'Yovvoyi turda — stressdan oldin taxminan 145 mg/dl va keyin 160.',
    'После стресса уровень глюкозы в крови нокаутных по переносчику норадреналина мышей возрастает сильнее, чем у мышей дикого типа.':
      'Stressdan keyin noradrenalin tashuvchisi boʻyicha nokaut sichqonlar qonida glyukoza darajasi yovvoyi turdagi sichqonlarnikiga qaraganda kuchliroq ortadi.',
    'У нокаутных — прибавка около 40 мг/дл (157 → 196), у дикого типа — около 15.':
      'Nokautlarda — taxminan 40 mg/dl qoʻshimcha (157 → 196), yovvoyi turda — 15 atrofida.',
    'Норадреналин вызывает повышение уровня глюкозы в крови на фоне стресса.':
      'Noradrenalin stress fonida qonda glyukoza darajasining oshishini keltirib chiqaradi.',
    'Норадреналин и правда повышает глюкозу, но в опыте его не измеряли и не вводили — сравнивали две линии мышей.':
      'Noradrenalin chindan ham glyukozani oshiradi, lekin tajribada u oʻlchanmagan va kiritilmagan — ikkita sichqon liniyasi taqqoslangan.',
    'У нокаутных по переносчику норадреналина мышей нарушается выработка инсулина.':
      'Noradrenalin tashuvchisi boʻyicha nokaut sichqonlarda insulin ishlab chiqarilishi buziladi.',
    'Инсулин не измеряли.': 'Insulin oʻlchanmagan.',
    'Стресс негативно влияет на механизмы регуляции уровня глюкозы в крови мышей обеих изученных линий.':
      'Stress oʻrganilgan har ikkala liniyadagi sichqonlar qonida glyukoza darajasini boshqarish mexanizmlariga salbiy taʼsir koʻrsatadi.',
    'Видно только, что глюкоза после стресса выше; механизмы регуляции не изучали.':
      'Faqat stressdan keyin glyukoza yuqoriroq ekani koʻrinadi; boshqarish mexanizmlari oʻrganilmagan.',

    // ── Chart 31: T-Killers & Substance X ───────────────────────────────────
    'Т-киллеры и вещество Х': 'T-killerlar va X moddasi',
    'Содержание Т-лимфоцитов-киллеров в тимусе здоровых и больных раком мышей при употреблении вещества Х':
      'X moddasi isteʼmol qilinganda sogʻlom va saraton bilan kasallangan sichqonlar timusidagi T-limfotsit-killerlar miqdori',
    'Мышам с опухолью и здоровым мышам (контроль) давали пить чистую воду или воду с веществом Х; через 14 дней брали на анализ тимус.':
      'Oʻsmali sichqonlarga va sogʻlom sichqonlarga (nazorat) toza suv yoki X moddali suv ichirishdi; 14 kundan keyin tahlil uchun timusni olishdi.',
    'Опухоль': 'Oʻsma',
    'Т-лимфоциты-киллеры в тимусе, %': 'Timusdagi T-limfotsit-killerlar, %',
    'чистая вода': 'toza suv',
    'вода с веществом Х': 'X moddali suv',
    'Вещество Х способствует увеличению содержания Т-лимфоцитов-киллеров в тимусе.':
      'X moddasi timusda T-limfotsit-killerlar miqdorining ortishiga yordam beradi.',
    'С веществом Х Т-киллеров примерно вдвое больше: 0,39 против 0,19 % у здоровых и 0,35 против 0,16 % при опухоли.':
      'X moddasi bilan T-killerlar taxminan ikki baravar koʻp: sogʻlomlarda 0,19 % ga qarshi 0,39 % va oʻsmada 0,16 % ga qarshi 0,35 %.',
    'Наличие опухоли приводит к незначительному снижению содержания Т-лимфоцитов-киллеров в тимусе.':
      'Oʻsma mavjudligi timusda T-limfotsit-killerlar miqdorining biroz pasayishiga olib keladi.',
    'С опухолью Т-киллеров немного меньше: 0,16 против 0,19 % и 0,35 против 0,39 %.':
      'Oʻsma bilan T-killerlar biroz kamroq: 0,19 % ga qarshi 0,16 % va 0,39 % ga qarshi 0,35 %.',
    'Вещество Х ослабляет организм.': 'X moddasi organizmni kuchsizlantiradi.',
    'Состояние организма не оценивали — только долю Т-киллеров в тимусе.':
      'Organizm holati baholanmagan — faqat timusdagi T-killerlar ulushi.',
    'Тимус увеличивается из-за употребления вещества Х.': 'X moddasini isteʼmol qilish tufayli timus kattalashadi.',
    'Размер тимуса не измеряли.': 'Timus oʻlchami oʻlchanmagan.',
    'Вода стимулирует иммунный ответ организма.': 'Suv organizmning immun javobini ragʻbatlantiradi.',
    'Мышей без воды в опыте не было — сравнить не с чем.':
      'Tajribada suvsiz sichqonlar boʻlmagan — solishtiradigan narsa yoʻq.',

    // ── Chart 32: Vaccines & Mouse Mobility ─────────────────────────────────
    'Вакцины и подвижность мышей': 'Vaksinalar va sichqonlar harakatchanligi',
    'Влияние экспериментальных вакцин на двигательную активность мышей':
      'Eksperimental vaksinalarning sichqonlar harakat faolligiga taʼsiri',
    'Фотоэлемент считал, сколько раз мыши пересекли луч. Мышам вводили: I — белок, вызывающий иммунную реакцию (положительный контроль), II — физраствор (отрицательный контроль), III — вакцину 1, IV — вакцину 2.':
      'Fotoelement sichqonlar nurni necha marta kesib oʻtganini sanagan. Sichqonlarga quyidagilar yuborilgan: I — immun reaksiya uygʻotuvchi oqsil (musbat nazorat), II — fiziologik eritma (manfiy nazorat), III — 1-vaksina, IV — 2-vaksina.',
    'II\nфизраствор': 'II\nfiz. eritma',
    'III\nвакцина 1': 'III\n1-vaksina',
    'IV\nвакцина 2': 'IV\n2-vaksina',
    'Прерывания луча за 1 час': '1 soat ichida nurni uzishlar soni',
    'Двигательная активность мышей зависит от состояния иммунной системы.':
      'Sichqonlarning harakat faolligi immun tizim holatiga bogʻliq.',
    'Иммунную систему не изучали — только сколько мыши двигались после укола.':
      'Immun tizim oʻrganilmagan — faqat ukol qilingandan keyin sichqonlar qancha harakatlangani.',
    'Введение физраствора не влияет на двигательную активность мышей.':
      'Fiziologik eritma yuborish sichqonlarning harakat faolligiga taʼsir qilmaydi.',
    'Мышей без укола в опыте не было — сравнить физраствор не с чем.':
      'Tajribada ukol qilinmagan sichqonlar boʻlmagan — fiziologik eritmani solishtiradigan narsa yoʻq.',
    'Вакцины снижают двигательную активность мышей сильнее по сравнению с белком — положительным контролем.':
      'Vaksinalar musbat nazorat boʻlgan oqsilga qaraganda sichqonlarning harakat faolligini kuchliroq pasaytiradi.',
    'После вакцин — 900 и 700 прерываний луча, после белка — 1500.':
      'Vaksinalardan keyin — 900 va 700 ta nur uzilishi, oqsildan keyin — 1500 ta.',
    'Экспериментальные вакцины переносятся мышами тяжелее контрольного белка и потому опасны.':
      'Eksperimental vaksinalarni sichqonlar nazorat oqsiliga qaraganda ogʻirroq koʻtaradi va shuning uchun xavfli.',
    'Тяжесть и опасность не оценивали — только подвижность.':
      'Ogʻirlik va xavflilik baholanmagan — faqat harakatchanlik.',
    'По сравнению с действием вакцины 1 вакцина 2 сильнее влияет на двигательную активность мышей.':
      '1-vaksina taʼsiriga qaraganda 2-vaksina sichqonlarning harakat faolligiga kuchliroq taʼsir qiladi.',
    'Вакцина 2 — 700 прерываний, вакцина 1 — 900: вакцина 2 снижает подвижность сильнее.':
      '2-vaksina — 700 ta uzilish, 1-vaksina — 900 ta: 2-vaksina harakatchanlikni kuchliroq pasaytiradi.',

    // ── Chart 33: Neuron Density ────────────────────────────────────────────
    'Плотность нейронов': 'Neyronlar zichligi',
    'Плотность нервных клеток в головном мозге разных видов млекопитающих':
      'Turli sutemizuvchi turlari bosh miyasida nerv hujayralari zichligi',
    'Ёж обыкновенный': 'Oddiy tipratikan',
    'Мартышка зелёная': 'Yashil martishka',
    'Павиан гамадрил': 'Gamadril pavian',
    'Шимпанзе бонобо': 'Bonobo shimpanze',
    'Человек разумный': 'Aqlli odam',
    'Количество клеток в 0,1 мм³': '0,1 mm³ dagi hujayralar soni',
    'У человека самый большой объём головного мозга.':
      'Odam bosh miyasi eng katta hajmga ega.',
    'Объём мозга не измеряли — только плотность клеток. Да и по плотности человек не первый.':
      'Miya hajmi oʻlchanmagan — faqat hujayralar zichligi. Zichlik boʻyicha ham odam birinchi emas.',
    'Объём головного мозга пропорционален плотности расположения нервных клеток.':
      'Bosh miya hajmi nerv hujayralari joylashuv zichligiga proporsional.',
    'Объёма мозга на диаграмме нет — сравнивать не с чем.':
      'Diagrammada miya hajmi yoʻq — solishtiradigan narsa yoʻq.',
    'Плотность нервных клеток в мозге является особенностью каждого из приведённых видов.':
      'Miyadagi nerv hujayralari zichligi keltirilgan turlarning har biriga xos xususiyat.',
    'У каждого вида своё значение: от 850 у ежа до 1844 у бонобо.':
      'Har bir turning oʻz qiymati bor: tipratikanda 850 dan bonoboda 1844 gacha.',
    'Плотность нервных клеток зависит от питания организма.':
      'Nerv hujayralari zichligi organizmning ovqatlanishiga bogʻliq.',
    'Питание не изучали.': 'Ovqatlanish oʻrganilmagan.',
    'Плотность расположения нервных клеток у ежа меньше, чем у приматов.':
      'Tipratikanda nerv hujayralarining joylashuv zichligi primatlarnikidan kichik.',
    'У ежа — около 850 клеток, у приматов — от 1632 до 1844.':
      'Tipratikanda — 850 atrofida hujayra, primatlarda — 1632 dan 1844 gacha.',

    // ── Chart 34: SARS-CoV-2 Antibodies ─────────────────────────────────────
    'Антитела к SARS-CoV-2': 'SARS-CoV-2 ga qarshi antitanalar',
    'Титры антител против коронавируса SARS-CoV-2 в крови мышей':
      'Sichqonlar qonida SARS-CoV-2 koronavirusiga qarshi antitanalar titrlari',
    'Мышей вакцинировали в дозе 1×10⁵ или 1×10⁶ у. е.':
      'Sichqonlar 1×10⁵ yoki 1×10⁶ sh. b. dozada vaksina qilingan.',
    'Дни после вакцинации': 'Vaksinatsiyadan keyingi kunlar',
    'Титр антител': 'Antitanalar titri',
    '1×10⁵ у. е.': '1×10⁵ sh. b.',
    '1×10⁶ у. е.': '1×10⁶ sh. b.',
    'Концентрация 1×10⁵ у. е. вызывает меньший прирост титра антител у мышей по сравнению с концентрацией 1×10⁶ у. е.':
      '1×10⁵ sh. b. konsentratsiya 1×10⁶ sh. b. konsentratsiyaga qaraganda sichqonlarda antitanalar titrining kichikroq ortishini keltirib chiqaradi.',
    'В каждый день столбец дозы 1×10⁵ ниже столбца дозы 1×10⁶.':
      'Har bir kunda 1×10⁵ doza ustuni 1×10⁶ doza ustunidan pastroq.',
    'Использованная в эксперименте вакцина эффективно защищает человека от коронавирусной инфекции.':
      'Eksperimentda qoʻllanilgan vaksina odamni koronavirus infeksiyasidan samarali himoya qiladi.',
    'Опыт ставили на мышах и измеряли титр антител, а не защиту от болезни, тем более у человека.':
      'Tajriba sichqonlarda oʻtkazilgan va kasallikdan himoya emas, antitanalar titri oʻlchangan, buning ustiga odamda ham emas.',
    'После 140-го дня рост титра антител прекращается у вакцинированных мышей.':
      'Vaksina qilingan sichqonlarda 140-kundan keyin antitanalar titrining oʻsishi toʻxtaydi.',
    'После 140-го дня не измеряли: что было дальше, неизвестно.':
      '140-kundan keyin oʻlchanmagan: keyin nima boʻlgani nomaʼlum.',
    'На 14-й день титр антител недостаточен для иммунного ответа у мышей, вакцинированных в дозе 1×10⁵ или 1×10⁶ у. е.':
      '1×10⁵ yoki 1×10⁶ sh. b. dozada vaksina qilingan sichqonlarda 14-kuni antitanalar titri immun javob uchun yetarli emas.',
    'Какой титр достаточен для иммунного ответа, не сказано.':
      'Immun javob uchun qaysi titr yetarli ekanligi aytilmagan.',
    'Все использованные дозы вакцины показывают прирост титра антител по сравнению с контролем.':
      'Vaksinaning qoʻllanilgan barcha dozalari nazoratga nisbatan antitanalar titrining ortishini koʻrsatadi.',
    'Все столбцы обеих доз выше контрольного (1,61).':
      'Har ikkala dozaning barcha ustunlari nazoratnikidan (1,61) balandroq.',

    // ── Chart 35: Game Animals ──────────────────────────────────────────────
    'Охотничьи животные': 'Ov hayvonlari',
    'Соотношение фактической и потенциальной численности популяций животных, на которых разрешена охота в России':
      'Rossiyada ovlashga ruxsat etilgan hayvonlar populyatsiyalarining haqiqiy va potensial soni nisbati',
    'Северный олень': 'Shimol bugʻusi',
    'Косуля': 'Yelik',
    'Лось': 'Los',
    'Кабан': 'Yovvoyi choʻchqa (toʻngʻiz)',
    'Благородный олень': 'Asl bugʻu',
    'Горный козёл': 'Togʻ echkisi',
    'Овцебык': 'Qoʻyhoʻkiz',
    'Число особей': 'Individlar soni',
    'фактическая': 'haqiqiy',
    'потенциальная': 'potensial',
    'Наименьший размер популяции среди изученных животных отмечен у овцебыка.':
      'Oʻrganilgan hayvonlar orasida eng kichik populyatsiya hajmi qoʻyhoʻkizda qayd etilgan.',
    'Фактическая численность овцебыка — около 40 особей, меньше, чем у всех остальных.':
      'Qoʻyhoʻkizning haqiqiy soni — taxminan 40 ta individ, qolganlarning barchasidan kam.',
    'Больше всего люди охотятся на овцебыков.': 'Odamlar eng koʻp qoʻyhoʻkizlarni ovlaydi.',
    'Сколько животных добывают охотники, на диаграмме нет — только их численность.':
      'Ovchilar qancha hayvon tutishi diagrammada yoʻq — faqat ularning soni.',
    'Фактическая численность всех изученных животных намного ниже их потенциальной численности.':
      'Oʻrganilgan barcha hayvonlarning haqiqiy soni ularning potensial sonidan ancha past.',
    'У каждого вида фактическая численность в 4–14 раз меньше потенциальной.':
      'Har bir turda haqiqiy son potensial sondan 4–14 baravar kam.',
    'Горные козлы встречаются чаще, чем прогнозируют учёные.':
      'Togʻ echkilari olimlar prognoz qilganidan tez-tez uchraydi.',
    'Прогнозов учёных на диаграмме нет — только фактическая и потенциальная численность.':
      'Diagrammada olimlar prognozlari yoʻq — faqat haqiqiy va potensial son.',
    'Все представленные виды животных занесены в Красную книгу России.':
      'Taqdim etilgan barcha hayvon turlari Rossiya Qizil kitobiga kiritilgan.',
    'О Красной книге на диаграмме ничего нет.': 'Diagrammada Qizil kitob haqida hech narsa yoʻq.',

    // ── Chart 36: Saiga Males ───────────────────────────────────────────────
    'Самцы сайгака': 'Saygʻoq erkaklari',
    'Доля половозрелых самцов в популяциях сайгака Северо-Западного Прикаспия в 1998–2008 гг.':
      '1998–2008-yillarda Shimoli-Gʻarbiy Kaspiyboʻyi saygʻoq populyatsiyalarida jinsiy yetuk erkaklar ulushi',
    'Доля половозрелых самцов, %': 'Jinsiy yetuk erkaklar ulushi, %',
    'В 2004 году не зафиксировано ни одного половозрелого самца сайгака.':
      '2004-yilda birorta ham jinsiy yetuk saygʻoq erkagi qayd etilmagan.',
    'В 2004 году доля половозрелых самцов — 0 %: ни одного не нашли.':
      '2004-yilda jinsiy yetuk erkaklar ulushi — 0 %: birortasi ham topilmagan.',
    'Чем теплее был год, тем больше половозрелых сайгаков обнаруживалось в популяции.':
      'Yil qanchalik iliq boʻlgan boʻlsa, populyatsiyada shunchalik koʻp jinsiy yetuk saygʻoqlar aniqlangan.',
    'Погоду по годам не приводят — на диаграмме только годы и доля самцов.':
      'Yillar boʻyicha ob-havo keltirilmagan — diagrammada faqat yillar va erkaklar ulushi.',
    'Условия обитания копытных улучшались с течением времени.':
      'Vaqt oʻtishi bilan tuyoqlilarning yashash sharoitlari yaxshilangan.',
    'Условия обитания не изучали — только долю половозрелых самцов.':
      'Yashash sharoitlari oʻrganilmagan — faqat jinsiy yetuk erkaklar ulushi.',
    'Численность половозрелых самцов сайгака изменяется пропорционально численности популяции.':
      'Jinsiy yetuk saygʻoq erkaklari soni populyatsiya soniga proporsional ravishda oʻzgaradi.',
    'Дана доля самцов, а не их число, и численность популяции неизвестна.':
      'Erkaklar soni emas, ulushi berilgan va populyatsiya soni nomaʼlum.',
    'Доля половозрелых самцов сайгака выросла в 2006 году по сравнению с предыдущим годом.':
      '2006-yilda jinsiy yetuk saygʻoq erkaklari ulushi oldingi yilga nisbatan oshgan.',
    'В 2005 году — около 5,8 %, в 2006-м — около 10,8 %: доля выросла почти вдвое.':
      '2005-yilda — taxminan 5,8 %, 2006-yilda — taxminan 10,8 %: ulush deyarli ikki baravar oshgan.',

    // ── Chart 37: Amphipods & Acanthella ────────────────────────────────────
    'Бокоплавы и акантеллы': 'Yonbosh suzarlar va akantellalar',
    'Поведение здоровых и заражённых акантеллами рачков-бокоплавов в чистой воде и в воде с запахом хищника (форели)':
      'Toza suvda va yirtqich (forel) hidi bor suvda sogʻlom hamda akantella bilan zararlangan yonbosh suzar qisqichbaqachalarning xulq-atvori',
    'Акантеллы — паразитические черви.': 'Akantellalar — parazit chuvalchanglar.',
    'Здоровые': 'Sogʻlomlar',
    'Заражённые акантеллами': 'Akantellalar bilan zararlanganlar',
    'Доля бокоплавов вне укрытия': 'Boshpanadan tashqaridagi yonbosh suzarlar ulushi',
    'до добавления воды': 'suv qoʻshilishidan oldin',
    'после чистой воды': 'toza suvdan keyin',
    'до добавления воды (опыт 2)': 'suv qoʻshilishidan oldin (2-tajriba)',
    'после воды с запахом хищника': 'yirtqich hidli suvdan keyin',
    'Вне укрытий доля бокоплавов, заражённых акантеллами, во всех вариантах эксперимента ниже, чем здоровых рачков.':
      'Eksperimentning barcha variantlarida boshpanalardan tashqarida akantellalar bilan zararlangan yonbosh suzarlar ulushi sogʻlom qisqichbaqachalarnikidan past.',
    'Каждый столбец заражённых ниже такого же столбца здоровых: например, 0,39 против 0,58.':
      'Zararlanganlarning har bir ustuni sogʻlomlarning xuddi shunday ustunidan past: masalan, 0,58 ga qarshi 0,39.',
    'При добавлении воды с запахом хищника доля заражённых паразитами рачков снижается.':
      'Yirtqich hidli suv qoʻshilganda parazitlar bilan zararlangan qisqichbaqachalar ulushi kamayadi.',
    'Снижается доля заражённых рачков вне укрытия, а сколько среди всех рачков заражённых, не изучали.':
      'Boshpanadan tashqaridagi zararlangan qisqichbaqachalar ulushi kamayadi, barcha qisqichbaqachalar orasida nechtasi zararlangani esa oʻrganilmagan.',
    'В среднем 40 % здоровых бокоплавов до экспериментального воздействия прячутся в укрытиях.':
      'Eksperimental taʼsirdan oldin sogʻlom yonbosh suzarlarning oʻrtacha 40 % i boshpanalarga yashirinadi.',
    'До воздействия вне укрытия 0,58 и 0,60 здоровых рачков — значит, в укрытиях около 40 %.':
      'Taʼsirdan oldin boshpanadan tashqarida 0,58 va 0,60 sogʻlom qisqichbaqacha — demak, boshpanalarda taxminan 40 %.',
    'Заражение акантеллами влияет на исследовательское поведение и подвижность рачков-бокоплавов.':
      'Akantellalar bilan zararlanish yonbosh suzar qisqichbaqachalarning tadqiqot xulq-atvori va harakatchanligiga taʼsir qiladi.',
    'Подвижность и исследовательское поведение не измеряли — только долю рачков вне укрытия.':
      'Harakatchanlik va tadqiqot xulq-atvori oʻlchanmagan — faqat boshpanadan tashqaridagi qisqichbaqachalar ulushi.',
    'Хищникам сложнее поймать заражённых акантеллами рачков, чем здоровых.':
      'Yirtqichlarga akantellalar bilan zararlangan qisqichbaqachalarni tutish sogʻlomlariga qaraganda qiyinroq.',
    'Хищников в опыте не было — только вода с их запахом.':
      'Tajribada yirtqichlar boʻlmagan — faqat ularning hidi bor suv.',

    // ── Chart 38: Drosophila Mutations ──────────────────────────────────────
    'Мутации у дрозофилы': 'Drozofiladagi mutatsiyalar',
    'Распределение количества несинонимичных мутаций в популяции плодовой мушки (Drosophila melanogaster)':
      'Meva pashshasi (Drosophila melanogaster) populyatsiyasida nosinonim mutatsiyalar sonining taqsimlanishi',
    'Несинонимичные мутации меняют последовательность аминокислот в кодируемом полипептиде.':
      'Nosinonim mutatsiyalar kodlanadigan polipeptiddagi aminokislotalar ketma-ketligini oʻzgartiradi.',
    'Количество мутаций в геноме': 'Genomdagi mutatsiyalar soni',
    'Количество особей': 'Individlar soni',
    'Каждая особь в исследуемой популяции являлась носителем по меньшей мере 580 геномных мутаций.':
      'Tadqiq etilayotgan populyatsiyadagi har bir individ kamida 580 ta genom mutatsiyasining tashuvchisi boʻlgan.',
    'Несинонимичные мутации — генные. Геномные (изменение числа хромосом) не изучали.':
      'Nosinonim mutatsiyalar — gen mutatsiyalari. Genom mutatsiyalari (xromosomalar sonining oʻzgarishi) oʻrganilmagan.',
    'Из популяции плодовой мушки было обследовано 12 особей для выявления количества несинонимичных мутаций.':
      'Nosinonim mutatsiyalar sonini aniqlash uchun meva pashshasi populyatsiyasidan 12 ta individ tekshirildi.',
    'Обследовано 72 особи — это сумма всех столбцов, а 12 — просто верх шкалы.':
      '72 ta individ tekshirilgan — bu barcha ustunlar yigʻindisi, 12 esa shunchaki shkalaning yuqori qismi.',
    'Большая часть особей имела в геноме одинаковые несинонимичные мутации.':
      'Individlarning koʻp qismi genomida bir xil nosinonim mutatsiyalarga ega boʻlgan.',
    'Считали, сколько мутаций у каждой особи, а одинаковые ли это мутации, неизвестно.':
      'Har bir individda nechta mutatsiya borligi sanalgan, ularning bir xil mutatsiyalar ekanligi esa nomaʼlum.',
    'Большая доля исследованных особей имела в геноме от 600 до 700 несинонимичных мутаций.':
      'Tekshirilgan individlarning katta ulushi genomida 600 dan 700 tagacha nosinonim mutatsiyalarga ega boʻlgan.',
    'От 600 до 700 мутаций — у 61 особи из 72.':
      '600 dan 700 tagacha mutatsiya — 72 individdan 61 tasida.',
    'Шесть исследованных особей имели в своём геноме более 700 несинонимичных мутаций.':
      'Tekshirilgan oltita individ oʻz genomida 700 dan ortiq nosinonim mutatsiyalarga ega boʻlgan.',
    'Больше 700 мутаций: 2 + 2 + 1 + 1 = 6 особей.':
      '700 dan ortiq mutatsiya: 2 + 2 + 1 + 1 = 6 ta individ.',

    // ── Chart 39: Aspirin & Stroke ──────────────────────────────────────────
    'Аспирин и инсульт': 'Aspirin va insult',
    'Частота инсультов и внутримозговых кровоизлияний у 75-летних пациентов при ежедневном приёме 100 мг аспирина или плацебо':
      'Har kuni 100 mg aspirin yoki platsebo qabul qilganda 75 yoshli bemorlarda insultlar va miya ichi qon quyilishlari chastotasi',
    'Ишемический инсульт': 'Ishemik insult',
    'Геморрагический инсульт': 'Gemorragik insult',
    'Другие внутримозговые кровоизлияния': 'Boshqa miya ichi qon quyilishlari',
    'Число случаев на 1000 человек': '1000 kishiga toʻgʻri keladigan holatlar soni',
    'аспирин': 'aspirin',
    'плацебо': 'platsebo',
    'Ежедневный приём аспирина снижает вероятность смерти от ишемического инсульта.':
      'Har kuni aspirin qabul qilish ishemik insultdan oʻlim ehtimolini kamaytiradi.',
    'Смертность не изучали — только число случаев инсульта.':
      'Oʻlim koʻrsatkichi oʻrganilmagan — faqat insult holatlari soni.',
    'Приём плацебо снижает частоту сосудистых нарушений у пожилых людей.':
      'Platsebo qabul qilish keksa odamlarda tomir buzilishlari chastotasini pasaytiradi.',
    'Группы без таблеток в опыте не было — сравнить плацебо не с чем.':
      'Tajribada tabletkasiz guruh boʻlmagan — platseboni solishtiradigan narsa yoʻq.',
    'У 75-летних пациентов, принимавших аспирин, частота случаев геморрагического инсульта была выше, чем у принимавших плацебо.':
      'Aspirin qabul qilgan 75 yoshli bemorlarda gemorragik insult holatlari chastotasi platsebo qabul qilganlarnikiga qaraganda yuqori boʻlgan.',
    'Геморрагический инсульт: 1,2 случая на 1000 с аспирином и 0,9 — с плацебо.':
      'Gemorragik insult: aspirin bilan 1000 tadan 1,2 holat va platsebo bilan — 0,9.',
    'Число случаев ишемического инсульта в обеих исследованных группах было в несколько раз выше, чем случаев геморрагического инсульта.':
      'Tadqiq etilgan har ikkala guruhda ham ishemik insult holatlari soni gemorragik insult holatlari sonidan bir necha baravar yuqori boʻlgan.',
    'Ишемический — 3,6 и 3,9 случая на 1000, геморрагический — 1,2 и 0,9: в 3–4,5 раза больше.':
      'Ishemik — 1000 tadan 3,6 va 3,9 holat, gemorragik — 1,2 va 0,9: 3–4,5 baravar koʻp.',
    'Снижение вязкости крови при ежедневном приёме аспирина в дозе 100 мг может вызвать мозговое кровотечение.':
      'Har kuni 100 mg dozada aspirin qabul qilganda qon yopishqoqligining pasayishi miyaga qon quyilishini keltirib chiqarishi mumkin.',
    'Это правда, но вязкость крови не измеряли — только число инсультов и кровоизлияний.':
      'Bu toʻgʻri, lekin qon yopishqoqligi oʻlchanmagan — faqat insultlar va qon quyilishlar soni.',

    // ── Table 40: Photosynthesis & Light ────────────────────────────────────
    'Фотосинтез и свет': 'Fotosintez va yorugʻlik',
    'Зависимость активности фотосинтеза от освещённости':
      'Fotosintez faolligining yoritilganlikka bogʻliqligi',
    'Растение освещали светом разной интенсивности и измеряли, сколько углекислого газа оно поглотило за 1 минуту. Каждый опыт повторяли 3 раза.':
      'Oʻsimlik turli jadallikdagi yorugʻlik bilan yoritilgan va 1 daqiqada qancha karbonat angidrid yutgani oʻlchangan. Har bir tajriba 3 marta takrorlangan.',
    'Серия опытов': 'Tajribalar seriyasi',
    'Свет, люмен': 'Yorugʻlik, lyumen',
    'Поглощено CO₂ за 1 мин, мл': '1 daqiqada yutilgan CO₂, ml',
    'Опыт 1': '1-tajriba',
    'Опыт 2': '2-tajriba',
    'Опыт 3': '3-tajriba',
    'В среднем': 'Oʻrtacha',
    'На активность фотосинтеза влияет концентрация углекислого газа.':
      'Fotosintez faolligiga karbonat angidrid konsentratsiyasi taʼsir qiladi.',
    'Влияет, но в опыте меняли только свет — концентрацию CO₂ не меняли.':
      'Taʼsir qiladi, lekin tajribada faqat yorugʻlik oʻzgartirilgan — CO₂ konsentratsiyasi oʻzgartirilmagan.',
    'Об активности фотосинтеза можно судить по объёму выделившегося кислорода.':
      'Fotosintez faolligi haqida ajralib chiqqan kislorod hajmiga qarab xulosa chiqarish mumkin.',
    'Можно, но в этом опыте измеряли поглощённый углекислый газ, а не кислород.':
      'Mumkin, lekin bu tajribada kislorod emas, yutilgan karbonat angidrid oʻlchangan.',
    'С возрастанием освещённости активность фотосинтеза увеличивается.':
      'Yoritilganlik ortishi bilan fotosintez faolligi oshadi.',
    'От 100 до 600 люмен поглощение CO₂ растёт: 16 → 36 → 50 → 68 → 86 → 101 мл.':
      '100 dan 600 lyumengacha CO₂ yutilishi oʻsadi: 16 → 36 → 50 → 68 → 86 → 101 ml.',
    'При освещении растений свыше 600 люмен объём поглощённого углекислого газа возрастает.':
      'Oʻsimliklarni 600 lyumendan ortiq yoritganda yutilgan karbonat angidrid hajmi ortadi.',
    'Свет ярче 600 люмен не проверяли — что будет дальше, неизвестно.':
      '600 lyumendan yorqinroq yorugʻlik tekshirilmagan — keyin nima boʻlishi nomaʼlum.',
    'Наибольший разброс данных наблюдается в опытах серии II.':
      'Maʼlumotlarning eng katta tarqoqligi II seriya tajribalarida kuzatiladi.',
    'В серии II — от 33 до 39 мл (разница 6), в остальных сериях — не больше 3.':
      'II seriyada — 33 dan 39 ml gacha (farq 6), qolgan seriyalarda — 3 dan oshmaydi.',

    // ── Table 41: Starling Clutch ───────────────────────────────────────────
    'Кладка скворца': 'Chugʻurchuq tuxum qoʻyishi',
    'Выживание птенцов скворца в зависимости от количества яиц в кладке':
      'Uyadagi tuxumlar soniga qarab chugʻurchuq polaponlarining omon qolishi',
    'Количество яиц в кладке': 'Uyadagi tuxumlar soni',
    'Доля выживших птенцов, %': 'Omon qolgan polaponlar ulushi, %',
    'Оптимальное количество яиц в кладке — 5, что обеспечивает максимальное воспроизведение особей в данной популяции скворцов.':
      'Uyadagi maqbul tuxumlar soni — 5 ta, bu mazkur chugʻurchuqlar populyatsiyasida individlarning maksimal qayta yaratilishini taʼminlaydi.',
    'Больше всего птенцов выживает при 5 яйцах: 5 × 0,80 = 4. При 4 яйцах — 3,3, при 6 — 3,2.':
      'Eng koʻp polapon 5 ta tuxumda omon qoladi: 5 × 0,80 = 4. 4 ta tuxumda — 3,3, 6 ta tuxumda — 3,2.',
    'Гибель птенцов скворца объясняется случайными факторами.':
      'Chugʻurchuq polaponlarining nobud boʻlishi tasodifiy omillar bilan izohlanadi.',
    'Причины гибели птенцов не изучали.': 'Polaponlarning nobud boʻlish sabablari oʻrganilmagan.',
    'Чем меньше в кладке яиц, тем ниже смертность птенцов скворца.':
      'Uyada tuxumlar qanchalik kam boʻlsa, chugʻurchuq polaponlarining oʻlimi shunchalik past.',
    'Доля выживших падает от 100 % при одном яйце до 32 % при девяти.':
      'Omon qolganlar ulushi bitta tuxumda 100 % dan toʻqqizta tuxumda 32 % gacha tushadi.',
    'Чем меньше птенцов в гнезде, тем чаще родители кормят каждого из птенцов.':
      'Uyada polaponlar qanchalik kam boʻlsa, ota-onalar har bir polaponni shunchalik tez-tez boqadi.',
    'Скорее всего, так и есть, но кормление птенцов в таблице не учитывали.':
      'Ehtimol shundaydir, lekin jadvalda polaponlarni boqish hisobga olinmagan.',
    'Количество яиц в кладке зависит от погодных условий и наличия корма.':
      'Uyadagi tuxumlar soni ob-havo sharoiti va ozuqa mavjudligiga bogʻliq.',
    'У птиц так и бывает, но ни погоды, ни корма в таблице нет.':
      'Qushlarda shunday boʻladi, lekin jadvalda na ob-havo, na ozuqa bor.',

    // ── Table 42: Ribosome Composition ──────────────────────────────────────
    'Состав рибосом': 'Ribosomalar tarkibi',
    'Состав и характеристики компонентов рибосом':
      'Ribosomalar tarkibiy qismlarining tarkibi va tavsiflari',
    'Субъединица': 'Subbirlik',
    'Коэффициент осаждения, S': 'Choʻkish koeffitsiyenti, S',
    'Нуклеотидов в РНК': 'RNK dagi nukleotidlar',
    'Белков': 'Oqsillar',
    'Прокариотическая рибосома': 'Prokariotik ribosoma',
    'П/малая': 'P/kichik',
    'П/большая': 'P/katta',
    'Эукариотическая рибосома': 'Eukariotik ribosoma',
    'Э/малая': 'E/kichik',
    'Э/большая': 'E/katta',
    'Прокариотические рибосомы оседают медленнее, чем эукариотические.':
      'Prokariotik ribosomalar eukariotiklarga qaraganda sekinroq choʻkadi.',
    'Коэффициент осаждения у субъединиц прокариот меньше: 30 и 50 S против 40 и 60 S — значит, они оседают медленнее.':
      'Prokariotlar subbirliklarining choʻkish koeffitsiyenti kichikroq: 40 va 60 S ga qarshi 30 va 50 S — demak, ular sekinroq choʻkadi.',
    'Большая субъединица прокариотической клетки и малая субъединица эукариотической содержат одинаковую долю белков.':
      'Prokariotik hujayraning katta subbirligi va eukariotik hujayraning kichik subbirligi bir xil ulushda oqsil saqlaydi.',
    'Белков в большой субъединице прокариот — 30 %, в малой субъединице эукариот — 55 %.':
      'Prokariotlar katta subbirligida oqsillar — 30 %, eukariotlar kichik subbirligida — 55 %.',
    'Прокариотические и эукариотические рибосомы имеют одинаковое количество молекул РНК.':
      'Prokariotik va eukariotik ribosomalar bir xil miqdorda RNK molekulalariga ega.',
    'В таблице — число нуклеотидов в РНК, а не число молекул РНК.':
      'Jadvalda — RNK molekulalari soni emas, RNK dagi nukleotidlar soni.',
    'В больших субъединицах рибосом на один белок приходится около 100 нуклеотидов РНК.':
      'Ribosomalarning katta subbirliklarida bitta oqsilga taxminan 100 ta RNK nukleotidi toʻgʻri keladi.',
    '3024 : 31 ≈ 98 и 4998 : 49 ≈ 102 — около 100 нуклеотидов на белок.':
      '3024 : 31 ≈ 98 va 4998 : 49 ≈ 102 — bitta oqsilga 100 atrofida nukleotid.',
    'В прокариотической рибосоме большая субъединица в 2 раза больше малой.':
      'Prokariotik ribosomada katta subbirlik kichigidan 2 baravar katta.',
    'Размеры субъединиц не даны. Почти вдвое отличается только длина РНК (3024 и 1542 нуклеотида).':
      'Subbirliklar oʻlchamlari berilmagan. Deyarli ikki baravar faqat RNK uzunligi farq qiladi (3024 va 1542 nukleotid).',

    // ── Table 43: Ions in Body & Sea ────────────────────────────────────────
    'Ионы в организме и в море': 'Organizmda va dengizda ionlar',
    'Содержание ионов в мышцах и плазме крови некоторых животных и в морской воде, ммоль/л':
      'Ayrim hayvonlarning mushaklari va qon plazmasida hamda dengiz suvidagi ionlar miqdori, mmol/l',
    'Крыса': 'Kalamush',
    'Крыса/мышцы': 'Kalamush/mushaklar',
    'Крыса/плазма': 'Kalamush/plazma',
    'плазма крови': 'qon plazmasi',
    'Лягушка': 'Baqa',
    'Лягушка/мышцы': 'Baqa/mushaklar',
    'Лягушка/плазма': 'Baqa/plazma',
    'Осьминог': 'Sakkizoyoq',
    'Осьминог/мышцы': 'Sakkizoyoq/mushaklar',
    'Осьминог/плазма': 'Sakkizoyoq/plazma',
    'Море': 'Dengiz',
    'Морская вода': 'Dengiz suvi',
    'В морской воде содержание всех исследуемых ионов больше, чем в организме любого из изучаемых животных.':
      'Dengiz suvida oʻrganilayotgan barcha ionlar miqdori tekshirilayotgan hayvonlarning istalgan birining organizmidagidan koʻproq.',
    'Нет: натрия в плазме осьминога больше, чем в море (525 и 440), а калия в мышцах всех животных больше, чем в морской воде.':
      'Yoʻq: sakkizoyoq plazmasida natriy dengizdagidan koʻproq (525 va 440), barcha hayvonlar mushaklarida esa kaliy dengiz suvidagidan koʻproq.',
    'В плазме крови млекопитающих содержание ионов натрия и хлора значительно превосходит их содержание в плазме моллюсков.':
      'Sutemizuvchilar qon plazmasida natriy va xlor ionlari miqdori mollyuskalar plazmasidagi miqdoridan sezilarli darajada oshadi.',
    'Наоборот: в плазме крысы — 145 и 116, у осьминога — 525 и 480 ммоль/л.':
      'Aksincha: kalamush plazmasida — 145 va 116, sakkizoyoqda — 525 va 480 mmol/l.',
    'Содержание ионов хлора и натрия в морской воде наиболее близко к концентрациям этих ионов в плазме крови осьминога.':
      'Dengiz suvidagi xlor va natriy ionlari miqdori sakkizoyoq qon plazmasidagi ushbu ionlar konsentratsiyalariga eng yaqin.',
    'В море: Na⁺ 440, Cl⁻ 535; в плазме осьминога — 525 и 480. У остальных — намного меньше.':
      'Dengizda: Na⁺ 440, Cl⁻ 535; sakkizoyoq plazmasida — 525 va 480. Qolganlarda — ancha kam.',
    'Высокое содержание ионов в морской воде свидетельствует о высокой проводимости электрического тока.':
      'Dengiz suvida ionlar miqdorining yuqoriligi elektr tokini yuqori oʻtkazuvchanligidan dalolat beradi.',
    'По физике это верно, но электропроводность в таблице не измеряли.':
      'Fizika boʻyicha bu toʻgʻri, lekin jadvalda elektr oʻtkazuvchanlik oʻlchanmagan.',
    'Содержание ионов кальция и магния в мышцах крысы ниже, чем в мышцах у остальных животных, представленных в таблице.':
      'Kalamush mushaklarida kalsiy va magniy ionlari miqdori jadvalda keltirilgan boshqa hayvonlar mushaklaridagidan pastroq.',
    'В мышцах крысы Ca²⁺ 1,5 и Mg²⁺ 11,0 — меньше, чем у лягушки (2,5 и 11,3) и осьминога (3,7 и 12,7).':
      'Kalamush mushaklarida Ca²⁺ 1,5 va Mg²⁺ 11,0 — baqaniki (2,5 va 11,3) hamda sakkizoyoqnikidan (3,7 va 12,7) kam.',

    // ── Table 44: Plasmolysis & Sucrose ─────────────────────────────────────
    'Плазмолиз и сахароза': 'Plazmoliz va saxaroza',
    'Влияние различных концентраций раствора сахарозы на плазмолиз':
      'Saxaroza eritmasining turli konsentratsiyalarining plazmolizga taʼsiri',
    'Концентрация сахарозы, М': 'Saxaroza konsentratsiyasi, M',
    'Осмотическое давление, атм': 'Osmotik bosim, atm',
    'Плазмолизированных клеток, %': 'Plazmolizlangan hujayralar, %',
    'При концентрации раствора сахарозы, равной 0,30 М, доля плазмолизированных клеток составит 1,5 %.':
      'Saxaroza eritmasi konsentratsiyasi 0,30 M ga teng boʻlganda plazmolizlangan hujayralar ulushi 1,5 % ni tashkil qiladi.',
    'Раствора 0,30 М в опыте не было: таблица начинается с 0,35 М.':
      'Tajribada 0,30 M li eritma boʻlmagan: jadval 0,35 M dan boshlanadi.',
    'Увеличение с 0,35 до 0,50 М концентрации сахарозы в растворе приводит к увеличению почти в 30 раз доли плазмолизированных клеток.':
      'Eritmada saxaroza konsentratsiyasining 0,35 dan 0,50 M gacha oshishi plazmolizlangan hujayralar ulushining deyarli 30 baravar ortishiga olib keladi.',
    '2,5 % → 74 %: 74 : 2,5 ≈ 29,6 — почти в 30 раз.':
      '2,5 % → 74 %: 74 : 2,5 ≈ 29,6 — deyarli 30 baravar.',
    'Максимальное увеличение доли плазмолизированных клеток наблюдается при увеличении с 0,45 до 0,50 М концентрации раствора сахарозы.':
      'Plazmolizlangan hujayralar ulushining maksimal ortishi saxaroza eritmasi konsentratsiyasi 0,45 dan 0,50 M gacha oshirilganda kuzatiladi.',
    'С 0,45 до 0,50 М доля растёт на 60,5 % (13,5 → 74,0), на других шагах — меньше.':
      '0,45 dan 0,50 M gacha ulush 60,5 % ga oʻsadi (13,5 → 74,0), boshqa qadamlarda — kamroq.',
    'С каждым увеличением на 0,05 М концентрации раствора сахарозы осмотическое давление скачкообразно убывает.':
      'Saxaroza eritmasi konsentratsiyasining har 0,05 M ga ortishi bilan osmotik bosim sakrashsimon kamayadi.',
    'Осмотическое давление растёт: 8,1 → 11,1 → … → 17,8 атм.':
      'Osmotik bosim oʻsadi: 8,1 → 11,1 → … → 17,8 atm.',
    'Увеличение осмотического давления приводит к гибели клеток.':
      'Osmotik bosimning ortishi hujayralarning halok boʻlishiga olib keladi.',
    'Гибель клеток не изучали: плазмолиз — ещё не гибель клетки.':
      'Hujayralarning halok boʻlishi oʻrganilmagan: plazmoliz — hali hujayra oʻlimi emas.',

    // ── Table 45: Plasma & Urine ────────────────────────────────────────────
    'Плазма и моча': 'Plazma va siydik',
    'Сравнительный состав плазмы крови, первичной и вторичной мочи':
      'Qon plazmasi, birlamchi va ikkilamchi siydikning qiyosiy tarkibi',
    'Составные вещества': 'Tarkibiy moddalar',
    'Плазма крови': 'Qon plazmasi',
    'Первичная моча': 'Birlamchi siydik',
    'Вторичная моча': 'Ikkilamchi siydik',
    'Белки, жиры, гликоген': 'Oqsillar, yogʻlar, glikogen',
    'отсутствует': 'mavjud emas',
    'Натрий (в составе солей)': 'Natriy (tuzlar tarkibida)',
    'Хлор (в составе солей)': 'Xlor (tuzlar tarkibida)',
    'Калий (в составе солей)': 'Kaliy (tuzlar tarkibida)',
    'Мочевая кислота': 'Siydik kislotasi',
    'Мочевина служит конечным веществом распада белков.':
      'Mochevina oqsillar parchalanishining yakuniy mahsuloti boʻlib xizmat qiladi.',
    'Верно, но откуда берётся мочевина, таблица не показывает — только сколько её в жидкостях.':
      'Toʻgʻri, lekin mochevina qayerdan olinishini jadval koʻrsatmaydi — faqat uning suyuqliklardagi miqdorini.',
    'Во вторичной моче максимально возрастает содержание мочевины.':
      'Ikkilamchi siydikda mochevina miqdori maksimal darajada ortadi.',
    'Мочевина: 0,03 → 2,0 — она прибавляет сильнее всех остальных веществ.':
      'Mochevina: 0,03 → 2,0 — u boshqa barcha moddalardan kuchliroq ortadi.',
    'Концентрация мочевой кислоты во вторичной моче в десять раз выше, чем в первичной моче.':
      'Ikkilamchi siydikda siydik kislotasi konsentratsiyasi birlamchi siydikdagidan oʻn baravar yuqori.',
    'Мочевая кислота: 0,004 → 0,05 — примерно в десять раз (точнее, в 12,5).':
      'Siydik kislotasi: 0,004 → 0,05 — taxminan oʻn baravar (aniqrogʻi, 12,5 baravar).',
    'Содержание солей в конечной моче значительно уменьшается.':
      'Yakuniy siydikda tuzlar miqdori sezilarli darajada kamayadi.',
    'Натрия, хлора и калия во вторичной моче больше, чем в первичной: солей не меньше, а больше.':
      'Ikkilamchi siydikda natriy, xlor va kaliy birlamchidagidan koʻproq: tuzlar kam emas, balki koʻproq.',
    'Глюкоза при реабсорбции поступает в кровь.':
      'Glyukoza reabsorbsiyada qonga oʻtadi.',
    'Верно, но куда девается глюкоза, таблица не показывает — видно только, что во вторичной моче её нет.':
      'Toʻgʻri, lekin glyukoza qayerga ketishini jadval koʻrsatmaydi — faqat ikkilamchi siydikda u yoʻqligi koʻrinadi.',

    // ── Table 46: Athlete Heart ─────────────────────────────────────────────
    'Сердце тренированного человека': 'Chiniqqan odamning yuragi',
    'Сравнение физиологических параметров мужчин 25 лет массой 70 кг':
      'Massasi 70 kg boʻlgan 25 yoshli erkaklarning fiziologik parametrlarini taqqoslash',
    'Параметр': 'Parametr',
    'Нетренированный': 'Chiniqmagan',
    'Тренированный': 'Chiniqqan',
    'Частота сердечных сокращений в покое, уд./мин':
      'Tinch holatda yurak urishi chastotasi, zarba/daq',
    'Максимальная частота сердечных сокращений, уд./мин':
      'Maksimal yurak urishi chastotasi, zarba/daq',
    'Ударный объём в покое, мл': 'Tinch holatdagi zarb hajmi, ml',
    'Объём сердца, мл': 'Yurak hajmi, ml',
    'Масса сердца, г': 'Yurak massasi, g',
    'Объём крови, л': 'Qon hajmi, l',
    'Тренировки повышают общую выносливость человека.':
      'Mashgʻulotlar odamning umumiy chidamliligini oshiradi.',
    'Это правда, но выносливость в таблице не измеряли — только параметры сердца и крови.':
      'Bu toʻgʻri, lekin jadvalda chidamlilik oʻlchanmagan — faqat yurak va qon parametrlari.',
    'Ударный объём сердца в покое прямо пропорционален его объёму.':
      'Tinch holatda yurakning zarb hajmi uning hajmiga toʻgʻri proporsional.',
    'Ударный объём — десятая часть объёма сердца у обоих: 70 из 700 и 140 из 1400 мл.':
      'Zarb hajmi ikkalasida ham yurak hajmining oʻndan bir qismi: 700 dan 70 va 1400 dan 140 ml.',
    'Объём крови тренированного человека в 1,3 раза больше, чем у нетренированного.':
      'Chiniqqan odamning qon hajmi chiniqmagannikidan 1,3 baravar koʻp.',
    '5,9 и 5,6 л: крови больше всего на 0,3 л — примерно в 1,05 раза.':
      '5,9 va 5,6 l: qon atigi 0,3 l ga koʻp — taxminan 1,05 baravar.',
    'У тренированного человека объём сердца больше, чем у нетренированного.':
      'Chiniqqan odamda yurak hajmi chiniqmagan odamnikidan katta.',
    'Объём сердца у тренированного — 1400 мл, у нетренированного — 700.':
      'Chiniqqanda yurak hajmi — 1400 ml, chiniqmaganda — 700.',
    'Чем больше масса сердца, тем больше максимальная частота его сокращений.':
      'Yurak massasi qanchalik katta boʻlsa, uning maksimal qisqarish chastotasi shunchalik yuqori.',
    'Масса сердца разная (300 и 500 г), а максимальная частота одна — 180 уд./мин.':
      'Yurak massasi har xil (300 va 500 g), maksimal chastota esa bir xil — 180 zarba/daq.',

    // ── Table 47: Leaf Stomata ──────────────────────────────────────────────
    'Устьица листьев': 'Barg ogʻizchalari',
    'Некоторые характеристики листовых пластинок цветковых растений':
      'Gulli oʻsimliklar barg yaproqlarining ayrim tavsiflari',
    'Площадь поверхности листа, см²': 'Barg yuzasi maydoni, sm²',
    'Количество устьиц на 1 см²': '1 sm² dagi ogʻizchalar soni',
    'Верхняя сторона листа': 'Bargning ustki tomoni',
    'Нижняя сторона листа': 'Bargning ostki tomoni',
    '— — нет данных': '— — maʼlumot yoʻq',
    'Капуста': 'Karam',
    'Кукуруза': 'Makkajoʻxori',
    'Подсолнечник': 'Kungaboqar',
    'Пшеница': 'Bugʻdoy',
    'Фасоль': 'Loviya',
    'Яблоня': 'Olma daraxti',
    'Картофель': 'Kartoshka',
    'Овёс': 'Suli',
    'У капусты, фасоли и яблони количество устьиц на нижней стороне листа больше, чем на верхней.':
      'Karam, loviya va olma daraxtida bargning ostki tomonidagi ogʻizchalar soni ustki tomonidagidan koʻproq.',
    'Капуста: 22\u00a0600 и 14\u00a0100, фасоль: 28\u00a0100 и 4000, яблоня: 29\u00a0400 и 0.':
      'Karam: 22\u00a0600 va 14\u00a0100, loviya: 28\u00a0100 va 4000, olma daraxti: 29\u00a0400 va 0.',
    'Размер листа и количество устьиц влияют на интенсивность фотосинтеза.':
      'Barg oʻlchami va ogʻizchalar soni fotosintez jadalligiga taʼsir qiladi.',
    'Влияют, но фотосинтез в таблице не измеряли.':
      'Taʼsir qiladi, lekin jadvalda fotosintez oʻlchanmagan.',
    'Площадь листовой пластинки и количество устьиц на 1 см² не коррелируют.':
      'Barg yaprogʻi maydoni va 1 sm² dagi ogʻizchalar soni oʻzaro korrelyatsiya qilmaydi.',
    'У подсолнечника лист больше, чем у яблони (38 и 18 см²), а устьиц снизу намного меньше (325 и 29\u00a0400).':
      'Kungaboqarda barg olmanikidan kattaroq (38 va 18 sm²), pastki ogʻizchalari esa ancha kam (325 va 29\u00a0400).',
    'Количество устьиц на листе зависит от условий обитания растения.':
      'Bargdagi ogʻizchalar soni oʻsimlikning yashash sharoitlariga bogʻliq.',
    'Зависит, но условий обитания в таблице нет.':
      'Bogʻliq, lekin jadvalda yashash sharoitlari yoʻq.',
    'Пшеница и овёс обитают в сходных условиях.': 'Bugʻdoy va suli oʻxshash sharoitlarda yashaydi.',
    'Условия обитания в таблице не указаны: похожее число устьиц о них не говорит.':
      'Jadvalda yashash sharoitlari koʻrsatilmagan: oʻxshash ogʻizchalar soni ular haqida xabar bermaydi.',

    // ── Table 48: Solanaceae ────────────────────────────────────────────────
    'Паслёновые': 'Ituzumdoshlar',
    'Содержание различных соединений в 100 г продукта у пищевых растений семейства Паслёновые':
      'Ituzumdoshlar oilasiga mansub oziq-ovqat oʻsimliklarining 100 g mahsulotidagi turli birikmalar miqdori',
    'Показатель': 'Koʻrsatkich',
    'Баклажан': 'Baqlajon',
    'Томат': 'Pomidor',
    'Перец болгарский': 'Bulgʻor qalampiri',
    'плоды': 'mevalar',
    'клубни': 'tuganaklar',
    'Калий, мг': 'Kaliy, mg',
    'Кальций, мг': 'Kalsiy, mg',
    'Магний, мг': 'Magniy, mg',
    'β-Каротин, мг': 'β-Karotin, mg',
    'Витамин C, мг': 'Vitamin C, mg',
    'Витамин B1, мг': 'Vitamin B1, mg',
    'Витамин B2, мг': 'Vitamin B2, mg',
    'Самое высокое содержание витамина C и β-каротина из исследованной продукции отмечается в плодах болгарского перца.':
      'Tadqiq etilgan mahsulotlar orasida vitamin C va β-karotinning eng yuqori miqdori bulgʻor qalampiri mevalarida qayd etiladi.',
    'У перца больше всех и витамина C (180 мг), и β-каротина (1,6 мг).':
      'Qalampirda ham vitamin C (180 mg), ham β-karotin (1,6 mg) hammasidan koʻp.',
    'Плоды баклажана и картофеля имеют одинаковое содержание β-каротина на 100 г продукта.':
      'Baqlajon va kartoshka mevalari 100 g mahsulotda bir xil β-karotin miqdoriga ega.',
    'У картофеля в таблице не плоды, а клубни: о его плодах данных нет.':
      'Jadvalda kartoshkaning mevalari emas, tuganaklari berilgan: uning mevalari haqida maʼlumot yoʻq.',
    'Плод баклажана массой 200 г содержит 0,1 г витамина B2.':
      'Massasi 200 g boʻlgan baqlajon mevasi 0,1 g vitamin B2 saqlaydi.',
    'В 100 г баклажана — 0,05 мг витамина B2, в 200 г — 0,1 мг, а не 0,1 г.':
      '100 g baqlajonda — 0,05 mg vitamin B2, 200 g da — 0,1 g emas, 0,1 mg.',
    'Содержание калия в вегетативных органах рассмотренных растений в 15–40 раз выше, чем кальция.':
      'Koʻrib chiqilgan oʻsimliklarning vegetativ organlarida kaliy miqdori kalsiyga qaraganda 15–40 baravar yuqori.',
    'Плоды — не вегетативные органы. А в клубнях картофеля калия в 43 раза больше, чем кальция (520 и 12 мг).':
      'Mevalar — vegetativ organlar emas. Kartoshka tuganaklarida esa kaliy kalsiydan 43 baravar koʻp (520 va 12 mg).',
    'Если суточная потребность человека в витамине C составляет 90 мг, то для её покрытия достаточно употребить 50 г болгарского перца.':
      'Agar odamning vitamin C ga kunlik ehtiyoji 90 mg ni tashkil qilsa, uni qoplash uchun 50 g bulgʻor qalampiri isteʼmol qilish kifoya.',
    'В 100 г перца — 180 мг витамина C, значит, в 50 г — 90 мг.':
      '100 g qalampirda — 180 mg vitamin C, demak, 50 g da — 90 mg.',

    // ── Table 49: Infants Growth ────────────────────────────────────────────
    'Дети в первые полгода': 'Chaqaloqlar hayotining birinchi yarim yilligi',
    'Средняя длина и масса тела детей в первые полгода жизни':
      'Hayotining birinchi yarim yilida bolalarning oʻrtacha tana uzunligi va massasi',
    'Масса тела, г': 'Tana massasi, g',
    'Все обследованные мальчики имели длину и массу тела больше, чем девочки.':
      'Tekshirilgan barcha oʻgʻil bolalarning tana uzunligi va massasi qizlarnikidan katta boʻlgan.',
    'В таблице средние значения — про каждого ребёнка они ничего не говорят.':
      'Jadvalda oʻrtacha qiymatlar — ular har bir bola haqida hech narsa demaydi.',
    'С возрастом различие в росте мальчиков и девочек становится больше.':
      'Yosh oʻtishi bilan oʻgʻil bolalar va qizlar boʻyidagi farq kattalashadi.',
    'Разница в длине тела то больше, то меньше: 1,1 см при рождении, 0,2 см в 4 месяца, 1,2 см в 6.':
      'Tana uzunligidagi farq goh katta, goh kichik: tugʻilganda 1,1 sm, 4 oyda 0,2 sm, 6 oyda 1,2 sm.',
    'Новорождённые мальчики в среднем на 160 г весят больше девочек.':
      'Yangi tugʻilgan oʻgʻil bolalar qizlardan oʻrtacha 160 g ogʻirroq.',
    'При рождении мальчики весят 3586 г, девочки — 3426 г: разница 160 г.':
      'Tugʻilganda oʻgʻil bolalar 3586 g, qizlar — 3426 g keladi: farq 160 g.',
    'За первый год жизни дети прибавляют в росте около 12–13 см.':
      'Hayotining birinchi yilida bolalar boʻyiga taxminan 12–13 sm qoʻshadi.',
    'В таблице только первые полгода — про весь первый год данных нет.':
      'Jadvalda faqat birinchi yarim yil — butun birinchi yil haqida maʼlumot yoʻq.',
    'В исследуемый период жизни наибольший прирост массы у детей происходит с первого по второй месяц.':
      'Hayotning tadqiq etilayotgan davrida bolalarda massaning eng katta ortishi birinchidan ikkinchi oygacha sodir boʻladi.',
    'С 1-го по 2-й месяц мальчики прибавляют 1051 г, девочки — 1134 г: больше, чем за любой другой месяц.':
      '1- dan 2-oygacha oʻgʻil bolalar 1051 g, qizlar — 1134 g qoʻshadi: boshqa istalgan oydagidan koʻp.',

    // ── Table 50: Voles & Buzzards ──────────────────────────────────────────
    'Полёвки и канюки': 'Dala sichqonlari va saryogʻochlar',
    'Состояние обыкновенных полёвок, добытых канюками, по сравнению с состоянием популяции в целом (% больных особей)':
      'Saryogʻochlar ovlagan oddiy dala sichqonlarining holati umumiy populyatsiya holati bilan solishtirganda (kasal individlar %)',
    'Состояние': 'Holat',
    'Добытые канюками': 'Saryogʻochlar ovlagan',
    'Естественное население': 'Tabiiy populyatsiya',
    'Самцы': 'Erkaklar',
    'Самки': 'Urgʻochilar',
    'Среднее': 'Oʻrtacha',
    'ср.': 'oʻrt.',
    'Гельминтозы': 'Gelmintozlar',
    'Спайки внутренних органов': 'Ichki organlar bitishmalari',
    'Патологии печени': 'Jigar patologiyalari',
    'Патологии селезёнки': 'Taloq patologiyalari',
    'Более половины добытых канюками обыкновенных полёвок имеют патологии селезёнки.':
      'Saryogʻochlar ovlagan oddiy dala sichqonlarining yarmidan koʻpida taloq patologiyalari bor.',
    'Патологии селезёнки — у 56,3 % добытых канюками полёвок: больше половины.':
      'Taloq patologiyalari — saryogʻochlar ovlagan dala sichqonlarining 56,3 % ida: yarmidan koʻp.',
    'Самцы обыкновенных полёвок чаще заражены паразитическими червями, чем самки.':
      'Oddiy dala sichqonlarining erkaklari urgʻochilariga qaraganda parazit chuvalchanglar bilan tez-tez zararlanadi.',
    'Гельминтозы у самцов — 41,2 и 22,9 %, у самок — 29,4 и 12,2 %.':
      'Erkaklarda gelmintozlar — 41,2 va 22,9 %, urgʻochilarda — 29,4 va 12,2 %.',
    'Канюки чаще ловят самцов обыкновенных полёвок, чем самок.':
      'Saryogʻochlar oddiy dala sichqonlarining urgʻochilariga qaraganda erkaklarini tez-tez tutadi.',
    'Сколько самцов и самок поймали, в таблице нет — только доля больных среди них.':
      'Nechta erkak va urgʻochi tutilgani jadvalda yoʻq — faqat ular orasidagi kasallar ulushi.',
    'Патологии селезёнки у полёвок приводят к ослаблению иммунитета и заражению гельминтами.':
      'Dala sichqonlarida taloq patologiyalari immunitetning zaiflashishiga va gelmintlar bilan zararlanishga olib keladi.',
    'Иммунитет не изучали, а связь болезней друг с другом таблица не показывает.':
      'Immunitet oʻrganilmagan, kasalliklarning bir-biri bilan bogʻliqligini esa jadval koʻrsatmaydi.',
    'Хищные птицы ловят только больных особей обыкновенных полёвок.':
      'Yirtqich qushlar faqat kasal oddiy dala sichqonlarini tutadi.',
    'Таблица показывает долю больных по каждой болезни, а были ли среди добытых здоровые, не сказано.':
      'Jadval har bir kasallik boʻyicha kasallar ulushini koʻrsatadi, ovlanganlar orasida sogʻlomlari boʻlgan-boʻlmagani esa aytilmagan.'
  };

  var REGEX = [
    [/^Ответ:$/, 'Javob:'],
    [/^·\s*(\d+)\s+задани[еяй](?:\s*·\s*без ошибок\s*(\d+),\s*встречалось\s*(\d+))?$/, function (_, tot, good, seen) {
      if (good !== undefined && seen !== undefined) {
        return '· ' + tot + ' ta topshiriq · xatosiz ' + good + ', uchradi ' + seen;
      }
      return '· ' + tot + ' ta topshiriq';
    }],
    [/^Без ошибок:\s*(\d+)\s*·\s*были ошибки:\s*(\d+)\s*·\s*не встречались:\s*(\d+)\.\s*Нажмите на задание,\s*чтобы решить его\.$/,
      'Xatosiz: $1 · xatolar boʻlgan: $2 · uchramagan: $3. Yechish uchun topshiriqqa bosing.'],
    [/^(\d+)\s*<small>из\s*(\d+)\s*утверждени[яй]\s*верно<\/small>$/,
      '$1 <small>/ $2 mulohaza toʻgʻri</small>'],
    [/^<div class="kstat"><span class="kchip ([^"]+)">([^<]+)<\/span><span class="v">(\d+)\s+из\s+(\d+)<\/span>(.*)$/, function (_, cls, name, ok, all, tail) {
      return '<div class="kstat"><span class="kchip ' + cls + '">' + tr(name) + '</span><span class="v">' + ok + ' / ' + all + '</span>' + tail;
    }],
    [/^(.+?)\s+·\s+(.+?)\s+·\s+ответ\s+(.+)$/, function (_, title, src, ans) {
      return tr(title) + ' · ' + tr(src) + ' · javob ' + ans;
    }],
    [/^(.+?)\s+<small>·\s*([^<]+)<\/small>$/, function (_, shortName, src) {
      return tr(shortName) + ' <small>· ' + tr(src) + '</small>';
    }]
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
