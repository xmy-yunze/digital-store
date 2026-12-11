<script setup>
import { computed } from 'vue'
import { useRoute } from 'vue-router'
import BrandMark from './BrandMark.vue'
import { showPreview } from '../composables/usePreview.js'
import { primaryNavigation } from '../data/navigation.js'

const route = useRoute()
const homeLinks = [
  { to: '/', label: '商城首页' },
  { to: '/#categories', label: '商品分类' },
  { to: '/#hot-products', label: '热门商品' },
  { to: '/#new-arrivals', label: '新品推荐' },
]
const footerLinks = computed(() =>
  route.path === '/' ? homeLinks : [homeLinks[0], ...primaryNavigation.slice(1)],
)
const contactDetails = [
  { icon: 'call', text: '400-880-2026', monospace: true },
  { icon: 'mail', text: 'support@digitalstore.cn' },
  { icon: 'location_on', text: '上海市浦东新区张江科学城创新中心 8 号楼' },
]
</script>

<template>
  <footer class="mt-8 border-t border-outline-variant bg-surface-container-low">
    <div class="mx-auto max-w-[1320px] px-6 py-12 lg:px-10">
      <div class="grid grid-cols-1 gap-10 border-b border-outline-variant pb-10 md:grid-cols-12">
        <div class="flex flex-col gap-4 md:col-span-5">
          <div class="flex items-center gap-3">
            <div
              class="flex size-9 shrink-0 items-center justify-center rounded-md border border-outline-variant bg-surface-container"
            >
              <BrandMark class="size-5" />
            </div>
            <span class="font-headline text-title-lg">DIGITAL STORE 数码商城</span>
          </div>
          <p class="max-w-sm text-pretty font-body text-body-md text-on-surface-variant">
            面向年轻消费者与科技爱好者的精品数码电商平台，严选全球高水准消费电子与桌面生产力硬件。
          </p>
        </div>

        <div class="flex flex-col gap-3 md:col-span-3">
          <h4 class="font-headline text-title-md">快捷导航</h4>
          <ul class="flex flex-col gap-2.5">
            <li v-for="link in footerLinks" :key="link.to">
              <RouterLink
                :to="link.to"
                class="font-body text-body-md text-on-surface-variant transition-colors hover:text-primary"
                >{{ link.label }}</RouterLink
              >
            </li>
          </ul>
        </div>

        <div class="flex flex-col gap-3 md:col-span-4">
          <h4 class="font-headline text-title-md">联系我们</h4>
          <ul class="flex flex-col gap-2.5">
            <li
              v-for="contact in contactDetails"
              :key="contact.icon"
              class="flex items-center gap-2.5 text-body-md text-on-surface-variant"
            >
              <span class="material-symbols-outlined shrink-0 text-[18px] text-primary" aria-hidden="true">{{
                contact.icon
              }}</span>
              <span :class="contact.monospace ? 'font-mono tabular-nums' : 'font-body'">{{
                contact.text
              }}</span>
            </li>
          </ul>
        </div>
      </div>

      <div class="flex flex-col items-center justify-between gap-4 pt-6 sm:flex-row">
        <p class="font-body text-label-md text-on-surface-variant">
          © 2026 Digital Store 数码商城. 保留所有权利.
        </p>
        <div class="flex items-center gap-6">
          <button
            v-for="label in ['服务条款', '隐私政策']"
            :key="label"
            type="button"
            class="font-body text-label-md text-on-surface-variant transition-colors hover:text-on-surface"
            @click="showPreview(label)"
          >
            {{ label }}
          </button>
        </div>
      </div>
    </div>
  </footer>
</template>
