<script setup>
defineProps({
  src: { type: String, default: null },
  alt: { type: String, required: true },
  icon: { type: String, default: 'image' },
})
</script>

<template>
  <img v-if="src" :src="src" :alt="alt" />
  <div v-else role="img" :aria-label="`${alt}，原图暂不可用`">
    <div
      class="flex h-full min-h-8 w-full items-center justify-center bg-surface-container-low text-on-surface-variant"
      aria-hidden="true"
    >
      <span class="material-symbols-outlined text-[clamp(20px,5vw,28px)]">{{ icon }}</span>
    </div>
  </div>
</template>
