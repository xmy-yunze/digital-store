<script setup>
import { computed, ref, watch } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import ProductCard from '../../components/ProductCard.vue'
import { addToCart } from '../../composables/useCart.js'
import { brands, categories, listProducts } from '../../api/products.js'
import { useProductRequest } from '../../composables/useProductRequest.js'

const route = useRoute()
const router = useRouter()
const value = (key) => (typeof route.query[key] === 'string' ? route.query[key] : '')
const search = ref(value('q'))
const minPrice = ref(value('min'))
const maxPrice = ref(value('max'))
const rangeError = ref('')
const sorts = {
  default: '综合推荐',
  'price-asc': '价格从低到高',
  'price-desc': '价格从高到低',
  'stock-desc': '库存优先',
}
const brandOptions = [{ id: '', title: '全部' }, ...brands]
const pageSize = 6

watch(
  () => route.query.q,
  () => {
    search.value = value('q')
  },
)
watch(
  () => [route.query.min, route.query.max],
  () => {
    minPrice.value = value('min')
    maxPrice.value = value('max')
    rangeError.value = ''
  },
)

function updateQuery(changes) {
  const query = { ...route.query, q: search.value.trim(), page: undefined, ...changes }
  for (const key of Object.keys(query)) {
    if (query[key] === '' || query[key] === undefined) delete query[key]
  }
  return router.push({ query })
}

function resetFilters() {
  rangeError.value = ''
  search.value = minPrice.value = maxPrice.value = ''
  router.push({ query: {} })
}

function applyPrice() {
  if (minPrice.value !== '' && maxPrice.value !== '' && Number(minPrice.value) > Number(maxPrice.value)) {
    rangeError.value = '最低价不能高于最高价。'
    return
  }
  updateQuery({ min: String(minPrice.value), max: String(maxPrice.value) })
}

const query = computed(() => ({
  q: search.value.trim(),
  category: value('category'),
  brand: value('brand'),
  min: value('min'),
  max: value('max'),
  sort: value('sort'),
  page: value('page'),
  pageSize,
}))

const { data, pending, failed, retry } = useProductRequest(query, listProducts)
const categoryOptions = computed(() => [
  { id: '', title: data.value ? `全部分类 (${data.value.catalogTotal})` : '全部分类' },
  ...categories,
])
const visibleProducts = computed(() => data.value?.items ?? [])
const currentPage = computed(() => data.value?.page ?? 1)
const pages = computed(() => Math.max(1, Math.ceil((data.value?.total ?? 0) / pageSize)))
const optionStyle = (active) =>
  active
    ? 'border-primary/40 bg-primary-container text-on-primary-container'
    : 'border-outline-variant bg-surface-container-low text-on-surface-variant hover:border-primary'
</script>

<template>
  <section
    class="mb-8 flex flex-col justify-between gap-5 border-b border-outline-variant pb-6 lg:flex-row lg:items-center"
  >
    <div>
      <span class="font-label text-label-md uppercase text-primary">Product Catalog · /products/list</span>
      <h1 class="mt-1 font-headline text-headline-lg-mobile lg:text-headline-lg">全部数码商品</h1>
    </div>
    <div class="flex flex-col gap-3 sm:flex-row sm:items-center">
      <form
        role="search"
        class="flex items-center rounded-md border border-outline-variant bg-surface-container pl-3.5 focus-within:border-primary sm:w-72"
        @submit.prevent="updateQuery({ q: search.trim() })"
      >
        <span
          class="material-symbols-outlined shrink-0 text-[18px] text-on-surface-variant"
          aria-hidden="true"
          >search</span
        >
        <input
          v-model="search"
          type="search"
          aria-label="在列表中搜索商品"
          placeholder="输入商品名称、型号或规格..."
          class="w-full min-w-0 border-0 bg-transparent py-2.5 pl-2.5 text-body-md focus:ring-0"
        />
      </form>
      <label class="flex items-center gap-2 text-body-md text-on-surface-variant">
        排序：
        <select
          :value="Object.hasOwn(sorts, value('sort')) ? value('sort') : 'default'"
          class="store-input bg-surface-container pr-9"
          @change="updateQuery({ sort: $event.target.value })"
        >
          <option v-for="(label, id) in sorts" :key="id" :value="id">{{ label }}</option>
        </select>
      </label>
    </div>
  </section>

  <div class="grid items-start gap-8 lg:grid-cols-12">
    <aside
      class="flex flex-col gap-6 rounded-xl border border-outline-variant bg-surface-container p-6 lg:col-span-3"
    >
      <div class="flex items-center justify-between border-b border-outline-variant pb-3">
        <h2 class="font-headline text-title-md">筛选条件</h2>
        <button
          type="button"
          class="text-label-md text-primary hover:text-on-primary-container"
          @click="resetFilters"
        >
          重置全部
        </button>
      </div>
      <div class="flex flex-col gap-3">
        <h3 class="text-label-lg">商品分类</h3>
        <div class="flex flex-wrap gap-2 lg:flex-col">
          <button
            v-for="option in categoryOptions"
            :key="option.id"
            type="button"
            class="rounded-md border px-3 py-2 text-left text-body-md"
            :class="optionStyle(value('category') === option.id)"
            :aria-pressed="value('category') === option.id"
            @click="updateQuery({ category: option.id })"
          >
            {{ option.title }}
          </button>
        </div>
      </div>
      <div class="flex flex-col gap-3 border-t border-outline-variant pt-4">
        <h3 class="text-label-lg">合作品牌</h3>
        <div class="flex flex-wrap gap-2">
          <button
            v-for="option in brandOptions"
            :key="option.id"
            type="button"
            class="rounded-full border px-3 py-1.5 text-label-md"
            :class="optionStyle(value('brand') === option.id)"
            :aria-pressed="value('brand') === option.id"
            @click="updateQuery({ brand: option.id })"
          >
            {{ option.title }}
          </button>
        </div>
      </div>
      <form class="flex flex-col gap-3 border-t border-outline-variant pt-4" @submit.prevent="applyPrice">
        <h3 class="text-label-lg">价格区间 (¥)</h3>
        <div class="grid grid-cols-2 gap-2">
          <input
            v-model="minPrice"
            type="number"
            min="0"
            aria-label="最低价格"
            placeholder="最低价"
            class="store-input px-3 py-2"
          />
          <input
            v-model="maxPrice"
            type="number"
            min="0"
            aria-label="最高价格"
            placeholder="最高价"
            class="store-input px-3 py-2"
          />
        </div>
        <p v-if="rangeError" role="alert" class="text-label-md text-error">{{ rangeError }}</p>
        <button type="submit" class="store-button">应用价格筛选</button>
      </form>
    </aside>

    <section aria-label="商品结果" class="flex min-w-0 flex-col gap-6 lg:col-span-9">
      <p v-if="data" class="text-body-md text-on-surface-variant" aria-live="polite">
        共找到 <strong class="font-mono text-on-surface">{{ data.total }}</strong> 款在售商品
      </p>
      <p v-if="pending" role="status" class="text-on-surface-variant">正在加载商品…</p>
      <div v-else-if="failed" role="alert" class="flex items-center gap-4">
        <span>商品列表加载失败。</span>
        <button type="button" class="store-button" @click="retry">重试</button>
      </div>
      <div v-else-if="visibleProducts.length" class="grid grid-cols-1 gap-6 md:grid-cols-2 xl:grid-cols-3">
        <ProductCard
          v-for="product in visibleProducts"
          :key="product.id"
          :product="product"
          compact
          show-cart
          @add-to-cart="addToCart"
        />
      </div>
      <div
        v-else
        class="flex flex-col items-center gap-4 rounded-xl border border-outline-variant bg-surface-container p-12 text-center"
      >
        <span class="material-symbols-outlined text-4xl text-primary" aria-hidden="true">search_off</span>
        <h2 class="font-headline text-title-lg">未找到符合条件的数码商品</h2>
        <button type="button" class="store-button-primary" @click="resetFilters">重置筛选条件</button>
      </div>
      <nav
        v-if="visibleProducts.length"
        aria-label="分页导航"
        class="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-6"
      >
        <span class="text-body-md text-on-surface-variant">第 {{ currentPage }} 页 / 共 {{ pages }} 页</span>
        <div class="flex items-center gap-2">
          <button
            type="button"
            class="store-button size-9 p-0"
            aria-label="上一页"
            :disabled="currentPage === 1"
            @click="updateQuery({ page: currentPage - 1 })"
          >
            <span class="material-symbols-outlined" aria-hidden="true">chevron_left</span>
          </button>
          <button
            v-for="page in pages"
            :key="page"
            type="button"
            class="store-button size-9 p-0 font-mono"
            :class="{ 'bg-primary text-on-primary hover:text-on-primary': currentPage === page }"
            :aria-current="currentPage === page ? 'page' : undefined"
            @click="updateQuery({ page })"
          >
            {{ page }}
          </button>
          <button
            type="button"
            class="store-button size-9 p-0"
            aria-label="下一页"
            :disabled="currentPage === pages"
            @click="updateQuery({ page: currentPage + 1 })"
          >
            <span class="material-symbols-outlined" aria-hidden="true">chevron_right</span>
          </button>
        </div>
      </nav>
    </section>
  </div>
</template>
