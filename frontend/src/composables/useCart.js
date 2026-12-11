import { computed, readonly, ref ,watch} from 'vue'
import { initialCart } from '../data/shopping.js'

const CART_STORAGE_KEY = 'digital-store-cart'
const items=ref(loadCart())
watch(items,(newValue)=>{
    const jsonStr=JSON.stringify(newValue)
    localStorage.setItem(CART_STORAGE_KEY,jsonStr)
},{deep:true})
const selected = computed(() => items.value.filter((item) => item.selected))

export const selectedItems = readonly(selected)
export const cartItems = readonly(items)
export const cartCount = computed(() => items.value.reduce((total, item) => total + item.quantity, 0))
export const cartTotal = computed(() =>
  items.value.reduce((total, item) => total + item.price * item.quantity, 0),
)
export const selectedCount = computed(() => selected.value.reduce((total, item) => total + item.quantity, 0))
export const selectedTotal = computed(() =>
  selected.value.reduce((total, item) => total + item.price * item.quantity, 0),
)
export const allSelected = computed(
  () => items.value.length > 0 && items.value.every((item) => item.selected),
)
export const someSelected = computed(() => selected.value.length > 0 && !allSelected.value)

export function addToCart(product, { quantity = 1, variant, price = product.price } = {}) {
  const original = initialCart.find((item) => item.id === product.id)
  const description = variant ?? original?.description ?? product.description
  const key = description === original?.description || !variant ? product.id : `${product.id}:${variant}`
  const existing = items.value.find((item) => item.key === key)

  if (existing) {
    existing.quantity += quantity
    existing.selected = true
  } else {
    items.value.push({ ...product, key, description, price, quantity, selected: true })
  }
}

export function changeQuantity(key, change) {
  const item = items.value.find((entry) => entry.key === key)
  if (item) item.quantity = Math.max(1, item.quantity + change)
}

export function selectItem(key, checked) {
  const item = items.value.find((entry) => entry.key === key)
  if (item) item.selected = checked
}

export function selectAllItems(checked) {
  items.value.forEach((item) => {
    item.selected = checked
  })
}

export function removeItem(key) {
  items.value = items.value.filter((item) => item.key !== key)
}
export function clearCart() {
    // 请自行实现
    items.value=[]
}

function loadCart() {
  try {
    const raw = localStorage.getItem(CART_STORAGE_KEY)

    if (raw) {
      // 1. 使用 JSON.parse() 解析数据
      const cartData=JSON.parse(raw)
      // 2. 使用 Array.isArray() 判断是否为数组
        if(Array.isArray(cartData)){
      // 3. 如果是数组，返回该数组
            return cartData
        }
    }
  } catch (error) {
    console.warn('购物车数据读取失败', error)
  }
  // 4. 返回完整的初始购物车数据
  return initialCart.map(item => ({
    ...item,
    key: item.id,
    selected: true
  }))
}

export function removeSelectedItems() {
  items.value = items.value.filter((item) => !item.selected)
}
