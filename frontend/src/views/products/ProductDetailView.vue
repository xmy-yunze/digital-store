<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import { defaultProductId, getProductDetail } from '../../api/products.js'
import { useProductRequest } from '../../composables/useProductRequest.js'
import Breadcrumb from '../../components/Breadcrumb.vue'
import ProductCard from '../../components/ProductCard.vue'
import QuantityControl from '../../components/QuantityControl.vue'
import StoreImage from '../../components/StoreImage.vue'
import { addToCart } from '../../composables/useCart.js'
import { formatPrice, heroVisual, homeLaunch, phoneDetail } from '../../data/catalog.js'

const route = useRoute()
const router = useRouter()
const id = computed(() => route.query.id ?? defaultProductId)
const { data, pending, failed, retry } = useProductRequest(id, getProductDetail)
const product = computed(() => data.value?.product)
const category = computed(() => data.value?.category)
const breadcrumbs = computed(() => [
  { label: '首页', to: '/' },
  { label: '商品中心', to: '/products' },
  ...(category.value
    ? [
        {
          label: category.value.title,
          to: { path: '/products/list', query: { category: category.value.id } },
        },
      ]
    : []),
  { label: product.value?.title ?? '商品详情' },
])
const isPhone = computed(() => id.value === 'novaphone-x1-pro')
const quantity = ref(1)
const color = ref(phoneDetail.colors[0])
const storage = ref(phoneDetail.storage[1])
const activeImage = ref(0)
const added = ref(false)

watch(id, () => {
  quantity.value = 1
  color.value = phoneDetail.colors[0]
  storage.value = phoneDetail.storage[1]
  activeImage.value = 0
  added.value = false
})

const gallery = computed(() =>
  isPhone.value
    ? [
        { image: product.value.image, alt: '钛金属正面视角' },
        { ...heroVisual, alt: '生态联动视角' },
        { ...homeLaunch, alt: '配件协同视角' },
      ]
    : [product.value],
)
const price = computed(() => (isPhone.value ? storage.value.price : product.value.price))
const related = computed(() => data.value?.related ?? [])

function addSelection() {
  addToCart(product.value, {
    quantity: quantity.value,
    variant: isPhone.value ? `${color.value} · ${storage.value.title}` : undefined,
    price: price.value,
  })
  added.value = true
}

function buySelection() {
  addSelection()
  router.push('/shopping/cart')
}

const selectionClass = (selected) =>
  selected
    ? 'border-primary/50 bg-primary-container text-on-primary-container'
    : 'border-outline-variant bg-surface-container text-on-surface-variant hover:border-primary'
</script>

<template>
  <Breadcrumb :items="breadcrumbs" />
  <p v-if="pending" role="status" class="text-on-surface-variant">正在加载商品详情…</p>
  <section v-else-if="failed" role="alert" class="flex items-center gap-4">
    <span>商品详情加载失败。</span>
    <button type="button" class="store-button" @click="retry">重试</button>
  </section>
  <template v-else-if="product">
    <section class="grid gap-10 border-b border-outline-variant pb-14 lg:grid-cols-2">
      <div class="flex min-w-0 flex-col gap-4">
        <div
          class="relative aspect-[4/3] overflow-hidden rounded-xl border border-outline-variant bg-surface-container"
        >
          <StoreImage
            :src="gallery[activeImage].image"
            :alt="gallery[activeImage].alt"
            class="size-full object-cover"
          />
          <span
            v-if="isPhone"
            class="absolute left-4 top-4 rounded-full border border-primary/40 bg-primary-container/90 px-3 py-1 font-label text-label-md text-on-primary-container"
            >FLAGSHIP 2026</span
          >
        </div>
        <div v-if="gallery.length > 1" class="grid grid-cols-3 gap-3">
          <button
            v-for="(photo, index) in gallery"
            :key="photo.alt"
            type="button"
            :aria-label="photo.alt"
            :aria-pressed="activeImage === index"
            class="aspect-[4/3] overflow-hidden rounded-md bg-surface-container"
            :class="
              activeImage === index
                ? 'border-2 border-primary'
                : 'border border-outline-variant hover:border-primary'
            "
            @click="activeImage = index"
          >
            <StoreImage :src="photo.image" :alt="photo.alt" class="size-full object-cover" />
          </button>
        </div>
      </div>

      <div class="flex min-w-0 flex-col justify-between gap-6">
        <div class="flex flex-col gap-5">
          <div class="flex flex-wrap items-center justify-between gap-3 text-label-md">
            <span class="font-label text-primary"
              >{{ product.label }} {{ isPhone ? '诺瓦科技 · ' : '· ' }}官方直供</span
            >
            <span
              v-if="product.stock !== null"
              class="inline-flex items-center gap-1.5 text-on-primary-container"
              ><span class="material-symbols-outlined text-[16px]" aria-hidden="true">check_circle</span
              >现货库存 {{ product.stock }} 件 · 当日发货</span
            >
          </div>
          <h1 class="font-headline text-headline-lg-mobile lg:text-headline-lg">{{ product.title }}</h1>
          <p class="text-pretty text-body-lg text-on-surface-variant">
            {{ isPhone ? phoneDetail.description : product.description }}
          </p>
          <div
            class="flex flex-wrap items-baseline justify-between gap-4 rounded-lg border border-outline-variant bg-surface-container p-5"
          >
            <div>
              <span class="block font-label text-label-md text-on-surface-variant">官方零售价</span>
              <strong class="mt-1 block font-mono text-headline-lg text-primary">{{
                formatPrice(price)
              }}</strong>
            </div>
            <span v-if="isPhone" class="text-label-md text-on-surface-variant"
              >支持 12 期免息分期 · 顺丰包邮</span
            >
          </div>
          <div v-if="isPhone" class="flex flex-col gap-2.5">
            <span class="text-label-lg"
              >选择机身配色：<strong class="font-normal text-primary">{{ color }}</strong></span
            >
            <div class="flex flex-wrap gap-3">
              <button
                v-for="option in phoneDetail.colors"
                :key="option"
                type="button"
                class="rounded-md border px-4 py-2 text-body-md"
                :class="selectionClass(color === option)"
                :aria-pressed="color === option"
                @click="color = option"
              >
                {{ option }}
              </button>
            </div>
          </div>
          <div v-if="isPhone" class="flex flex-col gap-2.5">
            <span class="text-label-lg">选择存储容量</span>
            <div class="grid grid-cols-3 gap-3">
              <button
                v-for="option in phoneDetail.storage"
                :key="option.title"
                type="button"
                class="rounded-md border py-2.5 font-mono text-body-md"
                :class="selectionClass(storage.title === option.title)"
                :aria-pressed="storage.title === option.title"
                @click="storage = option"
              >
                {{ option.title }}
              </button>
            </div>
          </div>
          <div class="flex items-center justify-between pt-2">
            <span class="text-label-lg">购买数量</span>
            <QuantityControl :quantity="quantity" @change="quantity = Math.max(1, quantity + $event)" />
          </div>
        </div>
        <div class="grid gap-4 pt-4 sm:grid-cols-2">
          <button
            type="button"
            class="store-button rounded-full border-primary/50 py-3.5"
            @click="addSelection"
          >
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">add_shopping_cart</span
            >加入购物车
          </button>
          <button type="button" class="store-button-primary" @click="buySelection">
            立即购买<span class="material-symbols-outlined text-[18px]" aria-hidden="true">bolt</span>
          </button>
        </div>
        <p v-if="added" role="status" class="text-body-md text-primary">
          已加入购物车。<RouterLink to="/shopping/cart" class="underline">查看购物车</RouterLink>
        </p>
      </div>
    </section>

    <section class="grid gap-8 border-b border-outline-variant py-12 lg:grid-cols-12">
      <div class="lg:col-span-5">
        <span class="font-label text-label-md text-primary">ENGINEERING OVERVIEW</span>
        <h2 class="mt-2 font-headline text-headline-md">硬件亮点与工艺介绍</h2>
        <p class="mt-4 text-body-md text-on-surface-variant">
          {{ isPhone ? phoneDetail.overview : product.description }}
        </p>
      </div>
      <div
        class="overflow-hidden rounded-xl border border-outline-variant bg-surface-container lg:col-span-7"
      >
        <h3 class="bg-surface-container-low px-6 py-4 font-headline text-title-md">详细规格参数</h3>
        <dl>
          <div
            v-for="spec in isPhone
              ? phoneDetail.specs
              : [
                  { label: '商品分类', value: category.title },
                  { label: '合作品牌', value: product.label },
                ]"
            :key="spec.label"
            class="grid grid-cols-[minmax(0,1fr)_minmax(0,2fr)] gap-3 border-t border-outline-variant px-4 py-4 text-body-md sm:px-6"
          >
            <dt class="text-on-surface-variant">{{ spec.label }}</dt>
            <dd>{{ spec.value }}</dd>
          </div>
        </dl>
      </div>
    </section>

    <section class="py-12">
      <div class="mb-6 flex flex-wrap items-end justify-between gap-4">
        <div>
          <span class="font-label text-label-md text-primary">RELATED HARDWARE</span>
          <h2 class="mt-1 font-headline text-headline-md">相关生态商品推荐</h2>
        </div>
        <RouterLink to="/products/list" class="text-label-lg text-primary hover:text-on-primary-container"
          >返回商品列表 <span aria-hidden="true">›</span></RouterLink
        >
      </div>
      <div class="grid gap-6 md:grid-cols-3">
        <ProductCard v-for="item in related" :key="item.id" :product="{ ...item, badge: null }" />
      </div>
    </section>
  </template>
  <section v-else class="rounded-xl border border-outline-variant bg-surface-container p-8">
    <h1 class="font-headline text-headline-md">未找到该商品</h1>
    <RouterLink to="/products/list" class="mt-4 inline-block text-primary">返回商品列表</RouterLink>
  </section>
</template>
