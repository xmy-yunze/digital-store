<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import StoreImage from '../../components/StoreImage.vue'
import { showPreview } from '../../composables/usePreview.js'
import { formatPrice } from '../../data/catalog.js'
import { orders } from '../../data/shopping.js'

const route = useRoute()
const router = useRouter()
const search = ref('')
const states = [
  { id: '', label: '全部订单' },
  { id: 'pending-payment', label: '待付款' },
  { id: 'pending-shipment', label: '待发货' },
  { id: 'in-transit', label: '待收货' },
  { id: 'completed', label: '已完成' },
]
const styleByState = {
  'in-transit': { label: '待收货 · 配送中', color: 'bg-primary-container text-on-primary-container' },
  'pending-shipment': {
    label: '待发货 · 打包中',
    color: 'bg-secondary-container text-on-secondary-container',
  },
  completed: { label: '已完成', color: 'bg-surface-container-high text-on-surface-variant' },
}
const tabs = computed(() =>
  route.query.status === 'after-sales' ? [...states, { id: 'after-sales', label: '售后 / 退换' }] : states,
)
const activeState = computed(() =>
  tabs.value.some((tab) => tab.id === route.query.status) ? route.query.status : '',
)
const stateCount = (state) => (state ? orders.filter((order) => order.state === state).length : orders.length)

watch(
  () => route.query.id,
  (id) => {
    search.value = typeof id === 'string' ? id : ''
  },
  { immediate: true },
)

const visibleOrders = computed(() => {
  const query = search.value.trim().toLowerCase()
  return orders.filter(
    (order) =>
      (!activeState.value || order.state === activeState.value) &&
      (!query || `${order.id} ${order.title}`.toLowerCase().includes(query)),
  )
})

function selectTab(status) {
  router.replace({ query: { ...route.query, status: status || undefined } })
}

function resetOrders() {
  search.value = ''
  router.replace({ query: {} })
}
</script>

<template>
  <section
    class="mb-6 flex flex-col justify-between gap-5 border-b border-outline-variant pb-6 sm:flex-row sm:items-end"
  >
    <div>
      <span class="font-label text-label-md uppercase text-primary">Order Center · /shopping/orders</span>
      <h1 class="mt-1 font-headline text-headline-lg-mobile lg:text-headline-lg">我的订单中心</h1>
    </div>
    <label
      class="flex items-center rounded-md border border-outline-variant bg-surface-container pl-3.5 focus-within:border-primary sm:w-80"
    >
      <span class="material-symbols-outlined shrink-0 text-[18px] text-on-surface-variant" aria-hidden="true"
        >search</span
      >
      <input
        v-model="search"
        type="search"
        aria-label="搜索订单编号或商品名称"
        placeholder="输入订单编号或商品名称..."
        class="w-full min-w-0 border-0 bg-transparent py-2.5 pl-2.5 text-body-md focus:ring-0"
      />
    </label>
  </section>

  <nav aria-label="订单状态" class="mb-8 flex flex-wrap gap-2.5">
    <button
      v-for="tab in tabs"
      :key="tab.id"
      type="button"
      class="rounded-full border px-4 py-2 text-label-lg"
      :class="
        activeState === tab.id
          ? 'border-primary/40 bg-primary-container text-on-primary-container'
          : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary'
      "
      :aria-pressed="activeState === tab.id"
      @click="selectTab(tab.id)"
    >
      {{ tab.label }} ({{ stateCount(tab.id) }})
    </button>
  </nav>

  <section v-if="visibleOrders.length" aria-label="订单列表" class="flex flex-col gap-5 pb-8">
    <article
      v-for="order in visibleOrders"
      :key="order.id"
      class="overflow-hidden rounded-xl border border-outline-variant bg-surface-container"
    >
      <header
        class="flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant bg-surface-container-low px-6 py-4 text-body-md"
      >
        <div class="flex flex-wrap items-center gap-x-4 gap-y-1">
          <span
            >订单号：<span class="font-mono">{{ order.id }}</span></span
          >
          <span class="text-on-surface-variant">创建时间：{{ order.createdAt }}</span>
        </div>
        <span class="rounded-full px-3 py-1 text-label-md" :class="styleByState[order.state].color">{{
          styleByState[order.state].label
        }}</span>
      </header>
      <div class="flex flex-col justify-between gap-5 p-6 md:flex-row md:items-center">
        <div class="flex min-w-0 items-center gap-4">
          <StoreImage
            :src="order.image"
            :alt="order.alt"
            class="size-16 shrink-0 overflow-hidden rounded-md object-cover sm:size-20"
          />
          <div>
            <h2 class="font-title text-title-md">
              <RouterLink
                :to="{ path: '/products/detail', query: { id: order.productId } }"
                class="hover:text-primary"
                >{{ order.title }}</RouterLink
              >
            </h2>
            <p class="mt-1 text-body-md text-on-surface-variant">
              数量：{{ order.quantity }} 件 · {{ order.detail }}
            </p>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3 md:justify-end">
          <div class="mr-2 md:text-right">
            <span class="block text-label-md text-on-surface-variant">实付总额</span
            ><strong class="font-mono text-mono-price">{{ formatPrice(order.price) }}</strong>
          </div>
          <template v-if="order.state === 'in-transit'">
            <button type="button" class="store-button" @click="showPreview('物流详情')">查看物流</button>
            <button
              type="button"
              class="store-button-primary rounded-md px-4 py-2 shadow-none"
              @click="showPreview('确认收货')"
            >
              确认收货
            </button>
          </template>
          <button
            v-else-if="order.state === 'pending-shipment'"
            type="button"
            class="store-button"
            @click="showPreview('提醒发货')"
          >
            提醒发货
          </button>
          <RouterLink
            v-else
            :to="{ path: '/products/detail', query: { id: order.productId } }"
            class="store-button"
            >再次购买</RouterLink
          >
        </div>
      </div>
    </article>
  </section>

  <section
    v-else
    class="flex flex-col items-center gap-4 rounded-xl border border-outline-variant bg-surface-container p-10 text-center sm:p-14"
  >
    <span class="material-symbols-outlined text-4xl text-primary" aria-hidden="true">receipt_long</span>
    <h2 class="font-headline text-headline-md">当前条件下暂无订单</h2>
    <button type="button" class="store-button-primary" @click="resetOrders">查看全部订单</button>
  </section>
</template>
