/* ==========================================================================
   EduSAT Academy — Biology Uzbek Pack 6B
   Covers: muscle-contraction, 6 3D anatomy simulations (brain, eye,
   digestive-system, urinary-system, heart-contraction, respiratory-system),
   and remaining Bio residuals (morgan, fluidity, motor-proteins, etc.).
   ========================================================================== */
(function () {
  'use strict';
  if (!window.EDUSAT_SIM_LANG || typeof window.EDUSAT_SIM_LANG.register !== 'function') return;

  function tr(s) {
    return window.EDUSAT_SIM_LANG.translateText(s);
  }

  var DICT = {
    // ── Muscle Contraction (DOM & UI) ──────────────────────────────────────
    'Значок: саркомер — Z-диски, нити актина и миозина':
      'Belgisi: sarkomer — Z-disklar, aktin va miozin iplari',
    'Учебная сцена: мышечное сокращение':
      'Oʻquv sahnasi: mushak qisqarishi',
    'К началу вопроса, с вопроса без ответа — к прошлому (←)':
      'Savol boshiga, javobsiz savoldan — oldingisiga (←)',
    'Путь от мышцы руки до молекул — по «Далее»':
      'Qoʻl mushagidan molekulalargacha yoʻl — «Keyingisi» orqali',
    'Выберите, что происходит дальше на каждом шаге сокращения':
      'Qisqarishning har bir qadamida keyin nima sodir boʻlishini tanlang',
    'Рука, мышца, мышечное волокно и саркомер: нити актина и миозина, ионы кальция и АТФ':
      'Qoʻl, mushak, mushak tolasi va sarkomer: aktin va miozin iplari, kalsiy ionlari va ATF',

    // ── Muscle Contraction (Questions, Options, Explanations & Labels) ─────
    'концентрация ионов кальция в цитоплазме растёт':
      'sitoplazmada kalsiy ionlari konsentratsiyasi ortadi',
    'Сокращение. Пришёл нервный импульс. Как меняется концентрация Ca²⁺ в цитоплазме?':
      'Qisqarish. Nerv impulsi keldi. Sitoplazmada Ca²⁺ konsentratsiyasi qanday oʻzgaradi?',
    'Концентрация ионов Ca²⁺ повышается, и ионы запускают сокращение':
      'Ca²⁺ ionlari konsentratsiyasi ortadi va ionlar qisqarishni ishga tushiradi',
    'Концентрация ионов Ca²⁺ повышается, и ионы дают энергию для сокращения':
      'Ca²⁺ ionlari konsentratsiyasi ortadi va ionlar qisqarish uchun energiya beradi',
    'Ионы кальция не служат источником энергии для сокращения.':
      'Kalsiy ionlari qisqarish uchun energiya manbai boʻlib xizmat qilmaydi.',
    'Концентрация ионов Ca²⁺ понижается, и ионы запускают сокращение':
      'Ca²⁺ ionlari konsentratsiyasi kamayadi va ionlar qisqarishni ishga tushiradi',
    'После импульса ионов кальция в цитоплазме не становится меньше.':
      'Impulsdan keyin sitoplazmada kalsiy ionlari kamaymaydi.',
    'Концентрация ионов Ca²⁺ понижается, и ионы дают энергию для сокращения':
      'Ca²⁺ ionlari konsentratsiyasi kamayadi va ionlar qisqarish uchun energiya beradi',
    'ионы кальция открывают активные центры актина':
      'kalsiy ionlari aktinning faol markazlarini ochadi',
    'Ионы Ca²⁺ вышли к нитям актина и миозина. Что происходит дальше?':
      'Ca²⁺ ionlari aktin va miozin iplariga chiqdi. Keyin nima sodir boʻladi?',
    'Ионы Ca²⁺ связываются с нитью актина, и на ней открываются активные центры':
      'Ca²⁺ ionlari aktin ipiga bogʻlanadi va unda faol markazlar ochiladi',
    'Ионы Ca²⁺ связываются с нитью актина, и на ней закрываются активные центры':
      'Ca²⁺ ionlari aktin ipiga bogʻlanadi va unda faol markazlar yopiladi',
    'Без ионов кальция активные центры актина и так закрыты.':
      'Kalsiy ionlarisiz aktinning faol markazlari shundoq ham yopiq boʻladi.',
    'Ионы Ca²⁺ связываются с нитью миозина, и на актине открываются активные центры':
      'Ca²⁺ ionlari miozin ipiga bogʻlanadi va aktinda faol markazlar ochiladi',
    'С нитью миозина ионы кальция не связываются.':
      'Kalsiy ionlari miozin ipi bilan bogʻlanmaydi.',
    'Ионы Ca²⁺ связываются с нитью миозина, и на актине закрываются активные центры':
      'Ca²⁺ ionlari miozin ipiga bogʻlanadi va aktinda faol markazlar yopiladi',
    'головка миозина прикрепляется к актину и тянет его':
      'miozin boshchasi aktinga birikadi va uni tortadi',
    'На нити актина открыты активные центры. Что происходит дальше?':
      'Aktin ipida faol markazlar ochilgan. Keyin nima sodir boʻladi?',
    'Головка миозина прикрепляется к актину и тянет его к середине саркомера':
      'Miozin boshchasi aktinga birikadi va uni sarkomer oʻrtasiga tortadi',
    'Головка миозина прикрепляется к актину и тянет его к краю саркомера':
      'Miozin boshchasi aktinga birikadi va uni sarkomer chetiga tortadi',
    'Нить актина закреплена на краю саркомера, и сдвиг к краю удлинил бы саркомер.':
      'Aktin ipi sarkomer chetiga mahkamlangan, chetga siljish esa sarkomerni uzaytirib yuborgan boʻlardi.',
    'Нить актина прикрепляется к нити миозина и тянет её к середине саркомера':
      'Aktin ipi miozin ipiga birikadi va uni sarkomer oʻrtasiga tortadi',
    'У нити актина нет головок, она сама ничего не тянет.':
      'Aktin ipining boshchalari yoʻq, u oʻzi hech narsani tortmaydi.',
    'Нить актина прикрепляется к нити миозина и тянет её к краю саркомера':
      'Aktin ipi miozin ipiga birikadi va uni sarkomer chetiga tortadi',
    'АТФ открепляет головку': 'ATF boshchani ajratadi',
    'Головка сдвинула актин и осталась прикреплённой. Что происходит дальше?':
      'Boshcha aktinni siljitdi va birikkan holda qoldi. Keyin nima sodir boʻladi?',
    'АТФ присоединяется к головке миозина, и головка открепляется от актина':
      'ATF miozin boshchasiga birikadi va boshcha aktindan ajraladi',
    'АТФ присоединяется к нити актина, и головка открепляется от неё':
      'ATF aktin ipiga birikadi va boshcha undan ajraladi',
    'К нити актина АТФ не присоединяется.':
      'Aktin ipiga ATF birikmaydi.',
    'Ионы Ca²⁺ присоединяются к головке миозина, и головка открепляется от актина':
      'Ca²⁺ ionlari miozin boshchasiga birikadi va boshcha aktindan ajraladi',
    'Ионы кальция головку не открепляют: они нужны, чтобы головки могли прикрепиться.':
      'Kalsiy ionlari boshchani ajratmaydi: ular boshchalar birikishi uchun kerak.',
    'Ионы Ca²⁺ присоединяются к нити актина, и головка открепляется от неё':
      'Ca²⁺ ionlari aktin ipiga birikadi va boshcha undan ajraladi',
    'Ионы кальция открывают активные центры актина, а не открепляют головки.':
      'Kalsiy ionlari boshchalarni ajratmaydi, balki aktinning faol markazlarini ochadi.',
    'расщепление АТФ возвращает головку':
      'ATF ning parchalanishi boshchani qaytaradi',
    'Головка открепилась от актина, на ней молекула АТФ. Что происходит дальше?':
      'Boshcha aktindan ajraldi, unda ATF molekulasi bor. Keyin nima sodir boʻladi?',
    'Головка расщепляет АТФ и за счёт энергии возвращается в исходное положение':
      'Boshcha ATF ni parchalaydi va energiya hisobiga dastlabki holatiga qaytadi',
    'Головка расщепляет АТФ и за счёт энергии поворачивается дальше':
      'Boshcha ATF ni parchalaydi va energiya hisobiga yanada buriladi',
    'Головка уже повернулась до конца, когда тянула актин, и дальше не повернётся.':
      'Boshcha aktinni tortganida oxirigacha burilib boʻlgan va undan nariga burilmaydi.',
    'Головка синтезирует АТФ и за счёт энергии возвращается в исходное положение':
      'Boshcha ATF ni sintezlaydi va energiya hisobiga dastlabki holatiga qaytadi',
    'Головка миозина АТФ не синтезирует: АТФ образуется в основном в митохондриях.':
      'Miozin boshchasi ATF sintezlamaydi: ATF asosan mitoxondriyalarda hosil boʻladi.',
    'Головка синтезирует АТФ и за счёт энергии поворачивается дальше':
      'Boshcha ATF ni sintezlaydi va energiya hisobiga yanada buriladi',
    'скольжение нитей': 'iplarning sirpanishi',
    'Так работают все головки миозина, цикл за циклом. Что происходит с нитями?':
      'Barcha miozin boshchalari siklma-sikl shunday ishlaydi. Iplar bilan nima sodir boʻladi?',
    '✓ Верно. На самом деле головки работают в разное время, а здесь показаны вместе.':
      '✓ Toʻgʻri. Aslida boshchalar turli vaqtlarda ishlaydi, bu yerda esa birgalikda koʻrsatilgan.',
    'Нити актина скользят вдоль нитей миозина к середине саркомера':
      'Aktin iplari miozin iplari boʻylab sarkomer oʻrtasiga qarab sirpanadi',
    'Нити актина укорачиваются и стягиваются к середине саркомера':
      'Aktin iplari qisqaradi va sarkomer oʻrtasiga tortiladi',
    'Нить актина — цепочка молекул белка, от работы головок она не укорачивается.':
      'Aktin ipi — oqsil molekulalari zanjiri, boshchalar ishidan u qisqarmaydi.',
    'Нити миозина скользят вдоль нитей актина к середине саркомера':
      'Miozin iplari aktin iplari boʻylab sarkomer oʻrtasiga sirpanadi',
    'Нити миозина скреплены посередине саркомера, к середине им сдвигаться некуда.':
      'Miozin iplari sarkomer oʻrtasida mahkamlangan, ularning oʻrtaga siljishiga joy yoʻq.',
    'Нити миозина укорачиваются и стягиваются к середине саркомера':
      'Miozin iplari qisqaradi va sarkomer oʻrtasiga tortiladi',
    'Нити миозина от работы головок не укорачиваются.':
      'Miozin iplari boshchalar ishidan qisqarmaydi.',
    'АДФ + Фн': 'ADF + Fn',
    'Фн': 'Fn',
    'актин сдвинулся — к середине саркомера':
      'aktin siljidi — sarkomer oʻrtasiga',
    'Строение': 'Tuzilishi',
    'Саркомер': 'Sarkomer',
    'Двигай мышцу': 'Mushakni harakatlantir',
    'Рука · двуглавая мышца плеча': 'Qoʻl · yelkaning ikki boshli mushagi',
    'Разрезать мышцу': 'Mushakni kesish',
    'Мышца и кости': 'Mushak va suyaklar',
    'Двуглавая мышца плеча (бицепс) крепится к костям сухожилиями: две её головки начинаются от лопатки, а нижнее сухожилие прикреплено к лучевой кости предплечья. Сокращаясь, мышца укорачивается, тянет за сухожилие кость — и рука сгибается в локте.':
      'Yelkaning ikki boshli mushagi (bitseps) suyaklarga paylar bilan birikadi: uning ikkita boshchasi kurakdan boshlanadi, pastki payi esa bilakning tirsak-bilak (bilak) suyagiga birikkan. Qisqarib mushak kaltayadi, pay orqali suyakni tortadi — va qoʻl tirsakdan bukiladi.',
    'Мышца · поперечный срез': 'Mushak · koʻndalang kesim',
    'Достать пучок': 'Tutamni chiqarish',
    'Пучки мышечных волокон': 'Mushak tolalari tutamlari',
    'Внутри мышца состоит из пучков мышечных волокон. Каждый пучок окружён прослойкой соединительной ткани, в ней идут кровеносные сосуды и нервы. Снаружи мышцу покрывает плотная оболочка — фасция; она переходит в сухожилия.':
      'Mushak ichida mushak tolalari tutamlaridan iborat. Har bir tutam biriktiruvchi toʻqima qatlami bilan oʻralgan, unda qon tomirlari va nervlar oʻtadi. Tashqaridan mushakni zich parda — fastsiya qoplaydi; u paylarga oʻtadi.',
    'Пучок мышечных волокон': 'Mushak tolalari tutami',
    'Достать волокно': 'Tolani chiqarish',
    'Мышечные волокна': 'Mushak tolalari',
    'Пучок состоит из мышечных волокон. Мышечное волокно — это одна огромная клетка: длиной до нескольких сантиметров и со множеством ядер. Между волокнами — капилляры: кровь приносит к ним кислород и глюкозу.':
      'Tutam mushak tolalaridan tashkil topgan. Mushak tolasi — bu bitta ulkan hujayra: uzunligi bir necha santimetrgacha va koʻp yadroli. Tolalar orasida kapillyarlar bor: qon ularga kislorod va glyukoza olib keladi.',
    'Мышечное волокно — одна клетка': 'Mushak tolasi — bitta hujayra',
    'Достать миофибриллу': 'Miofibrillani chiqarish',
    'Внутри волокна': 'Tola ichida',
    'Волокно покрыто мембраной, ядра лежат прямо под ней. Вдоль всего волокна тянутся сократительные нити — миофибриллы. Между ними — митохондрии (они дают АТФ) и саркоплазматическая сеть — это ЭПС мышечного волокна, в ней хранятся ионы Ca²⁺. К волокну подходит нервное окончание: по нему приходит команда сократиться.':
      'Tola membrana bilan qoplangan, yadrolar uning shundoq ostida yotadi. Butun tola boʻylab qisqaruvchi iplar — miofibrillalar choʻzilgan. Ular orasida mitoxondriyalar (ular ATF beradi) va sarkoplazmatik toʻr (mushak tolasining endoplazmatik toʻri, unda Ca²⁺ ionlari saqlanadi) joylashgan. Tolaga nerv oxiri keladi: u orqali qisqarish buyrugʻi keladi.',
    'Заглянуть в саркомер': 'Sarkomer ichiga qarash',
    'Миофибрилла и саркомеры': 'Miofibrilla va sarkomerlar',
    'Миофибрилла поделена Z-дисками на одинаковые участки — саркомеры. Тёмные и светлые диски соседних миофибрилл лежат на одном уровне — поэтому всё волокно поперечно-полосатое. Миофибриллу оплетает саркоплазматическая сеть: в её цистернах запасены ионы Ca²⁺.':
      'Miofibrilla Z-disklar bilan bir xil qismlarga — sarkomerlarga boʻlingan. Qoʻshni miofibrillalarning qorongʻu va yorugʻ disklari bir darajada yotadi — shuning uchun butun tola koʻndalang-targʻildir. Miofibrillani sarkoplazmatik toʻr oʻrab oladi: uning sisternalarida Ca²⁺ ionlari zaxiralangan.',
    'Саркомер · продольный разрез': 'Sarkomer · boʻylama kesim',
    'Приблизить нити': 'Iplarni yaqinlashtirish',
    'Саркомер — участок миофибриллы между двумя Z-дисками. От Z-дисков к середине идут тонкие нити белка актина. Посередине лежат толстые нити белка миозина, их скрепляет M-линия. Из миозина торчат головки — ими он цепляется за актин и тянет его.':
      'Sarkomer — ikkita Z-disk orasidagi miofibrilla qismi. Z-disklardan oʻrtaga tomon aktin oqsilining ingichka iplari boradi. Oʻrtada miozin oqsilining yoʻgʻon iplari yotadi, ularni M-chiziq mahkamlaydi. Miozindan boshchalar chiqib turadi — ular bilan u aktinga ilashadi va uni tortadi.',
    'Нити актина и миозина · покой': 'Aktin va miozin iplari · tinch holat',
    'Подать нервный импульс': 'Nerv impulsini yuborish',
    'Покой: актин закрыт': 'Tinch holat: aktin yopiq',
    'Тонкая нить — актин, толстая — миозин с головками. В покое места на актине, за которые могла бы зацепиться головка миозина, закрыты. Головки уже «заряжены», но прикрепиться не могут. Ионы Ca²⁺ заперты в саркоплазматической сети, а рядом проходит Т-трубочка — впячивание мембраны волокна внутрь: по ней придёт сигнал.':
      'Ingichka ip — aktin, yoʻgʻon ip — boshchali miozin. Tinch holatda aktindagi miozin boshchasi ilashishi mumkin boʻlgan joylar yopiq boʻladi. Boshchalar allaqachon «zaryadlangan», lekin birika olmaydi. Ca²⁺ ionlari sarkoplazmatik toʻrda qamalgan, yonida esa T-naycha — tola membranasining ichkariga botishi oʻtadi: signal u orqali keladi.',
    'Нервный импульс · ионы Ca²⁺': 'Nerv impulsi · Ca²⁺ ionlari',
    'Прикрепить головку': 'Boshchani biriktirish',
    'Ca²⁺ открывает актин': 'Ca²⁺ aktinni ochadi',
    'Нервный импульс бежит по мембране волокна и уходит вглубь по Т-трубочке — впячиванию мембраны внутрь волокна. В ответ каналы саркоплазматической сети открываются и выпускают ионы Ca²⁺. Они садятся на нити актина — и места для головок миозина открываются. Без Ca²⁺ мышца не сократится.':
      'Nerv impulsi tola membranasi boʻylab yuguradi va tola ichiga botgan T-naycha boʻylab ichkariga kiradi. Bunga javoban sarkoplazmatik toʻr kanallari ochiladi va Ca²⁺ ionlarini chiqaradi. Ular aktin iplariga oʻtiradi — va miozin boshchalari uchun joylar ochiladi. Ca²⁺ siz mushak qisqarmaydi.',
    'Гребок: головка тянет актин': 'Eshish: boshcha aktinni tortadi',
    'Присоединить АТФ': 'ATF ni biriktirish',
    'Гребок': 'Eshish harakati',
    'Покажем одну головку — остальные делают то же самое. Головка прикрепляется к актину, отпускает фосфат и поворачивается — делает гребок: нить актина сдвигается к середине саркомера. Потом головка отпускает АДФ и остаётся прикреплённой — ждёт АТФ. Перетащи молекулу АТФ на головку (или нажми «Присоединить АТФ» — она придёт сама).':
      'Bitta boshchani koʻrsatamiz — qolganlari ham xuddi shunday qiladi. Boshcha aktinga birikadi, fosfatni qoʻyib yuboradi va buriladi — tortish harakatini bajaradi: aktin ipi sarkomer oʻrtasiga siljiydi. Keyin boshcha ADF ni qoʻyib yuboradi va birikkan holda qoladi — ATF ni kutadi. ATF molekulasini boshchaga sudrab olib keling (yoki «ATF ni biriktirish» tugmasini bosing — u oʻzi keladi).',
    'АТФ отцепляет и взводит головку': 'ATF boshchani ajratadi va taranglaydi',
    'Запустить все головки': 'Barcha boshchalarni ishga tushirish',
    'АТФ присоединяется к головке — и головка отцепляется от актина. Тут же головка расщепляет АТФ до АДФ и фосфата: энергия АТФ поворачивает головку обратно и «взводит», как пружину, — напротив следующего места на актине. Один цикл головки — одна молекула АТФ. Без АТФ головки не отцепляются: после смерти мышцы застывают — это трупное окоченение.':
      'ATF boshchaga birikadi — va boshcha aktindan ajraladi. Shu zahoti boshcha ATF ni ADF va fosfatga parchalaydi: ATF energiyasi boshchani orqaga buradi va prujina kabi aktindagi keyingi joy roʻparasida «taranglaydi». Boshchaning bir sikli — bitta ATF molekulasi. ATF siz boshchalar ajralmaydi: oʻlimdan keyin mushaklar qotib qoladi — bu murda qotishi.',
    'Все головки · нити скользят': 'Barcha boshchalar · iplar sirpanadi',
    'Отдалить к ряду саркомеров': 'Sarkomerlar qatoriga uzoqlashtirish',
    'Нити скользят': 'Iplar sirpanadi',
    'Потяни Z-диск к M-линии — к середине саркомера (или подожди). Все головки разом цепляются за актин, тянут его к M-линии, отцепляются и цепляются снова — шаг за шагом, пока концы нитей актина не дойдут до M-линии. Каждый цикл каждой головки тратит одну молекулу АТФ. Сами нити не укорачиваются: актин скользит вдоль миозина, Z-диски сближаются — саркомер укорачивается. По-настоящему головки работают вразнобой, здесь — разом, чтобы было видно, как они тянут.':
      'Z-diskni M-chiziqqa — sarkomer oʻrtasiga qarab torting (yoki kuting). Barcha boshchalar birdaniga aktinga ilashadi, uni M-chiziqqa tortadi, ajraladi va yana ilashadi — aktin iplarining uchlari M-chiziqqa yetguncha qadamma-qadam. Har bir boshchaning har bir sikli bitta ATF molekulasini sarflaydi. Iplarning oʻzi qisqarmaydi: aktin miozin boʻylab sirpanadi, Z-disklar yaqinlashadi — sarkomer qisqaradi. Aslida boshchalar turlicha vaqtda ishlaydi, bu yerda esa qanday tortishini koʻrish uchun birgalikda koʻrsatilgan.',
    'Саркомеры в ряду · одна миофибрилла': 'Qatordagi sarkomerlar · bitta miofibrilla',
    'Отдалить к руке': 'Qoʻlga uzoqlashtirish',
    'Саркомеры в ряду': 'Qatordagi sarkomerlar',
    'Потяни край ряда к середине (или подожди). Миофибрилла — цепочка саркомеров. Ca²⁺ выходит из сети по всему волокну сразу, и головки в каждом саркомере тянут актин одинаково: все саркомеры укорачиваются на одну и ту же долю. Поэтому укорачивается вся миофибрилла, а вместе с миофибриллами — волокно и вся мышца.':
      'Qator chetini oʻrtaga torting (yoki kuting). Miofibrilla — sarkomerlar zanjiri. Ca²⁺ butun tola boʻylab bir vaqtda toʻrdan chiqadi va har bir sarkomerdagi boshchalar aktinni bir xilda tortadi: barcha sarkomerlar bir xil ulushga qisqaradi. Shuning uchun butun miofibrilla, miofibrillalar bilan birga esa tola va butun mushak qisqaradi.',
    'Мышца сокращается, когда есть Ca²⁺ и АТФ: Ca²⁺ открывает на актине места для головок миозина, АТФ отцепляет головку, а энергия АТФ снова её взводит':
      'Ca²⁺ va ATF boʻlganda mushak qisqaradi: Ca²⁺ aktinda miozin boshchalari uchun joylarni ochadi, ATF boshchani ajratadi, ATF energiyasi esa uni yana taranglaydi',
    'Тяни брюшко к плечу и обратно. К плечу — по нерву идут импульсы, Ca²⁺ выходит из сети, и головки миозина в каждом саркомере тянут актин к M-линии: укорачиваются все саркомеры всех миофибрилл, мышца утолщается, тянет за сухожилие лучевую кость и сгибает руку. Обратно — импульсы не приходят, насосы закачивают Ca²⁺ обратно в сеть (на это тоже тратится АТФ), головки отпускают актин, саркомеры удлиняются, мышца расслабляется; разгибает руку другая мышца — трёхглавая.':
      'Mushak qorinini yelka tomon va orqaga torting. Yelkaga tomon — nerv boʻylab impulslar keladi, Ca²⁺ toʻrdan chiqadi va har bir sarkomerdagi miozin boshchalari aktinni M-chiziqqa tortadi: barcha miofibrillalarning hamma sarkomerlari qisqaradi, mushak yoʻgʻonlashadi, pay orqali bilak suyagini tortadi va qoʻlni bukadi. Orqaga — impulslar kelmaydi, nasoslar Ca²⁺ ni toʻrga qaytarib haydaydi (bunga ham ATF sarflanadi), boshchalar aktinni qoʻyib yuboradi, sarkomerlar uzayadi, mushak boʻshashadi; qoʻlni boshqa mushak — uch boshli mushak yozadi.',
    'Головки миозина тянут актин к M-линии': 'Miozin boshchalari aktinni M-chiziqqa tortadi',
    'Головки отпускают актин — саркомер длиннее': 'Boshchalar aktinni qoʻyib yuboradi — sarkomer uzayadi',
    'мышца расслабляется': 'mushak boʻshashadi',
    'Саркомер укорочен: головки держат актин': 'Sarkomer qisqargan: boshchalar aktinni ushlab turibdi',
    'потяни брюшко обратно — расслабится': 'mushak qorinini orqaga torting — boʻshashadi',
    'Саркомер расслаблен: головки не тянут': 'Sarkomer boʻshashgan: boshchalar tortmayapti',
    'потяни брюшко к плечу — сократится': 'mushak qorinini yelka tomon torting — qisqaradi',
    'Саркомер расслаблен — головки не тянут': 'Sarkomer boʻshashgan — boshchalar tortmayapti',
    'потяни брюшко — саркомеры сократятся': 'mushak qorinini torting — sarkomerlar qisqaradi',
    '← M-линия': '← M-chiziq',
    'Z-диск →': 'Z-disk →',
    'есть Ca²⁺ и АТФ — мышца сокращается': 'Ca²⁺ va ATF bor — mushak qisqaradi',
    'Насосы тратят АТФ: Ca²⁺ — обратно в сеть': 'Nasoslar ATF sarflaydi: Ca²⁺ — toʻrga qaytadi',
    'нет Ca²⁺ — головки не цепляются': 'Ca²⁺ yoʻq — boshchalar ilashmaydi',
    'брюшко': 'mushak qorni',
    'потяни к плечу — сократится': 'yelka tomon torting — qisqaradi',
    'головки': 'boshchalar',
    'сухожилие': 'pay',
    'плечевая кость': 'yelka suyagi',
    'лучевая кость': 'bilak suyagi',
    'лопатка': 'kurak suyagi',
    'пучки мышечных волокон': 'mushak tolalari tutamlari',
    'фасция': 'fastsiya',
    'мышечные волокна': 'mushak tolalari',
    'миофибриллы': 'miofibrillalar',
    'нервное окончание': 'nerv oxiri',
    'саркоплазматическая сеть': 'sarkoplazmatik toʻr',
    'это ЭПС волокна': 'bu tolaning EPT si',
    'саркомер': 'sarkomer',
    'Z-диск': 'Z-disk',
    'светлый диск': 'yorugʻ disk',
    'тёмный диск': 'qorongʻu disk',
    'запас Ca²⁺': 'Ca²⁺ zaxirasi',
    'M-линия': 'M-chiziq',
    'Z-диски сблизились': 'Z-disklar yaqinlashdi',
    'концы актина — у M-линии': 'aktin uchlari — M-chiziq yonida',
    'места для головок закрыты': 'boshchalar uchun joylar yopiq',
    'Т-трубочка': 'T-naycha',
    'ЭПС волокна, внутри — Ca²⁺': 'tola EPT si, ichida — Ca²⁺',
    'по ней идёт импульс': 'u boʻylab impuls keladi',
    'каналы сети': 'toʻr kanallari',
    'активные центры открыты': 'faol markazlar ochiq',
    'места для головок открыты': 'boshchalar uchun joylar ochiq',
    'потяни Z-диск к M-линии': 'Z-diskni M-chiziqqa torting',
    'перетащи АТФ на головку': 'ATF ni boshchaga sudrab keling',
    'тяни край ряда в обе стороны': 'qator chetini ikki tomonga torting',
    'потяни край ряда к середине': 'qator chetini oʻrtaga torting',
    'все саркомеры укоротились одинаково': 'barcha sarkomerlar bir xilda qisqardi',
    'саркомеры одной миофибриллы': 'bitta miofibrilla sarkomerlari',
    'тяни к плечу и обратно': 'yelka tomon va orqaga torting',
    'Тренировка пройдена: саркомеры сократились': 'Mashq bajarildi: sarkomerlar qisqardi',

    // ── 3D Anatomy: Brain ──────────────────────────────────────────────────
    'Логотип: головной мозг': 'Logotip: bosh miya',
    'Учебная сцена: головной мозг': 'Oʻquv sahnasi: bosh miya',
    'Трёхмерная модель головного мозга: её можно вращать, приближать и рассекать':
      'Bosh miyaning uch oʻlchamli modeli: uni aylantirish, yaqinlashtirish va kesish mumkin',
    'Исходный ракурс': 'Dastlabki rakurs',
    'Отдел мозга': 'Miya boʻlimi',
    'Основные отделы': 'Asosiy boʻlimlar',
    'Что показано': 'Nima koʻrsatilgan',
    'Открыть томограмму: снимок МРТ, по которому построена модель':
      'Tomogrammani ochish: model qurilgan MRT tasviri',
    'Лобные доли': 'Peshona boʻlaklari',
    'Теменные доли': 'Tepa boʻlaklari',
    'Височные доли': 'Chakka boʻlaklari',
    'Затылочные доли': 'Ensa boʻlaklari',
    'Срез по взгляду': 'Qarash boʻylab kesim',
    'Сагиттальный срез': 'Sagittal kesim',
    'Фронтальный срез': 'Frontal kesim',
    'Горизонтальный срез': 'Gorizontal kesim',
    'Срез зафиксирован': 'Kesim qayd etildi',
    'Зафиксирован': 'Qayd etildi',
    'Загружаем томограмму…': 'Tomogramma yuklanmoqda…',
    'Не удалось открыть томограмму': 'Tomogrammani ochib boʻlmadi',
    'Для модели нужен браузер с поддержкой WebGL 2.': 'Model uchun WebGL 2 ni qoʻllab-quvvatlaydigan brauzer kerak.',
    'Не удалось показать модель мозга.': 'Miya modelini koʻrsatib boʻlmadi.',

    // ── 3D Anatomy: Eye ────────────────────────────────────────────────────
    'Учебная сцена: строение глаза': 'Oʻquv sahnasi: koʻz tuzilishi',
    'Трёхмерная модель глазного яблока: её можно вращать, приближать и рассекать, касание называет ткань':
      'Koʻz olmasining uch oʻlchamli modeli: uni aylantirish, yaqinlashtirish va kesish mumkin, teginish toʻqimani koʻrsatadi',
    'Вернуть глаз целиком': 'Koʻzni butun holatiga qaytarish',
    'Структуры глаза': 'Koʻz tuzilmalari',
    'Вдоль оси глаза, по горизонтали': 'Koʻz oʻqi boʻylab, gorizontal',
    'Поперёк оси глаза': 'Koʻz oʻqiga koʻndalang',
    'Срез поперёк взгляда: поверните глаз — плоскость повернётся вместе с ним':
      'Qarashga koʻndalang kesim: koʻzni aylantiring — tekislik u bilan birga buriladi',
    'Остаётся четверть глаза': 'Koʻzning chorak qismi qoladi',
    'Скрыть описание': 'Tavsifni yashirish',
    'Продольный срез': 'Boʻylama kesim',
    'Поперечный срез': 'Koʻndalang kesim',
    'Срез по ракурсу': 'Rakurs boʻyicha kesim',
    'Четверть глаза': 'Koʻzning choragi',
    'Наружная оболочка': 'Tashqi parda',
    'Склера': 'Sklera (oqsil parda)',
    'Белочная оболочка защищает глаз и поддерживает его форму. Спереди склера переходит в прозрачную роговицу.':
      'Oqsil parda koʻzni himoya qiladi va uning shaklini saqlaydi. Old tomonda sklera shaffof shox pardaga oʻtadi.',
    'Роговица': 'Shox parda',
    'Прозрачная выпуклая часть наружной оболочки. Через неё свет входит в глаз и преломляется.':
      'Tashqi pardaning shaffof qavariq qismi. U orqali yorugʻlik koʻzga kiradi va sinadi.',
    'Сосудистая оболочка': 'Tomirli parda',
    'Хориоидея': 'Xorioideya',
    'Собственно сосудистая оболочка лежит между склерой и сетчаткой. Её сосуды питают наружные слои сетчатки.':
      'Xususiy tomirli parda sklera va toʻr parda orasida joylashgan. Uning tomirlari toʻr pardaning tashqi qatlamlarini oziqlantiradi.',
    'Ресничное тело': 'Kipriksimon tana',
    'Спереди сосудистая оболочка образует ресничное тело. Его мышца регулирует натяжение волокон, удерживающих хрусталик.':
      'Oldinda tomirli parda kipriksimon tanani hosil qiladi. Uning mushagi gavharni ushlab turuvchi tolalar tarangligini boshqaradi.',
    'Радужка': 'Rangdor parda',
    'Окрашенная часть сосудистой оболочки. Её мышцы изменяют диаметр зрачка и тем самым регулируют количество входящего света.':
      'Tomirli pardaning rangli qismi. Uning mushaklari qorachiq diametrini oʻzgartiradi va shu tariqa kiruvchi yorugʻlik miqdorini tartibga soladi.',
    'Внутренняя оболочка': 'Ichki parda',
    'Сетчатка': 'Toʻr parda',
    'Светочувствительная часть сетчатки выстилает глаз изнутри, до ресничного тела. Палочки и колбочки преобразуют свет в электрические сигналы.':
      'Toʻr pardaning yorugʻlik sezgir qismi koʻzni ichidan kipriksimon tanagacha qoplaydi. Tayoqchalar va kolbachalar yorugʻlikni elektr signallarga aylantiradi.',
    'Жёлтое пятно': 'Sariq dogʻ',
    'Место наилучшего видения: здесь наибольшая концентрация колбочек. В центральной ямке внутренние слои сетчатки раздвинуты.':
      'Eng yaxshi koʻrish joyi: bu yerda kolbachalar konsentratsiyasi eng yuqori. Markaziy chuqurchada toʻr pardaning ichki qatlamlari surilgan.',
    'Слепое пятно': 'Koʻr dogʻ',
    'Место выхода зрительного нерва из глаза. Палочек и колбочек здесь нет, поэтому свет не воспринимается.':
      'Koʻrish nervining koʻzdan chiqish joyi. Bu yerda tayoqchalar va kolbachalar yoʻq, shuning uchun yorugʻlik sezilmaydi.',
    'Оптические среды': 'Optik muhitlar',
    'Водянистая влага': 'Suvli suyuqlik',
    'Прозрачная жидкость заполняет переднюю и заднюю камеры глаза. Передняя камера находится между роговицей и радужкой.':
      'Shaffof suyuqlik koʻzning oldingi va orqa kameralarini toʻldiradi. Oldingi kamera shox parda va rangdor parda orasida joylashgan.',
    'Хрусталик': 'Koʻz gavhari',
    'Прозрачная двояковыпуклая линза за зрачком. Меняя кривизну, хрусталик помогает фокусировать изображение на сетчатке.':
      'Qorachiq ortidagi shaffof ikki yoqlama qavariq linza. Egriligini oʻzgartirib, gavhar tasvirni toʻr pardaga fokuslashga yordam beradi.',
    'Стекловидное тело': 'Shishasimon tana',
    'Прозрачное гелеобразное вещество занимает пространство между хрусталиком и сетчаткой и пропускает свет к глазному дну.':
      'Shaffof gelsimon modda gavhar va toʻr parda orasidagi boʻshliqni egallaydi hamda yorugʻlikni koʻz tubiga oʻtkazadi.',
    'Другие структуры': 'Boshqa tuzilmalar',
    'Зрачок': 'Qorachiq',
    'Отверстие в центре радужки. Через него свет проходит к хрусталику.':
      'Rangdor parda markazidagi teshik. U orqali yorugʻlik gavharga oʻtadi.',
    'Ресничный поясок': 'Kipriksimon bogʻlam',
    'Тонкие волокна связывают капсулу хрусталика с ресничным телом. Изменение их натяжения влияет на форму хрусталика.':
      'Ingichka tolalar gavhar kapsulasini kipriksimon tana bilan bogʻlaydi. Ular tarangligining oʻzgarishi gavhar shakliga taʼsir qiladi.',
    'Зрительный нерв': 'Koʻrish nervi',
    'Образован аксонами ганглиозных клеток сетчатки. Они передают зрительные сигналы от глаза к головному мозгу.':
      'Toʻr pardaning ganglioz hujayralari aksonlaridan hosil boʻlgan. Ular koʻrish signallarini koʻzdan bosh miyaga uzatadi.',
    'Глазодвигательная мышца': 'Koʻzni harakatlantiruvchi mushak',
    'Шесть мышц прикрепляются к склере и поворачивают глазное яблоко.':
      'Oltita mushak skleraga birikadi va koʻz olmasini aylantiradi.',
    'через центр': 'markaz orqali',
    'две плоскости через центр': 'markaz orqali ikkita tekislik',
    'Глаз в продольном срезе': 'Koʻz boʻylama kesimda',
    'текстура': 'tekstura',
    'Не удалось показать модель глаза.': 'Koʻz modelini koʻrsatib boʻlmadi.',

    // ── 3D Anatomy: Digestive System ───────────────────────────────────────
    'Учебная сцена: пищеварительная система': 'Oʻquv sahnasi: ovqat hazm qilish tizimi',
    'Трёхмерная модель пищеварительной системы: её можно вращать, двигать, приближать и рассекать':
      'Ovqat hazm qilish tizimining uch oʻlchamli modeli: uni aylantirish, siljitish, yaqinlashtirish va kesish mumkin',
    'Вернуть исходный вид': 'Dastlabki koʻrinishga qaytarish',
    'фронтальный срез': 'frontal kesim',
    'сагиттальный срез': 'sagittal kesim',
    'поперечный срез': 'koʻndalang kesim',
    'Не удалось показать 3D-модель.': '3D-modelni koʻrsatib boʻlmadi.',

    // ── 3D Anatomy: Heart Contraction ──────────────────────────────────────
    'Логотип: сердце с сосудами': 'Logotip: qon tomirli yurak',
    'Учебная сцена: сокращение сердца': 'Oʻquv sahnasi: yurak qisqarishi',
    'Трёхмерная модель сердца: её можно вращать, приближать и рассекать':
      'Yurakning uch oʻlchamli modeli: uni aylantirish, yaqinlashtirish va kesish mumkin',
    'Вернуть целое сердце': 'Butun yurakni qaytarish',
    'Момент сердечного цикла': 'Yurak sikli lahzasi',
    'Остановить сердце в фазе': 'Yurakni fazada toʻxtatish',
    'Срез поперёк взгляда: поверните сердце — плоскость повернётся вместе с камерой':
      'Qarashga koʻndalang kesim: yurakni aylantiring — tekislik kamera bilan birga buriladi',
    'Приблизить клапан': 'Klapanini yaqinlashtirish',
    'Вход в правый желудочек': 'Oʻng qorinchaga kirish',
    'Вход в левый желудочек': 'Chap qorinchaga kirish',
    'Выход в лёгочный ствол': 'Oʻpka poyasiga chiqish',
    'Выход в аорту': 'Aortaga chiqish',
    'Срез по камере': 'Kamera boʻyicha kesim',
    'Срез по клапану': 'Klapan boʻyicha kesim',
    'Митральный клапан': 'Mitral klapan',
    'Трёхстворчатый клапан': 'Uch tavaqali klapan',
    'Аортальный клапан': 'Aortal klapan',
    'Клапан лёгочного ствола': 'Oʻpka poyasi klapani',
    'По клапану': 'Klapan boʻyicha',
    'Не удалось показать модель сердца.': 'Yurak modelini koʻrsatib boʻlmadi.',

    // ── 3D Anatomy: Respiratory System ─────────────────────────────────────
    'Логотип: лёгкие': 'Logotip: oʻpka',
    'Учебная сцена: дыхательная система': 'Oʻquv sahnasi: nafas olish tizimi',
    'Трёхмерная модель дыхательной системы: её можно вращать, приближать и рассекать':
      'Nafas olish tizimining uch oʻlchamli modeli: uni aylantirish, yaqinlashtirish va kesish mumkin',
    'Вернуть модель целиком': 'Modelni butun holatiga qaytarish',
    'Срез поперёк взгляда: поверните модель — плоскость повернётся вместе с камерой':
      'Qarashga koʻndalang kesim: modelni aylantiring — tekislik kamera bilan birga buriladi',
    'Лёгкие и сердце станут прозрачными': 'Oʻpka va yurak shaffof boʻladi',
    'Нос': 'Burun',
    'Полость носа': 'Burun boʻshligʻi',
    'Гортань': 'Hiqildoq',
    'Трахея': 'Traxeya',
    'Лёгкое': 'Oʻpka',
    'Нижняя носовая раковина': 'Pastki burun chigʻanogʻi',
    'Надгортанник': 'Hiqildoq usti togʻayi',
    'Щитовидный хрящ': 'Qalqonsimon togʻay',
    'Верхняя доля': 'Yuqori boʻlak',
    'Средняя доля': 'Oʻrta boʻlak',
    'Нижняя доля': 'Pastki boʻlak',
    'Вид сзади': 'Orqa koʻrinish',
    'Косой ракурс': 'Qiya rakurs',
    '0 %, модель целиком': '0 %, butun model',
    'Не удалось показать модель.': 'Modelni koʻrsatib boʻlmadi.',

    // ── 3D Anatomy: Urinary System ─────────────────────────────────────────
    'Учебная сцена: мочевыделительная система': 'Oʻquv sahnasi: siydik ayirish tizimi',
    'Модель женской мочевыделительной системы. Поворачивайте мышью, пальцем или клавишами со стрелками. Масштаб меняется колесом, разведением пальцев или кнопками.':
      'Ayol siydik ayirish tizimi modeli. Sichqoncha, barmoq yoki yoʻnalish tugmalari bilan aylantiring. Masshtab gʻildirak, barmoqlarni ochish-yopish yoki tugmalar bilan oʻzgartiriladi.',
    'Томограмма правой почки другого донора. Вращение мышью, пальцем или клавишами со стрелками.':
      'Boshqa donor oʻng buyragining tomogrammasi. Sichqoncha, barmoq yoki yoʻnalish tugmalari bilan aylantiring.',
    'Область просмотра': 'Koʻrish sohasi',
    'Подсветить стенки чашечек и лоханки на срезе':
      'Kesimda kosachalar va jomcha devorlarini yoritish',
    'Открыть томограмму правой почки другого донора':
      'Boshqa donor oʻng buyragi tomogrammasini ochish',
    'Повреждён файл томограммы.': 'Tomogramma fayli shikastlangan.',
    'Не найдена модель поверхности томограммы.': 'Tomogramma sirt modeli topilmadi.',
    'Размер томограммы превышает возможности WebGL.': 'Tomogramma oʻlchami WebGL imkoniyatlaridan oshib ketdi.',
    'Для томографии нужен WebGL 2 с буфером трафарета.': 'Tomografiya uchun trafaret buferli WebGL 2 kerak.',
    'Не удалось подготовить томограмму в WebGL.': 'WebGL da tomogrammani tayyorlab boʻlmadi.',
    'Правая почка целиком': 'Oʻng buyrak butunlay',
    'Левая почка целиком': 'Chap buyrak butunlay',
    'Мочевой пузырь целиком': 'Siydik pufagi butunlay',
    'Правая почка<span class="long"> на срезе</span>': 'Oʻng buyrak<span class="long"> kesimda</span>',
    'Левая почка<span class="long"> на срезе</span>': 'Chap buyrak<span class="long"> kesimda</span>',
    'Мочевой пузырь<span class="long"> на срезе</span>': 'Siydik pufagi<span class="long"> kesimda</span>',
    'Чашечки<span class="long"> и лоханка</span>': 'Kosachalar<span class="long"> va jomcha</span>',
    '<span class="lw">Срез зафиксирован</span><span class="ls">Зафиксирован</span>':
      '<span class="lw">Kesim qayd etildi</span><span class="ls">Qayd etildi</span>',
    'Подсвечены': 'Yoritilgan',
    'Органы целиком': 'Organlar butunlay',
    'Томограмма правой почки': 'Oʻng buyrak tomogrammasi',
    'Не удалось открыть томограмму. Выберите «Томограмма» в списке «Показать», чтобы повторить.':
      'Tomogrammani ochib boʻlmadi. Qayta urinish uchun «Koʻrsatish» roʻyxatidan «Tomogramma» ni tanlang.',
    'Не удалось открыть томограмму. Нажмите «Томограмма», чтобы повторить.':
      'Tomogrammani ochib boʻlmadi. Qayta urinish uchun «Tomogramma» tugmasini bosing.',

    // ── Remaining Bio Residuals (morgan, fluidity, hardy-weinberg, embryogenesis, etc.) ──
    'Кроссоверные гаметы': 'Krossover gametalar',
    'Кроссоверные потомки анализирующего скрещивания — малочисленные классы. Расстояние между генами равно доле кроссоверных потомков: их число делят на число всех потомков и умножают на 100 %. Сколько процентов, столько морганид.':
      'Tahliliy chatishtirishning krossover avlodlari — kam sonli sinflar. Genlar orasidagi masofa krossover avlodlar ulushiga teng: ularning soni barcha avlodlar soniga boʻlinadi va 100 % ga koʻpaytiriladi. Necha foiz boʻlsa, shuncha morganida.',
    'Кроссоверных потомков — половина: четыре класса почти поровну, как при независимом наследовании. По такому опыту сцепления не видно и расстояние между генами не найти: у сцепленных генов кроссоверных потомков всегда меньше 50 %.':
      'Krossover avlodlar — yarmi: xuddi mustaqil irsiylanishdagidek toʻrtta sinf deyarli teng. Bunday tajribadan birikish koʻrinmaydi va genlar orasidagi masofani topib boʻlmaydi: birikkan genlarda krossover avlodlar har doim 50 % dan kam.',
    'расстояние = кроссоверные потомки : все потомки × 100 %':
      'masofa = krossover avlodlar : barcha avlodlar × 100 %',
    'Кроссоверных и некроссоверных гамет поровну — наследование как независимое':
      'Krossover va nokrossover gametalar teng — irsiylanish mustaqil kabi',
    '50 % кроссоверных гамет — предел': '50 % krossover gametalar — chegara',
    'некроссоверная': 'nokrossover',
    'кроссоверные': 'krossover',
    'некроссоверные': 'nokrossover',
    'некроссоверные — много': 'nokrossover — koʻp',
    'кроссоверные — мало': 'krossover — kam',
    'Анализирующее скрещивание ♀ <b>AaBb</b> × ♂ <b>aabb</b> при выбранном расстоянии: доля кроссоверных потомков близка к расстоянию в морганидах. Частота нарушения сцепления прямо пропорциональна расстоянию между генами.':
      'Tanlangan masofada ♀ <b>AaBb</b> × ♂ <b>aabb</b> tahliliy chatishtirish: krossover avlodlar ulushi morganidalardagi masofaga yaqin. Birikish buzilishi chastotasi genlar orasidagi masofaga toʻgʻri proporsional.',
    'Чем дальше гены друг от друга, тем чаще между ними проходит кроссинговер. Расстояние между генами в морганидах соответствует вероятности кроссинговера в процентах: 1 морганида — 1 % кроссоверных гамет. Двигайте ползунок или ген <b>B</b>. Больше 50 % кроссоверных гамет не бывает: кроссинговер затрагивает 2 хроматиды из 4, поэтому даже при обмене в каждой клетке кроссоверных гамет — половина. При 50 % их столько же, сколько некроссоверных, — как при независимом наследовании, сцепления не видно. Поэтому расстояние между сцепленными генами по потомкам всегда меньше 50 морганид.':
      'Genlar bir-biridan qanchalik uzoq boʻlsa, ular orasida krossingover shunchalik tez-tez sodir boʻladi. Genlar orasidagi morganidalardagi masofa foizdagi krossingover ehtimoliga mos keladi: 1 morganida — 1 % krossover gameta. Slayderni yoki <b>B</b> genini siljiting. 50 % dan ortiq krossover gametalar boʻlmaydi: krossingover 4 xromatidadan 2 tasini qamrab oladi, shuning uchun hatto har bir hujayrada almashinuv boʻlsa ham krossover gametalar yarmini tashkil qiladi. 50 % da ular nokrossoverlar bilan teng — mustaqil irsiylanishdagidek birikish koʻrinmaydi. Shuning uchun birikkan genlar orasidagi masofa avlodlar boʻyicha har doim 50 morganidadan kam boʻladi.',
    'Все клетки тела — из зиготы, в каждой 46':
      'Tananing barcha hujayralari zigotadan, har birida 46 ta',
    'Клетка исходно <b>гаплоидная</b>.': 'Hujayra dastlab <b>gaploid</b>.',
    'Клетка исходно <b>диплоидная</b>.': 'Hujayra dastlab <b>diploid</b>.',
    'без денатурации': 'denaturatsiyasiz',
    'при нагреве': 'qizdirishda',
    'Разрежьте зародыш поперёк — проведите пальцем по пунктиру.':
      'Murtakni koʻndalang kesing — barmogʻingizni punktir boʻylab yurgizing.',
    'Разрежем его поперёк.': 'Uni koʻndalang kesamiz.',
    'Поверните зародыш пальцем': 'Murtakni barmoq bilan aylantiring',
    'Поверните плод пальцем': 'Homilani barmoq bilan aylantiring',
    'Поверните плод мышью или пальцем': 'Homilani sichqoncha yoki barmoq bilan aylantiring',
    'Под влиянием хорды эктодерма над ней становится <b>нервной пластинкой</b>.':
      'Xorda taʼsirida uning ustidagi ektoderma <b>nerv plastinkasiga</b> aylanadi.',
    'с': 's',
    ' с, ': ' s, '
  };

  var REGEX = [
    [/^С первой попытки\s*—\s*(\d+)\s+из\s+(\d+)$/, 'Birinchi urinishda — $2 tadan $1 tasi'],
    // 3D anatomy attributions
    [/^Форма мозга и рисунок срезов — по снимку МРТ 7 Тл одного взрослого человека:.*$/, function (s) {
      return s
        .replace('Форма мозга и рисунок срезов — по снимку МРТ 7 Тл одного взрослого человека:', 'Miya shakli va kesim rasmlari — bir katta yoshli odamning 7 Tl MRT tasviri asosida:')
        .replace('и соавт.', 'va hammualliflar')
        .replace('Томограмма — этот же снимок без раскраски. Границы отделов — по атласу', 'Tomogramma — boʻyalmagan oʻsha tasvir. Boʻlim chegaralari —')
        .replace('>лицензия<', '>litsenziya<')
        .replace('Окраска', 'Ranglash');
    }],
    [/^Органы — 3D-модель по атласу\s*(.+?),\s*доработана\.$/, 'Organlar — $1 atlasi boʻyicha 3D-model, qayta ishlangan.'],
    [/^Глаз — 3D-модель по измерениям;\s*положение частей и мышц — по атласу\s*(.+)$/, 'Koʻz — oʻlchovlar boʻyicha 3D-model; qismlar va mushaklar joylashuvi — $1 atlasi boʻyicha.'],
    [/^Сердце — 3D-модель по атласу\s*(.+?),\s*доработана\.$/, 'Yurak — $1 atlasi boʻyicha 3D-model, qayta ishlangan.'],
    [/^Модель — по атласам\s*(.+?),\s*доработана;\s*мелкие бронхи и сосуды достроены расчётом\.\s*Геометрия — по лицензии\s*(.+)$/,
      'Model — $1 atlaslari boʻyicha qayta ishlangan; mayda bronxlar va tomirlar hisob-kitob bilan qoʻshilgan. Geometriya — $2 litsenziyasi boʻyicha'],
    [/^Почки и ход мочеточников — по атласу\s*(.+?),\s*доработаны;\s*сосуды и пузырь построены заново\.\s*Томограмма —\s*(.+?),\s*уменьшена и переориентирована\.$/,
      'Buyraklar va siydik yoʻllari — $1 atlasi boʻyicha qayta ishlangan; tomirlar va pufak qayta qurilgan. Tomogramma — $2, kichraytirilgan va qayta yoʻnaltirilgan.'],

    // Genetics / Molecular / Physiology / Embryology residuals
    [/^Расстояние A–B —\s*(\d+)\s*морганид[а-я]*$/, 'A–B masofasi — $1 morganida'],
    [/^(\d+)\s*морганид[а-я]*\s*=\s*(\d+)\s*%\s*кроссоверных гамет$/, '$1 morganida = $2 % krossover gametalar'],
    [/^Поздравляем!\s*Везикула\s+(у мембраны|у ядра):\|(\d+)\s+шаг[а-я]*\s*—\s*(\d+)\s+молекул[а-я]*\s+АТФ$/, function (_, pos, steps, atp) {
      return 'Tabriklaymiz! Vezikula ' + (pos === 'у мембраны' ? 'membrana yonida' : 'yadro yonida') + ':|' + steps + ' qadam — ' + atp + ' ta ATF molekulasi';
    }],
    [/^([АУГЦТ])\s*—\s*не пара к\s*([АУГЦТ]):\s*напротив\s*([АУГЦТ])\s+встаёт\s*([АУГЦТ])\.$/, function (_, l, m, _m2, p) {
      var map = { 'А': 'A', 'У': 'U', 'Г': 'G', 'Ц': 'C', 'Т': 'T' };
      return (map[l] || l) + ' — ' + (map[m] || m) + ' ga juft emas: ' + (map[m] || m) + ' qarshisida ' + (map[p] || p) + ' turadi.';
    }],
    [/^(Выберите|Постройте|Соберите)\s+нуклеотид\s+(\d+)$/, '$2-nukleotidni tanlang'],
    [/^Текущая текучесть\s*<b>(\d+)<\/b>,\s*без холестерина была бы\s*(\d+)\.$/,
      'Joriy oquvchanlik <b>$1</b>, xolesterinsiz $2 boʻlar edi.'],
    [/^глубина\s*≈\s*([\d,]+)\s*(м|км)$/, 'chuqurlik ≈ $1 $2'],
    [/^(Ген,\s*кодирующий белок|Ген\s+.+?):\s*свой путь — свои вопросы\.$/, function (_, head) {
      return tr(head) + ': oʻz yoʻli — oʻz savollari.';
    }],
    [/^(РНК-полимераза|Рибосома)\s+синтезирует\s+(\S+)\s+из\s+(рибонуклеотидов|дезоксирибонуклеотидов)$/, function (_, who, what, from) {
      var wUz = who === 'Рибосома' ? 'Ribosoma' : 'RNK-polimeraza';
      var fUz = from === 'рибонуклеотидов' ? 'ribonukleotidlardan' : 'dezoksiribonukleotidlardan';
      return wUz + ' ' + fUz + ' ' + tr(what) + ' sintezlaydi';
    }],
    [/^<tr><th>величина<\/th><th>доля<\/th><th>%<\/th>(?:<th>особей<\/th>)?<\/tr>$/, function (full) {
      return '<tr><th>kattalik</th><th>ulush</th><th>%</th>' + (full.indexOf('особей') >= 0 ? '<th>individlar</th>' : '') + '</tr>';
    }],
    [/^(\d+)\s+недел[ьяи]$/, '$1 hafta'],
    [/^(\d+)\s+бластомер[ао]?в?$/, '$1 blastomer'],
    [/^плод\s*·\s*(.+)$/, 'homila · $1'],
    [/^Образуется плацента\s*·\s*(.+)$/, 'Yoʻldosh hosil boʻlmoqda · $1'],
    [/^Плод в матке\s*·\s*(.+)$/, 'Bachadondagi homila · $1'],
    [/^(\d+)\s+нед\.\s+от зачатия$/, 'urugʻlanishdan $1 hafta'],
    [/^Следующий опыт:\s*(.+)$/, function (_, nm) {
      return 'Keyingi tajriba: ' + tr(nm);
    }],
    [/^(\d+)\s*<small>из\s*(\d+)\s*ответ[а-я]*\s*верно<\/small>$/, '$1 <small>/ $2 javob toʻgʻri</small>'],
    [/^С ошибками\s*—\s*(\d+)\s+задани[еяй]:?$/, 'Xatolar bilan — $1 ta topshiriq:'],
    [/^(\d+)-я пара(?::\s*(.*)| гомологичных хромосом)$/, function (full, n, tail) {
      if (full.indexOf('гомологичных') >= 0) return n + '-gomologik xromosomalar jufti';
      return n + '-juft: ' + tr(tail || '');
    }],
    [/^:\s*из яичника при\s*<b>овуляции<\/b>\s*выходит яйцеклетка \(овоцит II порядка\),\s*навстречу по матке и трубе плывут\s*<b>сперматозоиды<\/b>\.$/,
      ': <b>ovulyatsiya</b> paytida tuxumdondan tuxum hujayra (II tartibli ovotsit) chiqadi, unga qarab bachadon va nay boʻylab <b>spermatozoidlar</b> suzib keladi.'],
    [/^:\s*сюда из яичника при\s*<b>овуляции<\/b>\s*выходит яйцеклетка \(овоцит II порядка\)\.$/,
      ': bu yerga <b>ovulyatsiya</b> paytida tuxumdondan tuxum hujayra (II tartibli ovotsit) chiqadi.']
  ];

  window.EDUSAT_SIM_LANG.register(DICT, REGEX);
})();
