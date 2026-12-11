<script setup>
import QuantityControl from '../../components/QuantityControl.vue'
import StoreImage from '../../components/StoreImage.vue'
import {
  allSelected,
  cartItems,
  changeQuantity,
  removeItem,
  selectAllItems,
  selectItem,
  selectedCount,
  selectedTotal,
  someSelected,
} from '../../composables/useCart.js'
import { showPreview } from '../../composables/usePreview.js'
import { formatPrice } from '../../data/catalog.js'
</script>

<template>
  <section class="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant pb-6">
    <div>
      <span class="font-label text-label-md uppercase text-primary">Shopping Cart · /shopping/cart</span>
      <h1 class="mt-1 font-headline text-headline-lg-mobile lg:text-headline-lg">我的购物车</h1>
    </div>
    <RouterLink
      to="/products"
      class="inline-flex items-center gap-2 text-label-lg text-primary hover:text-on-primary-container"
    >
      <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>继续购物
    </RouterLink>
  </section>

  <div v-if="cartItems.length" class="grid items-start gap-8 lg:grid-cols-12">
    <section aria-label="购物车商品" class="flex min-w-0 flex-col gap-4 lg:col-span-8">
      <div
        class="flex items-center justify-between gap-2 rounded-lg border border-outline-variant bg-surface-container px-5 py-4"
      >
        <label class="flex items-center gap-3 text-label-lg">
          <input
            type="checkbox"
            class="size-4 rounded-sm border-outline bg-surface-container-low text-primary focus:ring-primary"
            :checked="allSelected"
            :indeterminate.prop="someSelected"
            @change="selectAllItems($event.target.checked)"
          />
          全选商品
        </label>
        <span class="text-body-md text-on-surface-variant">已选 {{ selectedCount }} 件商品</span>
      </div>
      <article
        v-for="item in cartItems"
        :key="item.key"
        class="flex flex-col justify-between gap-5 rounded-lg border border-outline-variant bg-surface-container p-5 xl:flex-row xl:items-center"
      >
        <div class="flex min-w-0 items-center gap-4">
          <input
            type="checkbox"
            class="size-4 shrink-0 rounded-sm border-outline bg-surface-container-low text-primary focus:ring-primary"
            :aria-label="`选择 ${item.title}`"
            :checked="item.selected"
            @change="selectItem(item.key, $event.target.checked)"
          />
          <StoreImage
            :src="item.image"
            :alt="item.alt"
            class="size-14 shrink-0 overflow-hidden rounded-md object-cover sm:size-20"
          />
          <div class="flex min-w-0 flex-col gap-1">
            <RouterLink
              :to="{ path: '/products/detail', query: { id: item.id } }"
              class="font-title text-title-md hover:text-primary"
              >{{ item.title }}</RouterLink
            >
            <span class="text-label-md text-on-surface-variant">规格：{{ item.description }}</span>
            <span class="font-mono text-body-md text-primary">单价 {{ formatPrice(item.price) }}</span>
          </div>
        </div>
        <div
          class="flex shrink-0 flex-wrap items-center justify-between gap-3 border-t border-outline-variant pt-3 sm:gap-5 xl:justify-end xl:border-t-0 xl:pt-0"
        >
          <QuantityControl :quantity="item.quantity" compact @change="changeQuantity(item.key, $event)" />
          <span class="font-mono text-title-md tabular-nums sm:min-w-[84px] sm:text-right">{{
            formatPrice(item.price * item.quantity)
          }}</span>
          <button
            type="button"
            aria-label="删除商品"
            class="store-button size-9 bg-surface-container-low p-0 text-on-surface-variant hover:text-error"
            @click="removeItem(item.key)"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">delete</span>
          </button>
        </div>
      </article>
    </section>

    <aside class="rounded-xl border border-outline-variant bg-surface-container p-6 lg:col-span-4 lg:p-7">
      <h2 class="border-b border-outline-variant pb-4 font-headline text-title-lg">订单结算汇总</h2>
      <dl class="flex flex-col gap-4 py-6 text-body-md">
        <div class="flex justify-between gap-3">
          <dt class="text-on-surface-variant">商品小计</dt>
          <dd class="font-mono">{{ formatPrice(selectedTotal) }}</dd>
        </div>
        <div class="flex justify-between gap-3">
          <dt class="text-on-surface-variant">顺丰专送运费</dt>
          <dd class="text-primary">免运费</dd>
        </div>
        <div class="flex justify-between gap-3">
          <dt class="text-on-surface-variant">会员权益抵扣</dt>
          <dd class="font-mono">-¥0</dd>
        </div>
      </dl>
      <div class="flex flex-wrap items-center justify-between gap-3 border-t border-outline-variant py-5">
        <span class="font-title text-title-md">订单总金额</span>
        <strong class="font-mono text-headline-md text-primary" aria-live="polite">{{
          formatPrice(selectedTotal)
        }}</strong>
      </div>
      <div class="flex flex-col gap-3">
        <button
          type="button"
          class="store-button-primary w-full"
          :disabled="!selectedCount"
          @click="showPreview('结算')"
        >
          立即结算 ({{ selectedCount }})<span class="material-symbols-outlined text-[18px]" aria-hidden="true"
            >arrow_forward</span
          >
        </button>
        <RouterLink to="/products/list" class="store-button w-full py-3">继续挑选商品</RouterLink>
      </div>
    </aside>
  </div>

  <section
    v-else
    class="flex flex-col items-center gap-4 rounded-xl border border-outline-variant bg-surface-container p-9 text-center sm:p-14"
  >
    <span class="material-symbols-outlined text-4xl text-primary" aria-hidden="true">shopping_cart</span>
    <h2 class="font-headline text-headline-md">购物车还是空的</h2>
    <RouterLink to="/products/list" class="store-button-primary">前往商品列表</RouterLink>
  </section>
</template>
