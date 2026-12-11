<script setup>
defineProps({
  items: { type: Array, required: true },
})
</script>

<template>
  <nav aria-label="面包屑" class="mb-6 text-body-md text-on-surface-variant">
    <ol class="flex flex-wrap items-center gap-2">
      <li v-for="(item, index) in items" :key="item.label" class="flex items-center gap-2">
        <span v-if="index" class="material-symbols-outlined text-[16px]" aria-hidden="true"
          >chevron_right</span
        >
        <RouterLink v-if="item.to" :to="item.to" class="hover:text-primary">{{ item.label }}</RouterLink>
        <span v-else aria-current="page" class="font-medium text-on-surface">{{ item.label }}</span>
      </li>
    </ol>
  </nav>
</template>
