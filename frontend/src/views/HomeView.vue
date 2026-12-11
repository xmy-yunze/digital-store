<script setup>
import StoreImage from '../components/StoreImage.vue'
import CategoryCard from '../components/CategoryCard.vue'
import ProductCard from '../components/ProductCard.vue'
import { addToCart } from '../composables/useCart.js'
import { categories, formatPrice, heroVisual, homeLaunch, homeProducts } from '../data/catalog.js'
</script>

<template>
  <main class="flex-1" id="top">
    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 pt-8 pb-12">
      <div
        class="relative rounded-xl overflow-hidden bg-surface-container border border-outline-variant min-h-[480px] lg:min-h-[540px] flex items-center"
      >
        <StoreImage
          :src="heroVisual.image"
          :alt="heroVisual.alt"
          class="absolute inset-0 w-full h-full object-cover object-center"
        />

        <div class="absolute inset-0 bg-gradient-to-r from-surface via-surface/85 to-surface/20"></div>

        <div
          class="relative z-10 w-full max-w-2xl px-8 py-12 lg:px-14 lg:py-16 flex flex-col items-start gap-6"
        >
          <span
            class="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-primary-container/90 text-on-primary-container border border-primary/40 backdrop-blur-sm"
            role="status"
          >
            <span aria-hidden="true" class="material-symbols-outlined text-[16px]">auto_awesome</span>
            <span class="font-label text-label-md uppercase">2026 FLAGSHIP COLLECTION</span>
          </span>
          <div class="flex flex-col gap-4">
            <h1 class="font-display text-display-lg-mobile lg:text-display-lg text-on-surface text-balance">
              重塑未来数字体验
            </h1>

            <p class="font-body text-body-lg text-on-surface-variant max-w-prose text-pretty">
              汇聚全球前沿智能手机、高性能移动工作站与高保真声学设备。以精密工业设计，点亮你的下一代个人数字生态。
            </p>
          </div>
          <div class="flex flex-wrap items-center gap-4 pt-2">
            <RouterLink
              class="inline-flex items-center justify-center gap-2 px-7 py-3.5 rounded-full bg-primary text-on-primary font-body font-medium shadow-[0_0_28px_rgba(34,211,238,0.28)] hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
              to="#hot-products"
            >
              <span class="text-label-lg font-body">立即探索</span>
              <span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
            </RouterLink>
            <RouterLink
              class="inline-flex items-center justify-center gap-2 px-6 py-3.5 rounded-full bg-surface-container/80 backdrop-blur-md text-on-surface border border-outline-variant hover:border-secondary hover:text-on-secondary-container transition-colors duration-state-change ease-state-change"
              to="#new-arrivals"
            >
              <span class="text-label-lg font-body">查看新品发布</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-10" id="categories">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span class="font-label text-label-md text-primary uppercase">PRODUCT CATEGORIES</span>
          <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-1">
            探索全品类装备
          </h2>
        </div>
        <p class="font-body text-body-md text-on-surface-variant">五大核心硬件矩阵，覆盖工作与娱乐全场景</p>
      </div>
      <div class="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-5 gap-4 items-stretch">
        <CategoryCard :category="category" :key="category.id" v-for="category in categories"></CategoryCard>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-12" id="hot-products">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span class="font-label text-label-md text-primary uppercase">HOT PRODUCTS</span>
          <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-1">
            热门人气商品
          </h2>
        </div>
        <RouterLink
          class="inline-flex items-center gap-1.5 text-label-lg text-primary hover:text-on-primary-container transition-colors duration-state-change"
          to="/products/list"
        >
          <span class="font-body text-label-lg">全部热门单品</span>
          <span aria-hidden="true" class="material-symbols-outlined text-[18px]">chevron_right</span>
        </RouterLink>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 items-stretch">
        <ProductCard
          :key="product.id"
          :product="product"
          @add-to-cart="addToCart"
          show-cart
          v-for="product in homeProducts"
        ></ProductCard>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-12" id="new-arrivals">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
        <div>
          <span class="font-label text-label-md text-secondary uppercase">NEW ARRIVALS</span>
          <h2 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface mt-1">
            新品重磅首发
          </h2>
        </div>
        <p class="font-body text-body-md text-on-surface-variant">前沿光学与空间音频技术的突破之作</p>
      </div>
      <div
        class="grid grid-cols-1 lg:grid-cols-12 rounded-xl overflow-hidden bg-surface-container border border-outline-variant"
      >
        <div class="lg:col-span-7 relative min-h-[320px] lg:min-h-[440px] bg-surface-container-low">
          <StoreImage
            :src="homeLaunch.image"
            :alt="homeLaunch.alt"
            class="absolute inset-0 w-full h-full object-cover"
          />
        </div>

        <div class="lg:col-span-5 p-8 lg:p-10 flex flex-col justify-between gap-6">
          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-3">
              <span
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container border border-secondary/40"
                role="status"
              >
                <span class="font-label text-label-md uppercase">NEW ARRIVAL</span>
              </span>
              <span class="font-label text-label-md text-primary uppercase">现货首发</span>
            </div>
            <h3 class="font-headline text-headline-md text-on-surface text-balance">
              {{ homeLaunch.title }}
            </h3>
            <p class="font-body text-body-md text-on-surface-variant text-pretty">
              {{ homeLaunch.description }}
            </p>

            <ul class="flex flex-col gap-3 pt-2">
              <li
                v-for="highlight in homeLaunch.highlights"
                :key="highlight.icon"
                class="flex items-start gap-3"
              >
                <span
                  aria-hidden="true"
                  class="material-symbols-outlined text-primary text-[20px] mt-0.5 shrink-0"
                  >{{ highlight.icon }}</span
                >
                <div>
                  <p class="font-body text-title-md text-on-surface">{{ highlight.title }}</p>
                  <p class="font-body text-body-md text-on-surface-variant">{{ highlight.description }}</p>
                </div>
              </li>
            </ul>
          </div>
          <div class="flex flex-wrap items-center justify-between gap-4 pt-5 border-t border-outline-variant">
            <div class="flex flex-col">
              <span class="font-label text-label-md text-on-surface-variant uppercase">首发尊享价</span>
              <span class="font-mono text-mono-price text-primary tabular-nums">{{
                formatPrice(homeLaunch.price)
              }}</span>
            </div>

            <RouterLink
              :to="{ path: '/products/detail', query: { id: homeLaunch.id } }"
              class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body font-medium shadow-[0_0_24px_rgba(34,211,238,0.25)] hover:bg-on-primary-container focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-primary transition-colors duration-state-change ease-state-change"
            >
              <span class="text-label-lg font-body">立即探索新品</span>
            </RouterLink>
          </div>
        </div>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-12" id="service-guarantees">
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <article
          class="h-full flex flex-col gap-4 p-6 rounded-lg bg-surface-container border border-outline-variant"
        >
          <header class="flex items-center gap-3.5">
            <div
              class="w-11 h-11 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0"
            >
              <span aria-hidden="true" class="material-symbols-outlined text-[22px]">verified_user</span>
            </div>
            <div>
              <h3 class="font-title text-title-lg text-on-surface">正品保障</h3>
              <p class="font-label text-label-md text-on-surface-variant uppercase">OFFICIAL AUTHENTICITY</p>
            </div>
          </header>
          <p class="font-body text-body-md text-on-surface-variant text-pretty">
            全站商品均由品牌官方授权直供，出厂原封，支持官网序列号实时验真与全国联保服务。
          </p>
        </article>

        <article
          class="h-full flex flex-col gap-4 p-6 rounded-lg bg-surface-container border border-outline-variant"
        >
          <header class="flex items-center gap-3.5">
            <div
              class="w-11 h-11 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0"
            >
              <span aria-hidden="true" class="material-symbols-outlined text-[22px]">local_shipping</span>
            </div>
            <div>
              <h3 class="font-title text-title-lg text-on-surface">快速配送</h3>
              <p class="font-label text-label-md text-on-surface-variant uppercase">EXPRESS DELIVERY</p>
            </div>
          </header>
          <p class="font-body text-body-md text-on-surface-variant text-pretty">
            全国七大智能云仓就近发货，核心城市现货当日达，全程顺丰防震专送并附带全额保价。
          </p>
        </article>

        <article
          class="h-full flex flex-col gap-4 p-6 rounded-lg bg-surface-container border border-outline-variant"
        >
          <header class="flex items-center gap-3.5">
            <div
              class="w-11 h-11 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center shrink-0"
            >
              <span aria-hidden="true" class="material-symbols-outlined text-[22px]">support_agent</span>
            </div>
            <div>
              <h3 class="font-title text-title-lg text-on-surface">专业售后</h3>
              <p class="font-label text-label-md text-on-surface-variant uppercase">EXPERT SUPPORT</p>
            </div>
          </header>
          <p class="font-body text-body-md text-on-surface-variant text-pretty">
            7×24 小时专属技术顾问在线支持，享受 15 天无理由退换货及核心硬件 365 天只换不修权益。
          </p>
        </article>
      </div>
    </section>
  </main>
</template>
