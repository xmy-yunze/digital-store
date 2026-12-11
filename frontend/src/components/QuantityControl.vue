<script setup>
defineProps({ quantity: { type: Number, required: true }, compact: Boolean })
defineEmits(['change'])
</script>

<template>
  <div
    class="inline-flex shrink-0 items-center rounded-md border border-outline-variant"
    :class="compact ? 'bg-surface-container-low' : 'bg-surface-container'"
  >
    <button
      type="button"
      aria-label="减少数量"
      :disabled="quantity <= 1"
      class="grid place-items-center text-on-surface-variant hover:text-primary disabled:opacity-60"
      :class="compact ? 'size-8' : 'size-10'"
      @click="$emit('change', -1)"
    >
      <span class="material-symbols-outlined text-[16px]" aria-hidden="true">remove</span>
    </button>
    <span
      class="text-center font-mono tabular-nums"
      :class="compact ? 'w-9 text-body-md' : 'w-12 text-title-md'"
      >{{ quantity }}</span
    >
    <button
      type="button"
      aria-label="增加数量"
      class="grid place-items-center text-on-surface-variant hover:text-primary"
      :class="compact ? 'size-8' : 'size-10'"
      @click="$emit('change', 1)"
    >
      <span class="material-symbols-outlined text-[16px]" aria-hidden="true">add</span>
    </button>
  </div>
</template>
