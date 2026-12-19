import type { Landmark, Place } from './types';

export const landmarks: Landmark[] = [
  {
    id: 'eiffel', photo: 'eiffel-tower', name: { en: 'Eiffel Tower', ar: 'برج إيفل' },
    country: { en: 'France', ar: 'فرنسا' }, flag: '🇫🇷', year: '1889',
    short: { en: 'Iron lace over the Seine.', ar: 'دانتيل من حديد فوق السين.' },
    story: {
      en: 'Built as a temporary fairground gate and meant to stand for twenty years, it became the symbol of a city that argued about it first. Gustave Eiffel kept a private apartment at the top, where he received guests above the rooftops.',
      ar: 'بُني كبوابة مؤقتة لمعرض، وكان مقررًا أن يبقى عشرين عامًا فقط، فصار رمزًا لمدينة اختلفت عليه أول الأمر. احتفظ غوستاف إيفل بشقة خاصة في قمته، يستقبل فيها ضيوفه فوق أسطح باريس.',
    },
  },
  {
    id: 'colosseum', photo: 'colosseum', name: { en: 'Colosseum', ar: 'الكولوسيوم' },
    country: { en: 'Italy', ar: 'إيطاليا' }, flag: '🇮🇹', year: '80 AD',
    short: { en: 'A stadium for an empire.', ar: 'ملعب إمبراطورية.' },
    story: {
      en: 'Fifty thousand spectators, a canvas awning worked by sailors, and a floor that could be flooded for mock sea battles. What remains is the skeleton of the most ambitious piece of public entertainment the ancient world built.',
      ar: 'خمسون ألف متفرج، ومظلة من قماش يشغّلها بحّارة، وأرضية يمكن إغراقها لمباريات بحرية تخيّلية. ما تبقّى هو هيكل أضخم عرض ترفيهي عام بناه العالم القديم.',
    },
  },
  {
    id: 'acropolis', photo: 'acropolis', name: { en: 'Acropolis', ar: 'الأكروبوليس' },
    country: { en: 'Greece', ar: 'اليونان' }, flag: '🇬🇷', year: '447 BC',
    short: { en: 'Marble, proportion, light.', ar: 'رخام وتناسب وضوء.' },
    story: {
      en: 'The Parthenon has almost no true straight lines: every column leans slightly inward, every base curves upward, so the eye reads it as perfectly level. It was built to be seen, and it still is.',
      ar: 'ليس في البارثينون خطوط مستقيمة تمامًا: كل عمود يميل قليلًا إلى الداخل، وكل قاعدة تنحني إلى أعلى، حتى تراه العين مستويًا تمامًا. بُني ليُرَى، وما زال يُرَى.',
    },
  },
  {
    id: 'neuschwanstein', photo: 'neuschwanstein', name: { en: 'Neuschwanstein Castle', ar: 'قلعة نويشفانشتاين' },
    country: { en: 'Germany', ar: 'ألمانيا' }, flag: '🇩🇪', year: '1886',
    short: { en: 'A king building his own legend.', ar: 'ملك يبني أسطورته بنفسه.' },
    story: {
      en: 'Ludwig II paid for it from his own fortune and lived inside it for barely six months. The castle is less a fortress than a stage set for a medieval world that never quite existed.',
      ar: 'دفع لودفيغ الثاني ثمنه من ثروته الخاصة ولم يسكنه إلا أشهرًا قليلة. القلعة أقرب إلى مسرح لعالم وسيط لم يوجد تمامًا منها إلى حصن.',
    },
  },
  {
    id: 'sagrada', photo: 'sagrada-familia', name: { en: 'Sagrada Família', ar: 'ساغرادا فاميليا' },
    country: { en: 'Spain', ar: 'إسبانيا' }, flag: '🇪🇸', year: '1882',
    short: { en: 'A cathedral still being written.', ar: 'كاتدرائية لا تزال تُكتب.' },
    story: {
      en: 'Gaudí took over a year after the first stone and spent the rest of his life on it, knowing he would never see it finished. Work continues today from his plaster models and surviving fragments.',
      ar: 'تولّى غاودي المشروع بعد عام من وضع الحجر الأول وأمضى بقيّة حياته فيه، وهو يعلم أنه لن يراه مكتملًا. العمل مستمر إلى اليوم انطلاقًا من مجسّماته الجبسية وشظاياه الباقية.',
    },
  },
  {
    id: 'charles', photo: 'charles-bridge', name: { en: 'Charles Bridge', ar: 'جسر كارل' },
    country: { en: 'Czechia', ar: 'التشيك' }, flag: '🇨🇿', year: '1357',
    short: { en: 'Thirty statues above the Vltava.', ar: 'ثلاثون تمثالًا فوق فلتافا.' },
    story: {
      en: 'For centuries it was the only crossing between Prague\'s old town and the castle side. Egg yolks were reportedly mixed into the mortar; the bridge has outlived floods, wars and empires.',
      ar: 'كان لقرون المعبر الوحيد بين بلدة براغ القديمة وجانب القلعة. يُروى أن صفار البيض خُلط في مونة البناء؛ وقد نجا الجسر من فيضانات وحروب وإمبراطوريات.',
    },
  },
  {
    id: 'belem', photo: 'belem-tower', name: { en: 'Belém Tower', ar: 'برج بيليم' },
    country: { en: 'Portugal', ar: 'البرتغال' }, flag: '🇵🇹', year: '1519',
    short: { en: 'Where the ocean began.', ar: 'حيث يبدأ المحيط.' },
    story: {
      en: 'A small fortress at the mouth of the Tagus, built when Lisbon was the departure point for the world. Its carved ropes and armillary spheres read as a manifesto of the sea.',
      ar: 'حصن صغير عند مصب نهر تاجه، بُني حين كانت لشبونة نقطة انطلاق إلى العالم. نقوشه من حبال وأكر كروية تُقرأ كبيان عن البحر.',
    },
  },
  {
    id: 'schonbrunn', photo: 'schonbrunn', name: { en: 'Schönbrunn Palace', ar: 'قصر شونبرون' },
    country: { en: 'Austria', ar: 'النمسا' }, flag: '🇦🇹', year: '1749',
    short: { en: 'A court that made music official.', ar: 'بلاط جعل الموسيقى وظيفة رسمية.' },
    story: {
      en: 'The summer palace of the Habsburgs, where six-year-old Mozart played for Maria Theresa and where the imperial family kept a private zoo and a garden of orange trees.',
      ar: 'قصر الصيف عند آل هابسبورغ، حيث عزف موتسارت في السادسة أمام ماريا تيريزا، وحيث احتفظت العائلة الإمبراطورية بحديقة حيوان خاصة وبيت للبرتقال.',
    },
  },
  {
    id: 'dubrovnik', photo: 'dubrovnik', name: { en: 'Dubrovnik Old Town', ar: 'بلدة دوبروفنيك القديمة' },
    country: { en: 'Croatia', ar: 'كرواتيا' }, flag: '🇭🇷', year: '13th c.',
    short: { en: 'A republic of merchants.', ar: 'جمهورية تجّار.' },
    story: {
      en: 'For centuries Ragusa traded with both Venice and the Ottomans and stayed free by paying tribute to neither too much. Its stone streets are polished to a shine by six hundred years of walking.',
      ar: 'تاجرت راغوزا لقرون مع البندقية والعثمانيين وبقيت حرّة بموازنة الجزية بينهما. شوارعها الحجرية مصقولة باللمعان من ستمئة عام من السير.',
    },
  },
  {
    id: 'fjords', photo: 'geirangerfjord', name: { en: 'Norwegian Fjords', ar: 'المضايق النرويجية' },
    country: { en: 'Norway', ar: 'النرويج' }, flag: '🇳🇴', year: 'Ice age',
    short: { en: 'Landscapes carved by ice.', ar: 'مناظر حفرها الجليد.' },
    story: {
      en: 'Geirangerfjord is a valley drowned by the sea, cut by glaciers and filled when the ice retreated. The abandoned farms on its walls are reachable only by boat or by ladder-like paths.',
      ar: 'غيرانغيرفيورد وادٍ أغرقته البحر، حفرته المثالج وملأته حين انحسر الجليد. المزارع المهجورة على جدرانه لا يُوصل إليها إلا بالقارب أو بممرات كالسلالم.',
    },
  },
];

export const hiddenPlaces: Place[] = [
  { id: 'lauterbrunnen', photo: 'lauterbrunnen', name: { en: 'Lauterbrunnen', ar: 'لاوتربرونن' }, country: { en: 'Switzerland', ar: 'سويسرا' }, cat: { en: 'Mountain village', ar: 'قرية جبلية' }, note: { en: 'Seventy-two waterfalls in one valley.', ar: 'اثنان وسبعون شلالًا في وادٍ واحد.' } },
  { id: 'brienz', photo: 'lake-brienz', name: { en: 'Lake Brienz', ar: 'بحيرة برينز' }, country: { en: 'Switzerland', ar: 'سويسرا' }, cat: { en: 'Lake', ar: 'بحيرة' }, note: { en: 'Turquoise water fed by glacial rock flour.', ar: 'ماء فيروزي يغذّيه دقيق صخور جليدي.' } },
  { id: 'lofoten', photo: 'lofoten', name: { en: 'Lofoten Islands', ar: 'جزر لوفوتن' }, country: { en: 'Norway', ar: 'النرويج' }, cat: { en: 'Coast', ar: 'ساحل' }, note: { en: 'Granite peaks rising straight from the sea.', ar: 'قمم غرانيت تنهض من البحر مباشرة.' } },
  { id: 'aurora', photo: 'northern-lights', name: { en: 'Northern Lights', ar: 'الشفق القطبي' }, country: { en: 'Iceland', ar: 'آيسلندا' }, cat: { en: 'Sky', ar: 'سماء' }, note: { en: 'Green fire on a winter night.', ar: 'نار خضراء في ليلة شتاء.' } },
  { id: 'cinque', photo: 'cinque-terre', name: { en: 'Cinque Terre', ar: 'تشينكو تيري' }, country: { en: 'Italy', ar: 'إيطاليا' }, cat: { en: 'Coastal villages', ar: 'قرى ساحلية' }, note: { en: 'Five villages joined by a footpath.', ar: 'خمس قرى يربطها ممر للمشاة.' } },
  { id: 'dolomites', photo: 'dolomites', name: { en: 'The Dolomites', ar: 'جبال الدولوميت' }, country: { en: 'Italy', ar: 'إيطاليا' }, cat: { en: 'Mountains', ar: 'جبال' }, note: { en: 'Rock that turns pink at sunset.', ar: 'صخر يتحوّل إلى وردي عند الغروب.' } },
  { id: 'tuscany', photo: 'tuscany', name: { en: 'Val d\'Orcia', ar: 'فال دورتشا' }, country: { en: 'Italy', ar: 'إيطاليا' }, cat: { en: 'Countryside', ar: 'ريف' }, note: { en: 'Cypress roads drawn on hills.', ar: 'طرق السرو مرسومة على التلال.' } },
  { id: 'hallstatt', photo: 'hallstatt', name: { en: 'Hallstatt', ar: 'هالشتات' }, country: { en: 'Austria', ar: 'النمسا' }, cat: { en: 'Lake village', ar: 'قرية بحيرة' }, note: { en: 'A village squeezed between cliff and water.', ar: 'قرية محصورة بين جبل وماء.' } },
  { id: 'meteora', photo: 'extra-meteora', name: { en: 'Meteora', ar: 'ميتيورا' }, country: { en: 'Greece', ar: 'اليونان' }, cat: { en: 'Monasteries', ar: 'أديرة' }, note: { en: 'Monasteries on top of rock pillars.', ar: 'أديرة فوق أعمدة صخرية.' } },
  { id: 'plitvice', photo: 'extra-plitvice', name: { en: 'Plitvice Lakes', ar: 'بحيرات بليتفيتش' }, country: { en: 'Croatia', ar: 'كرواتيا' }, cat: { en: 'Lakes', ar: 'بحيرات' }, note: { en: 'Sixteen lakes stepping down through forest.', ar: 'ست عشرة بحيرة تتدحرج عبر الغابة.' } },
];
