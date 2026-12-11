<script setup>
import CategoryCard from '../components/CategoryCard.vue'
import ProductCard from '../components/ProductCard.vue'
import { categories, featuredProduct, featuredProducts, formatPrice } from '../data/catalog.js'
</script>

<template>
  <main class="flex-1" id="top">
    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 pt-10 pb-8">
      <div
        class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant"
      >
        <div class="flex flex-col gap-3">
          <span class="font-label text-label-md text-primary uppercase">PRODUCT CENTER · /PRODUCTS</span>
          <h1 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">商品中心</h1>
          <p class="font-body text-body-lg text-on-surface-variant max-w-2xl text-balance">
            按品类、合作品牌或热门榜单快速探索全站 135+ 款前沿硬件装备，直达完整商品目录与单品详情。
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <RouterLink
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body font-medium shadow-[0_0_24px_rgba(34,211,238,0.25)] hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
            to="/products/list"
          >
            <span aria-hidden="true" class="material-symbols-outlined text-[18px]">grid_view</span>
            <span class="text-label-lg font-body">进入全部商品列表</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-8">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span class="font-label text-label-md text-primary uppercase">CATEGORY DIRECTORY</span>
          <h2 class="font-headline text-headline-md text-on-surface mt-1">商品分类展示</h2>
        </div>
        <span class="font-body text-body-md text-on-surface-variant">点击任意分类进入对应商品列表筛选</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
        <CategoryCard
          :category="category"
          :key="category.id"
          detailed
          v-for="category in categories"
        ></CategoryCard>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-10">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span class="font-label text-label-md text-secondary uppercase">BRAND ZONE</span>
          <h2 class="font-headline text-headline-md text-on-surface mt-1">官方品牌专区</h2>
        </div>
        <span class="font-body text-body-md text-on-surface-variant">官方授权旗舰店直供，同步全球新品</span>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5 items-stretch">
        <RouterLink
          :to="{ path: '/products/list', query: { brand: 'novatech' } }"
          class="group h-full flex flex-col justify-between p-6 rounded-lg bg-surface-container border border-outline-variant hover:border-primary transition-colors duration-card-hover"
        >
          <div class="flex items-center justify-between mb-4">
            <span
              class="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md uppercase"
              >NOVATECH</span
            >
            <span
              aria-hidden="true"
              class="material-symbols-outlined text-on-surface-variant group-hover:text-primary"
              >chevron_right</span
            >
          </div>
          <div>
            <h3 class="font-title text-title-lg text-on-surface">诺瓦科技旗舰馆</h3>
            <p class="font-body text-body-md text-on-surface-variant mt-1.5 text-balance">
              旗舰智能手机与移动影像生态核心品牌，28 款认证新品。
            </p>
          </div>
        </RouterLink>
        <RouterLink
          :to="{ path: '/products/list', query: { brand: 'bladelab' } }"
          class="group h-full flex flex-col justify-between p-6 rounded-lg bg-surface-container border border-outline-variant hover:border-primary transition-colors duration-card-hover"
        >
          <div class="flex items-center justify-between mb-4">
            <span
              class="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md uppercase"
              >BLADELAB</span
            >
            <span
              aria-hidden="true"
              class="material-symbols-outlined text-on-surface-variant group-hover:text-primary"
              >chevron_right</span
            >
          </div>
          <div>
            <h3 class="font-title text-title-lg text-on-surface">锋刃计算实验室</h3>
            <p class="font-body text-body-md text-on-surface-variant mt-1.5 text-balance">
              轻薄高性能笔记本与 OLED 创作平板，专为开发者打造。
            </p>
          </div>
        </RouterLink>
        <RouterLink
          :to="{ path: '/products/list', query: { brand: 'aether-audio' } }"
          class="group h-full flex flex-col justify-between p-6 rounded-lg bg-surface-container border border-outline-variant hover:border-primary transition-colors duration-card-hover"
        >
          <div class="flex items-center justify-between mb-4">
            <span
              class="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md uppercase"
              >AETHER AUDIO</span
            >
            <span
              aria-hidden="true"
              class="material-symbols-outlined text-on-surface-variant group-hover:text-primary"
              >chevron_right</span
            >
          </div>
          <div>
            <h3 class="font-title text-title-lg text-on-surface">乙太声学工坊</h3>
            <p class="font-body text-body-md text-on-surface-variant mt-1.5 text-balance">
              高解析度主动降噪耳机与桌面空间音频系统代表品牌。
            </p>
          </div>
        </RouterLink>
        <RouterLink
          :to="{ path: '/products/list', query: { brand: 'keycraft' } }"
          class="group h-full flex flex-col justify-between p-6 rounded-lg bg-surface-container border border-outline-variant hover:border-primary transition-colors duration-card-hover"
        >
          <div class="flex items-center justify-between mb-4">
            <span
              class="px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container font-label text-label-md uppercase"
              >KEYCRAFT</span
            >
            <span
              aria-hidden="true"
              class="material-symbols-outlined text-on-surface-variant group-hover:text-primary"
              >chevron_right</span
            >
          </div>
          <div>
            <h3 class="font-title text-title-lg text-on-surface">键造桌面外设</h3>
            <p class="font-body text-body-md text-on-surface-variant mt-1.5 text-balance">
              CNC 客制化机械键盘、高精度鼠标与桌面供电解决方案。
            </p>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-10">
      <div
        class="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden bg-surface-container border border-outline-variant"
      >
        <div class="lg:col-span-6 relative min-h-[320px] lg:min-h-[400px] bg-surface-container-low">
          <img
            :alt="featuredProduct.alt"
            :src="featuredProduct.image"
            class="w-full h-full object-cover"
            v-if="featuredProduct.image"
          />
        </div>
        <div class="lg:col-span-6 p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div class="flex flex-col gap-3">
            <div class="flex items-center gap-3">
              <span
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-primary-container/90 text-on-primary-container border border-primary/30"
                role="status"
              >
                <span class="font-label text-label-md uppercase">FEATURED DETAIL</span>
              </span>
              <span class="font-label text-label-md text-on-surface-variant uppercase">精选单品直达</span>
            </div>
            <h2 class="font-headline text-headline-md text-on-surface">{{ featuredProduct.title }}</h2>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              {{ featuredProduct.description }}
            </p>
            <div class="grid grid-cols-3 gap-3 pt-3">
              <div
                v-for="spec in featuredProduct.specs"
                :key="spec.label"
                class="p-3 rounded-md bg-surface-container-low border border-outline-variant"
              >
                <span class="font-label text-label-md text-on-surface-variant block">{{ spec.label }}</span>
                <span class="font-headline text-title-md text-on-surface mt-1 block">{{ spec.value }}</span>
              </div>
            </div>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-outline-variant">
            <div>
              <span class="font-label text-label-md text-on-surface-variant block">精选起售价</span>
              <span class="font-mono text-mono-price text-primary tabular-nums">{{
                formatPrice(featuredProduct.price)
              }}</span>
            </div>
            <RouterLink
              :to="{ path: '/products/detail', query: { id: featuredProduct.id } }"
              class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body font-medium shadow-[0_0_24px_rgba(34,211,238,0.25)] hover:bg-on-primary-container transition-colors duration-state-change"
            >
              <span class="text-label-lg font-body">查看精选商品详情</span>
              <span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-10" id="hot-recommendations">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span class="font-label text-label-md text-primary uppercase">HOT RECOMMENDATIONS</span>
          <h2 class="font-headline text-headline-md text-on-surface mt-1">热门商品推荐</h2>
        </div>
        <RouterLink
          class="inline-flex items-center gap-1.5 text-label-lg text-primary hover:text-on-primary-container transition-colors"
          to="/products/list"
        >
          <span class="font-body text-label-lg">查看完整商品列表 (135)</span>
          <span aria-hidden="true" class="material-symbols-outlined text-[18px]">chevron_right</span>
        </RouterLink>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <ProductCard :key="product.id" :product="product" v-for="product in featuredProducts"></ProductCard>
      </div>

      <div
        class="mt-8 p-6 lg:p-8 rounded-lg bg-surface-container border border-outline-variant flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4"
      >
        <div>
          <h3 class="font-title text-title-lg text-on-surface">需要按价格区间、芯片规格或库存筛选？</h3>
          <p class="font-body text-body-md text-on-surface-variant mt-1">
            前往完整商品列表，支持多维度参数对比与实时库存查询。
          </p>
        </div>
        <RouterLink
          class="inline-flex items-center justify-center gap-2 px-5 py-2.5 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors shrink-0"
          to="/products/list"
        >
          <span class="font-body text-label-lg">打开商品列表页</span>
          <span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
        </RouterLink>
      </div>
    </section>
  </main>
</template>
