<script setup>
import StoreImage from '../components/StoreImage.vue'
import ProductCard from '../components/ProductCard.vue'
import { cartCount, cartItems, cartTotal } from '../composables/useCart.js'
import { showPreview } from '../composables/usePreview.js'
import { formatPrice, shoppingRecommendations } from '../data/catalog.js'
import { recentOrders, shoppingOverview } from '../data/shopping.js'
</script>

<template>
  <main class="flex-1" id="top">
    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 pt-10 pb-8">
      <div
        class="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-8 border-b border-outline-variant"
      >
        <div class="flex flex-col gap-3">
          <span class="font-label text-label-md text-primary uppercase">SHOPPING HUB · /SHOPPING</span>
          <h1 class="font-headline text-headline-lg-mobile lg:text-headline-lg text-on-surface">购物中心</h1>
          <p class="font-body text-body-lg text-on-surface-variant max-w-2xl text-balance">
            一站式管理你的待结算商品、在途包裹与历史购物记录，随时衔接购物车结算或继续挑选心仪硬件。
          </p>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <RouterLink
            class="inline-flex items-center justify-center gap-2 px-5 py-3 rounded-full bg-surface-container text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors"
            to="/products"
          >
            <span aria-hidden="true" class="material-symbols-outlined text-[18px]">storefront</span>
            <span class="text-label-lg font-body">继续购物</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-6">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          class="lg:col-span-5 p-6 lg:p-7 rounded-xl bg-surface-container border border-primary/40 flex flex-col justify-between gap-6"
        >
          <div class="flex flex-col gap-4">
            <div class="flex items-center justify-between">
              <div class="flex items-center gap-3">
                <div
                  class="w-11 h-11 rounded-md bg-primary-container text-on-primary-container flex items-center justify-center"
                >
                  <span aria-hidden="true" class="material-symbols-outlined text-[22px]">shopping_cart</span>
                </div>
                <div>
                  <h2 class="font-title text-title-lg text-on-surface">我的购物车</h2>
                  <span class="font-label text-label-md text-primary uppercase">{{
                    cartCount + ' 件待结算商品'
                  }}</span>
                </div>
              </div>
              <span class="font-mono text-mono-price text-on-surface tabular-nums">{{
                formatPrice(cartTotal)
              }}</span>
            </div>

            <div class="flex flex-col gap-2.5 pt-2">
              <div
                :key="item.key"
                class="flex items-center justify-between gap-2 p-3 rounded-md bg-surface-container-low border border-outline-variant"
                v-for="item in cartItems"
              >
                <div class="flex items-center gap-3">
                  <StoreImage
                    :src="item.image"
                    :alt="item.alt"
                    class="w-11 h-11 shrink-0 overflow-hidden rounded-sm object-cover"
                  />
                  <div>
                    <p class="font-body text-body-md text-on-surface">{{ item.title }}</p>
                    <span class="font-label text-label-md text-on-surface-variant">{{
                      item.description + ' · x' + item.quantity
                    }}</span>
                  </div>
                </div>
                <span class="font-mono text-body-md text-on-surface tabular-nums">{{
                  formatPrice(item.price * item.quantity)
                }}</span>
              </div>
            </div>
          </div>
          <RouterLink
            class="w-full inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body font-medium shadow-[0_0_24px_rgba(34,211,238,0.25)] hover:bg-on-primary-container transition-colors duration-state-change"
            to="/shopping/cart"
          >
            <span class="text-label-lg font-body">进入购物车结算</span>
            <span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
          </RouterLink>
        </div>

        <div
          class="lg:col-span-4 p-6 lg:p-7 rounded-xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-6"
        >
          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-3">
              <div
                class="w-11 h-11 rounded-md bg-secondary-container text-on-secondary-container flex items-center justify-center"
              >
                <span aria-hidden="true" class="material-symbols-outlined text-[22px]">package_2</span>
              </div>
              <div>
                <h2 class="font-title text-title-lg text-on-surface">订单中心</h2>
                <span class="font-label text-label-md text-on-surface-variant uppercase">ORDER CENTER</span>
              </div>
            </div>
            <div class="grid grid-cols-2 gap-3 pt-2">
              <div class="p-4 rounded-md bg-surface-container-low border border-outline-variant">
                <span class="font-label text-label-md text-on-surface-variant block">配送中包裹</span>
                <span class="font-mono text-headline-md text-primary tabular-nums mt-1 block">{{
                  shoppingOverview.shipping
                }}</span>
              </div>
              <div class="p-4 rounded-md bg-surface-container-low border border-outline-variant">
                <span class="font-label text-label-md text-on-surface-variant block">已完成订单</span>
                <span class="font-mono text-headline-md text-on-surface tabular-nums mt-1 block">{{
                  shoppingOverview.completed
                }}</span>
              </div>
            </div>
            <div
              class="p-3.5 rounded-md bg-surface-container-low border border-outline-variant flex items-center gap-3"
            >
              <span aria-hidden="true" class="material-symbols-outlined text-primary text-[20px]"
                >local_shipping</span
              >
              <div>
                <p class="font-body text-body-md text-on-surface">{{ shoppingOverview.deliveryStatus }}</p>
                <span class="font-label text-label-md text-on-surface-variant">{{
                  shoppingOverview.deliveryEstimate
                }}</span>
              </div>
            </div>
          </div>
          <RouterLink
            class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors"
            to="/shopping/orders"
          >
            <span class="font-body text-label-lg">进入订单中心</span>
            <span aria-hidden="true" class="material-symbols-outlined text-[18px]">chevron_right</span>
          </RouterLink>
        </div>

        <div
          class="lg:col-span-3 p-6 lg:p-7 rounded-xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-6"
        >
          <div class="flex flex-col gap-4">
            <div class="flex items-center gap-3">
              <div
                class="w-11 h-11 rounded-md bg-surface-container-high border border-outline-variant text-primary flex items-center justify-center"
              >
                <span aria-hidden="true" class="material-symbols-outlined text-[22px]"
                  >confirmation_number</span
                >
              </div>
              <div>
                <h2 class="font-title text-title-lg text-on-surface">礼券与收藏</h2>
                <span class="font-label text-label-md text-on-surface-variant uppercase"
                  >PERKS &amp; SAVED</span
                >
              </div>
            </div>
            <div class="flex flex-col gap-3 pt-2">
              <div
                class="p-3.5 rounded-md bg-surface-container-low border border-outline-variant flex items-center justify-between"
              >
                <span class="font-body text-body-md text-on-surface-variant">可用满减券</span>
                <span class="font-mono text-title-md text-primary tabular-nums">{{
                  shoppingOverview.coupons
                }}</span>
              </div>
              <div
                class="p-3.5 rounded-md bg-surface-container-low border border-outline-variant flex items-center justify-between"
              >
                <span class="font-body text-body-md text-on-surface-variant">心愿单装备</span>
                <span class="font-mono text-title-md text-on-surface tabular-nums">{{
                  shoppingOverview.saved
                }}</span>
              </div>
            </div>
          </div>
          <button
            @click="showPreview('心愿清单')"
            class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors text-left"
            type="button"
          >
            <span class="font-body text-label-lg">查看心愿清单</span>
          </button>
        </div>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-10" id="recent-orders">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span class="font-label text-label-md text-primary uppercase">RECENT PURCHASES</span>
          <h2 class="font-headline text-headline-md text-on-surface mt-1">最近购物记录</h2>
        </div>
        <RouterLink
          class="inline-flex items-center gap-1.5 text-label-lg text-primary hover:text-on-primary-container transition-colors"
          to="/shopping/orders"
        >
          <span class="font-body text-label-lg">全部历史订单</span>
          <span aria-hidden="true" class="material-symbols-outlined text-[18px]">chevron_right</span>
        </RouterLink>
      </div>
      <div class="flex flex-col gap-4">
        <article
          :key="order.id"
          class="p-5 rounded-lg bg-surface-container border border-outline-variant flex flex-col md:flex-row md:items-center justify-between gap-4 hover:border-primary transition-colors"
          v-for="order in recentOrders"
        >
          <div class="flex items-center gap-4">
            <StoreImage
              :src="order.image"
              :alt="order.alt"
              class="w-16 h-16 rounded-md overflow-hidden object-cover bg-surface-container-low shrink-0"
            />
            <div class="flex flex-col gap-1">
              <div class="flex flex-wrap items-center gap-2.5">
                <span class="font-mono text-label-md text-on-surface-variant">{{ order.id }}</span>
                <span
                  :class="
                    order.status === '配送中'
                      ? 'bg-primary-container text-on-primary-container'
                      : 'border border-outline-variant bg-surface-container-high text-on-surface-variant'
                  "
                  class="px-2.5 py-0.5 rounded-full font-label text-label-md"
                  >{{ order.status }}</span
                >
              </div>
              <h3 class="font-title text-title-md text-on-surface">{{ order.title }}</h3>
              <p class="font-body text-body-md text-on-surface-variant">{{ order.date }}</p>
            </div>
          </div>
          <div
            class="flex items-center justify-between md:justify-end gap-6 pt-3 md:pt-0 border-t md:border-t-0 border-outline-variant"
          >
            <div class="text-left md:text-right">
              <span class="font-label text-label-md text-on-surface-variant block">实付金额</span>
              <span class="font-mono text-mono-price text-on-surface tabular-nums">{{
                formatPrice(order.price)
              }}</span>
            </div>
            <RouterLink
              :to="{ path: '/shopping/orders', query: { id: order.id.slice(1) } }"
              class="inline-flex items-center justify-center gap-1.5 px-4 py-2 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors duration-state-change ease-state-change"
            >
              <span class="font-body text-label-lg">查看详情</span>
            </RouterLink>
          </div>
        </article>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-10">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span class="font-label text-label-md text-secondary uppercase">FOR YOUR SETUP</span>
          <h2 class="font-headline text-headline-md text-on-surface mt-1">搭配推荐与继续购物</h2>
        </div>
        <RouterLink
          class="inline-flex items-center gap-1.5 text-label-lg text-primary hover:text-on-primary-container transition-colors"
          to="/products"
        >
          <span class="font-body text-label-lg">前往商品中心逛逛</span>
          <span aria-hidden="true" class="material-symbols-outlined text-[18px]">chevron_right</span>
        </RouterLink>
      </div>
      <div class="grid grid-cols-1 md:grid-cols-3 gap-6 items-stretch">
        <ProductCard
          :key="product.id"
          :product="product"
          v-for="product in shoppingRecommendations"
        ></ProductCard>
      </div>
    </section>
  </main>
</template>
