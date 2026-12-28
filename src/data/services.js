import { images } from './images.js'

// Edit, reorder or remove any service — every service block on the site
// (home showcase, services page, project "scope" tags) is generated from this list.

const services = [
  {
    id: 'design',
    number: '01',
    title: { en: 'Landscape Design', ar: 'تصميم اللاندسكيب' },
    description: {
      en: 'Planning and designing outdoor environments that balance aesthetics, functionality, and natural elements.',
      ar: 'تخطيط وتصميم البيئات الخارجية بما يوازن بين الجمال والوظيفة والعناصر الطبيعية.',
    },
    points: [
      { en: 'Outdoor space planning', ar: 'تخطيط المساحات الخارجية' },
      { en: 'Balance of beauty and function', ar: 'توازن بين الجمال والوظيفة' },
      { en: 'Integration of natural elements', ar: 'دمج العناصر الطبيعية' },
    ],
    image: images.pergolaTurf,
  },
  {
    id: 'softscape',
    number: '02',
    title: { en: 'Softscape', ar: 'الأعمال الخضراء (Softscape)' },
    description: {
      en: 'Plants, trees, lawns, flowers, and complete planting solutions tailored to each site.',
      ar: 'نباتات وأشجار ومسطحات خضراء وزهور وحلول زراعة متكاملة مصمّمة لكل موقع.',
    },
    points: [
      { en: 'Trees and palms', ar: 'أشجار ونخيل' },
      { en: 'Lawns and flowers', ar: 'مسطحات خضراء وزهور' },
      { en: 'Complete planting schemes', ar: 'خطط زراعة متكاملة' },
    ],
    image: images.greenWallTurf,
  },
  {
    id: 'hardscape',
    number: '03',
    title: { en: 'Hardscape', ar: 'الأعمال الإنشائية (Hardscape)' },
    description: {
      en: 'Paving, pathways, outdoor structures, pergolas, and architectural landscape elements.',
      ar: 'تبليط وممرات وإنشاءات خارجية وبرجولات وعناصر معمارية للمساحات الخارجية.',
    },
    points: [
      { en: 'Paving and pathways', ar: 'تبليط وممرات' },
      { en: 'Pergolas and outdoor structures', ar: 'برجولات وإنشاءات خارجية' },
      { en: 'Architectural landscape elements', ar: 'عناصر معمارية للموقع' },
    ],
    image: images.graniteStepsPalm,
  },
  {
    id: 'irrigation',
    number: '04',
    title: { en: 'Irrigation', ar: 'أنظمة الري' },
    description: {
      en: 'Efficient irrigation solutions designed for landscape performance and water management.',
      ar: 'حلول ري فعّالة تدعم أداء الحديقة وترشّد استهلاك المياه.',
    },
    points: [
      { en: 'Efficient irrigation systems', ar: 'أنظمة ري فعّالة' },
      { en: 'Water management', ar: 'إدارة المياه' },
      { en: 'Support for landscape health', ar: 'دعم لصحة الحديقة' },
    ],
    image: images.waterPark,
  },
  {
    id: 'maintenance',
    number: '05',
    title: { en: 'Landscape Maintenance', ar: 'صيانة اللاندسكيب' },
    description: {
      en: 'Professional maintenance that preserves the quality and appearance of completed landscapes.',
      ar: 'صيانة احترافية تحافظ على جودة ومظهر المساحات المنفَّذة.',
    },
    points: [
      { en: 'Professional upkeep programs', ar: 'برامج صيانة احترافية' },
      { en: 'Pruning and shaping', ar: 'تقليم وتشكيل' },
      { en: 'Preserving finished landscapes', ar: 'الحفاظ على المساحات المنفَّذة' },
    ],
    image: images.turfLighting,
  },
]

export default services
