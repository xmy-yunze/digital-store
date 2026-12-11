<script setup>
import { ref } from 'vue'
import { useRoute, useRouter } from 'vue-router'
import BrandMark from './BrandMark.vue'
import { cartCount } from '../composables/useCart.js'
import { primaryNavigation } from '../data/navigation.js'

const route = useRoute()
const router = useRouter()
const search = ref('')

function isActive(path) {
  return route.path === path || (path !== '/' && route.path.startsWith(path + '/'))
}

function openSearch() {
  const query = search.value.trim()
  router.push({ path: '/products/list', query: query ? { q: query } : {} })
}
</script>

<template>
  <header class="sticky top-0 z-50 border-b border-outline-variant bg-surface/85 backdrop-blur-md">
    <div
      class="mx-auto flex h-16 max-w-[1320px] items-center justify-between gap-3 px-4 sm:h-20 sm:gap-6 sm:px-6 lg:px-10"
    >
      <RouterLink to="/" class="group flex shrink-0 items-center gap-3">
        <div
          class="flex size-10 items-center justify-center rounded-md border border-outline-variant bg-surface-container transition-colors duration-state-change group-hover:border-primary"
        >
          <BrandMark class="size-[22px]" />
        </div>
        <div class="flex flex-col">
          <span class="font-headline text-title-md leading-none tracking-tight">DIGITAL STORE</span>
          <span class="mt-1 font-body text-label-md leading-none text-on-surface-variant">未来数码商城</span>
        </div>
      </RouterLink>

      <nav aria-label="主导航" class="hidden items-center gap-8 lg:flex">
        <RouterLink
          v-for="link in primaryNavigation"
          :key="link.to"
          :to="link.to"
          class="pb-1 font-body text-label-lg"
          :class="
            isActive(link.to)
              ? 'border-b-2 border-primary text-primary'
              : 'text-on-surface-variant transition-colors duration-state-change hover:text-on-surface'
          "
        >
          {{ link.label }}
        </RouterLink>
      </nav>

      <div class="flex items-center gap-3">
        <form
          role="search"
          class="relative hidden w-64 items-center rounded-full border border-outline-variant bg-surface-container transition-colors duration-state-change ease-state-change focus-within:border-primary md:flex"
          @submit.prevent="openSearch"
        >
          <input
            v-model="search"
            type="search"
            aria-label="搜索数码商品"
            placeholder="搜索旗舰手机、笔记本..."
            class="w-full border-0 bg-transparent py-2 pl-4 pr-10 text-body-md text-on-surface placeholder:text-on-surface-variant focus:ring-0"
          />
          <button
            type="submit"
            aria-label="提交搜索"
            class="absolute right-2 inline-flex size-7 items-center justify-center rounded-full text-on-surface-variant transition-colors duration-state-change hover:text-primary"
          >
            <span class="material-symbols-outlined text-[18px]" aria-hidden="true">search</span>
          </button>
        </form>

        <RouterLink
          to="/user"
          aria-label="个人中心"
          class="inline-flex size-10 items-center justify-center rounded-md border transition-colors duration-state-change"
          :class="
            isActive('/user')
              ? 'border-primary/40 bg-primary-container text-on-primary-container'
              : 'border-outline-variant bg-surface-container hover:border-primary hover:text-primary'
          "
        >
          <span class="material-symbols-outlined text-[20px]" aria-hidden="true">person</span>
        </RouterLink>

        <div class="relative">
          <RouterLink
            to="/shopping/cart"
            :aria-label="`打开购物车，当前 ${cartCount} 件商品`"
            class="inline-flex size-10 items-center justify-center rounded-md border border-outline-variant bg-surface-container transition-colors duration-state-change ease-state-change hover:border-primary hover:text-primary"
          >
            <span class="material-symbols-outlined text-[20px]" aria-hidden="true">shopping_bag</span>
          </RouterLink>
          <span
            aria-hidden="true"
            class="pointer-events-none absolute -right-1.5 -top-1.5 inline-flex h-5 min-w-5 items-center justify-center rounded-full bg-primary px-1.5 font-mono font-bold tabular-nums text-on-primary"
          >
            <span class="text-label-md">{{ cartCount }}</span>
          </span>
        </div>
      </div>
    </div>

    <nav
      aria-label="移动主导航"
      class="mx-auto flex max-w-[1320px] items-center justify-between gap-2 px-4 sm:justify-start sm:gap-8 sm:px-6 lg:hidden"
    >
      <RouterLink
        v-for="link in primaryNavigation"
        :key="link.to"
        :to="link.to"
        class="border-b-2 px-1 py-2 font-body text-label-lg"
        :class="
          isActive(link.to) ? 'border-primary text-primary' : 'border-transparent text-on-surface-variant'
        "
      >
        {{ link.label }}
      </RouterLink>
    </nav>
  </header>
</template>
