<script setup>
import { computed, watch } from 'vue'
import { useRoute } from 'vue-router'
import Navbar from './components/Navbar.vue'
import Footer from './components/Footer.vue'
import Breadcrumb from './components/Breadcrumb.vue'
import { dismissPreview, previewMessage } from './composables/usePreview.js'
import { primaryNavigation, subpageTitles } from './data/navigation.js'

const route = useRoute()
const breadcrumbs = computed(() => {
  const label = subpageTitles[route.path]
  if (!label) return []

  const parent = primaryNavigation.find((entry) => entry.to !== '/' && route.path.startsWith(entry.to + '/'))
  return [primaryNavigation[0], parent, { label }]
})

watch(() => route.path, dismissPreview)
</script>

<template>
  <div class="flex min-h-screen flex-col bg-surface">
    <Navbar />
    <main v-if="breadcrumbs.length" class="mx-auto w-full max-w-[1320px] flex-1 px-6 py-8 lg:px-10">
      <Breadcrumb v-if="route.path !== '/products/detail'" :items="breadcrumbs" />
      <RouterView />
    </main>
    <RouterView v-else />
    <Footer />
    <div
      v-if="previewMessage"
      role="status"
      class="fixed inset-x-4 bottom-4 z-[60] mx-auto flex w-fit items-center gap-4 rounded-md border border-outline bg-surface-container-high p-4"
    >
      <span>{{ previewMessage }}</span>
      <button
        type="button"
        aria-label="关闭提示"
        class="material-symbols-outlined text-on-surface-variant hover:text-primary"
        @click="dismissPreview"
      >
        close
      </button>
    </div>
  </div>
</template>
