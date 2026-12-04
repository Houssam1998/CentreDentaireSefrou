/**
 * Guides patients à imprimer (A5 recto-verso, page de 1080 × 1528), dans le style de la carte de visite :
 *  - recto : couleur du guide, lignes du logo, grand titre FR + AR, icône ;
 *  - verso : « À faire » / « À éviter » (icônes barrées automatiquement), encadré « Quand appeler le cabinet ».
 * Un guide crée ses deux pages d'un coup (`pages`), chaque page garde sa face dans `side`.
 *
 * Listes : une ligne par conseil, « icône | texte FR | texte AR ».
 * ⚠️ Textes médicaux (FR et AR) à relire et valider par le Dr El Omari avant impression.
 */
import { brand } from '../config.js';
import { icons, logo, forbid } from '../brand/motifs.js';
import { md, rows } from './parts.js';
import { rect, lines, logoEl, text } from './dossier.js';

const CREAM = '#fff9ed';
const INK = '#3a3129';
const STRIKE = '#b3533c'; // barre des icônes « à éviter » : brique, lisible sur le disque blanc
const COLORS = {
  marron: { label: 'Marron (carte de visite)', bg: '#52463a', tint: '#efe6d8', line: '#ded6ca' },
  sarcelle: { label: 'Sarcelle (site web)', bg: '#0b5960', tint: '#e2ecea', line: '#cfe0dd' },
  bronze: { label: 'Bronze (or du site)', bg: '#7a5c36', tint: '#f1e7d7', line: '#e8d9c0' },
};

const ic = (k) => icons[k] ?? icons.tooth;

/** Mise en forme + espaces insécables (pas de « : » en début de ligne, pas de « 30 / min » coupé). */
const tx = (s = '') => md(s)
  .replace(/ ([:;?!»])/g, '\u00a0$1')
  .replace(/(\d) (?=[\d\p{L}ᵉ])/gu, '$1\u00a0');

/* ------------------------------------------------------------------ */
/* Recto                                                                */

function recto(d, c) {
  const W = 1080, H = 1528;
  return `
    ${lines([0, 820, W, H - 820], c.line, [300, 110, 680, 516], 1.6)}
    ${rect([0, 1268, 620, H - 1268], c.bg, 'Cache sous les coordonnées')}
    ${logoEl(425, 84, 230, CREAM)}
    <div class="fl-abs gd-top" style="left:90px;top:372px;width:900px">
      <p class="gd-kick" style="color:${CREAM}">Guide patient&ensp;·&ensp;دليل المريض</p>
      <p class="gd-h" style="color:${CREAM}">${tx(d.titleFr)}</p>
      <p class="gd-har" style="color:${CREAM}">${md(d.titleAr)}</p>
      <p class="gd-sub" style="color:${CREAM}">${md(d.subFr)}</p>
      <p class="gd-sub-ar" style="color:${CREAM}">${md(d.subAr)}</p>
    </div>
    <div class="fl-abs gd-big" data-shape="circle" data-fill="${CREAM}" data-name="Disque" style="left:742px;top:880px;width:250px;height:250px;background:${CREAM};color:${c.bg}">${ic(d.icon)}</div>
    <div class="fl-abs gd-foot" style="left:90px;top:1296px;width:500px;color:${CREAM}">
      <p class="gd-note">${tx(d.noteFr)}</p>
      <p class="gd-note-ar">${md(d.noteAr)}</p>
      <p class="gd-tel">${brand.phone}&ensp;·&ensp;WhatsApp ${brand.whatsapp}</p>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Verso                                                                */

const row = ([k, fr, ar], c, no) => `
  <div class="gd-row">
    <div class="gd-disc" data-shape="circle" data-fill="#ffffff" data-name="Disque" style="color:${c.bg}">${ic(k)}${no ? forbid(STRIKE) : ''}</div>
    <p class="fr" style="color:${INK}">${tx(fr)}</p>
    <p class="ar" style="color:${INK}">${tx(ar ?? '')}</p>
  </div>`;

const section = (fr, ar, list, c, no) => `
  <div class="gd-head" data-shape="stadium" data-fill="${c.bg}" data-name="Bandeau" style="background:${c.bg}">
    <span class="gd-hic" style="color:${CREAM}">${icons[no ? 'cross' : 'check']}</span>
    <p class="fr" style="color:${CREAM}">${md(fr)}</p>
    <p class="ar" style="color:${CREAM}">${md(ar)}</p>
  </div>
  <div class="gd-rows">${rows(list).map((r) => row(r, c, no)).join('')}</div>`;

function verso(d, c) {
  return `
    ${logoEl(60, 50, 150, c.bg)}
    <div class="fl-abs gd-vt" style="left:250px;top:50px;width:770px;height:124px">
      <p class="t" style="color:${c.bg}">${tx(d.titleFr)}</p>
      <p class="ar" style="color:${c.bg}">${md(d.titleAr)}</p>
    </div>
    <div class="fl-abs gd-main" style="left:60px;top:206px;width:960px;height:1276px">
      <div class="gd-intro"><p class="fr" style="color:${INK}">${tx(d.introFr)}</p><p class="ar" style="color:${INK}">${tx(d.introAr)}</p></div>
      ${section(d.col1Fr, d.col1Ar, d.faire, c, false)}
      ${section(d.col2Fr, d.col2Ar, d.eviter, c, true)}
      <div class="gd-info" data-shape="rect" data-radius="26" data-fill="${c.tint}" data-name="Encadré" style="background:${c.tint}">
        <span class="gd-iic" style="color:${c.bg}">${icons.info}</span>
        <div class="gd-itx">
          <p class="fr" style="color:${INK}">${tx(d.infoFr)}</p>
          <p class="ar" style="color:${INK}">${tx(d.infoAr)}</p>
          <p class="tel" style="color:${c.bg}">${brand.phone}&ensp;·&ensp;WhatsApp ${brand.whatsapp}</p>
        </div>
      </div>
    </div>`;
}

/* ------------------------------------------------------------------ */
/* Contenus                                                             */

const DO = { col1Fr: 'À faire', col1Ar: 'ما يجب فعله', col2Fr: 'À éviter', col2Ar: 'ما يجب تجنبه' };
const KEEP = { noteFr: 'Gardez ce guide : il répond aux questions des premiers jours.', noteAr: 'احتفظوا بهذا الدليل: فهو يجيب عن أسئلة الأيام الأولى.' };

const GUIDES = {
  extraction: {
    label: 'Guide : après une extraction',
    defaults: {
      couleur: 'marron', icon: 'toothSurgery', ...DO, ...KEEP,
      titleFr: 'Après une extraction dentaire', titleAr: 'بعد خلع السن',
      subFr: 'Les bons gestes pour bien cicatriser', subAr: 'الخطوات الصحيحة لالتئام جيد',
      introFr: 'Un léger saignement, un gonflement et une gêne sont normaux les premiers jours.',
      introAr: 'النزيف الخفيف والانتفاخ والانزعاج أمور عادية في الأيام الأولى.',
      faire: [
        'compress | Mordre sur la compresse 30 min. Si ça saigne encore, une nouvelle compresse 30 min. | عضّوا على الضمادة 30 دقيقة، وإن استمر النزيف ضعوا ضمادة جديدة 30 دقيقة.',
        'cold | Froid sur la joue (glace dans un linge), 10 min puis une pause, pendant 24 à 48 h. | البرد على الخد (ثلج في قطعة قماش) 10 دقائق ثم استراحة، خلال 24 إلى 48 ساعة.',
        'pills | Prendre les médicaments prescrits, à l’heure. Pas d’aspirine de vous-même. | تناولوا الأدوية الموصوفة في وقتها، ولا تأخذوا الأسبرين من تلقاء أنفسكم.',
        'bowl | Manger mou, tiède ou froid, de l’autre côté, pendant 2 à 3 jours. | كلوا طعاماً ليناً فاتراً أو بارداً، في الجهة الأخرى، لمدة يومين إلى ثلاثة.',
        'brush | Brosser les autres dents dès le soir, doucement près de la plaie. | نظفوا باقي الأسنان من المساء نفسه، وبلطف قرب الجرح.',
        'bottle | Bain de bouche seulement s’il est prescrit, à partir du lendemain, sans forcer. | غسول الفم فقط إذا وُصف لكم، ابتداءً من اليوم التالي وبلطف.',
      ].join('\n'),
      eviter: [
        'cigarette | Fumer pendant au moins 72 h : risque d’alvéolite, une infection douloureuse. | التدخين لمدة 72 ساعة على الأقل: خطر التهاب السنخ المؤلم.',
        'rinse | Cracher ou rincer fort pendant 24 h : le caillot doit rester en place. | البصق أو المضمضة بقوة خلال 24 ساعة: يجب أن تبقى الجلطة في مكانها.',
        'straw | Boire à la paille ou aspirer les premiers jours. | الشرب بالمصاصة أو المصّ في الأيام الأولى.',
        'chili | Les aliments très chauds, durs ou épicés pendant 2 à 3 jours. | الأطعمة الساخنة جداً أو الصلبة أو الحارة لمدة يومين إلى ثلاثة.',
        'touch | Toucher la plaie avec la langue ou les doigts. | لمس الجرح باللسان أو الأصابع.',
        'effort | Le sport et les efforts intenses pendant 48 à 72 h. | الرياضة والمجهود الشديد لمدة 48 إلى 72 ساعة.',
      ].join('\n'),
      infoFr: 'Appelez le cabinet si le saignement continue après 2 compresses, si la douleur augmente après le 3ᵉ jour, en cas de fièvre ou de gonflement qui grossit.',
      infoAr: 'اتصلوا بالعيادة إذا استمر النزيف بعد ضمادتين، أو ازداد الألم بعد اليوم الثالث، أو في حالة حمى أو انتفاخ يكبر.',
    },
  },
  implant: {
    label: 'Guide : après la pose d’un implant',
    defaults: {
      couleur: 'bronze', icon: 'implant', ...DO, ...KEEP,
      titleFr: 'Après la pose d’un implant', titleAr: 'بعد وضع زرعة الأسنان',
      subFr: 'Les bons gestes pour une cicatrisation sereine', subAr: 'نصائح لالتئام مريح للزرعة',
      introFr: 'Gonflement, parfois un bleu, et gêne sont normaux : plus marqués vers le 2ᵉ ou 3ᵉ jour, ils diminuent ensuite.',
      introAr: 'الانتفاخ، وأحياناً الكدمة، والانزعاج أمور عادية: تزداد في اليوم الثاني أو الثالث ثم تتراجع.',
      faire: [
        'cold | Froid sur la joue (glace dans un linge), 10 min puis une pause, pendant 48 h. | البرد على الخد (ثلج في قطعة قماش) 10 دقائق ثم استراحة، خلال 48 ساعة.',
        'pills | Suivre tout le traitement prescrit, même sans douleur. | اتبعوا العلاج الموصوف كاملاً، حتى دون ألم.',
        'bowl | Manger mou et tiède, sans mâcher du côté de l’implant. | كلوا طعاماً ليناً وفاتراً، دون المضغ في جهة الزرعة.',
        'brush | Brosser les autres dents normalement ; la zone opérée, doucement, selon nos consignes. | نظفوا باقي الأسنان بشكل عادي، ومنطقة الزرعة بلطف حسب تعليماتنا.',
        'bottle | Bain de bouche prescrit, à partir du lendemain, sans rincer fort. | غسول الفم الموصوف ابتداءً من اليوم التالي، دون مضمضة قوية.',
        'calendar | Venir aux rendez-vous de contrôle (retrait des fils, suivi). | احضروا مواعيد المراقبة (إزالة الغرز والمتابعة).',
      ].join('\n'),
      eviter: [
        'cigarette | Fumer : le tabac augmente le risque d’échec de l’implant. Idéalement, pas pendant 2 semaines. | التدخين: يزيد خطر فشل الزرعة. يُفضَّل التوقف لمدة أسبوعين.',
        'rinse | Cracher ou rincer fort pendant 24 h. | البصق أو المضمضة بقوة خلال 24 ساعة.',
        'chili | Les aliments durs, croquants ou très chauds les premiers jours. | الأطعمة الصلبة أو المقرمشة أو الساخنة جداً في الأيام الأولى.',
        'touch | Toucher la zone, ou tirer la joue pour regarder. | لمس المنطقة أو سحب الخد للنظر إليها.',
        'aligner | Porter un appareil amovible sur la zone sans notre accord. | وضع جهاز متحرك فوق المنطقة دون موافقتنا.',
        'effort | Le sport et les efforts intenses pendant 72 h. | الرياضة والمجهود الشديد لمدة 72 ساعة.',
      ].join('\n'),
      infoFr: 'Appelez le cabinet en cas de saignement qui ne s’arrête pas, de fièvre, ou si la douleur ou le gonflement augmentent après le 3ᵉ jour.',
      infoAr: 'اتصلوا بالعيادة في حالة نزيف لا يتوقف، أو حمى، أو إذا ازداد الألم أو الانتفاخ بعد اليوم الثالث.',
    },
  },
  blanchiment: {
    label: 'Guide : après un blanchiment',
    defaults: {
      couleur: 'sarcelle', icon: 'toothSparkle', ...DO,
      noteFr: 'Gardez ce guide : il vous accompagne les jours qui suivent la séance.', noteAr: 'احتفظوا بهذا الدليل: يرافقكم في الأيام التي تلي الجلسة.',
      titleFr: 'Après un blanchiment dentaire', titleAr: 'بعد تبييض الأسنان',
      subFr: 'Préserver le résultat au quotidien', subAr: 'للحفاظ على النتيجة يومياً',
      introFr: 'Une sensibilité au froid ou au chaud peut apparaître : elle est passagère. Les couronnes et les plombages ne changent pas de couleur.',
      introAr: 'قد تظهر حساسية للبارد أو الساخن، وهي مؤقتة. التيجان والحشوات لا يتغير لونها.',
      col2Fr: 'À éviter 48 h', col2Ar: 'تجنبوا لمدة 48 ساعة',
      faire: [
        'brush | Brosser 2 fois par jour, avec un dentifrice fluoré. | نظفوا الأسنان مرتين يومياً بمعجون فيه الفلور.',
        'toothSensitive | Dents sensibles : dentifrice pour dents sensibles et boissons tièdes. | عند الحساسية: معجون للأسنان الحساسة ومشروبات فاترة.',
        'water | Boire de l’eau, et rincer la bouche à l’eau après le thé ou le café. | اشربوا الماء، واغسلوا الفم بالماء بعد الشاي أو القهوة.',
        'aligner | À la maison : suivre exactement la durée et le nombre de séances indiqués. | في المنزل: اتبعوا بدقة المدة وعدد الجلسات المحددة.',
        'calendar | Un contrôle et un détartrage réguliers pour garder l’éclat. | فحص وإزالة الجير بانتظام للحفاظ على اللمعان.',
      ].join('\n'),
      eviter: [
        'coffee | Thé, café, sodas et jus foncés. | الشاي والقهوة والمشروبات الغازية والعصائر الداكنة.',
        'tomato | Aliments colorés : sauce tomate, curcuma, curry, betterave, fruits rouges. | الأطعمة الملونة: صلصة الطماطم، الكركم، الكاري، الشمندر، الفواكه الحمراء.',
        'cigarette | Le tabac : il colore à nouveau les dents. | التدخين: يعيد تلوين الأسنان.',
        'temp | Les boissons très froides ou très chaudes si les dents sont sensibles. | المشروبات الباردة جداً أو الساخنة جداً إذا كانت الأسنان حساسة.',
        'jar | Les produits blanchissants sans avis (charbon, bicarbonate) : ils usent l’émail. | منتجات التبييض دون استشارة (الفحم، البيكربونات): تُتلف المينا.',
      ].join('\n'),
      infoFr: 'La teinte obtenue varie d’une personne à l’autre. Si la sensibilité dure plus d’une semaine, appelez le cabinet.',
      infoAr: 'اللون النهائي يختلف من شخص لآخر. إذا استمرت الحساسية أكثر من أسبوع، اتصلوا بالعيادة.',
    },
  },
  hygiene: {
    label: 'Guide : hygiène au quotidien (après détartrage ou consultation)',
    defaults: {
      couleur: 'sarcelle', icon: 'toothBrush',
      col1Fr: 'Chaque jour', col1Ar: 'كل يوم', col2Fr: 'À éviter', col2Ar: 'ما يجب تجنبه',
      noteFr: 'À garder près du lavabo : les gestes qui protègent vos dents et vos gencives.', noteAr: 'احتفظوا به قرب المغسلة: عادات تحمي أسنانكم ولثتكم.',
      titleFr: 'Prendre soin de ses dents au quotidien', titleAr: 'العناية اليومية بالأسنان',
      subFr: 'Après votre détartrage ou votre consultation', subAr: 'بعد إزالة الجير أو الفحص',
      introFr: 'Après un détartrage, gencives qui saignent un peu ou dents sensibles quelques jours : c’est normal.',
      introAr: 'بعد إزالة الجير قد تنزف اللثة قليلاً أو تكون الأسنان حساسة لبضعة أيام: هذا عادي.',
      faire: [
        'clock | Brosser 2 fois par jour, 2 minutes, surtout le soir avant de dormir. | نظفوا الأسنان مرتين يومياً لمدة دقيقتين، خاصة مساءً قبل النوم.',
        'brush | Brosse souple inclinée vers la gencive, mouvements doux ; à changer tous les 3 mois. | فرشاة لينة مائلة نحو اللثة بحركات صغيرة لطيفة. غيّروها كل 3 أشهر.',
        'tube | Dentifrice au fluor (1 450 ppm). Cracher sans rincer, pour garder le fluor. | معجون بالفلور (1450 ppm). ابصقوا دون مضمضة للحفاظ على الفلور.',
        'interdental | Nettoyer entre les dents chaque jour : fil dentaire ou brossettes. | نظفوا ما بين الأسنان يومياً: خيط الأسنان أو الفرشاة الصغيرة.',
        'water | Entre les repas, boire de l’eau plutôt que des boissons sucrées. | بين الوجبات، اشربوا الماء بدل المشروبات السكرية.',
        'calendar | Un contrôle et un détartrage par an, ou selon nos conseils. | فحص وإزالة الجير مرة في السنة، أو حسب نصيحتنا.',
      ].join('\n'),
      eviter: [
        'sugar | Grignoter ou boire sucré entre les repas (thé sucré, sodas, bonbons). | الأكل المتكرر والمشروبات السكرية بين الوجبات (الشاي المحلى، المشروبات الغازية، الحلوى).',
        'brush | La brosse dure et le brossage en force : ils abîment gencives et émail. | الفرشاة الصلبة والتنظيف بقوة: يضران باللثة والمينا.',
        'cigarette | Le tabac : il favorise les maladies des gencives et tache les dents. | التدخين: يسبب أمراض اللثة ويصبغ الأسنان.',
        'tooth | Se servir de ses dents comme d’un outil (ouvrir, couper, mordre un stylo). | استعمال الأسنان كأداة (فتح، قطع، عضّ القلم).',
        'jar | Blanchir soi-même (charbon, bicarbonate, citron) : cela use l’émail. | التبييض المنزلي (الفحم، البيكربونات، الليمون): يُتلف المينا.',
        'bottle | Le bain de bouche en continu sans avis : il ne remplace pas le brossage. | غسول الفم باستمرار دون استشارة: لا يعوّض تنظيف الأسنان.',
      ].join('\n'),
      infoFr: 'Des gencives qui saignent au brossage signalent souvent une inflammation : brossez-les doucement, sans les éviter. Si cela dure plus de 2 semaines, consultez.',
      infoAr: 'نزيف اللثة عند التنظيف علامة التهاب في الغالب: نظفوها بلطف ولا تتجنبوها. إذا استمر أكثر من أسبوعين، استشيروا الطبيب.',
    },
  },
  aligneurs: {
    label: 'Guide : vivre avec ses aligneurs',
    defaults: {
      couleur: 'bronze', icon: 'toothAligner', ...DO,
      noteFr: 'Gardez ce guide pendant tout le traitement.', noteAr: 'احتفظوا بهذا الدليل طوال مدة العلاج.',
      titleFr: 'Vivre avec ses aligneurs', titleAr: 'الحياة اليومية مع التقويم الشفاف',
      subFr: 'Les gestes qui font avancer le traitement comme prévu', subAr: 'عادات تساعد العلاج على التقدم كما هو مخطط',
      introFr: 'Une pression les 2 à 3 premiers jours de chaque nouvel aligneur est normale : c’est le signe que les dents bougent.',
      introAr: 'الضغط في اليومين أو الثلاثة الأولى من كل مصفف جديد أمر عادي: علامة على أن الأسنان تتحرك.',
      faire: [
        'clock | Porter les aligneurs 22 h par jour, la nuit comprise. | ارتدوا المصففات 22 ساعة يومياً، بما فيها الليل.',
        'bowl | Les retirer pour manger, et pour boire autre chose que de l’eau. | انزعوها عند الأكل وعند شرب أي شيء غير الماء.',
        'brush | Se brosser les dents avant de les remettre. | نظفوا أسنانكم قبل إعادتها.',
        'water | Les rincer et les brosser doucement à l’eau froide ou tiède, matin et soir. | اغسلوها ونظفوها بلطف بماء بارد أو فاتر، صباحاً ومساءً.',
        'case | Toujours les ranger dans leur étui. | ضعوها دائماً في علبتها.',
        'calendar | Changer d’aligneur à la date prévue, et garder le précédent. | غيّروا المصفف في الموعد المحدد، واحتفظوا بالسابق.',
      ].join('\n'),
      eviter: [
        'temp | L’eau chaude, le soleil, une voiture au chaud : les aligneurs se déforment. | الماء الساخن والشمس والسيارة الحارة: تتشوه المصففات.',
        'coffee | Boire chaud, sucré ou coloré avec les aligneurs en bouche (thé, café, soda). | الشرب الساخن أو السكري أو الملون والمصففات في الفم (الشاي، القهوة، المشروبات الغازية).',
        'napkin | Les poser dans une serviette : c’est ainsi qu’on les perd. | وضعها في منديل: هكذا تضيع.',
        'chewing | Mâcher du chewing-gum avec les aligneurs. | مضغ العلكة والمصففات في الفم.',
        'tube | Les nettoyer au dentifrice : il les raye et les ternit. | تنظيفها بمعجون الأسنان: يخدشها ويُفقدها شفافيتها.',
        'cigarette | Fumer avec les aligneurs : ils jaunissent. | التدخين والمصففات في الفم: تصفرّ.',
      ].join('\n'),
      infoFr: 'Aligneur perdu, cassé ou qui ne s’emboîte plus : appelez le cabinet et, en attendant, portez le précédent. À la fin, la contention garde les dents en place.',
      infoAr: 'مصفف ضائع أو مكسور أو لم يعد يركب: اتصلوا بالعيادة وارتدوا السابق في الانتظار. في النهاية، يحافظ جهاز التثبيت على مكان الأسنان.',
    },
  },
  urgences: {
    label: 'Guide : urgences dentaires',
    defaults: {
      couleur: 'marron', icon: 'toothBroken',
      col1Fr: 'Les bons réflexes', col1Ar: 'التصرفات الصحيحة', col2Fr: 'À ne pas faire', col2Ar: 'ما لا يجب فعله',
      noteFr: 'Gardez ce guide à portée de main, à la maison ou dans votre sac.', noteAr: 'احتفظوا بهذا الدليل في متناولكم، في المنزل أو في حقيبتكم.',
      titleFr: 'Urgence dentaire : les bons réflexes', titleAr: 'الطوارئ السنية: التصرفات الصحيحة',
      subFr: 'Que faire avant de venir au cabinet', subAr: 'ماذا تفعلون قبل القدوم إلى العيادة',
      introFr: 'Dans tous les cas, appelez le cabinet : nous vous dirons s’il faut venir tout de suite.',
      introAr: 'في كل الحالات اتصلوا بالعيادة: سنخبركم إن كان عليكم القدوم فوراً.',
      faire: [
        'toothOut | Dent tombée après un choc : la prendre par la couronne, la rincer 10 s à l’eau froide, la garder dans du lait. Venir dans l’heure. | سن سقطت بعد صدمة: امسكوها من التاج، اغسلوها 10 ثوانٍ بماء بارد، واحفظوها في الحليب. تعالوا خلال ساعة.',
        'toothBroken | Dent cassée : garder le morceau dans du lait ou de l’eau, et venir rapidement. | سن مكسورة: احتفظوا بالقطعة في الحليب أو الماء، وتعالوا بسرعة.',
        'pills | Douleur forte : un antalgique habituel (paracétamol), selon la notice. | ألم شديد: مسكّن معتاد (باراسيتامول) حسب النشرة.',
        'cold | Joue gonflée : du froid sur la joue et un rendez-vous rapide. | انتفاخ الخد: البرد على الخد وموعد عاجل.',
        'compress | Saignement après un soin : mordre 30 min sur une compresse. | نزيف بعد علاج: عضّوا على ضمادة لمدة 30 دقيقة.',
        'crown | Couronne ou bridge décollé : le garder, et nous appeler. | تاج أو جسر انفصل: احتفظوا به واتصلوا بنا.',
      ].join('\n'),
      eviter: [
        'toothOut | Toucher la racine, frotter la dent ou la garder au sec (mouchoir). | لمس الجذر أو فرك السن أو حفظها جافة (في منديل).',
        'pills | Poser un comprimé (aspirine) sur la gencive : il la brûle. | وضع قرص (أسبرين) على اللثة: يحرقها.',
        'temp | Mettre du chaud sur un gonflement. | وضع شيء ساخن على الانتفاخ.',
        'tube | Recoller une couronne avec de la colle. | إلصاق التاج بالغراء.',
        'medical | Prendre des antibiotiques sans ordonnance. | تناول المضادات الحيوية دون وصفة طبية.',
        'clock | Attendre que ça passe : une douleur qui cesse peut cacher une infection. | الانتظار حتى يزول الألم: توقف الألم قد يخفي التهاباً.',
      ].join('\n'),
      infoFr: 'Allez aux urgences de l’hôpital si le gonflement s’étend vers l’œil ou le cou avec de la fièvre, ou si vous avez du mal à avaler ou à respirer.',
      infoAr: 'توجهوا إلى مستعجلات المستشفى إذا امتد الانتفاخ نحو العين أو العنق مع حمى، أو إذا وجدتم صعوبة في البلع أو التنفس.',
    },
  },
};

const FIELDS = [
  { k: 'couleur', label: 'Couleur', type: 'select', options: Object.fromEntries(Object.entries(COLORS).map(([k, c]) => [k, c.label])) },
  { k: 'titleFr', label: 'Titre (FR)', type: 'text' }, { k: 'titleAr', label: 'Titre (AR)', type: 'ar' },
  { k: 'subFr', label: 'Sous-titre du recto (FR)', type: 'text' }, { k: 'subAr', label: 'Sous-titre du recto (AR)', type: 'ar' },
  { k: 'noteFr', label: 'Note du recto (FR)', type: 'text' }, { k: 'noteAr', label: 'Note du recto (AR)', type: 'ar' },
  { k: 'introFr', label: 'Introduction du verso (FR)', type: 'textarea' }, { k: 'introAr', label: 'Introduction du verso (AR)', type: 'ar' },
  { k: 'col1Fr', label: '1re liste : titre (FR)', type: 'text' }, { k: 'col1Ar', label: '1re liste : titre (AR)', type: 'ar' },
  { k: 'faire', label: '1re liste, une ligne par conseil (icône | FR | AR)', type: 'textarea' },
  { k: 'col2Fr', label: '2e liste : titre (FR)', type: 'text' }, { k: 'col2Ar', label: '2e liste : titre (AR)', type: 'ar' },
  { k: 'eviter', label: '2e liste, icônes barrées (icône | FR | AR)', type: 'textarea' },
  { k: 'infoFr', label: 'Encadré : quand appeler (FR)', type: 'textarea' }, { k: 'infoAr', label: 'Encadré : quand appeler (AR)', type: 'ar' },
];

const guide = ({ label, defaults }) => ({
  label,
  size: 'flyer',
  fields: FIELDS,
  defaults: { side: 'recto', ...defaults },
  // Recto et verso créés ensemble par le Studio
  pages: [{ side: 'recto' }, { side: 'verso' }],
  render(d) {
    const c = COLORS[d.couleur] ?? COLORS.marron;
    const isVerso = d.side === 'verso';
    const bg = isVerso ? CREAM : c.bg;
    return `<div class="ig fl gd ${isVerso ? 'gd-verso' : 'gd-recto'}" data-tone="light" data-size="flyer" data-bg="${bg}" data-colors="raw" style="background:${bg}">${isVerso ? verso(d, c) : recto(d, c)}</div>`;
  },
});

export const guides = Object.fromEntries(Object.entries(GUIDES).map(([k, g]) => [`guide${k}`, guide(g)]));
export const GUIDE_KEYS = Object.keys(guides);
