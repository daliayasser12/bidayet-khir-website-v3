import { images as img } from './images.js'

// ─────────────────────────────────────────────────────────────
// PROJECT DATA
// To add a project: copy one block, give it a unique `id`, and point
// `images` at photos from src/data/images.js (add the file to
// src/assets/images/ and register it there).
//
// type: 'built'   → a completed project photographed on site
//       'concept' → a design visualisation / render (shown with a "Design concept" label)
// category: 'residential' | 'commercial' | 'hospitality' | 'concepts'
// scope: service ids from services.js
// `location` and `year` are optional — they only appear when filled in.
// ─────────────────────────────────────────────────────────────

export const categories = [
  { id: 'all', label: { en: 'All', ar: 'الكل' } },
  { id: 'residential', label: { en: 'Residential', ar: 'سكني' } },
  { id: 'commercial', label: { en: 'Commercial', ar: 'تجاري' } },
  { id: 'hospitality', label: { en: 'Hospitality', ar: 'ضيافة وترفيه' } },
  { id: 'concepts', label: { en: 'Design Concepts', ar: 'تصورات تصميمية' } },
]

const projects = [
  {
    id: 'sculpted-topiary-garden',
    type: 'built',
    category: 'residential',
    title: { en: 'Sculpted Topiary Garden', ar: 'حديقة التوبيارى المنحوتة' },
    summary: { en: 'Spiral topiary, palms and a curved travertine path.', ar: 'توبيارى حلزوني ونخيل وممر منحنٍ من الترافرتين.' },
    description: {
      en: 'A richly layered garden where spiral-trimmed topiary, palms and banana plants rise above low hedges, set against a sweeping travertine path and sculptural root features in pebble beds.',
      ar: 'حديقة غنية بالطبقات، ترتفع فيها أشجار التوبيارى المقصوصة حلزونيًا والنخيل والموز فوق أسيجة منخفضة، على خلفية ممر منحنٍ من الترافرتين وعناصر جذور نحتية في أحواض الحصى.',
    },
    scope: ['design', 'softscape', 'hardscape'],
    highlights: [
      { en: 'Spiral-trimmed topiary forms', ar: 'أشكال توبيارى بقصّ حلزوني' },
      { en: 'Layered palms and broadleaf planting', ar: 'طبقات من النخيل والنباتات عريضة الأوراق' },
      { en: 'Curved travertine paving with pebble beds', ar: 'تبليط ترافرتين منحنٍ مع أحواض حصى' },
    ],
    images: [img.topiaryGarden],
  },
  {
    id: 'stepping-stone-lawn',
    type: 'built',
    category: 'residential',
    title: { en: 'Stepping-Stone Lawn Corridor', ar: 'ممر العشب والبلاطات الحجرية' },
    summary: { en: 'A calm side garden of dark pavers and tropical planters.', ar: 'حديقة جانبية هادئة ببلاطات داكنة وأحواض استوائية.' },
    description: {
      en: 'A narrow side garden turned into a calm corridor: dark stone pavers float on natural lawn beside raised stone-clad planters of tropical foliage, leading toward an outdoor seating deck.',
      ar: 'حديقة جانبية ضيقة تحوّلت إلى ممر هادئ: بلاطات حجرية داكنة تطفو على عشب طبيعي بجوار أحواض مرتفعة مكسوّة بالحجر ونباتات استوائية، تقود إلى سطح جلوس خارجي.',
    },
    scope: ['design', 'softscape', 'hardscape'],
    highlights: [
      { en: 'Dark stone pavers on natural lawn', ar: 'بلاطات حجرية داكنة على عشب طبيعي' },
      { en: 'Raised stone-clad planters', ar: 'أحواض مرتفعة مكسوّة بالحجر' },
      { en: 'Tropical planting leading to a deck', ar: 'زراعة استوائية تقود إلى سطح جلوس' },
    ],
    images: [img.steppingStoneLawn],
  },
  {
    id: 'tropical-planting-bed',
    type: 'built',
    category: 'residential',
    title: { en: 'Tropical Planting Bed', ar: 'حوض الزراعة الاستوائية' },
    summary: { en: 'Bold foliage layers beside a white balustrade.', ar: 'طبقات من الأوراق الجريئة بجوار سور أبيض.' },
    description: {
      en: 'A dense, textured planting of strelitzia, philodendron and large-leaf taro that softens a white balustrade, finished with a stone-strip and turf paving detail.',
      ar: 'زراعة كثيفة ذات ملمس غني من الاستريليتزيا والفيلودندرون والقلقاس كبير الأوراق، تُخفّف حدّة السور الأبيض، وتكتمل بتفصيلة تبليط بشرائط حجرية وعشب.',
    },
    scope: ['softscape', 'hardscape'],
    highlights: [
      { en: 'Bold tropical foliage layers', ar: 'طبقات أوراق استوائية جريئة' },
      { en: 'Stone-strip and turf paving detail', ar: 'تفصيلة تبليط بشرائط حجرية وعشب' },
    ],
    images: [img.tropicalPlanting],
  },
  {
    id: 'granite-steps-and-palm',
    type: 'built',
    category: 'residential',
    title: { en: 'Granite Steps & Bottle Palm', ar: 'درجات الجرانيت ونخلة الزجاجة' },
    summary: { en: 'A stepped granite terrace with a palm as focal point.', ar: 'تراس مدرّج من الجرانيت بنخلة كنقطة جذب.' },
    description: {
      en: 'Granite paving and steps lead up to a raised stone planter featuring a bottle palm, framed by a metal-and-timber railing.',
      ar: 'تبليط ودرجات من الجرانيت تصعد إلى حوض حجري مرتفع تتوسطه نخلة زجاجية، يحيط بها سياج من المعدن والخشب.',
    },
    scope: ['hardscape', 'softscape'],
    highlights: [
      { en: 'Granite paving and stepped terrace', ar: 'تبليط جرانيت وتراس مدرّج' },
      { en: 'Bottle palm in a raised planter', ar: 'نخلة زجاجية في حوض مرتفع' },
      { en: 'Metal and timber railing detail', ar: 'تفصيلة سياج من المعدن والخشب' },
    ],
    images: [img.graniteStepsPalm],
  },
  {
    id: 'water-park-landscape',
    type: 'built',
    category: 'hospitality',
    title: { en: 'Water Park Landscape', ar: 'لاندسكيب منتزه مائي' },
    summary: { en: 'Rounded shrub forms and drip-irrigated beds.', ar: 'أشكال شجيرات مستديرة وأحواض بالري بالتنقيط.' },
    description: {
      en: 'Rounded shrubs, colorful ground cover and clean planting lines shape the grounds of a water park, with drip irrigation running between the beds.',
      ar: 'شجيرات مستديرة ونباتات أرضية ملوّنة وخطوط زراعة منتظمة ترسم أرجاء منتزه مائي، مع خطوط ري بالتنقيط تمتد بين الأحواض.',
    },
    scope: ['design', 'softscape', 'irrigation'],
    highlights: [
      { en: 'Rounded shrub forms in repeating rhythm', ar: 'أشكال شجيرات مستديرة بإيقاع متكرر' },
      { en: 'Colorful ground-cover borders', ar: 'حواف من النباتات الأرضية الملوّنة' },
      { en: 'Drip irrigation lines', ar: 'خطوط ري بالتنقيط' },
    ],
    images: [img.waterPark],
  },
  {
    id: 'atrium-bonsai-feature',
    type: 'built',
    category: 'commercial',
    title: { en: 'Atrium Bonsai Feature', ar: 'شجرة البونساي في البهو' },
    summary: { en: 'A sculpted ficus anchoring an interior atrium.', ar: 'شجرة فيكس منحوتة تتوسط بهوًا داخليًا.' },
    description: {
      en: 'A sculpted bonsai-style ficus anchors an interior atrium, set in a raised timber-edged planter with a pebble bed beside brass vertical rods and a floating timber stair.',
      ar: 'شجرة فيكس منحوتة بأسلوب البونساي تتوسط بهوًا داخليًا، في حوض مرتفع بإطار خشبي وطبقة حصى، بجوار قضبان نحاسية رأسية ودرج خشبي معلّق.',
    },
    scope: ['design', 'softscape'],
    highlights: [
      { en: 'Bonsai-style ficus as a focal point', ar: 'فيكس بأسلوب البونساي كنقطة جذب' },
      { en: 'Timber-edged planter with pebble bed', ar: 'حوض بإطار خشبي وطبقة حصى' },
      { en: 'Interior planting integrated with architecture', ar: 'زراعة داخلية متناغمة مع العمارة' },
    ],
    images: [img.atriumBonsai],
  },
  {
    id: 'pergola-turf-garden',
    type: 'built',
    category: 'residential',
    title: { en: 'Pergola & Turf Garden', ar: 'حديقة البرجولة والعشب' },
    summary: { en: 'Pale pavers across turf, leading to a timber pergola.', ar: 'بلاطات فاتحة على العشب تقود إلى برجولة خشبية.' },
    description: {
      en: 'A side garden with a timber pergola at its end, a turf lawn crossed by pale stone pavers, and a trimmed shrub border along a stone-clad wall.',
      ar: 'حديقة جانبية تنتهي ببرجولة خشبية، ومسطح عشبي تعبره بلاطات حجرية فاتحة، وحد من الشجيرات المشذّبة على امتداد جدار مكسو بالحجر.',
    },
    scope: ['design', 'softscape', 'hardscape'],
    highlights: [
      { en: 'Timber pergola seating area', ar: 'منطقة جلوس تحت برجولة خشبية' },
      { en: 'Stone pavers across turf', ar: 'بلاطات حجرية على العشب' },
      { en: 'Trimmed standard shrubs along the border', ar: 'شجيرات مشذّبة على امتداد الحد' },
    ],
    images: [img.pergolaTurf],
  },
  {
    id: 'turf-lighting-green-walls',
    type: 'built',
    category: 'residential',
    title: { en: 'Turf, Lighting & Green Walls', ar: 'العشب والإضاءة والجدران الخضراء' },
    summary: { en: 'An inviting garden made for evenings.', ar: 'حديقة مرحّبة صُمّمت لأمسيات الجلوس.' },
    description: {
      en: 'Warm wall lighting, artificial turf and pale pavers create an inviting evening garden, finished with pebble edging, green wall panels and flowering plants set in white pebble beds.',
      ar: 'إضاءة جدارية دافئة وعشب صناعي وبلاطات فاتحة تصنع حديقة مرحّبة في المساء، تكتمل بحواف من الحصى وألواح جدران خضراء ونباتات مزهرة في أحواض الحصى الأبيض.',
    },
    scope: ['design', 'softscape', 'hardscape'],
    highlights: [
      { en: 'Accent lighting for evening use', ar: 'إضاءة تجميلية للاستخدام المسائي' },
      { en: 'Green wall panels', ar: 'ألواح جدران خضراء' },
      { en: 'Flowering plants on white pebble beds', ar: 'نباتات مزهرة على أحواض حصى أبيض' },
    ],
    images: [img.turfLighting, img.greenWallTurf],
  },

  // ── Design concepts (visualisations, not photographed on site) ──
  {
    id: 'contemporary-villa-concepts',
    type: 'concept',
    category: 'concepts',
    title: { en: 'Contemporary Villa Concepts', ar: 'تصورات فيلا معاصرة' },
    summary: { en: 'Entrance gardens with urns, topiary and travertine.', ar: 'حدائق مداخل بأواني فخارية وتوبيارى وترافرتين.' },
    description: {
      en: 'Visual concepts for a contemporary villa entrance: terracotta urns, spiral topiary, bougainvillea and travertine paths framed by clean architectural lines.',
      ar: 'تصورات بصرية لمدخل فيلا معاصرة: أواني فخارية وتوبيارى حلزوني وجهنمية وممرات ترافرتين تحيط بها خطوط معمارية نقيّة.',
    },
    scope: ['design'],
    highlights: [
      { en: 'Terracotta urns and spiral topiary', ar: 'أواني فخارية وتوبيارى حلزوني' },
      { en: 'Bougainvillea feature planting', ar: 'زراعة مميزة من الجهنمية' },
      { en: 'Travertine paths and pergola', ar: 'ممرات ترافرتين وبرجولة' },
    ],
    images: [img.conceptVilla1, img.conceptVilla2, img.conceptBougainvillea],
  },
  {
    id: 'courtyard-concepts',
    type: 'concept',
    category: 'concepts',
    title: { en: 'Courtyard & Water Feature Concepts', ar: 'تصورات الأفنية والعناصر المائية' },
    summary: { en: 'Timber decks, reflecting pools and layered lighting.', ar: 'أسطح خشبية وأحواض مائية وإضاءة متدرجة.' },
    description: {
      en: 'Concept visuals exploring courtyard living: timber decks, reflecting pools, waterfall walls, linear pavers and layered lighting.',
      ar: 'تصورات بصرية لاستكشاف الحياة في الأفنية: أسطح خشبية وأحواض مائية وجدران شلالات وبلاطات خطية وإضاءة متدرجة.',
    },
    scope: ['design'],
    highlights: [
      { en: 'Timber decks and reflecting pools', ar: 'أسطح خشبية وأحواض مائية' },
      { en: 'Waterfall wall feature', ar: 'جدار شلال كعنصر مميز' },
      { en: 'Layered garden lighting', ar: 'إضاءة حدائق متدرجة' },
    ],
    images: [img.conceptCourtyard1, img.conceptCourtyard2, img.conceptWaterfallWall],
  },
  {
    id: 'planter-terrace-concepts',
    type: 'concept',
    category: 'concepts',
    title: { en: 'Planter & Terrace Concepts', ar: 'تصورات الأحواض والتراسات' },
    summary: { en: 'Large planters with bold tropical foliage.', ar: 'أحواض كبيرة بأوراق استوائية جريئة.' },
    description: {
      en: 'Concept visuals for terraces and pool decks using large planters filled with bold tropical foliage.',
      ar: 'تصورات بصرية للتراسات وأسطح المسابح باستخدام أحواض كبيرة مليئة بأوراق استوائية جريئة.',
    },
    scope: ['design', 'softscape'],
    highlights: [
      { en: 'Statement planters', ar: 'أحواض نباتات بارزة' },
      { en: 'Bold tropical foliage', ar: 'أوراق استوائية جريئة' },
    ],
    images: [img.conceptPlanters1, img.conceptPlanters2],
  },
]

export default projects
