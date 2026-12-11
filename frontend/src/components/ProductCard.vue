<script setup>
import StoreImage from './StoreImage.vue'
import { formatPrice } from '../data/catalog.js'

defineProps({
  product: { type: Object, required: true },
  showCart: Boolean,
  compact: Boolean,
})

defineEmits(['add-to-cart'])
</script>

<template>
  <article
    class="group flex h-full flex-col justify-between rounded-lg border border-outline-variant bg-surface-container p-5 transition-colors duration-card-hover ease-card-hover hover:border-primary"
  >
    <div class="flex flex-col gap-4">
      <div class="relative aspect-[4/3] w-full overflow-hidden rounded-md bg-surface-container-low">
        <StoreImage
          :src="product.image"
          :alt="product.alt"
          class="h-full w-full object-cover transition-transform duration-card-hover ease-card-hover group-hover:scale-105"
        />
        <span
          v-if="product.badge"
          class="absolute left-3 top-3 rounded-full border bg-surface/85 px-2.5 py-1 font-label text-label-md uppercase backdrop-blur-sm"
          :class="
            product.badgeTheme === 'secondary'
              ? 'border-secondary/40 text-on-secondary-container'
              : 'border-primary/40 text-primary'
          "
          >{{ product.badge }}</span
        >
      </div>
      <header class="flex flex-col gap-1.5">
        <span class="font-label text-label-md uppercase text-primary">{{
          compact ? (product.cardCopy?.label ?? product.label) : product.label
        }}</span>
        <h3 class="font-title text-on-surface" :class="compact ? 'text-title-md' : 'text-title-lg'">
          {{ product.title }}
        </h3>
        <p class="text-balance font-body text-body-md text-on-surface-variant">
          {{ compact ? (product.cardCopy?.description ?? product.description) : product.description }}
        </p>
      </header>
    </div>
    <footer
      class="mt-5 flex flex-wrap items-center justify-between gap-y-2 border-t border-outline-variant pt-4"
    >
      <span class="font-mono text-mono-price tabular-nums text-on-surface">{{
        formatPrice(product.price)
      }}</span>
      <div class="flex items-center gap-2">
        <button
          v-if="showCart"
          type="button"
          aria-label="加入购物车"
          class="inline-flex size-9 items-center justify-center rounded-md border border-outline-variant bg-surface-container-high text-on-surface-variant transition-colors duration-state-change hover:border-primary hover:text-primary"
          @click="$emit('add-to-cart', product)"
        >
          <span class="material-symbols-outlined text-[18px]" aria-hidden="true">add_shopping_cart</span>
        </button>
        <RouterLink
          :to="{ path: '/products/detail', query: { id: product.id } }"
          class="inline-flex items-center justify-center gap-1.5 rounded-md border border-outline-variant bg-surface-container-high px-4 py-2 transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary"
        >
          <span class="font-body text-label-lg">查看详情</span>
        </RouterLink>
      </div>
    </footer>
  </article>
</template>
