import { reactive, readonly } from 'vue'
import { images } from './images.js'

const PROFILE_STORAGE_KEY = 'digital-store-profile'
const EDITABLE_FIELDS = ['name', 'city', 'email', 'phone', 'bio']
const currentProfile = reactive({
  name: '林致远',
  image: images.profile,
  alt: '用户头像 林致远',
  membership: 'PRO MEMBER · LV.4',
  number: 'DS-884029',
  phone: '13800136024',
  city: '上海市浦东新区',
  email: 'lin.zhiyuan@digitalstore.cn',
  bio: '关注移动影像、高保真桌面音频与客制化外设。',
  registeredAt: '2024-05-18',
  verified: '已认证',
  get maskedPhone() {
    return this.phone.slice(0, 3) + '****' + this.phone.slice(-4)
  },
  points: '4,820',
  devices: '3 台',
})
loadProfile()

export const profile = readonly(currentProfile)

export function updateProfile(fields) {
  Object.assign(currentProfile, fields)
  saveProfile()
}

export const orderStatuses = [
  {
    id: 'pending-payment',
    icon: 'payments',
    count: 0,
    title: '待付款',
    description: '暂无待支付订单',
  },
  {
    id: 'pending-shipment',
    icon: 'inventory_2',
    count: 1,
    title: '待发货',
    description: '云仓正在打包出库',
  },
  {
    id: 'in-transit',
    icon: 'local_shipping',
    count: 1,
    title: '待收货',
    description: '预计今日送达',
  },
  {
    id: 'after-sales',
    icon: 'assignment_return',
    count: 0,
    title: '售后 / 退换',
    description: '365 天只换不修保障',
  },
]

function saveProfile() {
  try {
    const data = {}

    for (const key of EDITABLE_FIELDS) {
      // 将 currentProfile 中对应的属性复制到 data
      data[key]=currentProfile[key]
    }
    // 使用 JSON.stringify() 序列化 data
    const jsonStr=JSON.stringify(data)
    // 使用 localStorage.setItem() 保存数据
    localStorage.setItem(PROFILE_STORAGE_KEY,jsonStr)
  } catch (error) {
    console.warn('个人资料保存失败', error)
  }
}

function loadProfile() {
  try {
    const raw = localStorage.getItem(PROFILE_STORAGE_KEY)

    if (!raw) return

    const data = JSON.parse(raw)
    if (!data || typeof data !== 'object' || Array.isArray(data)) return
    for (const key of EDITABLE_FIELDS) {
      // 判断 data 中对应的属性是否为字符串
        if(typeof data[key]==='string'){
      // 如果是，将属性赋值给 currentProfile
            currentProfile[key]=data[key]
        }
    }

  } catch (error) {
    console.warn('个人资料读取失败', error)
  }
}
