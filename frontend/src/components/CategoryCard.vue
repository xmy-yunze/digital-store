<script setup>
defineProps({
  category: { type: Object, required: true },
  detailed: Boolean,
})
</script>

<template>
  <RouterLink
    :to="{ path: '/products/list', query: { category: category.id } }"
    class="group flex h-full flex-col justify-between rounded-lg border border-outline-variant bg-surface-container p-5 transition-colors duration-card-hover ease-card-hover hover:border-primary hover:bg-surface-container-high"
  >
    <div class="mb-6 flex items-center justify-between">
      <div
        class="flex size-11 items-center justify-center rounded-md border border-outline-variant bg-surface-container-high text-primary transition-colors duration-state-change group-hover:bg-primary-container"
      >
        <span class="material-symbols-outlined text-[24px]" aria-hidden="true">{{ category.icon }}</span>
      </div>
      <span
        class="material-symbols-outlined text-on-surface-variant transition-colors duration-state-change group-hover:text-primary"
        aria-hidden="true"
        >arrow_outward</span
      >
    </div>
    <div>
      <h3 class="font-title text-title-lg text-on-surface">{{ category.title }}</h3>
      <template v-if="detailed">
        <p class="mt-1 text-balance font-body text-body-md text-on-surface-variant">
          {{ category.description }}
        </p>
        <p class="mt-2 font-label text-label-md uppercase text-primary">{{ category.count }} 款在售</p>
      </template>
      <p v-else class="mt-1 font-label text-label-md uppercase text-on-surface-variant">
        {{ category.label }} · {{ category.count }} 款
      </p>
    </div>
  </RouterLink>
</template>
