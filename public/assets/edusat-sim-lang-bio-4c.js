/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 4C
   Covers: protein-synthesis-tasks (21 line-27 genetics & molecular bio tasks).
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  function mol(s) {
    return String(s).replace(/[АУГЦТ]/g, function (c) {
      return ({ 'А': 'A', 'У': 'U', 'Г': 'G', 'Ц': 'C', 'Т': 'T' })[c] || c;
    });
  }

  var AA_MAP = {
    'Фен': 'Fen', 'Лей': 'Ley', 'Сер': 'Ser', 'Тир': 'Tir', 'Цис': 'Sis',
    'Три': 'Tri', 'Про': 'Pro', 'Гис': 'Gis', 'Глн': 'Gln', 'Арг': 'Arg',
    'Иле': 'Ile', 'Мет': 'Met', 'Тре': 'Tre', 'Асн': 'Asn', 'Лиз': 'Liz',
    'Вал': 'Val', 'Ала': 'Ala', 'Асп': 'Asp', 'Глу': 'Glu', 'Гли': 'Gli',
    'Пил': 'Pil',
    'мет': 'Met', 'лей': 'Ley', 'арг': 'Arg', 'ала': 'Ala', 'гли': 'Gli',
    'цис': 'Sis', 'вал': 'Val', 'сер': 'Ser', 'тир': 'Tir', 'лиз': 'Liz',
    'гис': 'Gis', 'асп': 'Asp', 'глу': 'Glu', 'тре': 'Tre', 'про': 'Pro',
    'пил': 'Pil', 'фен': 'Fen', 'три': 'Tri', 'асн': 'Asn', 'иле': 'Ile', 'глн': 'Gln'
  };

  function aa(s) {
    return String(s).replace(/(^|[^А-Яа-яЁёA-Za-z0-9_])(Фен|Лей|Сер|Тир|Цис|Три|Про|Гис|Глн|Арг|Иле|Мет|Тре|Асн|Лиз|Вал|Ала|Асп|Глу|Гли|Пил|мет|лей|арг|ала|гли|цис|вал|сер|тир|лиз|гис|асп|глу|тре|про|пил|фен|три|асн|иле|глн)(?=$|[^А-Яа-яЁёA-Za-z0-9_])/g, function (_, pre, w) {
      return pre + (AA_MAP[w] || w);
    });
  }

  var DICT = {
    // ── DOM, Buttons & UI Chrome ──────────────────────────────────────────
    'Логотип: двойная цепь ДНК и рамка считывания': 'Logotip: DNK qoʻsh zanjiri va oʻqish ramkasi',
    'Пошаговое решение задачи на рамку считывания': 'Oʻqish ramkasiga oid masalani bosqichma-bosqich yechish',
    'Задача этого типа': 'Shu turdagi masala',
    'Две цепи ДНК, иРНК и аминокислоты: нажимайте на триплеты и цепи': 'Ikki DNK zanjiri, iRNK va aminokislotalar: triplet va zanjirlarga bosing',
    'Полный текст задачи': 'Masalaning toʻliq matni',
    'Условие задачи': 'Masala sharti',
    'Свойства генетического кода': 'Genetik kod xossalari',
    'Начать решение →': 'Yechishni boshlash →',
    'Здесь появится запись решения.': 'Yechim yozuvi shu yerda paydo boʻladi.',
    '<div class="bl empty">Здесь появится запись решения.</div>': '<div class="bl empty">Yechim yozuvi shu yerda paydo boʻladi.</div>',
    '<p class="pq">Свойства генетического кода</p><div class="props">': '<p class="pq">Genetik kod xossalari</p><div class="props">',
    'Пояснение по пунктам — как его пишут на экзамене.': 'Bandlar boʻyicha izoh — imtihonda yoziladigan shaklda.',

    // Task Categories & Subtitles
    'Начало гена': 'Gen boshi',
    'Конец гена': 'Gen oxiri',
    'Полная рамка': 'Toʻliq ramka',
    'Сдвиг рамки': 'Ramka siljishi',
    'Шпилька РНК': 'RNK shpilkasi',
    'По антикодонам': 'Antikodonlar boʻyicha',
    'Вторичная структура тРНК': 'tRNK ikkilamchi tuzilishi',
    'РНК-вирус': 'RNK-virus',
    'Вирусы и мутации': 'Viruslar va mutatsiyalar',
    'матрица дана': 'matritsa berilgan',
    'начало гена': 'gen boshi',
    'конец гена': 'gen oxiri',
    'нижняя цепь — матричная (транскрибируемая)': 'pastki zanjir — matritsa (transkripsiyalanuvchi)',
    'верхняя цепь — матричная (транскрибируемая)': 'yuqori zanjir — matritsa (transkripsiyalanuvchi)',
    'Верхняя цепь — смысловая (кодирующая), нижняя — матричная (транскрибируемая).': 'Yuqori zanjir — maʼnoli (kodlovchi), pastki — matritsa (transkripsiyalanuvchi).',
    'цепи не указаны': 'zanjirlar koʻrsatilmagan',
    'есть Лей': 'Ley bor',
    'есть Арг': 'Arg bor',
    'есть Про': 'Pro bor',
    'есть пирролизин (архея)': 'pirrolizin bor (arxeya)',
    'есть Арг, больше 4 аминокислот': 'Arg bor, 4 tadan koʻp aminokislota',
    'больше 4 аминокислот': '4 tadan koʻp aminokislota',
    'больше 5 аминокислот': '5 tadan koʻp aminokislota',
    'начинается с Мет': 'Met dan boshlanadi',
    'первая аминокислота — Ала': 'birinchi aminokislota — Ala',
    'Первая аминокислота дана': 'Birinchi aminokislota berilgan',
    'полная рамка: старт- и стоп-кодон': 'toʻliq ramka: start- va stop-kodon',
    'бактериальный ген': 'bakterial gen',
    'стоп-кодон у старт-кодона': 'stop-kodon start-kodon yonida',
    'стоп-кодон близко к старт-кодону': 'stop-kodon start-kodonga yaqin',
    'сдвиг на 1 нуклеотид к 3′-концу': '3′-uchga tomon 1 nukleotidga siljish',
    'сдвиг на 1 нуклеотид': '1 nukleotidga siljish',
    'голодный кодон Арг': 'och Arg kodoni',
    'второй подряд кодон Арг — голодный': 'ketma-ket ikkinchi Arg kodoni — «och»',
    'РНК со шпилькой': 'shpilkali RNK',
    'после шпильки — рамка с кодона Ала': 'shpilkadan keyin — Ala kodonidan ramka',
    'терминаторная шпилька': 'terminator shpilka',
    'шпилька — в нескольких нуклеотидах от стоп-кодона': 'shpilka — stop-kodondan bir necha nukleotid narida',
    'рамка после шпильки': 'shpilkadan keyingi ramka',
    'даны антикодоны тРНК': 'tRNK antikodonlari berilgan',
    'найти иРНК, белок и обе цепи ДНК': 'iRNK, oqsil va DNK ning ikkala zanjirini topish',
    'иРНК и белок': 'iRNK va oqsil',
    'обе цепи ДНК': 'DNK ning ikkala zanjiri',
    'тРНК и антикодоны': 'tRNK va antikodonlar',
    'тРНК на ДНК': 'DNK da tRNK',
    'третий триплет': 'uchinchi triplet',
    'антикодон — третий триплет от 5′-конца': 'antikodon — 5′-uchdan uchinchi triplet',
    'антикодон равноудалён от концов участков': 'antikodon qismlar uchlaridan bir xil masofada',
    'дана РНК вируса': 'virus RNK si berilgan',
    'ретровирус: ДНК-копия': 'retrovirus: DNK-nusxa',
    'грипп: минус-цепь РНК': 'gripp: minus-zanjirli RNK',
    'новая аминокислота': 'yangi aminokislota',
    'точечная: вторая стала Гли': 'nuqtaviy: ikkinchisi Gli boʻldi',
    'третья стала Цис': 'uchinchisi Sis boʻldi',
    'третья аминокислота стала Цис': 'uchinchi aminokislota Sis boʻldi',

    // Step Titles, Labels & Helpers
    'матричная': 'matritsa',
    'матричная цепь': 'matritsa zanjir',
    'смысловая цепь': 'maʼnoli zanjir',
    'Матричная цепь ДНК': 'DNK matritsa zanjiri',
    'Смысловая цепь ДНК': 'DNK maʼnoli zanjiri',
    'верхняя': 'yuqori',
    'нижняя': 'pastki',
    'верхней': 'yuqori',
    'нижней': 'pastki',
    'стоп-кодона': 'stop-kodon',
    'Рамка на иРНК': 'iRNK dagi ramka',
    'Аминокислоты по таблице': 'Jadval boʻyicha aminokislotalar',
    'Пишем от 5′ к 3′': '5′ dan 3′ ga yozamiz',
    'Антикодон от 3′ к 5′': '3′ dan 5′ ga antikodon',
    'Антикодоны от 3′ к 5′': '3′ dan 5′ ga antikodonlar',
    'Кодоны иРНК': 'iRNK kodonlari',
    'читаем 5′ → 3′': '5′ → 3′ oʻqiymiz',
    'иРНК, запись 5′ → 3′': 'iRNK, yozuv 5′ → 3′',
    'стоп-кодон не в рамке': 'stop-kodon ramkada emas',
    'до рамки': 'ramkagacha',
    'за рамкой': 'ramkadan tashqarida',
    'до конца цепи': 'zanjir oxirigacha',
    'под кодоном иРНК — триплет матричной (транскрибируемой) цепи ДНК, по которому он строится':
      'iRNK kodoni ostida — u quriladigan DNK matritsa (transkripsiyalanuvchi) zanjirining tripleti',
    'Под кодоном иРНК — триплет матричной (транскрибируемой) цепи ДНК, по которому он строится.':
      'iRNK kodoni ostida — u quriladigan DNK matritsa (transkripsiyalanuvchi) zanjirining tripleti joylashgan.',

    // Inflected helpers & words
    'метионина': 'metioninning', 'аргинина': 'argininning', 'лейцина': 'leytsinning',
    'пролина': 'prolinning', 'аланина': 'alaninning', 'глицина': 'glitsinning',
    'цистеина': 'sisteinning', 'пирролизина': 'pirrolizinning',
    'кодона': 'kodonning', 'кодонов': 'kodon',
    'триплета': 'tripletning', 'триплетов': 'tripletlar',
    'один': 'bitta', 'два': 'ikkita', 'три': 'uchta',
    'четыре': 'toʻrtta', 'пять': 'beshta', 'шесть': 'oltita',
    '1-й': '1-', '2-й': '2-', '3-й': '3-', '4-й': '4-', '5-й': '5-',
    '1-го': '1-', '2-го': '2-', '3-го': '3-', '4-го': '4-', '5-го': '5-',
    'первый': 'birinchi', 'второй': 'ikkinchi', 'третий': 'uchinchi',
    'четвёртый': 'toʻrtinchi', 'пятый': 'beshinchi', 'шестой': 'oltinchi',
    'первого': 'birinchi', 'второго': 'ikkinchi', 'третьего': 'uchinchi',
    'четвёртого': 'toʻrtinchi', 'пятого': 'beshinchi', 'шестого': 'oltinchi',

    // Genetic Code Properties & Mutation Hints
    'Мутация точечная — заменился один нуклеотид, значит, подходит кодон, который отличается одной буквой.':
      'Mutatsiya nuqtaviy — bitta nukleotid almashgan, demak faqat bitta harfi bilan farq qiladigan kodon mos keladi.',
    'Свойство генетического кода — универсальность: генетический код одинаков у всех живых организмов. Поэтому один и тот же фрагмент ДНК кодирует одинаковый фрагмент белка и у растений, и у животных.':
      'Genetik kod xossasi — universallik: genetik kod barcha tirik organizmlarda bir xil. Shuning uchun bir xil DNK fragmenti ham oʻsimliklarda, ham hayvonlarda bir xil oqsil fragmentini kodlaydi.',
    '<b>универсальность</b>: генетический код одинаков у всех живых организмов. Поэтому один и тот же фрагмент ДНК кодирует одинаковый фрагмент белка и у растений, и у животных.':
      '<b>universallik</b>: genetik kod barcha tirik organizmlarda bir xil. Shuning uchun bir xil DNK fragmenti ham oʻsimliklarda, ham hayvonlarda bir xil oqsil fragmentini kodlaydi.',
    'Свойство генетического кода — вырожденность (избыточность): одну аминокислоту могут кодировать несколько разных кодонов. У Цис их два, поэтому возможны разные фрагменты мутированной ДНК.':
      'Genetik kod xossasi — aynanlik (ortiqchalik): bitta aminokislotani bir nechta turli kodonlar kodlashi mumkin. Sis da ular ikkita, shuning uchun mutatsiyalangan DNK ning turli fragmentlari boʻlishi mumkin.',
    '<b>вырожденность (избыточность)</b>: одну аминокислоту могут кодировать несколько разных кодонов. У Цис их два, поэтому возможны разные фрагменты мутированной ДНК.':
      '<b>aynanlik (ortiqchalik)</b>: bitta aminokislotani bir nechta turli kodonlar kodlashi mumkin. Sis da ular ikkita, shuning uchun mutatsiyalangan DNK ning turli fragmentlari boʻlishi mumkin.',
    'ДНК после мутации — сверху смысловая (кодирующая) цепь, снизу матричная (транскрибируемая); заменилась одна пара нуклеотидов:':
      'Mutatsiyadan keyingi DNK — yuqorida maʼnoli (kodlovchi) zanjir, pastda matritsa (transkripsiyalanuvchi); bitta nukleotid jufti almashgan:',

    // Common Interactive Instructions
    'Нажми на одну из цепей ДНК.': 'DNK zanjirlaridan biriga bosing.',
    'Нажми на иРНК над верхней цепью.': 'Yuqori zanjir ustidagi iRNK ga bosing.',
    'Нажми на кодон иРНК.': 'iRNK kodoniga bosing.',
    'Нажми на триплет цепи ДНК.': 'DNK zanjiridagi tripletga bosing.',
    'Нажми на стоп-кодон иРНК, которым заканчивается открытая рамка считывания.': 'Ochiq oʻqish ramkasini yakunlaydigan iRNK stop-kodoniga bosing.',
    'Нажми на иРНК.': 'iRNK ga bosing.',
    'Нажми на матричную (транскрибируемую) цепь.': 'Matritsa (transkripsiyalanuvchi) zanjirga bosing.',
    'Нажми на матричную (транскрибируемую) цепь — по ней построим иРНК.': 'Matritsa (transkripsiyalanuvchi) zanjirga bosing — u boʻyicha iRNK quramiz.',
    'иРНК строится по матричной (транскрибируемой) цепи ДНК-копии. Нажми на неё.': 'iRNK DNK-nusxaning matritsa (transkripsiyalanuvchi) zanjiri boʻyicha quriladi. Unga bosing.',
    'По минус-цепи РНК вируса его РНК-зависимая РНК-полимераза строит иРНК. Нажми на РНК вируса.': 'Virusning minus-zanjirli RNK si boʻyicha uning RNK-bogʻliq RNK-polimerazasi iRNK quradi. Virus RNK siga bosing.',
    'Матричная (транскрибируемая) цепь ДНК комплементарна иРНК: А — Т, У — А, Г — Ц, Ц — Г. Нажми на иРНК.': 'DNK ning matritsa (transkripsiyalanuvchi) zanjiri iRNK ga komplementar: A — T, U — A, G — C, C — G. iRNK ga bosing.',
    'Смысловая (кодирующая) цепь ДНК комплементарна матричной (транскрибируемой): А — Т, Т — А, Г — Ц, Ц — Г. Нажми на матричную цепь.': 'DNK ning maʼnoli (kodlovchi) zanjiri matritsa (transkripsiyalanuvchi) zanjirga komplementar: A — T, T — A, G — C, C — G. Matritsa zanjirga bosing.',
    'Это смысловая (кодирующая) цепь. иРНК строится по матричной (транскрибируемой).': 'Bu maʼnoli (kodlovchi) zanjir. iRNK matritsa (transkripsiyalanuvchi) zanjir boʻyicha quriladi.',
    'Эта цепь не матричная (не транскрибируемая) — посмотри условие.': 'Bu zanjir matritsa (transkripsiyalanuvchi) emas — shartga qarang.',
    'Она совпадает с РНК вируса.': 'U virus RNK si bilan bir xil.',
    'РНК вируса записана от 5′ к 3′, поэтому 5′-конец иРНК — справа.': 'Virus RNK si 5′ dan 3′ ga yozilgan, shuning uchun iRNK ning 5′-uchi — oʻngda.',
    'Матричная цепь записана от 5′ к 3′, поэтому 5′-конец иРНК — справа.': 'Matritsa zanjiri 5′ dan 3′ ga yozilgan, shuning uchun iRNK ning 5′-uchi — oʻngda.',
    'Это 3′-конец иРНК. Запись начинается с 5′-конца.': 'Bu iRNK ning 3′-uchi. Yozuv 5′-uchdan boshlanadi.',
    'Веди дальше — от того места, где остановился, к 3′-концу.': 'Toʻxtagan joyingizdan 3′-uchga qarab davom eting.',
    'Не нажимай, а веди: от 5′-конца иРНК справа налево.': 'Bosmang, balki suring: iRNK ning 5′-uchidan oʻngdan chapga qarab.',
    'иРНК повторяет смысловую (кодирующую) цепь ДНК, только вместо Т — У.': 'iRNK DNK ning maʼnoli (kodlovchi) zanjirini takrorlaydi, faqat T oʻrnida U boʻladi.',
    'Доведи до 3′-конца — до левого края иРНК.': '3′-uchigacha — iRNK ning chap chekkasigacha olib boring.',
    'Доведи до 3′-конца кодона — до правого края.': 'Kodonning 3′-uchigacha — oʻng chekkasigacha olib boring.',
    'Доведи до 3′-конца иРНК — до правого края.': 'iRNK ning 3′-uchigacha — oʻng chekkasigacha olib boring.',
    'Синтез идёт от 5′-конца: 5′-конец кодона — слева, под 3′-концом антикодона. Начни слева.': 'Sintez 5′-uchdan boradi: kodonning 5′-uchi — chapda, antikodonning 3′-uchi ostida. Chapdan boshlang.',
    'Синтез идёт от 5′-конца: 5′-конец иРНК — слева, под 3′-концом первого антикодона. Начни слева.': 'Sintez 5′-uchdan boradi: iRNK ning 5′-uchi — chapda, birinchi antikodonning 3′-uchi ostida. Chapdan boshlang.',
    'Нажми на 3′-конец антикодона — на крайнюю букву антикодона.': 'Antikodonning 3′-uchiga — antikodonning chekka harfiga bosing.',
    'Над кодоном иРНК антикодон стоит антипараллельно: его 3′-конец — над 5′-концом кодона, слева. Антикодон записан от 5′ к 3′ — нажми на его 3′-конец, и тРНК развернётся.':
      'iRNK kodoni ustida antikodon antiparallel turadi: uning 3′-uchi — kodonning 5′-uchi ustida, chapda. Antikodon 5′ dan 3′ ga yozilgan — uning 3′-uchiga bosing va tRNK buriladi.',
    'Над кодоном иРНК антикодон стоит антипараллельно: его 3′-конец — над 5′-концом кодона, слева. Антикодоны записаны от 5′ к 3′ — нажми на его 3′-конец каждого, и тРНК развернётся.':
      'iRNK kodoni ustida antikodon antiparallel turadi: uning 3′-uchi — kodonning 5′-uchi ustida, chapda. Antikodonlar 5′ dan 3′ ga yozilgan — har birining 3′-uchiga bosing va tRNK buriladi.',
    'Над кодоном иРНК антикодон стоит антипараллельно: его 3′-конец — над 5′-концом кодона, слева. Антикодоны записаны от 5′ к 3′ — нажми на 3′-конец каждого, и тРНК развернётся.':
      'iRNK kodoni ustida antikodon antiparallel turadi: uning 3′-uchi — kodonning 5′-uchi ustida, chapda. Antikodonlar 5′ dan 3′ ga yozilgan — har birining 3′-uchiga bosing va tRNK buriladi.',
    'Это середина антикодона — нажми на его 3′-конец, крайнюю букву.': 'Bu antikodonning oʻrtasi — uning 3′-uchiga, chekka harfiga bosing.',
    'Веди пальцем под антикодоном — от 5′-конца кодона, слева, к 3′-концу.': 'Barmogʻingizni antikodon ostidan — kodonning 5′-uchidan, chapdan 3′-uchigacha yurgizing.',
    'Веди пальцем под антикодонами — от 5′-конца иРНК, слева, к 3′-концу.': 'Barmogʻingizni antikodonlar ostidan — iRNK ning 5′-uchidan, chapdan 3′-uchigacha yurgizing.',
    'Кодон комплементарен антикодону: А — У, Г — Ц. Синтез идёт от 5′-конца — веди пальцем под антикодоном слева направо, кодон появится за пальцем.':
      'Kodon antikodonga komplementar: A — U, G — C. Sintez 5′-uchdan boradi — barmogʻingizni antikodon ostidan chapdan oʻngga yurgizing, kodon barmoq ortidan paydo boʻladi.',
    'Кодоны комплементарны антикодонам: А — У, Г — Ц. Синтез идёт от 5′-конца — веди пальцем под антикодонами слева направо, иРНК вырастет за пальцем.':
      'Kodonlar antikodonlarga komplementar: A — U, G — C. Sintez 5′-uchdan boradi — barmogʻingizni antikodonlar ostidan chapdan oʻngga yurgizing, iRNK barmoq ortidan oʻsib boradi.',
    'Дан фрагмент конца гена, поэтому рамка считывания определяется по стоп-кодону.':
      'Gen oxirining fragmenti berilgan, shuning uchun oʻqish ramkasi stop-kodon boʻyicha aniqlanadi.',
    'Известно, что синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется по иРНК в направлении от 5′ к 3′ концу. Информационная РНК, транскрибируемая с гена, имеет кодирующую и некодирующую области. Кодирующая область иРНК называется открытой рамкой считывания.':
      'Maʼlumki, nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma iRNK boʻylab 5′ dan 3′ uchiga qarab harakatlanadi. Gendan transkripsiyalanadigan informatsion RNK kodlovchi va kodlamaydigan sohalarga ega. iRNK ning kodlovchi sohasi ochiq oʻqish ramkasi deyiladi.',
    'Известно, что комплементарные цепи нуклеиновых кислот антипараллельны (5′ концу одной цепи соответствует 3′ конец другой цепи). Синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется по иРНК в направлении от 5′ к 3′ концу.':
      'Maʼlumki, nuklein kislotalarning komplementar zanjirlari antiparalleldir (bir zanjirning 5′ uchiga ikkinchi zanjirning 3′ uchi mos keladi). Nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma iRNK boʻylab 5′ dan 3′ uchiga qarab harakatlanadi.',
    'Прочитай условие. Главное выделено: нижняя цепь ДНК — матричная (транскрибируемая), фрагмент — конец гена, терминаторная шпилька — в нескольких нуклеотидах от стоп-кодона.':
      'Shartni oʻqing. Asosiysi ajratilgan: pastki DNK zanjiri — matritsa (transkripsiyalanuvchi), fragment — gen oxiri, terminator shpilka — stop-kodondan bir necha nukleotid narida.',
    'Прочитай условие. Главное выделено: нижняя цепь ДНК — матричная, у РНК есть шпилька, после неё — открытая рамка с кодона Ала.':
      'Shartni oʻqing. Asosiysi ajratilgan: pastki DNK zanjiri — matritsa, RNK da shpilka bor, undan keyin — Ala kodonidan boshlanadigan ochiq ramka.',
    'Прочитай условие. Нижняя цепь ДНК — матричная (транскрибируемая); антикодон — третий триплет от 5′-конца тРНК.':
      'Shartni oʻqing. Pastki DNK zanjiri — matritsa (transkripsiyalanuvchi); antikodon — tRNK ning 5′-uchidan uchinchi tripleti.',
    'Прочитай условие. Нижняя цепь ДНК — матричная (транскрибируемая); у участка тРНК есть вторичная структура.':
      'Shartni oʻqing. Pastki DNK zanjiri — matritsa (transkripsiyalanuvchi); tRNK qismida ikkilamchi tuzilish mavjud.',
    'Прочитай условие. Даны антикодоны тРНК — в том порядке, в каком тРНК входят в рибосому; записаны они от 5′ к 3′.':
      'Shartni oʻqing. tRNK antikodonlari — tRNK lar ribosomaga kirish tartibida berilgan; ular 5′ dan 3′ ga yozilgan.',
    'На верхней цепи нет триплета, кодирующего Лей и стоящего в одной рамке с триплетом 5′-АТГ-3′.':
      'Yuqori zanjirda Ley ni kodlaydigan va 5′-ATG-3′ tripleti bilan bir ramkada turgan triplet yoʻq.',
    'На верхней цепи в рамке от триплета 5′-АТГ-3′ нет триплетов, кодирующих Арг.':
      'Yuqori zanjirda 5′-ATG-3′ tripletidan boshlanadigan ramkada Arg ni kodlaydigan tripletlar yoʻq.'
  };

  function translateSentenceCommon(s) {
    return tr(aa(mol(s)));
  }

  var REGEX = [
    // Nucleotide sequences & dual strands
    [/^[35]′[-‑][АУГЦТ]+[-‑][35]′$/, function (s) { return mol(s); }],
    [/^<b>([35]′[-‑][АУГЦТ]+[-‑][35]′)<\/b><b>([35]′[-‑][АУГЦТ]+[-‑][35]′)<\/b>$/, function (_, a, b) {
      return '<b>' + mol(a) + '</b><b>' + mol(b) + '</b>';
    }],
    [/^<span class="dx"><b>([^<]+)<\/b><b>([^<]+)<\/b><\/span>$/, function (_, a, b) {
      return '<span class="dx"><b>' + mol(a) + '</b><b>' + mol(b) + '</b></span>';
    }],

    // Modal & step navigation buttons
    [/^<button type="button" class="cond-btn" id="condBtn" title="Полный текст задачи">Условие №(\d+)<\/button>$/,
      '<button type="button" class="cond-btn" id="condBtn" title="Masalaning toʻliq matni">Masala sharti №$1</button>'],
    [/^<p class="src">Задача (\d+) · линия (\d+) · №(\d+)<\/p>(.*)$/, function (_, n, line, no, rest) {
      return '<p class="src">' + n + '-masala · ' + line + '-yoʻnalish · №' + no + '</p>' + tr(rest);
    }],
    [/^Далее<span class="nx-name">:\s*(.*?)<\/span>\s*→$/, function (_, title) {
      return 'Keyingisi<span class="nx-name">: ' + tr(title) + '</span> →';
    }],
    [/^голодный\s+(.+)$/, function (_, x) { return 'och ' + aa(x); }],
    [/^([^\s]+)\s+не в рамке$/, function (_, x) { return aa(mol(x)) + ' ramkada emas'; }],
    [/^Развёрнуто\s+(\d+)\s+из\s+(\d+)$/, '$2 tadan $1 tasi burildi'],
    [/^Осталось\s+(\d+)$/, '$1 ta qoldi'],
    [/^Эта тРНК уже развёрнута:\s*([^.]+)\.$/, function (_, x) { return 'Bu tRNK allaqachon burilgan: ' + mol(x) + '.'; }],
    [/^Это 5′-конец антикодона:\s*([^\s]+)\s+записан от 5′ к 3′\s*—\s*его 3′-конец справа\.$/, function (_, x) {
      return 'Bu antikodonning 5′-uchi: ' + mol(x) + ' 5′ dan 3′ ga yozilgan — uning 3′-uchi oʻngda.';
    }],
    [/^По антикодонам\s*—\s*иРНК:\s*<b>([^<]+)<\/b>\.$/, function (_, x) {
      return 'Antikodonlar boʻyicha iRNK: <b>' + mol(x) + '</b>.';
    }],
    [/^Антикодон от 3′ к 5′:\s*<b>([^<]+)<\/b>\.$/, function (_, x) {
      return '3′ dan 5′ ga antikodon: <b>' + mol(x) + '</b>.';
    }],
    [/^Антикодоны от 3′ к 5′:\s*<b>([^<]+)<\/b>\.$/, function (_, x) {
      return '3′ dan 5′ ga antikodonlar: <b>' + mol(x) + '</b>.';
    }],
    [/^Получилась иРНК\s*<b>([^<]+)<\/b>\.$/, function (_, x) {
      return 'iRNK hosil boʻldi: <b>' + mol(x) + '</b>.';
    }],
    [/^иРНК:\s*<b>([^<]+)<\/b>\.\s*Читали справа налево,\s*писали слева направо\s*—\s*теперь 5′-конец слева,\s*как в ответе\.$/, function (_, x) {
      return 'iRNK: <b>' + mol(x) + '</b>. Oʻngdan chapga oʻqidik, chapdan oʻngga yozdik — endi javobdagidek 5′-uchi chapda.';
    }],
    [/^Она повторяет смысловую \(кодирующую\) цепь\s*—\s*(верхнюю|нижнюю),\s*прочитанную от 5′ к 3′,\s*только вместо Т\s*—\s*У\.$/, function (_, side) {
      return 'U 5′ dan 3′ ga oʻqilgan maʼnoli (kodlovchi) — ' + (side === 'верхнюю' ? 'yuqori' : 'pastki') + ' zanjirni takrorlaydi, faqat T oʻrnida U.';
    }],
    [/^В ответе иРНК записывают от 5′-конца к 3′-концу\.\s*Веди пальцем \(или мышью\) по иРНК над\s*(РНК вируса|верхней цепью)\s*от её 5′-конца\s*—\s*справа налево:\s*внизу она перепишется слева направо\.$/, function (_, over) {
      return 'Javobda iRNK 5′-uchdan 3′-uchga yoziladi. Barmogʻingizni (yoki sichqonchani) ' + (over === 'РНК вируса' ? 'virus RNK si' : 'yuqori zanjir') + ' ustidagi iRNK boʻylab uning 5′-uchidan oʻngdan chapga yurgizing: pastda u chapdan oʻngga koʻchiriladi.';
    }],
    [/^Нажми на кодон иРНК\s+([^,]+),\s*с которого начинается\s+(фрагмент|открытая рамка считывания)\.$/, function (_, cod, what) {
      return (what === 'фрагмент' ? 'Fragment' : 'Ochiq oʻqish ramkasi') + ' boshlanadigan ' + mol(cod) + ' iRNK kodoniga bosing.';
    }],
    [/^Найди в таблице аминокислоту для кодона иРНК\s*<b>([^<]+)<\/b>:\s*первое основание\s*—\s*слева,\s*второе\s*—\s*сверху,\s*третье\s*—\s*справа\.$/, function (_, cod) {
      return 'Jadvaldan <b>' + mol(cod) + '</b> iRNK kodoniga mos aminokislotani toping: birinchi asos — chapda, ikkinchisi — yuqorida, uchinchisi — oʻngda.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s*—\s*<b>([^<]+)<\/b>:\s*эта аминокислота кодировалась до мутации\.$/, function (_, cod, a) {
      return mol(cod) + ' iRNK kodoni — <b>' + aa(a) + '</b>: mutatsiyadan oldin shu aminokislota kodlangan edi.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s*—\s*([^\s:]+):\s*эту аминокислоту переносит тРНК\.$/, function (_, cod, a) {
      return mol(cod) + ' iRNK kodoni — ' + aa(a) + ': bu aminokislotani tRNK tashiydi.';
    }],
    [/^Фрагмент\s*(вирусного\s+)?полипептида:\s*<b>([^<]+)<\/b>\.$/, function (_, vir, pep) {
      return (vir ? 'Virus polipeptidi' : 'Polipeptid') + ' fragmenti: <b>' + aa(pep) + '</b>.';
    }],
    [/^Стоп-кодон иРНК\s+([^\s]+)\s+аминокислоту не кодирует\.$/, function (_, cod) {
      return mol(cod) + ' iRNK stop-kodoni aminokislota kodlamaydi.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s*—\s*(.+)$/, function (_, cod, want) {
      return mol(cod) + ' iRNK kodoni — ' + aa(tr(want));
    }],
    [/^Это антикодон тРНК,\s*а таблица\s*—\s*по кодонам иРНК:\s*ищи\s+([^\s.]+)\.$/, function (_, cod) {
      return 'Bu tRNK antikodoni, jadval esa iRNK kodonlari boʻyicha: ' + mol(cod) + ' ni qidiring.';
    }],
    [/^Это кодон иРНК\s+([^\s]+)\s*—\s*тоже\s+([^,]+),\s*но нужен\s+([^\s:]+):\s*третье основание\s*—\s*([^,]+),\s*строка\s+([^\s]+)\s+справа\.$/, function (_, cod, a, need, b3, row) {
      return 'Bu ' + mol(cod) + ' iRNK kodoni — bu ham ' + aa(a) + ', lekin ' + mol(need) + ' kerak: uchinchi asos — ' + mol(b3) + ', oʻngda ' + mol(row) + ' qatori.';
    }],
    [/^Это кодон иРНК\s+([^\s]+)\s*—\s*([^.]+)\.\s*Для\s+([^\s:]+):\s*строка\s+([^\s]+)\s+слева,\s*столбец\s+([^\s]+)\s+сверху,\s*справа\s*—\s*([^\s.]+)\.$/, function (_, cod, a, need, l, u, r) {
      return 'Bu ' + mol(cod) + ' iRNK kodoni — ' + (a === 'стоп-кодон' ? 'stop-kodon' : aa(a)) + '. ' + mol(need) + ' uchun: chapdan ' + mol(l) + ' qatori, yuqoridan ' + mol(u) + ' ustuni, oʻngdan — ' + mol(r) + '.';
    }],
    [/^Это кодон иРНК\s+([^\s]+)\s*—\s*не\s+(.+)$/, function (_, cod, what) {
      return 'Bu ' + mol(cod) + ' iRNK kodoni — ' + tr(mol(aa(what))) + ' emas.';
    }],
    [/^Нуклеотид\s+([АУГЦТ])\s+стоп-кодона в ней остаётся:\s*рибосома его пропускает,\s*но из цепи он не выпадает\.$/, function (_, nuc) {
      return 'Stop-kodonning ' + mol(nuc) + ' nukleotidi unda qoladi: ribosoma uni oʻtkazib yuboradi, lekin u zanjirdan tushib qolmaydi.';
    }],
    [/^(.+?)\s+не подходит:\s*(.+)$/, function (_, subj, why) {
      return tr(aa(mol(subj))) + ' mos kelmaydi: ' + tr(aa(mol(why)));
    }],
    [/^Из кодонов иРНК\s+(.+?)\s+только он отличается от\s+([^\s]+)\s+одной буквой\.$/, function (_, list, was) {
      return mol(list) + ' iRNK kodonlaridan faqat u ' + mol(was) + ' dan bitta harf bilan farq qiladi.';
    }],
    [/^Сравни кодон иРНК\s+([^\s]+)\s*\(([^)]+)\)\s*с каждым кодоном\s+(.+?)\s+буква за буквой:\s*где буквы различаются,\s*там нуклеотид и заменился\.$/, function (_, was, fromAA, list) {
      return mol(was) + ' (' + aa(fromAA) + ') iRNK kodonini ' + mol(list) + ' kodonlarining har biri bilan harfma-harf solishtiring: harflar qayerda farq qilsa, oʻsha joyda nukleotid almashgan.';
    }],
    [/^<span class="pl tpl">матричная<\/span>(.*)$/, function (_, rest) {
      return '<span class="pl tpl">matritsa</span>' + mol(rest);
    }],

    // Solution blocks (<div class="bl">...)
    [/^<div class="bl"><span class="k dna">ДНК<\/span><span class="v">смысловая \(кодирующая\) цепь\s*—\s*<b>([^<]+)<\/b>,\s*матричная \(транскрибируемая\)\s*—\s*<b>([^<]+)<\/b><\/span><\/div>$/, function (_, c1, c2) {
      return '<div class="bl"><span class="k dna">DNK</span><span class="v">maʼnoli (kodlovchi) zanjir — <b>' + tr(c1) + '</b>, matritsa (transkripsiyalanuvchi) — <b>' + tr(c2) + '</b></span></div>';
    }],
    [/^<div class="bl"><span class="k orf">рамка<\/span><span class="v seqs">(.*?)<\/span><\/div>$/, function (_, seq) {
      return '<div class="bl"><span class="k orf">ramka</span><span class="v seqs">' + mol(seq) + '</span></div>';
    }],
    [/^<div class="bl"><span class="k rna">шпилька<\/span><span class="v">комплементарные участки\s*<span class="seqs">([^<]+)<\/span>\s*и\s*<span class="seqs">([^<]+)<\/span><\/span><\/div>$/, function (_, s1, s2) {
      return '<div class="bl"><span class="k rna">shpilka</span><span class="v">komplementar qismlar <span class="seqs">' + mol(s1) + '</span> va <span class="seqs">' + mol(s2) + '</span></span></div>';
    }],
    [/^<div class="bl"><span class="k rna">антикодон<\/span><span class="v seqs">(.*?)<\/span><\/div>$/, function (_, seq) {
      return '<div class="bl"><span class="k rna">antikodon</span><span class="v seqs">' + mol(seq) + '</span></div>';
    }],
    [/^<div class="bl"><span class="k rna">разворот<\/span><span class="v seqs">(.*?)<\/span><\/div>$/, function (_, seq) {
      return '<div class="bl"><span class="k rna">burilish</span><span class="v seqs">' + mol(seq) + '</span></div>';
    }],
    [/^<div class="bl"><span class="k dna">ДНК<\/span><span class="v">сверху\s*—\s*смысловая \(кодирующая\),\s*снизу\s*—\s*матричная \(транскрибируемая\):<span class="dx"><b>([^<]+)<\/b><b>([^<]+)<\/b><\/span><\/span><\/div>$/, function (_, s1, s2) {
      return '<div class="bl"><span class="k dna">DNK</span><span class="v">yuqorida — maʼnoli (kodlovchi), pastda — matritsa (transkripsiyalanuvchi):<span class="dx"><b>' + mol(s1) + '</b><b>' + mol(s2) + '</b></span></span></div>';
    }],
    [/^<div class="bl"><span class="k dna">ДНК<\/span><span class="v">матричная \(транскрибируемая\):\s*<span class="seqs">([^<]+)<\/span><\/span><\/div>$/, function (_, seq) {
      return '<div class="bl"><span class="k dna">DNK</span><span class="v">matritsa (transkripsiyalanuvchi): <span class="seqs">' + mol(seq) + '</span></span></div>';
    }],
    [/^<div class="bl"><span class="k dna">ДНК<\/span><span class="v">матричная \(транскрибируемая\) цепь по РНК вируса:\s*<span class="seqs">([^<]+)<\/span><\/span><\/div>$/, function (_, seq) {
      return '<div class="bl"><span class="k dna">DNK</span><span class="v">virus RNK si boʻyicha matritsa (transkripsiyalanuvchi) zanjir: <span class="seqs">' + mol(seq) + '</span></span></div>';
    }],
    [/^<div class="bl"><span class="k prot">замена<\/span><span class="v">([^→]+)→([^→]+)→\s*кодон иРНК\s+([^\s—]+)\s*—\s*([^:]+):\s*белок не изменится<\/span><\/div>$/, function (_, a, b, c, d) {
      return '<div class="bl"><span class="k prot">almashish</span><span class="v">' + mol(a) + '→' + mol(b) + '→ iRNK kodoni ' + mol(c) + ' — ' + aa(d) + ': oqsil oʻzgarmaydi</span></div>';
    }],

    // Existing bio-4c solution blocks & strand/frame regexes (preserved & wrapped cleanly)
    [/^<div class="bl res (ok|bad)"><span class="mk">(✓|✗)<\/span><span class="v">(.*?)<\/span><\/div>$/, function (_, cls, mk, v) {
      return '<div class="bl res ' + cls + '"><span class="mk">' + mk + '</span><span class="v">' + tr(v) + '</span></div>';
    }],
    [/^<div class="bl"><span class="k prot">свойство<\/span><span class="v"><b>([^<]+)<\/b>:\s*([^<]+)<\/span><\/div>$/, function (_, k, desc) {
      return '<div class="bl"><span class="k prot">xususiyat</span><span class="v"><b>' + tr(k) + '</b>: ' + tr(desc) + '</span></div>';
    }],
    [/^(?:Верхней|Нижней|верхней|нижней) цепи$/, function (s) {
      return (s[0] === 'В' ? 'Yuqori' : s[0] === 'Н' ? 'Pastki' : s[0] === 'в' ? 'yuqori' : 'pastki') + ' zanjirning';
    }],
    [/^на верхней цепи,\s*от 5′ к 3′$/, 'yuqori zanjirda, 5′ dan 3′ ga'],
    [/^на нижней цепи,\s*от 5′ к 3′$/, 'pastki zanjirda, 5′ dan 3′ ga'],
    [/^нижняя цепь$/, 'pastki zanjir'],
    [/^верхняя цепь$/, 'yuqori zanjir'],
    [/^не в рамке \(сдвиг\)$/, 'ramkada emas (siljish)'],
    [/^стоп-кодон в рамке$/, 'stop-kodon ramkada'],
    [/^нет стоп-кодона$/, 'stop-kodon yoʻq'],

    [/^По принципу комплементарности (?:на основе|по) матричной \(транскрибируемой\) цепи(?:\s+ДНК)?(?:\s*\((верхней|нижней)\))?\s+находим\s+(иРНК|РНК|участок тРНК):\s*<b>([^<]+)<\/b>(.*)$/, function (_, dir, kind, seq, tail) {
      var dirUz = dir ? (dir === 'верхней' ? ' (yuqori)' : ' (pastki)') : '';
      var kindUz = kind === 'иРНК' ? 'iRNK ni' : kind === 'РНК' ? 'RNK ni' : 'tRNK qismini';
      var tailUz = tail === ' — она совпадает с РНК вируса.' ? ' — u virus RNK siga mos tushadi.' : tail;
      return 'Komplementarlik prinsipi boʻyicha DNK ning matritsa (transkripsiyalanuvchi) zanjiri' + dirUz + ' asosida ' + kindUz + ' topamiz: <b>' + mol(seq) + '</b>' + tailUz;
    }],
    [/^(Фрагмент открытой рамки считывания|Открытая рамка считывания):\s*<b>([^<]+)<\/b>\.$/, function (_, head, seq) {
      var hUz = head.indexOf('Фрагмент') === 0 ? 'Ochiq oʻqish ramkasi fragmenti' : 'Ochiq oʻqish ramkasi';
      return hUz + ': <b>' + mol(seq) + '</b>.';
    }],
    [/^По таблице генетического кода(?:\s+по иРНК)?\s+находим\s+(фрагмент конца полипептида|фрагмент вирусного полипептида|фрагмент полипептида|полипептид):\s*<b>([^<]+)<\/b>\.$/, function (_, what, pep) {
      var wUz = what === 'полипептид' ? 'polipeptidni'
        : what === 'фрагмент вирусного полипептида' ? 'virus polipeptidi fragmentini'
        : what === 'фрагмент конца полипептида' ? 'polipeptid oxiri fragmentini'
        : 'polipeptid fragmentini';
      return 'Genetik kod jadvali boʻyicha ' + wUz + ' topamiz: <b>' + aa(pep) + '</b>.';
    }],
    [/^Антикодоны тРНК от 3′ к 5′:\s*([^.]+)\.$/, function (_, list) {
      return 'tRNK antikodonlari 3′ dan 5′ ga: ' + mol(list) + '.';
    }],
    [/^По принципу комплементарности по антикодонам тРНК находим иРНК:\s*<b>([^<]+)<\/b>\.$/, function (_, seq) {
      return 'tRNK antikodonlari boʻyicha komplementarlik prinsipi asosida iRNK ni topamiz: <b>' + mol(seq) + '</b>.';
    }],
    [/^По принципу комплементарности по минус-нитевой РНК вируса находим плюс-нитевую иРНК:\s*<b>([^<]+)<\/b>\.$/, function (_, seq) {
      return 'Virusning minus-zanjirli RNK si boʻyicha komplementarlik prinsipi asosida plyus-zanjirli iRNK ni topamiz: <b>' + mol(seq) + '</b>.';
    }],
    [/^По принципу комплементарности по\s+(иРНК|РНК вируса)\s+находим матричную \(транскрибируемую\) цепь ДНК,\s*по ней — смысловую \(кодирующую\)\.\s*(Фрагмент ДНК|Двуцепочечный фрагмент ДНК)\s+— сверху смысловая \(кодирующая\) цепь,\s*снизу матричная \(транскрибируемая\):$/, function (_, src, hdr) {
      var sUz = src === 'иРНК' ? 'iRNK' : 'virus RNK si';
      var hUz = hdr === 'Фрагмент ДНК' ? 'DNK fragmenti' : 'Ikki zanjirli DNK fragmenti';
      return sUz + ' boʻyicha komplementarlik prinsipi asosida DNK ning matritsa (transkripsiyalanuvchi) zanjirini, u boʻyicha esa maʼnoli (kodlovchi) zanjirni topamiz. ' + hUz + ' — yuqorida maʼnoli (kodlovchi) zanjir, pastda matritsa (transkripsiyalanuvchi):';
    }],
    [/^Аминокислоте\s+(\S+)\s+соответствуют кодоны иРНК:\s*([^.]+)\.$/, function (_, a, list) {
      return aa(a) + ' aminokislotasiga quyidagi iRNK kodonlari mos keladi: ' + mol(list) + '.';
    }],
    [/^После шпильки через несколько нуклеотидов на РНК есть кодон\s+([^\s]+)\s+—\s+с него начинается открытая рамка считывания\.$/, function (_, cod) {
      return 'Shpilkadan keyin bir necha nukleotid oʻtib RNK da ' + mol(cod) + ' kodoni bor — ochiq oʻqish ramkasi undan boshlanadi.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s+—\s+(замена|замены)\s+([^:]+):\s*(.+?)\s+\(в матричной цепи\s+([^)]+)\)\.$/, function (_, cod, kind, ords, lets, tl) {
      var kindUz = kind === 'замена' ? 'almashishi' : 'almashishlari';
      return 'iRNK kodoni ' + mol(cod) + ' — ' + tr(ords) + ' ' + kindUz + ': ' + mol(lets) + ' (matritsa zanjirda ' + mol(tl) + ').';
    }],
    [/^Открытая рамка начинается кодоном\s+([^\s]+)\s+после шпильки\.\s*Нажми на него и строй рамку сам,\s*кодон за кодоном,\s*к 3′-концу\.$/, function (_, first) {
      return 'Ochiq ramka shpilkadan keyin ' + aa(mol(first)) + ' kodoni bilan boshlanadi. Unga bosing va ramkani kodonma-kodon 3′-uchga qarab oʻzingiz quring.';
    }],
    [/^\s*Кодон иРНК\s+([^\s]+)\s+в начале фрагмента — не старт-кодон:\s*он не в рамке,\s*а старт-кодон гена — левее,\s*за краем фрагмента\.$/, function (_, cod) {
      return ' Fragment boshidagi ' + mol(cod) + ' iRNK kodoni start-kodon emas: u ramkada emas, genning start-kodoni esa chaproqda, fragment chekkasidan tashqarida.';
    }],
    [/^В рамке\s+(\d+)\s+кодон[а-я]*$/, function (_, n) {
      return 'Ramkada ' + n + ' ta kodon';
    }],
    [/^(первый|второй|третий|четвёртый|пятый|шестой|первого|второго|третьего|четвёртого|пятого|шестого)(кодон|триплет|кодона|триплета)\s+([^\s]+)\s+(верхней|нижней)\s+цепи ДНК$/, function (_, ord, unit, cod, dir) {
      return (dir === 'верхней' ? 'yuqori' : 'pastki') + ' DNK zanjirining ' + tr(ord) + ' ' + (unit.indexOf('кодон') === 0 ? 'kodoni' : 'tripleti') + ' ' + mol(cod);
    }],
    [/^(первый|второй|третий|четвёртый|пятый|шестой)\s+(кодон|триплет)\s+([^\s]+)\s+(верхней|нижней)\s+цепи ДНК$/, function (_, ord, unit, cod, dir) {
      return (dir === 'верхней' ? 'yuqori' : 'pastki') + ' DNK zanjirining ' + tr(ord) + ' ' + (unit === 'кодон' ? 'kodoni' : 'tripleti') + ' ' + mol(cod);
    }],
    [/^В иРНК один кодон\s+([^\s]+)\s+—\s+с него начинается\s+(фрагмент|открытая рамка)\.$/, function (_, f, what) {
      return 'iRNK da bitta ' + aa(mol(f)) + ' kodoni bor — ' + (what === 'фрагмент' ? 'fragment' : 'ochiq ramka') + ' undan boshlanadi.';
    }],
    [/^В иРНК\s+([^\s]+)\s+кодон[а-я]*\s+([^\s.]+)\.\s*(Фрагмент|Открытая рамка)\s+начинается с одного из них — проверим каждый\.$/, function (_, numW, f, what) {
      return 'iRNK da ' + tr(numW) + ' ta ' + aa(mol(f)) + ' kodoni bor. ' + (what === 'Фрагмент' ? 'Fragment' : 'Ochiq ramka') + ' ulardan biridan boshlanadi — har birini tekshiramiz.';
    }],
    [/^В иРНК\s+([^\s]+)\s+стоп-кодон[а-я]*:\s*([^.]+)\.$/, function (_, numW, list) {
      return 'iRNK da ' + tr(numW) + ' ta stop-kodon bor: ' + mol(list) + '.';
    }],

    // Frame checker & step explanations for all 21 tasks
    [/^триплетов\s+(.+)$/, function (_, l) { return mol(l) + ' tripletlarining'; }],
    [/^раньше в этой рамке есть\s+(.+?)\s*—\s*на нём рамка кончилась бы$/, function (_, e) {
      return 'bu ramkada oldinroq ' + tr(mol(e)) + ' bor — ramka oʻsha yerda tugagan boʻlardi';
    }],
    [/^в рамке нет\s+(кодона|триплета)\s+(.+)$/, function (_, unit, need) {
      return 'ramkada ' + aa(mol(need)) + ' ' + (unit === 'кодона' ? 'kodoni' : 'tripleti') + ' yoʻq';
    }],
    [/^(кодон|триплет)\s+([^\s]+)\s+в рамке$/, function (_, unit, need) {
      return aa(mol(need)) + ' ' + (unit === 'кодон' ? 'kodoni' : 'tripleti') + ' ramkada';
    }],
    [/^до\s+(.+?)\s+(?:всего\s+)?(\d+)\s+аминокислот[а-я]*\s*—\s*(нужно больше|больше)\s+(\d+)$/, function (_, endG, n, rel, min) {
      return tr(mol(endG)) + ' gacha ' + n + ' ta aminokislota — ' + min + ' tadan koʻp' + (rel.indexOf('нужно') === 0 ? ' boʻlishi kerak' : '');
    }],
    [/^в рамке нет\s+(.+?)\s*—\s*рамка не полная$/, function (_, what) {
      return 'ramkada ' + tr(mol(what)).replace(/\s+или\s+/g, ' yoki ') + ' yoʻq — ramka toʻliq emas';
    }],
    [/^в рамке есть\s+(.+?)\s*—\s*рамка полная$/, function (_, what) {
      return 'ramkada ' + tr(mol(what)) + ' bor — ramka toʻliq';
    }],
    [/^во фрагменте полипептида\s+(\d+)\s+аминокислот[а-я]*$/, 'polipeptid fragmentida $1 ta aminokislota'],
    [/^первый же кодон иРНК\s+([^\s]+)\s*—\s*стоп-кодон:\s*синтез белка невозможен$/, function (_, cod) {
      return 'birinchi iRNK kodoniyoq ' + mol(cod) + ' — stop-kodon: oqsil sintezi mumkin emas';
    }],
    [/^через\s+(\d+)\s+(кодон[а-я]*|триплет[а-я]*)\s*—\s*([^:,]+)(?:,\s*конец рамки)?:\s*(.*)$/, function (_, n, unit, endW, tail) {
      var uUz = unit.indexOf('кодон') === 0 ? 'ta kodondan' : 'ta tripletdan';
      return n + ' ' + uUz + ' keyin — ' + tr(mol(endW)) + ': ' + tr(aa(mol(tail)));
    }],
    [/^(?:всего|только)\s+(\d+)\s+аминокислот[а-я]*,\s*а нужно\s+(?:не менее\s+)?(\d+)$/, 'atigi $1 ta aminokislota, kamida $2 ta kerak'],
    [/^хватает на\s+(\d+)\s+аминокислот[а-я]*$/, '$1 ta aminokislotaga yetadi'],
    [/^в белке\s+(\d+)\s+аминокислот[а-я]*,\s*а нужно больше\s+(\d+)$/, 'oqsilda $1 ta aminokislota, $2 tadan koʻp boʻlishi kerak'],
    [/^в белке\s+(\d+)\s+аминокислот[а-я]*\s*—\s*больше\s+(\d+)$/, 'oqsilda $1 ta aminokislota — $2 tadan koʻp'],
    [/^(\d+)\s+аминокислот[а-я]*\s*—\s*нужно больше\s+(\d+)$/, '$1 ta aminokislota — $2 tadan koʻp boʻlishi kerak'],
    [/^стоп-кодона нет:\s*(.+)$/, function (_, tail) {
      return 'stop-kodon yoʻq: ' + tr(tail);
    }],
    [/^(.+?)\s+нет,\s*(\d+)\s+аминокислот[а-я]*\s*—\s*больше\s+(\d+)$/, function (_, head, n, min) {
      return tr(head) + ' yoʻq, ' + n + ' ta aminokislota — ' + min + ' tadan koʻp';
    }],
    [/^(.+?)\s+сдвинут[ы]?\s+относительно рамки$/, function (_, list) {
      return mol(list) + ' ramkaga nisbatan siljigan';
    }],
    [/^(.+?)\s+сто[яи]т\s+(до начала рамки|после конца рамки)\s*—\s*в белок не входит?я?т?$/, function (_, list, pos) {
      return mol(list) + ' ' + (pos === 'до начала рамки' ? 'ramka boshidan oldinda' : 'ramka oxiridan keyinda') + ' joylashgan — oqsil tarkibiga kirmaydi';
    }],
    [/^второй подряд кодон иРНК\s+([^\s]+)\s+([^\s]+)\s*—\s*голодный:\s*рибосома сдвигается на 1 нуклеотид к 3′-концу\s*\(([^)]+)\s+остаётся в цепи\);\s*$/, function (_, a, cod, nuc) {
      return 'ketma-ket ikkinchi ' + aa(a) + ' iRNK kodoni ' + mol(cod) + ' — «och»: ribosoma 3′-uchga tomon 1 nukleotidga siljiydi (' + mol(nuc) + ' zanjirda qoladi); ';
    }],
    [/^стоп-кодон\s+([^\s]+)\s+близко к старт-кодону рибосома не замечает\s*—\s*сдвигается на 1 нуклеотид к 3′-концу\s*\(([^)]+)\s+остаётся в рамке\);\s*$/, function (_, cod, nuc) {
      return 'start-kodonga yaqin ' + mol(cod) + ' stop-kodonini ribosoma sezmaydi — 3′-uchga tomon 1 nukleotidga siljiydi (' + mol(nuc) + ' ramkada qoladi); ';
    }],

    // Full task statement templates (pre, post, step-by-step solutions)
    [/^В данной иРНК\s+(\S+)\s+кодон[а-я]*\s+([^\s.]+)\.$/, function (_, cnt, cod) {
      return 'Ushbu iRNK da ' + tr(cnt) + ' ta ' + mol(cod) + ' kodoni bor.';
    }],
    [/^В данной иРНК\s+(\S+)\s+стоп-кодон[а-я]*\s+([^\s.]+)\.$/, function (_, cnt, cod) {
      return 'Ushbu iRNK da ' + tr(cnt) + ' ta ' + mol(cod) + ' stop-kodoni bor.';
    }],
    [/^По таблице генетического кода\s+(?:аминокислоте\s+(\S+)\s+соответствует|по условию аминокислоте\s+(\S+)\s+соответствует)?\s*кодон иРНК\s+([^\s,.]+)(.*)$/, function (_, a1, a2, cod, tail) {
      var a = aa(a1 || a2 || '');
      var tailUz = tail
        .replace(' (старт-кодон), поэтому с него начинается открытая рамка считывания.', ' (start-kodon), shuning uchun ochiq oʻqish ramkasi undan boshlanadi.')
        .replace(', поэтому с него начинается открытая рамка считывания.', ', shuning uchun ochiq oʻqish ramkasi undan boshlanadi.')
        .replace(' — с него начинается рамка считывания.', ' — oʻqish ramkasi undan boshlanadi.')
        .replace(' (по таблице генетического кода — стоп-кодон).', ' (genetik kod jadvali boʻyicha — stop-kodon).');
      return (a1 ? 'Genetik kod jadvali boʻyicha ' + a + ' aminokislotasiga ' : 'Genetik kod jadvali boʻyicha ') + mol(cod) + ' iRNK kodoni mos keladi' + aa(mol(tailUz));
    }],
    [/^По условию аминокислоте\s+(\S+)\s+соответствует кодон иРНК\s+([^\s]+)\s+\(по таблице генетического кода — стоп-кодон\)\.$/, function (_, a, cod) {
      return 'Shartga koʻra ' + aa(a) + ' aminokislotasiga ' + mol(cod) + ' iRNK kodoni mos keladi (genetik kod jadvali boʻyicha — stop-kodon).';
    }],
    [/^Аминокислоте\s+(\S+)\s+соответствует кодон\s+([^\s]+)\s+на иРНК и триплет\s+([^\s]+)\s+на смысловой \(кодирующей\) цепи ДНК\.$/, function (_, a, cod, tri) {
      return aa(a) + ' aminokislotasiga iRNK da ' + mol(cod) + ' kodoni va DNK ning maʼnoli (kodlovchi) zanjirida ' + mol(tri) + ' tripleti mos keladi.';
    }],
    [/^Аминокислоте\s+(\S+)\s+соответствуют кодоны\s+(.+?)\s+на иРНК и триплеты\s+(.+?)\s+на смысловой \(кодирующей\) цепи ДНК\.$/, function (_, a, cods, tris) {
      return aa(a) + ' aminokislotasiga iRNK da ' + mol(cods) + ' kodonlari va DNK ning maʼnoli (kodlovchi) zanjirida ' + mol(tris) + ' tripletlari mos keladi.';
    }],
    [/^Аминокислоте\s+(\S+)\s+соответствует кодон иРНК\s+([^\s]+)\s*—\s*с него начинается рамка считывания\.$/, function (_, a, cod) {
      return aa(a) + ' aminokislotasiga ' + mol(cod) + ' iRNK kodoni mos keladi — oʻqish ramkasi undan boshlanadi.';
    }],
    [/^При синтезе с\s+(первого|второго|третьего|четвёртого)\s+кодона иРНК\s+([^\s]+)\s+(.*)$/, function (_, ord, cod, rest) {
      var ordUz = tr(ord);
      var rUz = rest
        .replace(/в рамке считывания будет стоп-кодон\s+([^\s:]+):\s*синтез оборвётся,\s*и в полипептиде будет\s+(\d+)\s+аминокислот[а-я]*,\s*что не соответствует условию\.$/, function (_, sc, n) {
          return 'oʻqish ramkasida ' + mol(sc) + ' stop-kodoni boʻladi: sintez uziladi va polipeptidda ' + n + ' ta aminokislota boʻladi, bu shartga mos kelmaydi.';
        })
        .replace(/в полипептиде будет менее\s+(\d+)\s+аминокислот[а-я]*,\s*что не соответствует условию\.$/, 'polipeptidda $1 tadan kam aminokislota boʻladi, bu shartga mos kelmaydi.')
        .replace(/в рамке считывания не будет кодона,\s*кодирующего аминокислоту\s+([^,]+),\s*что не соответствует условию\.$/, function (_, a) {
          return 'oʻqish ramkasida ' + aa(a) + ' aminokislotasini kodlovchi kodon boʻlmaydi, bu shartga mos kelmaydi.';
        })
        .replace(/в рамке считывания будет только кодон,\s*кодирующий аминокислоту\s+([^\s(]+)\s*\(не будет кодона,\s*кодирующего аминокислоту\s+([^)]+)\),\s*что не соответствует условию\.$/, function (_, a1, a2) {
          return 'oʻqish ramkasida faqat ' + aa(a1) + ' aminokislotasini kodlovchi kodon boʻladi (' + aa(a2) + ' aminokislotasini kodlovchi kodon boʻlmaydi), bu shartga mos kelmaydi.';
        });
      return 'iRNK ning ' + ordUz + ' ' + mol(cod) + ' kodonidan sintezlanganda ' + aa(mol(rUz));
    }],
    [/^Поэтому синтез начнётся со?\s+(первого|второго|третьего)\s+кодона иРНК\s+([^\s:]+):\s*(.+)$/, function (_, ord, cod, rest) {
      var rUz = rest
        .replace(/в полипептиде будет более\s+(\d+)\s+аминокислот[а-я]*,\s*что соответствует условию\.$/, 'polipeptidda $1 tadan koʻp aminokislota boʻladi, bu shartga mos keladi.')
        .replace(/в рамке считывания есть кодон\s+(\S+)\s+([^\s,]+),\s*что соответствует условию\.$/, function (_, a, c2) {
          return 'oʻqish ramkasida ' + aa(a) + ' ' + mol(c2) + ' kodoni bor, bu shartga mos keladi.';
        });
      return 'Shuning uchun sintez iRNK ning ' + tr(ord) + ' ' + mol(cod) + ' kodonidan boshlanadi: ' + aa(mol(rUz));
    }],
    [/^Если рамка считывания заканчивается\s+(первым|вторым|третьим)\s+стоп-кодоном\s+([^\s,]+),\s*(.+)$/, function (_, ord, cod, rest) {
      var rUz = rest
        .replace(/в полипептиде будет менее\s+(\d+)\s+аминокислот[а-я]*,\s*что не соответствует условию\.$/, 'polipeptidda $1 tadan kam aminokislota boʻladi, bu shartga mos kelmaydi.')
        .replace(/в полипептиде будет более\s+(\d+)\s+аминокислот[а-я]*,\s*что соответствует условию\.\s*Поэтому рамка считывания определяется по\s+(\S+)\s+стоп-кодону\.$/, function (_, n, o2) {
          return 'polipeptidda ' + n + ' tadan koʻp aminokislota boʻladi, bu shartga mos keladi. Shuning uchun oʻqish ramkasi ' + tr(o2) + ' stop-kodon boʻyicha aniqlanadi.';
        });
      return 'Agar oʻqish ramkasi ' + tr(ord) + ' ' + mol(cod) + ' stop-kodoni bilan tugasa, ' + rUz;
    }],
    [/^В рамке считывания есть стоп-кодон иРНК\s+([^\s:]+):\s*дойдя до него,\s*рибосома сдвигает рамку считывания на 1 нуклеотид в сторону 3′-конца\s*—\s*до кодона\s+([^\s.]+)\.\s*Нуклеотид\s+([АУГЦТ])\s+рибосома пропускает,\s*но он остаётся в рамке считывания\s*—\s*из цепи не выпадает\.$/, function (_, sc, nextC, nuc) {
      return 'Oʻqish ramkasida ' + mol(sc) + ' iRNK stop-kodoni bor: unga yetib kelgach, ribosoma oʻqish ramkasini 3′-uchga tomon 1 nukleotidga — ' + mol(nextC) + ' kodonigacha siljitadi. Ribosoma ' + mol(nuc) + ' nukleotidini oʻtkazib yuboradi, lekin u oʻqish ramkasida qoladi — zanjirdan tushib qolmaydi.';
    }],
    [/^В рамке считывания два кодона иРНК\s+(\S+)\s+подряд\s*—\s*([^\s]+)\s+и\s+([^\s.]+)\.\s*Второй из них\s*—\s*«голодный кодон»:\s*рибосома сдвигает рамку считывания на 1 нуклеотид в сторону 3′-конца\s*—\s*до кодона иРНК\s+([^\s.]+)\.\s*Нуклеотид\s+([АУГЦТ])\s+рибосома пропускает,\s*но из цепи он не выпадает\.$/, function (_, a, c1, c2, c3, nuc) {
      return 'Oʻqish ramkasida ketma-ket ikkita ' + aa(a) + ' iRNK kodoni bor — ' + mol(c1) + ' va ' + mol(c2) + '. Ularning ikkinchisi — «och kodon»: ribosoma oʻqish ramkasini 3′-uchga tomon 1 nukleotidga — ' + mol(c3) + ' iRNK kodonigacha siljitadi. Ribosoma ' + mol(nuc) + ' nukleotidini oʻtkazib yuboradi, lekin u zanjirdan tushib qolmaydi.';
    }],
    [/^По таблице генетического кода кодону иРНК\s+([^\s]+)\s+соответствует аминокислота\s*<b>([^<]+)<\/b>:\s*её переносит эта тРНК\.$/, function (_, cod, a) {
      return 'Genetik kod jadvali boʻyicha ' + mol(cod) + ' iRNK kodoniga <b>' + aa(a) + '</b> aminokislotasi mos keladi: uni aynan shu tRNK tashiydi.';
    }],
    [/^Антикодону\s+([^\s]+)\s+соответствует кодон иРНК\s*<b>([^<]+)<\/b>\.$/, function (_, anti, cod) {
      return mol(anti) + ' antikodoniga <b>' + mol(cod) + '</b> iRNK kodoni mos keladi.';
    }],
    [/^Антикодону тРНК\s+([^\s]+)\s+соответствует кодон иРНК\s+([^\s,]+),\s*который кодирует аминокислоту\s+([^.]+)\.$/, function (_, anti, cod, a) {
      return mol(anti) + ' tRNK antikodoniga ' + mol(cod) + ' iRNK kodoni mos keladi, u ' + aa(a) + ' aminokislotasini kodlaydi.';
    }],
    [/^Кодоны иРНК\s+([^\s]+)\s+и\s+([^\s]+)\s+кодируют одну и ту же аминокислоту,\s*поэтому последовательность аминокислот в полипептиде не изменится\.$/, function (_, c1, c2) {
      return mol(c1) + ' va ' + mol(c2) + ' iRNK kodonlari bir xil aminokislotani kodlaydi, shuning uchun polipeptiddagi aminokislotalar ketma-ketligi oʻzgarmaydi.';
    }],
    [/^На\s+(верхней|нижней)\s+цепи\s+ДНК\s+([^\s]+)\s+триплет[а-я]*,\s*кодирующ[а-я]+\s+([^,\s(]+)\s*\(([^)]+)\),\s*и только если рамка начинается с\s+([^\s,]+),\s*в полипептиде будет\s+(\d+)\s+аминокислот[а-я]*\.$/, function (_, dir, cnt, a, list, startT, n) {
      return (dir === 'верхней' ? 'Yuqori' : 'Pastki') + ' DNK zanjirida ' + aa(a) + ' ni kodlaydigan ' + tr(cnt) + ' ta triplet bor (' + mol(list) + '), va faqat ramka ' + mol(startT) + ' dan boshlansa, polipeptidda ' + n + ' ta aminokislota boʻladi.';
    }],
    [/^На\s+(верхней|нижней)\s+цепи\s+ДНК\s+есть\s+триплет\s+([^\s,]+),\s*но тогда во фрагменте полипептида будет меньше\s+(\d+)\s+аминокислот[а-я]*\.$/, function (_, dir, tri, n) {
      return (dir === 'верхней' ? 'Yuqori' : 'Pastki') + ' DNK zanjirida ' + mol(tri) + ' tripleti bor, lekin u holda polipeptid fragmentida ' + n + ' tadan kam aminokislota boʻladi.';
    }],
    [/^Поэтому\s+(верхняя|нижняя)\s+цепь(?:\s+ДНК)?\s*—\s*смысловая \(кодирующая\),\s*(верхняя|нижняя)\s*—\s*матричная \(транскрибируемая\)\.$/, function (_, d1, d2) {
      return 'Shuning uchun ' + tr(d1) + ' zanjir — maʼnoli (kodlovchi), ' + tr(d2) + ' zanjir — matritsa (transkripsiyalanuvchi).';
    }],
    [/^В этой тРНК комплементарны участки\s*<b>([^<]+)<\/b>\s*и\s*<b>([^<]+)<\/b>\.$/, function (_, s1, s2) {
      return 'Bu tRNK da <b>' + mol(s1) + '</b> va <b>' + mol(s2) + '</b> qismlari komplementar.';
    }],
    [/^На этой РНК комплементарны участки\s*<b>([^<]+)<\/b>\s*и\s*<b>([^<]+)<\/b>\.$/, function (_, s1, s2) {
      return 'Bu RNK da <b>' + mol(s1) + '</b> va <b>' + mol(s2) + '</b> qismlari komplementar.';
    }],
    [/^Вторичная структура\s*—\s*шпилька \(рисунок на сцене\):\s*комплементарные участки соединяются водородными связями в стебель,\s*между ними\s*—\s*петля\s+([^.]+)\.$/, function (_, loop) {
      return 'Ikkilamchi tuzilishi — shpilka (sahnadagi rasm): komplementar qismlar vodorod bogʻlari bilan poyachaga birikadi, ularning orasida esa ' + mol(loop) + ' halqasi joylashadi.';
    }],
    [/^Антикодон равноудалён от концов комплементарных участков:\s*([^,]+),\s*то есть\s*<b>([^<]+)<\/b>\.$/, function (_, s1, s2) {
      return 'Antikodon komplementar qismlar uchlaridan bir xil masofada: ' + mol(s1) + ', yaʼni <b>' + mol(s2) + '</b>.';
    }],
    [/^Антикодон тРНК\s*—\s*третий триплет от 5′-конца:\s*([^,]+),\s*то есть\s*<b>([^<]+)<\/b>\.$/, function (_, s1, s2) {
      return 'tRNK antikodoni — 5′-uchdan uchinchi triplet: ' + mol(s1) + ', yaʼni <b>' + mol(s2) + '</b>.';
    }],

    // Remaining dynamic runtime strings in protein-synthesis-tasks
    [/^(Верхняя|Нижняя)\s+цепь\s+ДНК\s*—\s*смысловая \(кодирующая\):\s*(.+?)\.\s*Значит,\s*(верхняя|нижняя)\s*—\s*матричная \(транскрибируемая\)\.$/, function (_, c1, why, c2) {
      return (c1 === 'Верхняя' ? 'Yuqori' : 'Pastki') + ' DNK zanjiri — maʼnoli (kodlovchi): ' + tr(why) + '. Demak, ' + tr(c2) + ' — matritsa (transkripsiyalanuvchi).';
    }],
    [/^Подходит одна рамка\s*—\s*(от|до)\s+(.+?):\s*(.+)\.$/, function (_, dir, orig, why) {
      return 'Bitta ramka mos keladi — ' + tr(orig) + (dir === 'от' ? ' dan' : ' gacha') + ': ' + tr(why) + '.';
    }],
    [/^Подходит одна рамка\s*—\s*от\s+(\S+)\s+нуклеотида:\s*(.+?)\.\s*Синтез белка начинается с\s*<b>(\d+-го)\s+нуклеотида<\/b>\s*от 5′-конца иРНК\.$/, function (_, ord, why, bOrd) {
      return 'Bitta ramka mos keladi — ' + tr(ord) + ' nukleotiddan: ' + tr(why) + '. Oqsil sintezi iRNK ning 5′-uchidan <b>' + parseInt(bOrd, 10) + '-nukleotididan</b> boshlanadi.';
    }],
    [/^Рамка\s+(от|до)\s+(.+?):\s*(.+)\.$/, function (_, dir, orig, why) {
      return tr(orig) + (dir === 'от' ? ' dan boshlanadigan ramka' : ' gacha boʻlgan ramka') + ': ' + tr(why) + '.';
    }],
    [/^Проверено\s+(\d+)\s+из\s+(\d+)$/, '$2 tadan $1 tasi tekshirildi'],
    [/^В рамке\s+(\d+)\s+(?:кодон[а-я]*|триплет[а-я]*)\.\s*(.*)$/, function (_, k, rest) {
      return 'Ramkada ' + k + ' ta kodon/triplet. ' + tr(rest);
    }],
    [/^Кодон иРНК\s+([^\s]+)\s*—\s*снова\s+([^,]+),\s*сразу за кодоном\s+([^\s]+)\s+([^\s:]+):\s*это голодный кодон\.\s*тРНК с аргинином для него не находится\s*—\s*рибосома сдвигается на 1 нуклеотид к 3′-концу\.\s*Найди следующий кодон\.$/, function (_, c1, h1, h2, c2) {
      return mol(c1) + ' iRNK kodoni — yana ' + aa(h1) + ', ' + aa(h2) + ' ' + mol(c2) + ' kodonidan darhol keyin: bu «och kodon». Uning uchun argininli tRNK topilmaydi — ribosoma 3′-uchga tomon 1 nukleotidga siljiydi. Keyingi kodonni toping.';
    }],
    [/^Стоп-кодон\s+([^\s]+)\s+близко к старт-кодону:\s*у эуплотеса рибосома его не замечает\s*—\s*сдвигается на 1 нуклеотид к 3′-концу\.\s*Найди следующий кодон\.$/, function (_, cod) {
      return 'Start-kodonga yaqin ' + mol(cod) + ' stop-kodonini euplotesda ribosoma sezmaydi — 3′-uchga tomon 1 nukleotidga siljiydi. Keyingi kodonni toping.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s*—\s*со второй буквы\s+(голодного кодона|стоп-кодона)\.\s*Нуклеотид\s+([АУГЦТ])\s+рибосома пропустила,\s*но из\s*(?:рамки и из\s*)?цепи он не выпадает\.$/, function (_, cod, kind, nuc) {
      var kUz = kind === 'голодного кодона' ? '«och kodon»ning' : 'stop-kodonning';
      return mol(cod) + ' iRNK kodoni — ' + kUz + ' ikkinchi harfidan. Ribosoma ' + mol(nuc) + ' nukleotidini oʻtkazib yubordi, lekin u ramkadan va zanjirdan tushib qolmaydi.';
    }],
    [/^Сдвиг\s*—\s*с самого\s+(голодного кодона|стоп-кодона):\s*сначала рибосома доходит до него\.\s*Следующий кодон иРНК\s*—\s*сразу за\s+([^.]+)\.$/, function (_, kind, prev) {
      var kUz = kind === 'голодного кодона' ? '«och kodon»ning' : 'stop-kodonning';
      return 'Siljish — ' + kUz + ' oʻzidan boshlanadi: avval ribosoma unga yetib keladi. Keyingi iRNK kodoni — ' + mol(prev) + ' dan darhol keyin.';
    }],
    [/^(На голодном кодоне|У эуплотеса)\s+рамка сдвигается на 1 нуклеотид к 3′-концу:\s*следующий кодон иРНК начинается со второй буквы\s+([^,]+),\s*а не после неё\.$/, function (_, who, cod) {
      return (who === 'У эуплотеса' ? 'Euplotesda' : '«Och kodon»da') + ' ramka 3′-uchga tomon 1 nukleotidga siljiydi: keyingi iRNK kodoni ' + mol(cod) + ' dan keyin emas, balki uning ikkinchi harfidan boshlanadi.';
    }],
    [/^Рамка\s*—\s*на одной цепи:\s*следующий\s+(кодон|триплет)\s*—\s*(сразу за|сразу перед)\s+([^.]+)\.$/, function (_, unit, side, prev) {
      return 'Ramka — bitta zanjirda: keyingi ' + (unit === 'кодон' ? 'kodon' : 'triplet') + ' — ' + mol(prev) + ' dan ' + (side === 'сразу за' ? 'darhol keyin' : 'darhol oldin') + '.';
    }],
    [/^Это\s+([^,]+),\s*но он не в рамке\s*—\s*сдвинут относительно её\s+(кодонов|триплетов)\.\s*Следующий\s+(кодон|триплет)\s*—\s*(сразу за|сразу перед)\s+([^.]+)\.$/, function (_, need, u1, u2, side, prev) {
      return 'Bu ' + aa(mol(need)) + ', lekin u ramkada emas — uning ' + (u1 === 'кодонов' ? 'kodonlariga' : 'tripletlariga') + ' nisbatan siljigan. Keyingi ' + (u2 === 'кодон' ? 'kodon' : 'triplet') + ' — ' + mol(prev) + ' dan ' + (side === 'сразу за' ? 'darhol keyin' : 'darhol oldin') + '.';
    }],
    [/^Не тот\s+(кодон|триплет):\s*рамка идёт подряд,\s*по три нуклеотида\s*—\s*следующий\s+(сразу за|сразу перед)\s+([^.]+)\.$/, function (_, unit, side, prev) {
      return 'Boshqa ' + (unit === 'кодон' ? 'kodon' : 'triplet') + ': ramka ketma-ket uch nukleotiddan boradi — keyingisi ' + mol(prev) + ' dan ' + (side === 'сразу за' ? 'darhol keyin' : 'darhol oldin') + '.';
    }],
    [/^Этот кодон начинается с\s+(\d+)-го нуклеотида\s*—\s*его рамка та же,\s*что от\s+(\S+)\.\s*Нажми на кодон,\s*который начинается с 1-го,\s*2-го или 3-го нуклеотида\.$/, function (_, n, ord) {
      return 'Bu kodon ' + n + '-nukleotiddan boshlanadi — uning ramkasi ' + tr(ord) + ' nukleotiddan boshlanadigan ramka bilan bir xil. 1-, 2- yoki 3-nukleotiddan boshlanadigan kodonga bosing.';
    }],
    [/^Нажми на\s+(.+?)\s*—\s*найденные отмечены\s+(зелёным|красным)\.$/, function (_, nm, col) {
      return tr(nm) + ' ga bosing — topilganlari ' + (col === 'зелёным' ? 'yashil' : 'qizil') + ' rangda belgilangan.';
    }],
    [/^(.+?)\s+уже\s+(?:проверен|проверена):\s*(✓ подходит|✗ не подходит)\.$/, function (_, o, res) {
      return tr(o) + ' allaqachon tekshirilgan: ' + (res.indexOf('✓') === 0 ? '✓ mos keladi' : '✗ mos kelmaydi') + '.';
    }],
    [/^Строй рамку:\s*нажимай на\s+(кодоны|триплеты)\s+подряд,\s*по три нуклеотида\s*—\s*(к 3′-концу|назад,\s*к 5′-концу)\.$/, function (_, units, dir) {
      return 'Ramkani quring: uch nukleotiddan iborat ' + (units === 'кодоны' ? 'kodonlarni' : 'tripletlarni') + ' ketma-ket bosing — ' + (dir === 'к 3′-концу' ? '3′-uchga tomon' : 'orqaga, 5′-uchga tomon') + '.';
    }],
    [/^Вместо тРНК с антикодоном\s+([^\s]+)\s+с рибосомой связалась тРНК с антикодоном\s+([^.]+)\.\s*Переверни его \(от 3′ к 5′\),\s*подбери кодон иРНК и нажми на него в таблице\.$/, function (_, from, to) {
      return mol(from) + ' antikodonli tRNK oʻrniga ribosomaga ' + mol(to) + ' antikodonli tRNK bogʻlandi. Uni aylantiring (3′ dan 5′ ga), mos iRNK kodonini tanlang va jadvalda unga bosing.';
    }],
    [/^Антикодону\s+([^\s]+)\s+соответствует кодон иРНК\s+([^\s]+)\s*—\s*([^,]+),\s*как и у кодона\s+([^:]+):\s*последовательность аминокислот не изменится\.$/, function (_, anti, c1, a, old) {
      return mol(anti) + ' antikodoniga ' + mol(c1) + ' iRNK kodoni mos keladi — xuddi ' + mol(old) + ' kodonidagidek ' + aa(a) + ': aminokislotalar ketma-ketligi oʻzgarmaydi.';
    }],
    [/^Это сам антикодон\s+([^,]+),\s*а нужен кодон иРНК:\s*переверни антикодон \(от 3′ к 5′\) и подбери комплементарные основания\.$/, function (_, to) {
      return 'Bu antikodonning oʻzi ' + mol(to) + ', bizga esa iRNK kodoni kerak: antikodonni aylantiring (3′ dan 5′ ga) va komplementar asoslarni tanlang.';
    }],
    [/^Это антикодон,\s*записанный от 3′ к 5′:\s*([^.]+)\.\s*Кодон\s*—\s*комплементарные ему основания\.$/, function (_, rev) {
      return 'Bu 3′ dan 5′ ga yozilgan antikodon: ' + mol(rev) + '. Kodon — unga komplementar asoslar.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s*—\s*для прежней тРНК \(антикодон\s+([^)]+)\)\.\s*Нужен кодон иРНК для антикодона\s+([^.]+)\.$/, function (_, old, from, to) {
      return mol(old) + ' iRNK kodoni — avvalgi tRNK uchun (antikodoni ' + mol(from) + '). ' + mol(to) + ' antikodoni uchun iRNK kodoni kerak.';
    }],
    [/^Это кодон иРНК\s+([^\s]+)\s*—\s*([^.]+)\.\s*Антикодон\s+([^\s]+)\s+от 3′ к 5′\s*—\s*([^,]+),\s*кодон\s*—\s*комплементарные основания\.$/, function (_, cod, a, to, rev) {
      return 'Bu ' + mol(cod) + ' iRNK kodoni — ' + (a === 'стоп-кодон' ? 'stop-kodon' : aa(a)) + '. ' + mol(to) + ' antikodoni 3′ dan 5′ ga — ' + mol(rev) + ', kodon — komplementar asoslar.';
    }],
    [/^([^\s]+)\s*—\s*тоже\s+(.+)$/, function (_, cod, a) {
      return mol(cod) + ' — bu ham ' + aa(a);
    }],
    [/^Найдено\s+(\d+)\s+из\s+(\d+)$/, '$2 tadan $1 tasi topildi'],
    [/^Найди на\s+(\S+)\s+два участка,\s*комплементарных друг другу \(Г — Ц,\s*А — У\):\s*один читается от 5′ к 3′,\s*другой — от 3′ к 5′\.\s*Проведи пальцем по каждому — от первого нуклеотида до последнего\.$/, function (_, nm) {
      return mol(nm) + ' da bir-biriga komplementar ikkita qismni toping (G — C, A — U): biri 5′ dan 3′ ga, ikkinchisi 3′ dan 5′ ga oʻqiladi. Har birining ustidan birinchi nukleotiddan oxirgisigacha barmogʻingizni yurgizing.';
    }],
    [/^Участки\s*<b>([^<]+)<\/b>\s*и\s*<b>([^<]+)<\/b>\s*комплементарны:\s*между ними встали водородные связи,\s*и\s*(\S+)\s+сложилась в шпильку\.$/, function (_, a, b, nm) {
      return '<b>' + mol(a) + '</b> va <b>' + mol(b) + '</b> qismlari komplementar: ular orasida vodorod bogʻlari hosil boʻldi va ' + tr(nm) + ' shpilka shakliga bukildi.';
    }],
    [/^Проведи пальцем по участку\s+(\S+)\s*—\s*от первого нуклеотида до последнего\.$/, function (_, nm) {
      return tr(nm) + ' qismi boʻylab birinchi nukleotiddan oxirgisigacha barmogʻingizni yurgizing.';
    }],
    [/^Этот участок уже найден:\s*([^.]+)\.$/, function (_, sq) {
      return 'Bu qism allaqachon topilgan: ' + mol(sq) + '.';
    }],
    [/^Участок\s+([^.]+)\.\s*Найди участок,\s*комплементарный ему:\s*его читают от 3′ к 5′\.$/, function (_, sq) {
      return mol(sq) + ' qismi. Unga komplementar qismni toping: uni 3′ dan 5′ ga oʻqishadi.';
    }],
    [/^Кодоны\s+([^\s]+)\s+после шпильки$/, function (_, aa1) {
      return 'Shpilkadan keyingi ' + aa(aa1) + ' kodonlari';
    }],
    [/^Шпилька — в нескольких нуклеотидах от стоп-кодона\.\s*Найди перед шпилькой стоп-кодоны —\s*<b>([^<]+)<\/b>\s*— и нажми на каждый\.\s*иРНК читай от 5′ к 3′\.$/, function (_, list) {
      return 'Shpilka stop-kodondan bir necha nukleotid narida. Shpilkadan oldingi stop-kodonlarni — <b>' + mol(list) + '</b> — toping va har biriga bosing. iRNK ni 5′ dan 3′ ga oʻqing.';
    }],
    [/^Открытая рамка — после шпильки\.\s*Найди после шпильки кодоны РНК\s+(\S+)\s*—\s*<b>([^<]+)<\/b>\s*— и нажми на каждый\.\s*РНК читай от 5′ к 3′\.$/, function (_, a, list) {
      return 'Ochiq ramka — shpilkadan keyin. Shpilkadan keyingi ' + aa(a) + ' RNK kodonlarini — <b>' + mol(list) + '</b> — toping va har biriga bosing. RNK ni 5′ dan 3′ ga oʻqing.';
    }],
    [/^(Перед шпилькой|После шпильки)\s+на\s+(\S+)\s*—\s*(.+?)\s*<b>([^<]+)<\/b>:\s*(им заканчивается|с него начинается)\s+открытая рамка\.$/, function (_, side, nm, what, cod, act) {
      return (side === 'Перед шпилькой' ? 'Shpilkadan oldin' : 'Shpilkadan keyin') + ' ' + tr(nm) + ' da — ' + tr(aa(what)) + ' <b>' + mol(cod) + '</b>: ochiq ramka ' + (act === 'им заканчивается' ? 'shu bilan tugaydi' : 'shundan boshlanadi') + '.';
    }],
    [/^Точечная мутация\s*—\s*замена одного нуклеотида\.\s*Замени в ДНК одну букву так,\s*чтобы кодон иРНК\s+([^\s]+)\s*\(([^)]+)\)\s*стал кодоном\s+([^\s]+)\s*\(([^)]+)\):\s*нажми на букву и выбери новую\.$/, function (_, orig, fAA, toAA, tc) {
      return 'Nuqtaviy mutatsiya — bitta nukleotid almashishi. DNK da bitta harfni shunday almashtiringki, ' + mol(orig) + ' (' + aa(fAA) + ') iRNK kodoni ' + aa(toAA) + ' (' + mol(tc) + ') kodoniga aylansin: harfga bosing va yangisini tanlang.';
    }],
    [/^(\S+)\s+аминокислота\s+(\S+)\s+заменилась на\s+(\S+)\.\s*Замени в ДНК букву так,\s*чтобы кодон иРНК\s+([^\s]+)\s+стал кодоном\s+([^\s]+)\s*\(([^)]+)\):\s*нажми на букву и выбери новую\.$/, function (_, qn, fAA, toAA, orig, t2, tc) {
      return tr(qn) + ' aminokislota ' + aa(fAA) + ' ' + aa(toAA) + ' ga almashdi. DNK da harfni shunday almashtiringki, ' + mol(orig) + ' iRNK kodoni ' + aa(t2) + ' (' + mol(tc) + ') kodoniga aylansin: harfga bosing va yangisini tanlang.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s+стал кодоном\s*<b>([^<]+)<\/b>\s*—\s*тоже\s+([^,]+),\s*заменились две буквы\.\s*Значит,\s*мутированная ДНК могла получиться разной\.$/, function (_, orig, cod, toAA) {
      return mol(orig) + ' iRNK kodoni <b>' + mol(cod) + '</b> kodoniga aylandi — bu ham ' + aa(toAA) + ', ikkita harf almashgan. Demak, mutatsiyalangan DNK turlicha boʻlishi mumkin.';
    }],
    [/^Кодон иРНК\s+([^\s]+)\s+стал кодоном\s*<b>([^<]+)<\/b>\s*—\s*([^:]+):\s*в ДНК заменилась одна пара нуклеотидов\.$/, function (_, orig, cod, toAA) {
      return mol(orig) + ' iRNK kodoni <b>' + mol(cod) + '</b> kodoniga aylandi — ' + aa(toAA) + ': DNK da bitta nukleotid jufti almashgan.';
    }],
    [/^Нуклеотид\s+([АУГЦТ])\s+(верхней|нижней)\s+цепи\.\s*На какой его заменить\?$/, function (_, nuc, side) {
      return (side === 'верхней' ? 'Yuqori' : 'Pastki') + ' zanjirning ' + mol(nuc) + ' nukleotidi. Uni qaysisiga almashtirish kerak?';
    }],
    [/^Этот нуклеотид\s*—\s*в\s+(\S+)\s+триплете:\s*заменился бы\s+(\S+)\s+кодон и\s+(\S+)\s+аминокислота,\s*а по условию заменилась\s+([^.]+)\.$/, function (_, q1, q2, q3, qn) {
      return 'Bu nukleotid ' + tr(q1) + ' tripletda: ' + tr(q2) + ' kodon va ' + tr(q3) + ' aminokislota almashgan boʻlardi, shartga koʻra esa ' + tr(qn) + ' almashgan.';
    }],
    [/^Кодон иРНК стал бы\s+([^,]+),\s*а нужен\s+([^.]+)\.\s*Сравни их буква за буквой:\s*заменить надо те буквы,\s*которые в них разные\.$/, function (_, nc, mc) {
      return 'iRNK kodoni ' + mol(nc) + ' boʻlib qolardi, bizga esa ' + mol(mc) + ' kerak. Ularni harfma-harf solishtiring: farq qiladigan harflarni almashtirish kerak.';
    }],
    [/^Кодон иРНК стал\s+([^\s]+)\s*—\s*([^.]+)\.\s*Замени вторую букву,\s*чтобы получился\s+([^.]+)\.$/, function (_, nc, aa1, mc) {
      return 'iRNK kodoni ' + mol(nc) + ' boʻldi — ' + aa(tr(aa1)) + '. ' + mol(mc) + ' hosil boʻlishi uchun ikkinchi harfni almashtiring.';
    }],
    [/^Кодон иРНК стал бы\s+([^\s]+)\s*—\s*это\s+([^,]+),\s*а не\s+([^.]+)\.$/, function (_, nc, a, toAA) {
      return 'iRNK kodoni ' + mol(nc) + ' boʻlib qolardi — bu ' + (a === 'стоп-кодон' ? 'stop-kodon' : aa(a)) + ', ' + aa(toAA) + ' emas.';
    }],
    [/^Какое свойство генетического кода объясняет,\s*([^?]+)\?\s*Выбери его в списке\.$/, function (_, q) {
      return 'Genetik kodning qaysi xossasi ' + tr(q) + ' ni tushuntiradi? Uni roʻyxatdan tanlang.';
    }],
    [/^([^\s]+)\s+кодируют два кодона иРНК\s*—\s*([^,]+),\s*поэтому мутированная ДНК могла получиться разной\.$/, function (_, toAA, list) {
      return aa(toAA) + ' ni ikkita iRNK kodoni kodlaydi — ' + mol(list) + ', shuning uchun mutatsiyalangan DNK turlicha boʻlishi mumkin.';
    }],
    [/^([^—]+?)\s*—\s*([^.]+)\.\s*Но вопрос о другом:\s*([^.]+)\.$/, function (_, p1, p2, q) {
      return tr(p1) + ' — ' + tr(p2) + '. Lekin savol boshqa narsa haqida: ' + tr(q) + '.';
    }],
    [/^По условию пирролизин\s*\(([^)]+)\)\s*кодирует кодон иРНК\s*<b>([^<]+)<\/b>\.\s*Найди его в таблице и нажми:\s*сейчас на его месте прочерк\s*—\s*в таблице генетического кода это стоп-кодон\.$/, function (_, a, re) {
      return 'Shartga koʻra pirrolizin (' + aa(a) + ') ni <b>' + mol(re) + '</b> iRNK kodoni kodlaydi. Uni jadvaldan toping va bosing: hozir uning oʻrnida chiziqcha — genetik kod jadvalida bu stop-kodon.';
    }],
    [/^Найди в таблице все кодоны\s+(\S+)\s*\(([^)]+)\)\s*и нажми на каждый\.\s*Они могут быть в разных клетках\.$/, function (_, genA, a) {
      return 'Jadvaldan ' + aa(a) + ' (' + tr(genA) + ') ning barcha kodonlarini toping va har biriga bosing. Ular turli kataklarda boʻlishi mumkin.';
    }],
    [/^Метионин кодирует один кодон иРНК\s*—\s*<b>([^<]+)<\/b>,\s*старт-кодон:\s*с него начинается открытая рамка считывания\.$/, function (_, cod) {
      return 'Metioninni bitta iRNK kodoni kodlaydi — <b>' + mol(cod) + '</b>, start-kodon: ochiq oʻqish ramkasi undan boshlanadi.';
    }],
    [/^У метаногенных архей кодон иРНК\s*<b>([^<]+)<\/b>\s*—\s*не стоп-кодон:\s*на нём рибосома встраивает в белок пирролизин\s*\(([^)]+)\)\s*и идёт дальше\.\s*Стоп-кодонами остаются\s*([^.]+)\.$/, function (_, re, a, stops) {
      return 'Metanogen arxeyalarda <b>' + mol(re) + '</b> iRNK kodoni — stop-kodon emas: unda ribosoma oqsilga pirrolizin (' + aa(a) + ') ni kiritadi va davom etadi. Stop-kodon boʻlib ' + mol(stops).replace(' и ', ' va ') + ' qoladi.';
    }],
    [/^Стоп-кодонов иРНК три:\s*<b>([^<]+)<\/b>(.*)\.\s*На них синтез белка заканчивается\.$/, function (_, cods, inCells) {
      return 'iRNK ning stop-kodonlari uchta: <b>' + mol(cods) + '</b>' + tr(inCells) + '. Ularda oqsil sintezi tugaydi.';
    }],
    [/^(\S+)\s+кодируют\s+(\S+)\s+кодон[а-я]*\s+иРНК:\s*<b>([^<]+)<\/b>(.*)\.$/, function (_, a, numW, cods, inCells) {
      return aa(a) + ' ni ' + tr(numW) + ' ta iRNK kodoni kodlaydi: <b>' + mol(cods) + '</b>' + tr(inCells) + '.';
    }],
    [/^После мутации кодон иРНК\s+([^\s]+)\s*\(([^)]+)\)\s+стал одним из них(.*)$/, function (_, cod, fAA, tail) {
      var tailUz = tail ? ' — undan bitta harf bilan farq qiladiganiga' : '';
      return 'Mutatsiyadan keyin ' + mol(cod) + ' (' + aa(fAA) + ') iRNK kodoni ulardan biriga aylandi' + tailUz + '.';
    }],
    [/^Это кодон иРНК\s+([^\s]+)\s*—\s*(.+?)\.\s*Ищем\s+(.+)\.$/, function (_, cod, a, target) {
      return 'Bu ' + mol(cod) + ' iRNK kodoni — ' + (a === 'стоп-кодон' ? 'stop-kodon' : aa(a)) + '. ' + aa(mol(target)) + ' ni qidiramiz.';
    }],
    [/^Есть:\s*кодон иРНК\s+([^.]+)\.$/, function (_, c) {
      return 'Bor: iRNK kodoni ' + mol(c) + '.';
    }],
    [/^Есть:\s*триплет\s+([^\s]+)\s+(верхней|нижней)\s+цепи ДНК\.$/, function (_, c, dir) {
      return 'Bor: ' + (dir === 'верхней' ? 'yuqori' : 'pastki') + ' DNK zanjirining ' + mol(c) + ' tripleti.';
    }],
    [/^Найди в иРНК все кодоны\s+(\S+)\s*—\s*<b>([^<]+)<\/b>\s*—\s*и нажми на каждый\.$/, function (_, f, list) {
      return 'iRNK dan barcha ' + aa(f) + ' kodonlarini — <b>' + mol(list) + '</b> — toping va har biriga bosing.';
    }],
    [/^Найди в иРНК все кодоны\s*<b>([^<]+)<\/b>\s*и нажми на каждый\.$/, function (_, list) {
      return 'iRNK dan barcha <b>' + mol(list) + '</b> kodonlarini toping va har biriga bosing.';
    }],
    [/^Найди в иРНК все стоп-кодоны\s*—\s*<b>([^<]+)<\/b>\s*—\s*и нажми на каждый\.$/, function (_, list) {
      return 'iRNK dan barcha stop-kodonlarni — <b>' + mol(list) + '</b> — toping va har biriga bosing.';
    }],
    [/^Найди на обеих цепях ДНК все триплеты\s+(.+?)\.\s*Каждую цепь читай от 5′ к 3′:\s*верхнюю\s*—\s*слева направо,\s*нижнюю\s*—\s*справа налево\.$/, function (_, what) {
      return 'DNK ning ikkala zanjiridan barcha ' + aa(mol(what)) + ' tripletlarini toping. Har bir zanjirni 5′ dan 3′ ga oʻqing: yuqorisini — chapdan oʻngga, pastkisini — oʻngdan chapga.';
    }],
    [/^Найди на обеих цепях ДНК триплеты\s*(?:([^—]+?)\s*—\s*)?<b>([^<]+)<\/b>\.\s*Каждую цепь читай от 5′ к 3′:\s*нижнюю\s*—\s*справа налево\.$/, function (_, need, list) {
      return 'DNK ning ikkala zanjiridan ' + (need ? aa(need) + ' ' : '') + '<b>' + mol(list) + '</b> tripletlarini toping. Har bir zanjirni 5′ dan 3′ ga oʻqing: pastkisini — oʻngdan chapga.';
    }],
    [/^Слева направо здесь\s+([^\s]+)\s*—\s*это чтение от 3′ к 5′\.\s*Нижнюю цепь читаем от 5′ к 3′,\s*справа налево:\s*это триплет\s+([^.]+)\.$/, function (_, lr, cod) {
      return 'Chapdan oʻngga bu yerda ' + mol(lr) + ' — bu 3′ dan 5′ ga oʻqish. Pastki zanjirni 5′ dan 3′ ga, oʻngdan chapga oʻqiymiz: bu ' + mol(cod) + ' tripleti.';
    }],
    [/^Это триплет\s+([^\s]+)\s+(верхней|нижней)\s+цепи ДНК\s*—\s*не\s+(.+)\.$/, function (_, cod, dir, what) {
      return 'Bu ' + (dir === 'верхней' ? 'yuqori' : 'pastki') + ' DNK zanjirining ' + mol(cod) + ' tripleti — ' + tr(aa(mol(what))) + ' emas.';
    }],
    [/^(.+?):\s*на верхней цепи ДНК\s*—\s*([^,]+),\s*на нижней\s*—\s*([^.]+)\.$/, function (_, nm, cT, cB) {
      return tr(aa(mol(nm))) + ': yuqori DNK zanjirida — ' + tr(cT) + ', pastkisida — ' + tr(cB) + '.';
    }],
    [/^Важно не сколько их,\s*а какие стоят в одной рамке\s+(.+)\.$/, function (_, tail) {
      return 'Ularning soni emas, balki qaysilari bir ramkada joylashganligi muhim: ' + tr(mol(tail)) + '.';
    }],
    [/^<div class="bl mxb"><span class="k prot">мутация<\/span><div class="mx"><span><\/span><span class="mh">до<\/span><span><\/span><span class="mh">после<\/span>(.*)$/, function (_, rest) {
      return '<div class="bl mxb"><span class="k prot">mutatsiya</span><div class="mx"><span></span><span class="mh">oldin</span><span></span><span class="mh">keyin</span>' + tr(mol(aa(rest)));
    }],
    [/^Триплеты\s+([^\s]+)\s+на цепях ДНК$/, function (_, x) { return 'DNK zanjirlaridagi ' + aa(x) + ' tripletlari'; }],
    [/^Триплетов\s+([^\s]+)$/, function (_, x) { return aa(mol(x)) + ' tripletlari'; }],
    [/^Кодоны\s+([^\s]+)\s+в иРНК$/, function (_, x) { return 'iRNK dagi ' + aa(x) + ' kodonlari'; }],
    [/^Кодон\s+([^\s]+)$/, function (_, x) { return aa(x) + ' kodoni'; }],
    [/^Кодоны\s+([^\s]+)$/, function (_, x) { return aa(x) + ' kodonlari'; }],
    [/^триплет\s+([^\s]+)$/, function (_, x) { return aa(mol(x)) + ' tripleti'; }],
    [/^рамк[аи]\s+от\s+(\S+)\s+нуклеотида$/, function (_, ord) { return tr(ord) + ' nukleotiddan ramka'; }],
    [/^Рамка от каждого\s+(кодона|триплета)\s+(.+)$/, function (_, unit, f) {
      return 'Har bir ' + aa(f) + ' ' + (unit === 'кодона' ? 'kodonidan' : 'tripletidan') + ' boshlanadigan ramka';
    }],
    [/^—\s*в\s+(двух|трёх)\s+клетках таблицы$/, function (_, c) {
      return '— jadvalning ' + (c === 'двух' ? 'ikkita' : 'uchta') + ' katagida';
    }],
    [/^где хватает на\s+(\d+)\s+аминокислот[а-я]*$/, '$1 ta aminokislotaga yetadigan'],
    [/^где больше\s+(\d+)\s+аминокислот[а-я]*$/, '$1 tadan koʻp aminokislota boʻladigan'],
    [/^где есть\s+(?:(кодон|триплет)\s+)?(.+)$/, function (_, unit, what) {
      if (!unit) return tr(what) + ' mavjud boʻlgan';
      return aa(what) + ' ' + (unit === 'кодон' ? 'kodoni' : 'tripleti') + ' mavjud boʻlgan';
    }],
    [/^кодон иРНК\s+([^\s]+)$/, function (_, x) { return 'iRNK kodoni ' + mol(x); }],
    [/^триплет ДНК\s+([^\s]+)$/, function (_, x) { return 'DNK tripleti ' + mol(x); }],
    [/^([^\s]+),\s*которому соответствует стоп-кодон$/, function (_, form) {
      return 'stop-kodon mos keladigan ' + tr(form);
    }],
    [/^Рамка\s*—\s*кодоны подряд,\s*по три нуклеотида,\s*от старт-кодона\.(.*)$/, function (_, rest) {
      return 'Ramka — start-kodondan boshlab uch nukleotiddan ketma-ket keladigan kodonlar.' + tr(mol(aa(rest)));
    }],
    [/^С какого нуклеотида начинается синтез белка,\s*неизвестно:(.*)$/, function (_, rest) {
      return 'Oqsil sintezi qaysi nukleotiddan boshlanishi nomaʼlum:' + tr(mol(aa(rest)));
    }],
    [/^Фрагмент начинается с\s+([^:]+):\s*(.*)$/, function (_, f, rest) {
      return 'Fragment ' + aa(mol(f)) + ' dan boshlanadi: ' + tr(mol(aa(rest)));
    }],
    [/^Рамка кончается\s+([^;]+);\s*(.*)$/, function (_, f, rest) {
      return 'Ramka ' + tr(f) + ' bilan tugaydi; ' + tr(mol(aa(rest)));
    }],
    [/^Рамка\s*—\s*(.+)$/, function (_, rest) {
      return 'Ramka — ' + tr(mol(aa(rest)));
    }],
    [/^Синтез полипептида:\s*<b>([^<]+)<\/b>\.$/, function (_, pep) {
      return 'Polipeptid sintezi: <b>' + aa(pep) + '</b>.';
    }],
    [/^Получилась иРНК\s*<b>([^<]+)<\/b>\.?\s*(.*)$/, function (_, seq, rest) {
      var extra = rest ? ' ' + tr(rest) : '';
      return 'iRNK hosil boʻldi: <b>' + mol(seq) + '</b>.' + extra;
    }],
    [/^иРНК:\s*<b>([^<]+)<\/b>\.\s*Читали справа налево,\s*писали слева направо\s*—\s*теперь 5′-конец слева,\s*как в ответе\.\s*(.*)$/, function (_, seq, rest) {
      var extra = rest ? ' ' + tr(rest) : '';
      return 'iRNK: <b>' + mol(seq) + '</b>. Oʻngdan chapga oʻqildi, chapdan oʻngga yozildi — endi javobdagidek 5′-uch chapda.' + extra;
    }],
    [/^Она повторяет смысловую \(кодирующую\) цепь\s*—\s*(верхнюю|нижнюю),\s*прочитанную от 5′ к 3′,\s*только вместо Т\s*—\s*У\.$/, function (_, side) {
      return 'U 5′ dan 3′ ga oʻqilgan ' + (side === 'верхнюю' ? 'yuqori' : 'pastki') + ' maʼnoli (kodlovchi) zanjirni takrorlaydi, faqat T oʻrnida U turadi.';
    }],
    [/^Она совпадает с РНК вируса\.$/, 'U virus RNK si bilan bir xil.'],
    [/^(РНК вируса|Матричная цепь)\s+записана от 5′ к 3′,\s*поэтому 5′-конец иРНК\s*—\s*справа\.$/, function (_, who) {
      return (who === 'РНК вируса' ? 'Virus RNK si' : 'Matritsa zanjiri') + ' 5′ dan 3′ ga yozilgan, shuning uchun iRNK ning 5′-uchi — oʻngda.';
    }],
    [/^(Рамка считывания|Открытая рамка считывания):\s*<b>([^<]+)<\/b>\.\s*(.*)$/, function (_, kind, seq, rest) {
      var extra = rest ? ' ' + tr(rest) : '';
      return (kind === 'Рамка считывания' ? 'Oʻqish ramkasi' : 'Ochiq oʻqish ramkasi') + ': <b>' + mol(seq) + '</b>.' + extra;
    }],
    [/^Неполный триплет на краю фрагмента тоже входит в рамку\s*—\s*ген продолжается за краем\.$/, 'Fragment chekkasidagi toʻliq boʻlmagan triplet ham ramkaga kiradi — gen chekkadan tashqarida davom etadi.'],
    [/^Нуклеотид\s+([АУГЦТ])\s+стоп-кодона в ней остаётся:\s*рибосома его пропускает,\s*но из цепи он не выпадает\.$/, function (_, n) {
      return 'Stop-kodonning ' + mol(n) + ' nukleotidi unda qoladi: ribosoma uni oʻtkazib yuboradi, lekin zanjirdan tushib qolmaydi.';
    }],
    [/^Фрагмент\s+(?:вирусного\s+)?полипептида:\s*<b>([^<]+)<\/b>\.\s*(.*)$/, function (full, pep, rest) {
      var vir = full.indexOf('вирусного') >= 0 ? 'Virus ' : '';
      var extra = rest ? ' ' + tr(rest) : '';
      return vir + 'polipeptid fragmenti: <b>' + aa(pep) + '</b>.' + extra;
    }],
    [/^Стоп-кодон иРНК\s+([^\s]+)\s+аминокислоту не кодирует\.$/, function (_, cod) {
      return mol(cod) + ' iRNK stop-kodoni aminokislota kodlamaydi.';
    }],
    [/^Подходит одна рамка\s*—\s*(от|до)\s+(.+?):\s*(.+?)\.?$/, function (_, dir, orig, why) {
      return 'Bitta ramka mos keladi — ' + tr(orig) + (dir === 'от' ? ' dan' : ' gacha') + ': ' + tr(why) + '.';
    }],
    [/^Рамка\s+(от|до)\s+(.+?):\s*(.+?)\.?$/, function (_, dir, orig, why) {
      return tr(orig) + (dir === 'от' ? ' dan boshlanadigan ramka' : ' gacha boʻlgan ramka') + ': ' + tr(why) + '.';
    }],
    [/^<div class="bl"><span class="k prot">свойство<\/span><span class="v"><b>([^<]+)<\/b>:\s*([^<]+)<\/span><\/div>$/, function (_, t, d) {
      return '<div class="bl"><span class="k prot">xossa</span><span class="v"><b>' + tr(t) + '</b>: ' + tr(d) + '</span></div>';
    }]
  ];

  // Task statements & explanations (trimmed keys + both split/combined HTML variants)
  var TASK_EXACT = {
    'Фрагмент <u>начала гена</u> имеет следующую последовательность нуклеотидов (<u>нижняя цепь матричная</u> (транскрибируемая)):':
      '<u>Gen boshi</u> fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>pastki zanjir matritsa</u> (transkripsiyalanuvchi)):',
    'Определите верный фрагмент открытой рамки считывания и найдите последовательность аминокислот во фрагменте начала полипептидной цепи. При ответе учитывайте, что полипептидная цепь <u>начинается с аминокислоты мет</u>. Известно, что итоговый полипептид, кодируемый этим геном, имеет длину <u>более четырёх аминокислот</u>. Поясните ход решения. Для выполнения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'Ochiq oʻqish ramkasining toʻgʻri fragmentini aniqlang va polipeptid zanjiri boshi fragmentidagi aminokislotalar ketma-ketligini toping. Javobda polipeptid zanjiri <u>Met aminokislotasidan boshlanishi</u>ni hisobga oling. Maʼlumki, ushbu gen bilan kodlanadigan yakuniy polipeptid <u>toʻrttadan ortiq aminokislota</u> uzunligiga ega. Yechish tartibini izohlang. Topshiriqni bajarish uchun genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'Если рамка считывания заканчивается первым стоп-кодоном 5′-УАГ-3′, в полипептиде будет менее 5 аминокислот, что не соответствует условию.':
      'Agar oʻqish ramkasi birinchi 5′-UAG-3′ stop-kodoni bilan tugasa, polipeptidda 5 tadan kam aminokislota boʻladi, bu shartga mos kelmaydi.',
    'Если рамка считывания заканчивается вторым стоп-кодоном 5′-УАГ-3′, в полипептиде будет более 5 аминокислот, что соответствует условию. Поэтому рамка считывания определяется по второму стоп-кодону.':
      'Agar oʻqish ramkasi ikkinchi 5′-UAG-3′ stop-kodoni bilan tugasa, polipeptidda 5 tadan koʻp aminokislota boʻladi, bu shartga mos keladi. Shuning uchun oʻqish ramkasi ikkinchi stop-kodon boʻyicha aniqlanadi.',
    'Ген имеет кодирующую и некодирующую области. Кодирующая область гена называется открытой рамкой считывания. Фрагмент <u>конца гена</u> имеет следующую последовательность нуклеотидов (<u>верхняя цепь матричная</u> (транскрибируемая)):':
      'Gen kodlovchi va kodlamaydigan sohalarga ega. Genning kodlovchi sohasi ochiq oʻqish ramkasi deyiladi. <u>Gen oxiri</u> fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>yuqori zanjir matritsa</u> (transkripsiyalanuvchi)):',
    'Определите верную открытую рамку считывания и найдите последовательность аминокислот во фрагменте конца полипептидной цепи. Известно, что итоговый полипептид, кодируемый этим геном, имеет длину <u>более пяти аминокислот</u>. Объясните последовательность решения задачи. Для выполнения задания используйте таблицу генетического кода. При написании последовательностей нуклеиновых кислот указывайте направление цепи.':
      'Toʻgʻri ochiq oʻqish ramkasini aniqlang va polipeptid zanjiri oxiri fragmentidagi aminokislotalar ketma-ketligini toping. Maʼlumki, ushbu gen bilan kodlanadigan yakuniy polipeptid <u>beshtadan ortiq aminokislota</u> uzunligiga ega. Masala yechish ketma-ketligini tushuntiring. Topshiriqni bajarish uchun genetik kod jadvalidan foydalaning. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating.',
    'Фрагмент <u>начала гена</u> имеет следующую последовательность нуклеотидов:':
      '<u>Gen boshi</u> fragmenti quyidagi nukleotidlar ketma-ketligiga ega:',
    'На нижней цепи два триплета 5′-ЦТЦ-3′, и только один из них стоит в одной рамке с триплетом 5′-АТГ-3′.':
      'Pastki zanjirda ikkita 5′-CTC-3′ tripleti bor va ulardan faqat bittasi 5′-ATG-3′ tripleti bilan bir ramkada joylashgan.',
    'Так как на нижней цепи триплеты 5′-АТГ-3′ и 5′-ЦТЦ-3′ стоят в одной рамке, нижняя цепь — смысловая (кодирующая), а верхняя — матричная (транскрибируемая).':
      'Pastki zanjirda 5′-ATG-3′ va 5′-CTC-3′ tripletlari bir ramkada turganligi sababli, pastki zanjir — maʼnoli (kodlovchi), yuqorisi esa — matritsa (transkripsiyalanuvchi).',
    'Определите последовательность аминокислот начала полипептида, если синтез <u>начинается с аминокислоты мет</u>. Известно, что кодируемый фрагмент полипептида <u>содержит аминокислоту лей</u>. Поясните ход решения. Для выполнения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'Agar sintez <u>Met aminokislotasidan boshlansa</u>, polipeptid boshi aminokislotalari ketma-ketligini aniqlang. Maʼlumki, kodlanadigan polipeptid fragmenti <u>Ley aminokislotasini saqlaydi</u>. Yechish tartibini izohlang. Genetik kod jadvalidan foydalaning va nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'На нижней цепи триплет 5′-АТГ-3′ стоит в одной рамке с триплетом, кодирующим Арг, в двух случаях. Но если рамку начинать со второго триплета 5′-АТГ-3′ нижней цепи, во фрагменте полипептида будет менее 4 аминокислот, что не соответствует условию.':
      'Pastki zanjirda 5′-ATG-3′ tripleti Arg ni kodlovchi triplet bilan ikki holatda bir ramkada turadi. Lekin ramkani pastki zanjirning ikkinchi 5′-ATG-3′ tripletidan boshlasak, polipeptid fragmentida 4 tadan kam aminokislota boʻladi, bu shartga mos kelmaydi.',
    'Если рамку на нижней цепи начинать с первого триплета 5′-АТГ-3′, в рамке будет триплет 5′-ЦГГ-3′, кодирующий Арг, и во фрагменте полипептида будет более 4 аминокислот.':
      'Agar pastki zanjirda ramkani birinchi 5′-ATG-3′ tripletidan boshlasak, ramkada Arg ni kodlovchi 5′-CGG-3′ tripleti boʻladi va polipeptid fragmentida 4 tadan koʻp aminokislota boʻladi.',
    'Поэтому нижняя цепь ДНК — смысловая (кодирующая), а верхняя — матричная (транскрибируемая).':
      'Shuning uchun pastki DNK zanjiri — maʼnoli (kodlovchi), yuqorisi esa — matritsa (transkripsiyalanuvchi).',
    'Фрагмент полипептида находим по таблице генетического кода: <b>Мет-Иле-Арг-Гис-Ала</b>.':
      'Polipeptid fragmentini genetik kod jadvali boʻyicha topamiz: <b>Met-Ile-Arg-Gis-Ala</b>.',
    'Определите последовательность аминокислот начала полипептида, если синтез <u>начинается с аминокислоты мет</u>. Известно, что кодируемый фрагмент полипептида, кодируемый этим геном, имеет длину <u>более четырёх аминокислот</u> и <u>содержит аминокислоту арг</u>. Поясните ход решения. Для выполнения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'Agar sintez <u>Met aminokislotasidan boshlansa</u>, polipeptid boshi aminokislotalari ketma-ketligini aniqlang. Maʼlumki, ushbu gen bilan kodlanadigan polipeptid fragmenti <u>toʻrttadan ortiq aminokislota</u> uzunligiga ega va <u>Arg aminokislotasini saqlaydi</u>. Yechish tartibini izohlang. Genetik kod jadvalidan foydalaning va nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'Известно, что синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется по иРНК в направлении от 5′ к 3′ концу. Информационная РНК, транскрибируемая с гена, имеет кодирующую и некодирующую области. Кодирующая область иРНК называется открытой рамкой считывания и <u>начинается с кодона аминокислоты мет</u>. Фрагмент <u>начала гена</u> имеет следующую последовательность нуклеотидов:':
      'Maʼlumki, nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma iRNK boʻylab 5′ dan 3′ uchiga qarab harakatlanadi. Gendan transkripsiyalanadigan informatsion RNK kodlovchi va kodlamaydigan sohalarga ega. iRNK ning kodlovchi sohasi ochiq oʻqish ramkasi deyiladi va <u>Met aminokislotasi kodonidan boshlanadi</u>. <u>Gen boshi</u> fragmenti quyidagi nukleotidlar ketma-ketligiga ega:',
    'Определите смысловую (кодирующую) цепь ДНК, если известно, что кодируемый фрагмент полипептида <u>содержит аминокислоту арг</u>. Поясните свой выбор. Определите последовательность открытой рамки считывания иРНК и последовательность фрагмента полипептида, который кодирует данный участок гена. Для выполнения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'Agar kodlanadigan polipeptid fragmenti <u>Arg aminokislotasini saqlashi</u> maʼlum boʻlsa, DNK ning maʼnoli (kodlovchi) zanjirini aniqlang. Tanlovingizni izohlang. iRNK ochiq oʻqish ramkasi ketma-ketligini va genning ushbu qismi kodlaydigan polipeptid fragmenti ketma-ketligini aniqlang. Genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'На нижней цепи ДНК есть триплет 5′-АТГ-3′ и несколько триплетов, кодирующих Арг, но в одну рамку с 5′-АТГ-3′ входит только триплет 5′-ЦГГ-3′.':
      'Pastki DNK zanjirida 5′-ATG-3′ tripleti va Arg ni kodlovchi bir nechta triplet bor, lekin 5′-ATG-3′ bilan bitta ramkaga faqat 5′-CGG-3′ tripleti kiradi.',
    'Нижняя цепь — смысловая (кодирующая), верхняя — матричная (транскрибируемая).':
      'Pastki zanjir — maʼnoli (kodlovchi), yuqorisi — matritsa (transkripsiyalanuvchi).',
    'Фрагмент <u>конца гена</u> имеет следующую последовательность нуклеотидов.':
      '<u>Gen oxiri</u> fragmenti quyidagi nukleotidlar ketma-ketligiga ega.',
    'Определите фрагмент открытой рамки считывания на иРНК и найдите последовательность аминокислот во фрагменте конца полипептидной цепи. Известно, что кодируемый фрагмент полипептида <u>содержит аминокислоту про</u>. Поясните ход решения. Для выполнения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'iRNK dagi ochiq oʻqish ramkasi fragmentini aniqlang va polipeptid zanjiri oxiri fragmentidagi aminokislotalar ketma-ketligini toping. Maʼlumki, kodlanadigan polipeptid fragmenti <u>Pro aminokislotasini saqlaydi</u>. Yechish tartibini izohlang. Genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'Стоп-кодону 5′-УГА-3′ на иРНК соответствует триплет 5′-ТГА-3′ на смысловой (кодирующей) цепи ДНК.':
      'iRNK dagi 5′-UGA-3′ stop-kodoniga DNK ning maʼnoli (kodlovchi) zanjiridagi 5′-TGA-3′ tripleti mos keladi.',
    'На верхней цепи триплет 5′-ТГА-3′ и триплет, кодирующий Про, не стоят в одной рамке.':
      'Yuqori zanjirda 5′-TGA-3′ tripleti va Pro ni kodlovchi triplet bir ramkada turmaydi.',
    'На нижней цепи первый триплет 5′-ТГА-3′ не стоит в одной рамке с триплетом, кодирующим Про, а второй триплет 5′-ТГА-3′ стоит в одной рамке с триплетом Про (5′-ЦЦГ-3′).':
      'Pastki zanjirda birinchi 5′-TGA-3′ tripleti Pro ni kodlovchi triplet bilan bir ramkada turmaydi, ikkinchi 5′-TGA-3′ tripleti esa Pro tripleti (5′-CCG-3′) bilan bir ramkada turadi.',
    'Фрагмент полипептида по таблице генетического кода: <b>Гис-Асн-Асп-Про-Ала</b>.':
      'Genetik kod jadvali boʻyicha polipeptid fragmenti: <b>Gis-Asn-Asp-Pro-Ala</b>.',
    'Ген имеет кодирующую и некодирующую области. Кодирующая область гена, включающая <u>старт-кодон и стоп-кодон</u>, называется открытая рамка считывания. Старт-кодон соответствует триплету, кодирующему аминокислоту <u>мет</u>. Фрагмент бактериального гена, содержащий <u>полную</u> открытую рамку считывания, имеет следующую последовательность нуклеотидов:':
      'Gen kodlovchi va kodlamaydigan sohalarga ega. Genning <u>start-kodon va stop-kodon</u>ni oʻz ichiga olgan kodlovchi sohasi ochiq oʻqish ramkasi deyiladi. Start-kodon <u>Met</u> aminokislotasini kodlovchi tripletga mos keladi. <u>Toʻliq</u> ochiq oʻqish ramkasini saqlovchi bakterial gen fragmenti quyidagi nukleotidlar ketma-ketligiga ega:',
    'Определите транскрибируемую цепь ДНК, поясните свой выбор. Запишите открытую рамку считывания на иРНК и последовательность аминокислот полипептидной цепи. Для выполнения задания используйте таблицу генетического кода. При написании последовательностей нуклеиновых кислот указывайте направление цепи.':
      'Transkripsiyalanuvchi DNK zanjirini aniqlang va tanlovingizni izohlang. iRNK dagi ochiq oʻqish ramkasini va polipeptid zanjiri aminokislotalari ketma-ketligini yozing. Genetik kod jadvalidan foydalaning. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating.',
    'Аминокислоте Мет соответствует старт-кодон 5′-АУГ-3′ на иРНК и триплет 5′-АТГ-3′ на смысловой (кодирующей) цепи ДНК.':
      'Met aminokislotasiga iRNK da 5′-AUG-3′ start-kodoni va DNK ning maʼnoli (kodlovchi) zanjirida 5′-ATG-3′ tripleti mos keladi.',
    'На нижней цепи нет триплета 5′-АТГ-3′.':
      'Pastki zanjirda 5′-ATG-3′ tripleti yoʻq.',
    'На верхней цепи есть триплет 5′-АТГ-3′, соответствующий старт-кодону, и триплет 5′-ТГА-3′, соответствующий стоп-кодону, и они стоят в одной рамке считывания. В других случаях триплеты, соответствующие старт- и стоп-кодонам, не стоят в одной рамке.':
      'Yuqori zanjirda start-kodonga mos keluvchi 5′-ATG-3′ tripleti va stop-kodonga mos keluvchi 5′-TGA-3′ tripleti bor hamda ular bitta oʻqish ramkasida joylashgan. Boshqa holatlarda start- va stop-kodonlarga mos tripletlar bir ramkada turmaydi.',
    'Известно, что синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется по иРНК в направлении от 5′ к 3′ концу. Информационная РНК, транскрибируемая с гена, имеет кодирующую и некодирующую области. Кодирующая область иРНК, включающая <u>старт-кодон и стоп-кодон</u>, называется открытой рамкой считывания. Старт-кодон соответствует триплету, кодирующему аминокислоту мет. Фрагмент <u>бактериального гена</u>, содержащий полную открытую рамку считывания, имеет следующую последовательность нуклеотидов:':
      'Maʼlumki, nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma iRNK boʻylab 5′ dan 3′ uchiga qarab harakatlanadi. Gendan transkripsiyalanadigan informatsion RNK kodlovchi va kodlamaydigan sohalarga ega. iRNK ning <u>start-kodon va stop-kodon</u>ni oʻz ichiga olgan kodlovchi sohasi ochiq oʻqish ramkasi deyiladi. Start-kodon Met aminokislotasini kodlovchi tripletga mos keladi. Toʻliq ochiq oʻqish ramkasini saqlovchi <u>bakterial gen</u> fragmenti quyidagi nukleotidlar ketma-ketligiga ega:',
    'На верхней цепи ДНК есть триплет 5′-АТГ-3′, но нет триплета, соответствующего стоп-кодону.':
      'Yuqori DNK zanjirida 5′-ATG-3′ tripleti bor, lekin stop-kodonga mos triplet yoʻq.',
    'На нижней цепи ДНК несколько триплетов 5′-АТГ-3′, но только с одним из них триплет 5′-ТГА-3′, соответствующий стоп-кодону, стоит в одной рамке считывания.':
      'Pastki DNK zanjirida bir nechta 5′-ATG-3′ tripletlari bor, lekin faqat ulardan bittasi bilan stop-kodonga mos keluvchi 5′-TGA-3′ tripleti bitta oʻqish ramkasida turadi.',
    'На верхней цепи ДНК два триплета, кодирующих Ала (5′-ГЦТ-3′ и 5′-ГЦГ-3′), и только если рамка начинается с 5′-ГЦТ-3′, в полипептиде будет 5 аминокислот.':
      'Yuqori DNK zanjirida Ala ni kodlovchi ikkita triplet (5′-GCT-3′ va 5′-GCG-3′) bor va faqat ramka 5′-GCT-3′ dan boshlansa, polipeptidda 5 ta aminokislota boʻladi.',
    'Аминокислоте Мет соответствует кодон 5′-АУГ-3′ на иРНК — с него начинается открытая рамка считывания.':
      'Met aminokislotasiga iRNK da 5′-AUG-3′ kodoni mos keladi — ochiq oʻqish ramkasi undan boshlanadi.',
    'У инфузорий рода Euplotes в последовательности белок-кодирующих генов в большом количестве встречаются стоп-кодоны. Однако если такие кодоны находятся <u>близко к старт-кодону</u>, то происходит <u>сдвиг рамки считывания на один нуклеотид в сторону 3′ конца</u>, и рибосома их не замечает. Синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется от 5′ к 3′ концу зрелой иРНК. Фрагмент <u>начала гена</u> инфузории имеет следующую последовательность (<u>нижняя цепь матричная</u> (транскрибируемая)):':
      'Euplotes avlodiga mansub infuzoriyalarning oqsil kodlovchi genlari ketma-ketligida koʻp miqdorda stop-kodonlar uchraydi. Biroq bunday kodonlar <u>start-kodonga yaqin</u> joylashgan boʻlsa, <u>oʻqish ramkasining 3′ uchiga tomon bir nukleotidga siljishi</u> yuz beradi va ribosoma ularni sezmaydi. Nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma yetuk iRNK ning 5′ uchidan 3′ uchiga qarab harakatlanadi. Infuzoriya <u>gen boshi</u> fragmenti quyidagi ketma-ketlikka ega (<u>pastki zanjir matritsa</u> (transkripsiyalanuvchi)):',
    'Определите нуклеотидную последовательность фрагмента иРНК, найдите открытую рамку считывания, если известно, что синтез полипептида начинается с аминокислоты мет. Поясните свой выбор. Определите последовательность образующегося на данной иРНК фрагмента полипептида, поясните ответ. Для выполнения задания используйте таблицу генетического кода. При написании последовательностей нуклеиновых кислот указывайте направление цепи.':
      'Agar polipeptid sintezi Met aminokislotasidan boshlanishi maʼlum boʻlsa, iRNK fragmentining nukleotidlar ketma-ketligini aniqlang va ochiq oʻqish ramkasini toping. Tanlovingizni izohlang. Ushbu iRNK da hosil boʻladigan polipeptid fragmenti ketma-ketligini aniqlang va javobni izohlang. Genetik kod jadvalidan foydalaning. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating.',
    'У бактерии Escherichia coli в некоторых ситуациях могут образовываться «голодные кодоны», приводящие к сдвигу рамки считывания. Встреча рибосомы с кодоном, кодирующим редкую аминокислоту аргинин (арг), приводит к обычному включению аргинина в состав полипептидной цепочки. Однако, если <u>непосредственно следующим</u> в рибосому заходит кодон, <u>снова кодирующий аргинин</u>, то рибосома оказывается не в состоянии найти комплементарный ему антикодон тРНК — образуется «голодный кодон». В итоге рибосома не включает второй подряд аргинин в состав полипептида, а <u>сдвигает рамку считывания на 1 нуклеотид в сторону 3′ конца</u>, при этом продолжая синтез полипептида. Синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется от 5′ к 3′ концу зрелой иРНК. Фрагмент начала гена E. coli имеет следующую последовательность нуклеотидов (<u>нижняя цепь матричная (транскрибируемая)</u>):':
      'Escherichia coli bakteriyasida ayrim vaziyatlarda oʻqish ramkasining siljishiga olib keluvchi «och kodonlar» hosil boʻlishi mumkin. Ribosomaning kam uchraydigan arginin (Arg) aminokislotasini kodlovchi kodon bilan uchrashuvi polipeptid zanjiriga argininning odatdagidek qoʻshilishiga olib keladi. Ammo ribosomaga <u>bevosita keyingi boʻlib</u> yana <u>argininni kodlovchi</u> kodon kirsa, ribosoma unga komplementar tRNK antikodonini topa olmaydi — «och kodon» hosil boʻladi. Natijada ribosoma ketma-ket ikkinchi argininni polipeptid tarkibiga kiritmaydi, balki polipeptid sintezini davom ettirgan holda <u>oʻqish ramkasini 3′ uchiga tomon 1 nukleotidga siljitadi</u>. Nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma yetuk iRNK ning 5′ uchidan 3′ uchiga qarab harakatlanadi. E. coli gen boshi fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>pastki zanjir matritsa (transkripsiyalanuvchi)</u>):',
    'Определите нуклеотидную последовательность информационной РНК и образующийся на ней фрагмент полипептида. При ответе учитывайте, что полипептидная цепь начинается с аминокислоты мет. Поясните ход решения. Для решения используйте таблицу генетического кода. При написании последовательностей нуклеиновых кислот указывайте направление цепи.':
      'Informatsion RNK ning nukleotidlar ketma-ketligini va unda hosil boʻladigan polipeptid fragmentini aniqlang. Javobda polipeptid zanjiri Met aminokislotasidan boshlanishini hisobga oling. Yechish tartibini izohlang. Genetik kod jadvalidan foydalaning. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating.',
    'У бактерий имеется специфический тип РНК, образующий <u>шпилечную структуру</u> благодаря комплементарным участкам. Шпилечная структура позволяет этой РНК попадать в рибосому. <u>После шпильки</u> через несколько нуклеотидов располагается открытая рамка считывания, которая <u>начинается с аланинового (ала) кодона</u>. Фрагмент молекулы ДНК, на которой синтезируется участок РНК, имеет следующую последовательность нуклеотидов (<u>нижняя цепь матричная</u>):':
      'Bakteriyalarda komplementar qismlar tufayli <u>shpilkasimon tuzilma</u> hosil qiluvchi maxsus RNK turi mavjud. Shpilkasimon tuzilma bu RNK ning ribosomaga kirishiga imkon beradi. <u>Shpilkadan keyin</u> bir necha nukleotid oʻtib, <u>alanin (Ala) kodonidan boshlanadigan</u> ochiq oʻqish ramkasi joylashadi. RNK qismi sintezlanadigan DNK molekulasi fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>pastki zanjir matritsa</u>):',
    'Установите нуклеотидную последовательность участка РНК, который синтезируется на данном фрагменте. Установите вторичную структуру участка РНК. Установите последовательность начала открытой рамки считывания на данном участке РНК. Определите последовательность фрагмента полипептида, который кодируется данным фрагментом РНК. Для выполнения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'Ushbu fragmentda sintezlanadigan RNK qismining nukleotidlar ketma-ketligini aniqlang. RNK qismining ikkilamchi tuzilishini aniqlang. Ushbu RNK qismida ochiq oʻqish ramkasi boshlanish ketma-ketligini aniqlang. Ushbu RNK fragmenti kodlaydigan polipeptid fragmenti ketma-ketligini aniqlang. Genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'Известно, что синтез нуклеиновых кислот начинается с 5′ конца. В цепи РНК и ДНК могут иметься специальные комплементарные участки, благодаря которым у молекулы может возникать вторичная структура. Образование шпильки во вторичной структуре РНК обеспечивает так называемую ро-независимую терминацию (остановку) транскрипции. <u>Участок, формирующий шпильку, расположен на расстоянии нескольких нуклеотидов от стоп-кодона.</u> Фрагмент <u>конца гена</u> имеет следующую последовательность нуклеотидов (<u>нижняя цепь матричная (транскрибируемая)</u>):':
      'Maʼlumki, nuklein kislotalar sintezi 5′ uchidan boshlanadi. RNK va DNK zanjirlarida maxsus komplementar qismlar boʻlishi mumkin, ular tufayli molekulada ikkilamchi tuzilma yuzaga keladi. RNK ikkilamchi tuzilmasida shpilka hosil boʻlishi transkripsiyaning ro-bogʻliq boʻlmagan terminatsiyasini (toʻxtashini) taʼminlaydi. <u>Shpilkani hosil qiluvchi qism stop-kodondan bir necha nukleotid masofada joylashgan.</u> <u>Gen oxiri</u> fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>pastki zanjir matritsa (transkripsiyalanuvchi)</u>):',
    'Определите последовательность нуклеотидов иРНК. Найдите комплементарные участки и установите вторичную структуру иРНК, включающую терминаторную шпильку. Определите фрагмент открытой рамки считывания на иРНК. Найдите последовательность аминокислот во фрагменте конца полипептидной цепи. Объясните последовательность решения задачи. Для решения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'iRNK nukleotidlar ketma-ketligini aniqlang. Komplementar qismlarni toping va terminator shpilkani oʻz ichiga olgan iRNK ikkilamchi tuzilishini aniqlang. iRNK dagi ochiq oʻqish ramkasi fragmentini aniqlang. Polipeptid zanjiri oxiri fragmentidagi aminokislotalar ketma-ketligini toping. Masala yechish ketma-ketligini tushuntiring. Genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'На этой иРНК комплементарны участки <b>5′-ГГЦГЦЦ-3′</b> и <b>5′-ГГЦГЦЦ-3′</b>.':
      'Bu iRNK da <b>5′-GGCGCC-3′</b> va <b>5′-GGCGCC-3′</b> qismlari komplementar.',
    'Вторичная структура — терминаторная шпилька (рисунок на сцене): комплементарные участки соединяются водородными связями в стебель, между ними — петля 5′-АГЦУГ-3′. Шпилька останавливает транскрипцию: РНК-полимераза отпускает ДНК и иРНК.':
      'Ikkilamchi tuzilishi — terminator shpilka (sahnadagi rasm): komplementar qismlar vodorod bogʻlari bilan poyachaga birikadi, ularning orasida esa 5′-AGCUG-3′ halqasi joylashadi. Shpilka transkripsiyani toʻxtatadi: RNK-polimeraza DNK va iRNK ni qoʻyib yuboradi.',
    'Перед шпилькой на иРНК есть стоп-кодон 5′-УАА-3′ — им заканчивается открытая рамка считывания.':
      'iRNK da shpilkadan oldin 5′-UAA-3′ stop-kodoni bor — ochiq oʻqish ramkasi shu bilan tugaydi.',
    'Известно, что синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется по иРНК в направлении от 5′ к 3′ концу. Молекулы тРНК, несущие соответствующие антикодоны, входят в рибосому в следующем порядке (<u>антикодоны указаны в направлении от 5′ к 3′ концу</u>):':
      'Maʼlumki, nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma iRNK boʻylab 5′ dan 3′ uchiga qarab harakatlanadi. Tegishli antikodonlarni tashuvchi tRNK molekulalari ribosomaga quyidagi tartibda kiradi (<u>antikodonlar 5′ uchidan 3′ uchiga yoʻnalishda koʻrsatilgan</u>):',
    'Определите последовательность смысловой и транскрибируемой цепей ДНК, иРНК и аминокислот в молекуле синтезируемого фрагмента белка. Поясните ход решения. Для решения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'Sintezlanayotgan oqsil fragmenti molekulasidagi DNK ning maʼnoli va transkripsiyalanuvchi zanjirlari, iRNK hamda aminokislotalar ketma-ketligini aniqlang. Yechish tartibini izohlang. Genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'В рибосому входят молекулы тРНК в следующей последовательности (<u>указаны антикодоны в направлении от 5′ к 3′ концу</u>):':
      'Ribosomaga tRNK molekulalari quyidagi ketma-ketlikda kiradi (<u>antikodonlar 5′ uchidan 3′ uchiga yoʻnalishda koʻrsatilgan</u>):',
    'Установите нуклеотидную последовательность участка иРНК, который служит матрицей при синтезе полипептида, и аминокислотную последовательность этого фрагмента полипептида. Для выполнения задания используйте таблицу генетического кода. При написании последовательностей нуклеиновых кислот указывайте направление цепи. Изменится ли последовательность полипептида, если вместо тРНК с антикодоном 5′-ГАЦ-3′ с рибосомой свяжется тРНК, несущая антикодон 5′-УАЦ-3′? Поясните ответ.':
      'Polipeptid sintezida matritsa vazifasini bajaruvchi iRNK qismining nukleotidlar ketma-ketligini va ushbu polipeptid fragmentining aminokislotalar ketma-ketligini aniqlang. Genetik kod jadvalidan foydalaning. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating. Agar 5′-GAC-3′ antikodonli tRNK oʻrniga ribosomaga 5′-UAC-3′ antikodonli tRNK bogʻlansa, polipeptid ketma-ketligi oʻzgaradimi? Javobni izohlang.',
    'Все виды РНК синтезируются на ДНК-матрице. Фрагмент молекулы ДНК, на которой синтезируется участок центральной петли тРНК, имеет следующую последовательность нуклеотидов (<u>нижняя цепь — матричная</u>):':
      'Barcha RNK turlari DNK matritsasida sintezlanadi. tRNK markaziy halqasi qismi sintezlanadigan DNK molekulasi fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>pastki zanjir — matritsa</u>):',
    'Установите нуклеотидную последовательность участка тРНК, который синтезируется на данном фрагменте, и определите аминокислоту, которую будет переносить эта тРНК в процессе биосинтеза белка, если <u>третий триплет с 5′ конца</u> соответствует антикодону тРНК. Ответ поясните. Для решения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'Ushbu fragmentda sintezlanadigan tRNK qismining nukleotidlar ketma-ketligini aniqlang va agar <u>5′ uchidan uchinchi triplet</u> tRNK antikodoniga mos kelsa, oqsil biosintezi jarayonida bu tRNK qaysi aminokislotani tashishini aniqlang. Javobni izohlang. Genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'Задачи данного типа не включаются в актуальные варианты ЕГЭ последних лет, но могут использоваться как тренировочные.':
      'Bu turdagi masalalar soʻnggi yillardagi dolzarb imtihon variantlariga kiritilmaydi, lekin mashq sifatida ishlatilishi mumkin.',
    'Установите нуклеотидную последовательность участка тРНК, который синтезируется на данном фрагменте, и определите аминокислоту, которую будет переносить эта тРНК в процессе биосинтеза белка, если <u>третий триплет с 5′ конца</u> соответствует антикодону тРНК. Ответ поясните. Для решения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.</p><p class="note">Задачи данного типа не включаются в актуальные варианты ЕГЭ последних лет, но могут использоваться как тренировочные.':
      'Ushbu fragmentda sintezlanadigan tRNK qismining nukleotidlar ketma-ketligini aniqlang va agar <u>5′ uchidan uchinchi triplet</u> tRNK antikodoniga mos kelsa, oqsil biosintezi jarayonida bu tRNK qaysi aminokislotani tashishini aniqlang. Javobni izohlang. Genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.</p><p class="note">Bu turdagi masalalar soʻnggi yillardagi dolzarb imtihon variantlariga kiritilmaydi, lekin mashq sifatida ishlatilishi mumkin.',
    'Известно, что синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется по иРНК в направлении от 5′ к 3′ концу. В цепи РНК и ДНК могут иметься специальные комплементарные участки, благодаря которым у молекулы может возникать вторичная структура. Фрагмент молекулы ДНК, на которой синтезируется участок центральной петли тРНК, имеет следующую последовательность нуклеотидов (<u>нижняя цепь матричная (транскрибируемая)</u>):':
      'Maʼlumki, nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma iRNK boʻylab 5′ dan 3′ uchiga qarab harakatlanadi. RNK va DNK zanjirlarida maxsus komplementar qismlar boʻlishi mumkin, ular tufayli molekulada ikkilamchi tuzilma yuzaga keladi. tRNK markaziy halqasi qismi sintezlanadigan DNK molekulasi fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>pastki zanjir matritsa (transkripsiyalanuvchi)</u>):',
    'Определите нуклеотидную последовательность участка тРНК, который синтезируется на данном фрагменте. Установите <u>вторичную структуру</u> этого фрагмента тРНК. Определите аминокислоту, которую будет переносить эта тРНК в процессе биосинтеза белка, если <u>антикодон равноудалён от концов комплементарных участков</u> цепи. Поясните ход решения. Для выполнения задания используйте таблицу генетического кода. При написании нуклеиновых кислот указывайте направление цепи.':
      'Ushbu fragmentda sintezlanadigan tRNK qismining nukleotidlar ketma-ketligini aniqlang. Ushbu tRNK fragmentining <u>ikkilamchi tuzilishini</u> aniqlang. Agar <u>antikodon zanjir komplementar qismlari uchlaridan bir xil masofada</u> joylashgan boʻlsa, oqsil biosintezi jarayonida bu tRNK qaysi aminokislotani tashishini aniqlang. Yechish tartibini izohlang. Genetik kod jadvalidan foydalaning. Nuklein kislotalarni yozishda zanjir yoʻnalishini koʻrsating.',
    'Фрагмент ДНК имеет следующую последовательность нуклеотидов:':
      'DNK fragmenti quyidagi nukleotidlar ketma-ketligiga ega:',
    'Определите, какая из цепей ДНК является матричной (транскрибируемой), если <u>первая аминокислота</u> в синтезируемом фрагменте полипептида — <u>ала</u>. Укажите последовательность фрагмента молекулы иРНК и фрагмента полипептида, состоящего из <u>пяти аминокислот</u>. Объясните последовательность решения задачи. Для выполнения задания используйте таблицу генетического кода. При написании последовательностей нуклеиновых кислот указывайте направление цепи.':
      'Agar sintezlanayotgan polipeptid fragmentidagi <u>birinchi aminokislota — Ala</u> boʻlsa, DNK zanjirlaridan qaysi biri matritsa (transkripsiyalanuvchi) ekanligini aniqlang. iRNK molekulasi fragmenti va <u>beshta aminokislota</u>dan iborat polipeptid fragmenti ketma-ketligini koʻrsating. Yechish ketma-ketligini tushuntiring. Genetik kod jadvalidan foydalaning. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating.',
    'У метаногенных архей семейства <i>Methanosarcinaceae</i> в состав белков может входить аминокислота пирролизин (принятое сокращение пил), которую <u>кодирует триплет УАГ</u>. Синтез нуклеиновых кислот начинается с 5′ конца. Рибосома движется от 5′ к 3′ концу зрелой мРНК. Фрагмент <u>начала гена</u> метаногенной археи имеет следующую последовательность (<u>нижняя цепь матричная</u> (транскрибируемая)):':
      '<i>Methanosarcinaceae</i> oilasiga mansub metanogen arxeyalarda oqsillar tarkibiga pirrolizin (qisqartmasi Pil) aminokislotasi kirishi mumkin, uni <u>UAG tripleti kodlaydi</u>. Nuklein kislotalar sintezi 5′ uchidan boshlanadi. Ribosoma yetuk mRNK ning 5′ uchidan 3′ uchiga qarab harakatlanadi. Metanogen arxeya <u>gen boshi</u> fragmenti quyidagi ketma-ketlikka ega (<u>pastki zanjir matritsa</u> (transkripsiyalanuvchi)):',
    'Определите нуклеотидную последовательность фрагмента иРНК, найдите открытую рамку считывания, если известно, что белок <u>начинается с аминокислоты мет</u> и <u>содержит пирролизин</u>. Определите последовательность образующегося на данной иРНК фрагмента полипептида. Ответ поясните. Для выполнения задания используйте таблицу генетического кода. При написании последовательностей нуклеиновых кислот указывайте направление цепи.':
      'Agar oqsil <u>Met aminokislotasidan boshlanishi</u> va <u>pirrolizin saqlashi</u> maʼlum boʻlsa, iRNK fragmentining nukleotidlar ketma-ketligini aniqlang va ochiq oʻqish ramkasini toping. Ushbu iRNK da hosil boʻladigan polipeptid fragmenti ketma-ketligini aniqlang. Javobni izohlang. Genetik kod jadvalidan foydalaning. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating.',
    'Некоторые вирусы в качестве генетического материала несут <u>РНК</u>. Такие вирусы, заразив клетку, встраивают <u>ДНК-копию своего генома</u> в геном хозяйской клетки. В клетку проникла <u>вирусная РНК</u> следующей последовательности:':
      'Ayrim viruslar genetik material sifatida <u>RNK</u> saqlaydi. Bunday viruslar hujayrani zararlab, xoʻjayin hujayra genomiga <u>oʻz genomining DNK-nusxasini</u> kiritadi. Hujayraga quyidagi ketma-ketlikdagi <u>virus RNK si</u> kirdi:',
    'Определите, какова будет последовательность вирусного белка, если <u>матрицей для синтеза иРНК служит цепь, комплементарная вирусной РНК</u>. Напишите последовательность двуцепочечного фрагмента ДНК, укажите 5′ и 3′ концы цепей. Ответ поясните. Для решения задания используйте таблицу генетического кода.':
      'Agar <u>iRNK sintezi uchun virus RNK siga komplementar zanjir matritsa boʻlib xizmat qilsa</u>, virus oqsili ketma-ketligi qanday boʻlishini aniqlang. Ikki zanjirli DNK fragmenti ketma-ketligini yozing, zanjirlarning 5′ va 3′ uchlarini koʻrsating. Javobni izohlang. Genetik kod jadvalidan foydalaning.',
    'Вирус гриппа А в качестве генетического материала несет <u>минус-нитевую РНК</u>. Такая РНК не может служить матрицей для трансляции вирусных белков. Под действием вирусной РНК-зависимой РНК-полимеразы <u>на матрице геномной минус-нитевой РНК происходит транскрипция</u>. Образующаяся при этом вирусная плюс-нитевая иРНК способна связываться с рибосомами клетки для трансляции. Фрагмент генома вируса гриппа А имеет следующую последовательность нуклеотидов:':
      'A gripp virusi genetik material sifatida <u>minus-zanjirli RNK</u> saqlaydi. Bunday RNK virus oqsillari translyatsiyasi uchun matritsa boʻlib xizmat qila olmaydi. Virusning RNK-bogʻliq RNK-polimerazasi taʼsirida <u>genom minus-zanjirli RNK matritsasida transkripsiya sodir boʻladi</u>. Bunda hosil boʻladigan virus plyus-zanjirli iRNK si translyatsiya uchun hujayra ribosomalari bilan bogʻlana oladi. A gripp virusi genomi fragmenti quyidagi nukleotidlar ketma-ketligiga ega:',
    'Определите, <u>с какого нуклеотида</u> во фрагменте вирусной иРНК начинается синтез белка и первичную структуру фрагмента вирусного белка, если известно, что он содержит <u>не менее четырех аминокислот</u>. Ответ поясните. При написании последовательностей нуклеиновых кислот указывайте направление цепи. Для выполнения задания используйте таблицу генетического кода.':
      'Agar virus oqsili <u>kamida toʻrtta aminokislota</u> saqlashi maʼlum boʻlsa, virus iRNK fragmentida oqsil sintezi <u>qaysi nukleotiddan</u> boshlanishini va virus oqsili fragmentining birlamchi tuzilishini aniqlang. Javobni izohlang. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating. Genetik kod jadvalidan foydalaning.',
    'Если рамка считывания начинается с 1-го нуклеотида от 5′-конца, первый же кодон иРНК 5′-УАА-3′ — стоп-кодон: синтез белка невозможен.':
      'Agar oʻqish ramkasi 5′-uchdan 1-nukleotiddan boshlansa, birinchi 5′-UAA-3′ iRNK kodoniyoq stop-kodondir: oqsil sintezi mumkin emas.',
    'Если рамка начинается со 2-го нуклеотида, в ней стоп-кодон 5′-УАГ-3′: во фрагменте полипептида меньше 4 аминокислот — это противоречит условию.':
      'Agar ramka 2-nukleotiddan boshlansa, unda 5′-UAG-3′ stop-kodoni bor: polipeptid fragmentida 4 tadan kam aminokislota boʻladi — bu shartga zid.',
    'Если рамка начинается с 3-го нуклеотида, во фрагменте полипептида не менее 4 аминокислот — это соответствует условию. Синтез белка начинается с <b>3-го нуклеотида</b> от 5′-конца иРНК.':
      'Agar ramka 3-nukleotiddan boshlansa, polipeptid fragmentida kamida 4 ta aminokislota boʻladi — bu shartga mos keladi. Oqsil sintezi iRNK ning 5′-uchidan <b>3-nukleotididan</b> boshlanadi.',
    'Фрагмент гена имеет следующую последовательность нуклеотидов (<u>нижняя цепь матричная, транскрибируемая</u>):':
      'Gen fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>pastki zanjir matritsa, transkripsiyalanuvchi</u>):',
    'В результате <u>точечной мутации вторая аминокислота</u> во фрагменте полипептида заменилась на аминокислоту <u>Гли</u>. Определите аминокислоту, которая кодировалась до мутации, а также последовательность ДНК после мутации. Объясните последовательность своих действий. Для выполнения задания используйте таблицу генетического кода. Благодаря какому свойству генетического кода данный фрагмент ДНК будет кодировать одинаковый фрагмент белка и в клетках растений, и в клетках животных? Ответ поясните. При написании последовательностей нуклеиновых кислот указывайте направление цепи.':
      '<u>Nuqtaviy mutatsiya natijasida</u> polipeptid fragmentidagi <u>ikkinchi aminokislota</u> <u>Gli</u> aminokislotasiga almashdi. Mutatsiyagacha kodlangan aminokislotani, shuningdek mutatsiyadan keyingi DNK ketma-ketligini aniqlang. Harakatlaringiz ketma-ketligini tushuntiring. Genetik kod jadvalidan foydalaning. Genetik kodning qaysi xossasi tufayli ushbu DNK fragmenti ham oʻsimlik hujayralarida, ham hayvon hujayralarida bir xil oqsil fragmentini kodlaydi? Javobni izohlang. Nuklein kislota ketma-ketliklarini yozishda zanjir yoʻnalishini koʻrsating.',
    'Вторая аминокислота кодируется вторым кодоном иРНК от 5′-конца. иРНК строится по матричной (транскрибируемой) цепи ДНК антипараллельно, поэтому этому кодону соответствует второй триплет матричной цепи от 3′-конца: <b>3′-ГЦЦ-5′</b>.':
      'Ikkinchi aminokislota 5′-uchdan ikkinchi iRNK kodoni bilan kodlanadi. iRNK DNK ning matritsa (transkripsiyalanuvchi) zanjiri boʻyicha antiparallel quriladi, shuning uchun bu kodonga 3′-uchdan matritsa zanjirining ikkinchi tripleti mos keladi: <b>3′-GCC-5′</b>.',
    'По принципу комплементарности триплету матричной цепи 3′-ГЦЦ-5′ соответствует кодон иРНК 5′-ЦГГ-3′. По таблице генетического кода это <b>Арг</b> — аминокислота до мутации.':
      'Komplementarlik prinsipi boʻyicha 3′-GCC-5′ matritsa zanjiri tripletiga 5′-CGG-3′ iRNK kodoni mos keladi. Genetik kod jadvali boʻyicha bu <b>Arg</b> — mutatsiyadan oldingi aminokislota.',
    'Аминокислоте Гли соответствуют четыре кодона иРНК: 5′-ГГУ-3′, 5′-ГГЦ-3′, 5′-ГГА-3′, 5′-ГГГ-3′.':
      'Gli aminokislotasiga toʻrtta iRNK kodoni mos keladi: 5′-GGU-3′, 5′-GGC-3′, 5′-GGA-3′, 5′-GGG-3′.',
    'Мутация точечная — заменился один нуклеотид. Из кодонов Гли от кодона иРНК 5′-ЦГГ-3′ одной буквой отличается только 5′-ГГГ-3′ (первый нуклеотид: Ц → Г), остальные — двумя. Значит, после мутации кодон иРНК — 5′-ГГГ-3′, а триплет матричной цепи — <b>3′-ЦЦЦ-5′</b> (Г → Ц).':
      'Mutatsiya nuqtaviy — bitta nukleotid almashgan. Gli kodonlaridan 5′-CGG-3′ iRNK kodonidan faqat 5′-GGG-3′ bitta harf bilan farq qiladi (birinchi nukleotid: C → G), qolganlari — ikkita harf bilan. Demak, mutatsiyadan keyingi iRNK kodoni — 5′-GGG-3′, matritsa zanjiri tripleti esa — <b>3′-CCC-5′</b> (G → C).',
    'Фрагмент молекулы ДНК имеет последовательность нуклеотидов (<u>верхняя цепь — смысловая, нижняя — транскрибируемая</u>):':
      'DNK molekulasi fragmenti quyidagi nukleotidlar ketma-ketligiga ega (<u>yuqori zanjir — maʼnoli, pastki — transkripsiyalanuvchi</u>):',
    'Определите последовательность аминокислот во фрагменте полипептидной цепи и обоснуйте свой ответ. Какие изменения могли произойти в результате генной мутации во фрагменте молекулы ДНК, если <u>третья аминокислота</u> в полипептиде заменилась на аминокислоту <u>Цис</u>? Какое свойство генетического кода определяет возможность существования разных фрагментов мутированной молекулы ДНК? Ответ обоснуйте. Для выполнения задания используйте таблицу генетического кода.':
      'Polipeptid zanjiri fragmentidagi aminokislotalar ketma-ketligini aniqlang va javobingizni asoslang. Agar polipeptiddagi <u>uchinchi aminokislota</u> <u>Sis</u> aminokislotasiga almashgan boʻlsa, gen mutatsiyasi natijasida DNK molekulasi fragmentida qanday oʻzgarishlar yuz bergan boʻlishi mumkin? Mutatsiyalangan DNK molekulasining turli fragmentlari mavjud boʻlishi imkoniyatini genetik kodning qaysi xossasi belgilaydi? Javobni asoslang. Genetik kod jadvalidan foydalaning.',
    'Третья аминокислота Тир кодируется третьим кодоном иРНК 5′-УАЦ-3′; ему соответствует триплет матричной цепи 3′-АТГ-5′.':
      'Uchinchi aminokislota Tir uchinchi 5′-UAC-3′ iRNK kodoni bilan kodlanadi; unga matritsa zanjirining 3′-ATG-5′ tripleti mos keladi.',
    'Аминокислоте Цис соответствуют два кодона иРНК: 5′-УГУ-3′ и 5′-УГЦ-3′.':
      'Sis aminokislotasiga ikkita iRNK kodoni mos keladi: 5′-UGU-3′ va 5′-UGC-3′.',
    'Кодон иРНК 5′-УАЦ-3′ мог стать кодоном 5′-УГЦ-3′ (заменился второй нуклеотид: А → Г) или кодоном 5′-УГУ-3′ (заменились второй и третий: А → Г, Ц → У).':
      '5′-UAC-3′ iRNK kodoni 5′-UGC-3′ kodoniga (ikkinchi nukleotid almashgan: A → G) yoki 5′-UGU-3′ kodoniga (ikkinchi va uchinchi almashgan: A → G, C → U) aylangan boʻlishi mumkin.',
    'Изменения в ДНК: триплет матричной цепи 3′-АТГ-5′ мог замениться на <b>3′-АЦГ-5′</b> или на <b>3′-АЦА-5′</b> (в смысловой цепи 5′-ТАЦ-3′ — на 5′-ТГЦ-3′ или 5′-ТГТ-3′).':
      'DNK dagi oʻzgarishlar: matritsa zanjirining 3′-ATG-5′ tripleti <b>3′-ACG-5′</b> ga yoki <b>3′-ACA-5′</b> ga almashgan boʻlishi mumkin (maʼnoli zanjirda 5′-TAC-3′ — 5′-TGC-3′ yoki 5′-TGT-3′ ga).',
    // Remaining labels & prop items
    'аминокислота': 'aminokislota',
    'аминокислот': 'aminokislota',
    'ноль': 'nol',
    'кодон иРНК': 'iRNK kodoni',
    'смысловая (кодирующая) цепь': 'maʼnoli (kodlovchi) zanjir',
    'Смысловая (кодирующая) цепь': 'Maʼnoli (kodlovchi) zanjir',
    'смысловая (кодирующая)': 'maʼnoli (kodlovchi)',
    'РНК вируса': 'virus RNK si',
    'матрица — цепь, комплементарная РНК вируса': 'matritsa — virus RNK siga komplementar zanjir',
    'минус-цепь РНК вируса': 'virusning minus-zanjirli RNK si',
    'РНК вируса → ДНК → иРНК → белок': 'virus RNK si → DNK → iRNK → oqsil',
    'РНК вируса → иРНК → белок': 'virus RNK si → iRNK → oqsil',
    'не менее 4 аминокислот': 'kamida 4 ta aminokislota',
    'точечная мутация': 'nuqtaviy mutatsiya',
    'вторая аминокислота стала Гли': 'ikkinchi aminokislota Gli boʻldi',
    'есть Пил — кодон 5′-УАГ-3′': 'Pil bor — 5′-UAG-3′ kodoni',
    'замена антикодона': 'antikodon almashishi',
    'старт-кодон — Мет': 'start-kodon — Met',
    'фрагмент из 5 аминокислот': '5 ta aminokislotadan iborat fragment',
    'вторичная структура': 'ikkilamchi tuzilish',
    'замена антикодона 5′‑ГАЦ‑3′ на 5′‑УАЦ‑3′': '5′‑GAC‑3′ antikodonining 5′‑UAC‑3′ ga almashishi',
    'сразу за': 'darhol keyin',
    'сразу перед': 'darhol oldin',
    'первом': 'birinchi', 'втором': 'ikkinchi', 'третьем': 'uchinchi',
    'четвёртом': 'toʻrtinchi', 'пятом': 'beshinchi', 'шестом': 'oltinchi',
    'шестая': 'oltinchi', 'седьмой': 'yettinchi', 'восьмой': 'sakkizinchi',
    'триплетность': 'tripletlilik',
    'каждую аминокислоту кодирует триплет — три нуклеотида подряд': 'har bir aminokislotani triplet — ketma-ket uchta nukleotid kodlaydi',
    'однозначность (специфичность)': 'bir maʼnolilik (oʻziga xoslik)',
    'однозначность': 'bir maʼnolilik',
    '(специфичность)': '(oʻziga xoslik)',
    'каждый кодон кодирует только одну аминокислоту': 'har bir kodon faqat bitta aminokislotani kodlaydi',
    'вырожденность (избыточность)': 'aynanlik (ortiqchalik)',
    'вырожденность': 'aynanlik',
    '(избыточность)': '(ortiqchalik)',
    'одну аминокислоту могут кодировать несколько разных кодонов': 'bitta aminokislotani bir nechta turli kodonlar kodlashi mumkin',
    'универсальность': 'universallik',
    'генетический код одинаков у всех живых организмов': 'genetik kod barcha tirik organizmlarda bir xil',
    'неперекрываемость': 'qoplanmaslik',
    'один нуклеотид входит только в один кодон': 'bitta nukleotid faqat bitta kodonga kiradi',
    'непрерывность': 'uzluksizlik',
    'между кодонами нет «знаков препинания» — их читают подряд': 'kodonlar orasida «tinish belgilari» yoʻq — ular ketma-ket oʻqiladi',
    'почему один и тот же фрагмент ДНК кодирует одинаковый фрагмент белка и в клетках растений, и в клетках животных': 'nima uchun bir xil DNK fragmenti ham oʻsimlik, ham hayvon hujayralarida bir xil oqsil fragmentini kodlaydi',
    'почему возможны разные фрагменты мутированной ДНК': 'nima uchun mutatsiyalangan DNK ning turli fragmentlari boʻlishi mumkin',
    'Свойство': 'Xususiyat',
    'Кодон метионина': 'Metionin kodoni',
    'Стоп-кодоны': 'Stop-kodonlar',
    'Старт-кодоны в иРНК': 'iRNK dagi start-kodonlar',
    'Стоп-кодоны в иРНК': 'iRNK dagi stop-kodonlar',
    'Триплеты на цепях ДНК': 'DNK zanjirlaridagi tripletlar',
    'Таких триплетов': 'Bunday tripletlar',
    'Рамки от 1-го, 2-го и 3-го нуклеотида': '1-, 2- va 3-nukleotiddan ramkalar',
    'Рамка от старт-кодона': 'Start-kodondan ramka',
    'Рамка от каждого старт-кодона': 'Har bir start-kodondan ramka',
    'Рамка от каждого триплета Мет': 'Har bir Met tripletidan ramka',
    'Рамка до каждого стоп-кодона': 'Har bir stop-kodongacha ramka',
    'Рамка до каждого найденного триплета': 'Topilgan har bir tripletgacha ramka',
    'кодоны': 'kodonlar', 'триплеты': 'tripletlar',
    'Стоп-кодон — где прочерк.': 'Stop-kodon — chiziqcha turgan joyda.',
    'Дальше — его триплет на цепях ДНК: та же запись, только вместо У — Т.': 'Keyin — DNK zanjirlaridagi uning tripleti: oʻsha yozuv, faqat U oʻrnida T.',
    'Дальше — их триплеты на цепях ДНК: та же запись, только вместо У — Т.': 'Keyin — DNK zanjirlaridagi ularning tripletlari: oʻsha yozuv, faqat U oʻrnida T.',
    'С одного из них после шпильки начинается открытая рамка.': 'Shpilkadan keyin ochiq ramka ulardan biridan boshlanadi.',
    'С одного из них начинается фрагмент.': 'Fragment ulardan biridan boshlanadi.',
    'Если сразу за кодоном Арг в рибосому заходит снова кодон Арг, второй из них — «голодный»: тРНК для него не находится.': 'Agar Arg kodonidan darhol keyin ribosomaga yana Arg kodoni kirsa, ularning ikkinchisi — «och»: uning uchun tRNK topilmaydi.',
    'Окажутся ли они в рамке, зависит от того, с какого нуклеотида начинается синтез белка.': 'Ularning ramkada boʻlish-boʻlmasligi oqsil sintezi qaysi nukleotiddan boshlanishiga bogʻliq.',
    'Фрагмент — конец гена: рамка кончается одним из них.': 'Fragment — gen oxiri: ramka ulardan biri bilan tugaydi.',
    'Фрагмент начинается с одного из них.': 'Fragment ulardan biridan boshlanadi.',
    'Рамка начинается с одного из них.': 'Ramka ulardan biridan boshlanadi.',
    'Рамка кончается одним из них.': 'Ramka ulardan biri bilan tugaydi.',
    'иРНК рибосома читает от 5′-конца к 3′.': 'Ribosoma iRNK ni 5′-uchidan 3′ uchiga qarab oʻqiydi.',
    'Цепи читаем от 5′-конца к 3′: смысловая (кодирующая) цепь повторяет иРНК, а иРНК рибосома читает от 5′ к 3′.': 'Zanjirlarni 5′-uchidan 3′ uchiga oʻqiymiz: maʼnoli (kodlovchi) zanjir iRNK ni takrorlaydi, ribosoma esa iRNK ni 5′ dan 3′ ga oʻqiydi.',
    'Поэтому у растений и у животных этот фрагмент ДНК кодирует одинаковый фрагмент белка.': 'Shuning uchun oʻsimliklarda ham, hayvonlarda ham bu DNK fragmenti bir xil oqsil fragmentini kodlaydi.',
    'матричная (транскрибируемая) ДНК': 'matritsa (transkripsiyalanuvchi) DNK',
    'матричная (транскрибируемая)': 'matritsa (transkripsiyalanuvchi)',
    'смысловая (кодирующая) ДНК': 'maʼnoli (kodlovchi) DNK',
    'Замена': 'Almashish', 'Другая тРНК': 'Boshqa tRNK',
    'Строим иРНК': 'iRNK quramiz', 'Участок РНК': 'RNK qismi', 'Участок тРНК': 'tRNK qismi',
    'Нажми на цепь ДНК.': 'DNK zanjiriga bosing.',
    'Это не матричная цепь: по условию матричная (транскрибируемая) — нижняя.': 'Bu matritsa zanjir emas: shartga koʻra matritsa (transkripsiyalanuvchi) — pastki.',
    'Нажми на иРНК — матричная цепь строится по ней.': 'iRNK ga bosing — matritsa zanjir u boʻyicha quriladi.',
    'Нажми на матричную (транскрибируемую) цепь — смысловая строится по ней.': 'Matritsa (transkripsiyalanuvchi) zanjirga bosing — maʼnoli zanjir u boʻyicha quriladi.',
    'Антикодон': 'Antikodon',
    'Антикодон — третий триплет от 5′-конца тРНК. Считай триплеты от 5′-конца и нажми на третий.': 'Antikodon — tRNK ning 5′-uchidan uchinchi tripleti. Tripletlarni 5′-uchdan sanang va uchinchisiga bosing.',
    'Нажми на триплет тРНК.': 'tRNK tripletiga bosing.',
    'Комплементарные участки': 'Komplementar qismlar',
    'Участок сдвинут: у крайних нуклеотидов нет пары, а соседние с парой не вошли.': 'Qism siljigan: chekka nukleotidlarning jufti yoʻq, jufti bor qoʻshnilar esa kirmay qolgan.',
    'Комплементарны и соседние нуклеотиды — веди до конца участка.': 'Qoʻshni nukleotidlar ham komplementar — qism oxirigacha yurgizing.',
    'Лишние нуклеотиды: у крайних нет пары в другом участке.': 'Ortiqcha nukleotidlar: chekkadagilarning boshqa qismda jufti yoʻq.',
    'Здесь комплементарны только три нуклеотида подряд — ищи участки длиннее.': 'Bu yerda ketma-ket faqat uchta nukleotid komplementar — uzunroq qismlarni qidiring.',
    'У этих нуклеотидов нет комплементарного участка на цепи.': 'Bu nukleotidlarning zanjirda komplementar qismi yoʻq.',
    'перед шпилькой': 'shpilkadan oldin', 'после шпильки': 'shpilkadan keyin',
    'в петле шпильки': 'shpilka halqasida', 'в стебле': 'poyachada',
    'стоп-кодоны': 'stop-kodonlar',
    'Стоп-кодон перед шпилькой': 'Shpilkadan oldingi stop-kodon',
    'Шпилька сложилась сразу за РНК-полимеразой — полимераза отпускает ДНК и иРНК: транскрипция остановилась (ро-независимая терминация).':
      'Shpilka RNK-polimerazadan darhol keyin hosil boʻldi — polimeraza DNK va iRNK ni qoʻyib yuboradi: transkripsiya toʻxtadi (ro-bogʻliq boʻlmagan terminatsiya).',
    'Какая цепь ДНК смысловая (кодирующая)? Нажми на неё.': 'Qaysi DNK zanjiri maʼnoli (kodlovchi)? Unga bosing.',
    'В этой цепи нет подходящей рамки — белок из условия она не кодирует.': 'Bu zanjirda mos ramka yoʻq — shartdagi oqsilni u kodlamaydi.',
    'иРНК комплементарна минус-цепи РНК вируса и антипараллельна ей: против А — У, против У — А, против Г — Ц, против Ц — Г.':
      'iRNK virusning minus-zanjirli RNK siga komplementar va antiparallel: A qarshisida — U, U qarshisida — A, G qarshisida — C, C qarshisida — G.',
    'иРНК комплементарна матричной (транскрибируемой) цепи и антипараллельна ей: против А — У, против Т — А, против Г — Ц, против Ц — Г.':
      'iRNK matritsa (transkripsiyalanuvchi) zanjirga komplementar va antiparallel: A qarshisida — U, T qarshisida — A, G qarshisida — C, C qarshisida — G.',
    'Второй вариант': 'Ikkinchi variant', 'Точечная мутация': 'Nuqtaviy mutatsiya',
    'Нажми на букву в цепи ДНК.': 'DNK zanjiridagi harfga bosing.',
    'не в рамке': 'ramkada emas'
  };

  for (var tk in TASK_EXACT) {
    if (Object.prototype.hasOwnProperty.call(TASK_EXACT, tk)) {
      DICT[tk] = TASK_EXACT[tk];
    }
  }

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
