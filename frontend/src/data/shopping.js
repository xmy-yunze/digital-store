import { catalogProducts } from './catalog.js'

const product = (id) => catalogProducts.find((entry) => entry.id === id)

export const initialCart = [
  { ...product('novaphone-x1-pro'), description: '原色钛 · 512GB', quantity: 1 },
  { ...product('bladebook-pro-16'), description: '曜石黑 · 32GB + 1TB', quantity: 1 },
]

export const orders = [
  {
    id: 'DS-20261208-091',
    productId: 'chrono-watch-ultra',
    createdAt: '2026-12-08 14:22',
    detail: '顺丰专送（已抵达上海浦东转运中心）',
    variant: '星际钛灰',
    state: 'in-transit',
  },
  {
    id: 'DS-20261207-312',
    productId: 'novapad-pro-13',
    createdAt: '2026-12-07 09:40',
    detail: '张江智能云仓出库准备中',
    variant: '512GB',
    state: 'pending-shipment',
  },
  {
    id: 'DS-20261124-418',
    productId: 'aether-studio-anc',
    createdAt: '2026-11-24 20:15',
    detail: '已签收并激活 365 天延保',
    state: 'completed',
  },
  {
    id: 'DS-20261102-105',
    productId: 'keycraft-75',
    createdAt: '2026-11-02 10:08',
    detail: '已签收',
    variant: '极夜黑',
    state: 'completed',
  },
].map((order) => ({
  ...order,
  ...product(order.productId),
  id: '#' + order.id,
  title: [product(order.productId).title, order.variant].filter(Boolean).join(' · '),
  quantity: 1,
}))

export const recentOrders = orders
  .filter((order) => order.state !== 'pending-shipment')
  .map((order) => ({
    ...order,
    status: order.state === 'in-transit' ? '配送中' : '已完成',
    date: `下单时间：${order.createdAt} · ${order.state === 'in-transit' ? '顺丰专送' : '已签收'}`,
  }))

export const shoppingOverview = {
  shipping: `${orders.filter((order) => order.state === 'in-transit').length} 笔`,
  completed: `${orders.filter((order) => order.state === 'completed').length} 笔`,
  coupons: '2 张',
  saved: '4 件',
  deliveryStatus: '最新物流：已抵达上海浦东转运中心',
  deliveryEstimate: '预计今日 18:00 前送达',
}
