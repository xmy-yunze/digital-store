import { images } from './images.js'

export const homeProducts = [
  {
    id: 'novaphone-x1-pro',
    title: 'NovaPhone X1 Pro 钛金属版',
    label: 'FLAGSHIP SMARTPHONE',
    description: '航空级钛金属中框 · 2K 120Hz LTPO · 潜望光学长焦',
    price: 8888,
    image: images.novaPhone,
    alt: 'NovaPhone X1 Pro 钛金属旗舰手机',
    badge: 'HOT',
    badgeTheme: 'primary',
  },
  {
    id: 'bladebook-pro-16',
    title: 'BladeBook Pro 16 旗舰本',
    label: 'CREATOR WORKSTATION',
    description: '16 核旗舰处理器 · 3.2K OLED 触控屏 · 32GB 内存',
    price: 12999,
    image: images.bladeBook,
    alt: 'BladeBook Pro 16 旗舰创作本',
    badge: 'PRO',
    badgeTheme: 'secondary',
  },
  {
    id: 'aether-studio-anc',
    title: 'Aether Studio ANC 头戴耳机',
    label: 'HIGH-RES AUDIO',
    description: '48dB 混合主动降噪 · LDAC 无损音频 · 45 小时续航',
    price: 2499,
    image: images.aether,
    alt: 'Aether Studio ANC 无线头戴降噪耳机',
  },
  {
    id: 'chrono-watch-ultra',
    title: 'Chrono Watch Ultra 智能腕表',
    label: 'SMART WEARABLE',
    description: '蓝宝石玻璃镜面 · 双频五星 GPS · 14 天超长续航',
    price: 3299,
    image: images.chronoWatch,
    alt: 'Chrono Watch Ultra 钛合金智能手表',
  },
  {
    id: 'pulse-buds-pro-3',
    title: 'Pulse Buds Pro 3 降噪耳机',
    label: 'TRUE WIRELESS',
    description: '同轴双单元声学 · 自适应环境降噪 · 无线快充仓',
    price: 1199,
    image: images.pulseBuds,
    alt: 'Pulse Buds Pro 3 真无线降噪耳机',
  },
  {
    id: 'keycraft-75',
    title: 'KeyCraft 75 CNC 机械键盘',
    label: 'DESKTOP GEAR',
    description: '6063 航空铝阳极氧化 · Gasket 结构 · 三模全键热插拔',
    price: 999,
    image: images.keyCraft,
    alt: 'KeyCraft 75 CNC 客制化机械键盘',
  },
]

export const featuredProducts = [
  {
    id: 'novaphone-x1-pro',
    title: 'NovaPhone X1 Pro 钛金属版',
    label: 'NOVATECH',
    description: '2K 120Hz LTPO 直屏 · 潜望光学长焦',
    price: 6999,
    image: images.novaPhone,
    alt: 'NovaPhone X1 Pro',
  },
  {
    id: 'bladebook-pro-16',
    title: 'BladeBook Pro 16 旗舰本',
    label: 'BLADELAB',
    description: '16 核旗舰芯 · 3.2K OLED 创作屏',
    price: 12999,
    image: images.bladeBook,
    alt: 'BladeBook Pro 16',
  },
  {
    id: 'aether-studio-anc',
    title: 'Aether Studio ANC 头戴耳机',
    label: 'AETHER AUDIO',
    description: '48dB 混合降噪 · 45 小时无线续航',
    price: 2499,
    image: images.aether,
    alt: 'Aether Studio ANC',
  },
]

export const shoppingRecommendations = [
  {
    id: 'pulse-buds-pro-3',
    title: 'Pulse Buds Pro 3 降噪耳机',
    label: 'AUDIO COMPANION',
    description: '同轴双单元声学 · 无线快充仓',
    price: 1199,
    image: images.pulseBuds,
    alt: 'Pulse Buds Pro 3',
  },
  {
    id: 'novapad-pro-13',
    title: 'NovaPad Pro 13 OLED 创作平板',
    label: 'OLED TABLET',
    description: '5.1mm 轻薄机身 · 磁吸压感手写笔',
    price: 5799,
    image: images.novaPad,
    alt: 'NovaPad Pro 13',
  },
  {
    id: 'visionone-ar',
    title: 'VisionOne AR 空间声场套装',
    label: 'SPATIAL AR',
    description: '4K Micro-OLED · 360° 空间音频',
    price: 4599,
    image: null,
    alt: 'VisionOne AR',
  },
]

export const heroVisual = {
  image: images.homeHero,
  alt: 'Digital Store 旗舰智能手机与超薄笔记本电脑组合',
}

export const homeLaunch = {
  image: null,
  alt: 'VisionOne AR 智能眼镜与空间声场套装',
  id: 'visionone-ar',
  title: 'VisionOne AR 智能眼镜 · 空间声场套装',
  description: '将 200 英寸巨幕随身携带，搭配桌面级空间音频单元，打造沉浸式移动影院与多屏办公空间。',
  price: 4599,
  highlights: [
    {
      icon: 'visibility',
      title: '双目 4K Micro-OLED 视网膜屏',
      description: '120Hz 高刷新率与 5000 尼特峰值入眼亮度',
    },
    {
      icon: 'circle',
      title: '45g 航空钛镁合金轻量化镜架',
      description: '全天候佩戴无压迫，支持近视磁吸镜片定制',
    },
    {
      icon: 'spatial_audio_off',
      title: '360° 全景空间声场协同',
      description: '超低延迟无线直连，还原影院级方位听感',
    },
  ],
}

export const featuredProduct = {
  image: images.novaPad,
  alt: 'NovaPad Pro 13 OLED 创作平板',
  id: 'novapad-pro-13',
  title: 'NovaPad Pro 13 OLED 创作平板',
  description:
    '5.1mm 超薄 CNC 一体化机身，配备双层串联 OLED 视网膜屏与 4096 级压感磁吸手写笔，兼顾移动绘画与轻量桌面生产力。',
  price: 5799,
  specs: [
    { label: '屏幕规格', value: '13" 120Hz' },
    { label: '机身厚度', value: '5.1 mm' },
    { label: '存储可选', value: '512G / 1TB' },
  ],
}

export const categories = [
  {
    id: 'smartphones',
    icon: 'smartphone',
    title: '智能手机',
    label: 'SMARTPHONES',
    count: 24,
    description: '旗舰影像 · 折叠屏',
  },
  {
    id: 'computing',
    icon: 'laptop_mac',
    title: '电脑设备',
    label: 'COMPUTING',
    count: 18,
    description: '创作本 · OLED 平板',
  },
  {
    id: 'audio-vision',
    icon: 'headphones',
    title: '影音设备',
    label: 'AUDIO & VISION',
    count: 32,
    description: '降噪耳机 · 空间声场',
  },
  {
    id: 'wearables',
    icon: 'watch',
    title: '智能穿戴',
    label: 'WEARABLES',
    count: 15,
    description: '钛合金腕表 · AR 眼镜',
  },
  {
    id: 'accessories',
    icon: 'keyboard',
    title: '数码配件',
    label: 'ACCESSORIES',
    count: 46,
    description: '客制键盘 · 氮化镓快充',
  },
]

const priceFormat = new Intl.NumberFormat('en-US')

export function formatPrice(amount) {
  return `¥${priceFormat.format(amount)}`
}

export const brands = [
  { id: 'novatech', title: 'NOVATECH' },
  { id: 'bladelab', title: 'BLADELAB' },
  { id: 'aether-audio', title: 'AETHER AUDIO' },
  { id: 'keycraft', title: 'KEYCRAFT' },
]

// Same product IDs as the home cards and recommendations.
const catalogMetadata = {
  'novaphone-x1-pro': ['novatech', 'smartphones', 48],
  'bladebook-pro-16': ['bladelab', 'computing', 19],
  'aether-studio-anc': ['aether-audio', 'audio-vision', 62],
  'chrono-watch-ultra': ['novatech', 'wearables', 31],
  'pulse-buds-pro-3': ['aether-audio', 'audio-vision', 84],
  'keycraft-75': ['keycraft', 'accessories', 55],
  'novapad-pro-13': ['bladelab', 'computing', null],
  'visionone-ar': ['aether-audio', 'wearables', null],
}

const catalogCardCopy = {
  'novaphone-x1-pro': { label: 'NOVATECH · 智能手机', description: '2K 120Hz LTPO · 潜望光学长焦' },
  'bladebook-pro-16': { label: 'BLADELAB · 电脑设备', description: '16 核旗舰芯 · 3.2K OLED 触控屏' },
  'aether-studio-anc': { label: 'AETHER AUDIO · 影音设备', description: '48dB 混合主动降噪 · 45 小时续航' },
  'chrono-watch-ultra': { label: 'NOVATECH · 智能穿戴', description: '蓝宝石玻璃镜面 · 14 天超长续航' },
  'pulse-buds-pro-3': { label: 'AETHER AUDIO · 影音设备', description: '同轴双单元声学 · 无线快充仓' },
  'keycraft-75': { label: 'KEYCRAFT · 数码配件', description: '6063 航空铝 · Gasket 三模热插拔' },
}

export const catalogProducts = [...homeProducts, ...shoppingRecommendations.slice(1)].map((product) => {
  const [brand, category, stock] = catalogMetadata[product.id]
  return {
    ...product,
    brand,
    category,
    stock,
    cardCopy: catalogCardCopy[product.id],
    label: brands.find((entry) => entry.id === brand).title,
    badge: stock === null ? null : `现货 ${stock} 件`,
    badgeTheme: 'primary',
  }
})

export const phoneDetail = {
  description:
    '航空级五级钛金属中框搭配 2K 120Hz LTPO 直屏与 1 英寸大底潜望长焦，专为移动影像创作者与极客打造。',
  overview:
    'NovaPhone X1 Pro 采用航天级五级钛金属一体成型中框，配合微晶纳米陶瓷背板，在保持 216g 均衡握持感的同时实现 IP68 级防尘防水。自研 NPU 影像芯片支持 4K 120fps 杜比视界直出与无损 RAW 拍摄。',
  colors: ['原色钛', '曜石黑', '星际蓝'],
  storage: [
    { title: '256GB', price: 6299 },
    { title: '512GB', price: 6999 },
    { title: '1TB', price: 7999 },
  ],
  specs: [
    { label: '核心处理器', value: 'NovaCore X4 3nm 八核旗舰芯片' },
    { label: '显示屏', value: '6.78 英寸 2K (3200×1440) LTPO OLED · 1–120Hz 自适应' },
    { label: '后置影像系统', value: '5000 万 1 英寸主摄 + 5000 万超广角 + 5000 万 5x 潜望长焦' },
    { label: '电池与充电', value: '5400mAh · 100W 有线闪充 + 50W 无线快充' },
    { label: '机身尺寸与重量', value: '162.8 × 76.4 × 8.2 mm · 216g' },
  ],
}
