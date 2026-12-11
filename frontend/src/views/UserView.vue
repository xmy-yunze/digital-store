<script setup>
import StoreImage from '../components/StoreImage.vue'
import { showPreview } from '../composables/usePreview.js'
import { orderStatuses, profile } from '../data/user.js'
</script>

<template>
  <main class="flex-1" id="top">
    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 pt-10 pb-8">
      <div
        class="p-6 lg:p-8 rounded-xl bg-surface-container border border-outline-variant flex flex-col lg:flex-row lg:items-center justify-between gap-8"
      >
        <div class="flex flex-col sm:flex-row sm:items-center gap-6">
          <div
            class="relative w-20 h-20 rounded-full p-0.5 bg-gradient-to-tr from-primary to-secondary shrink-0"
          >
            <StoreImage
              :src="profile.image"
              :alt="profile.alt"
              class="w-full h-full rounded-full overflow-hidden object-cover"
              icon="person"
            />
          </div>
          <div class="flex flex-col gap-2">
            <div class="flex flex-wrap items-center gap-3">
              <h1 class="font-headline text-headline-md text-on-surface">{{ profile.name }}</h1>
              <span
                class="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-secondary-container text-on-secondary-container border border-secondary/40"
                role="status"
              >
                <span class="font-label text-label-md uppercase">{{ profile.membership }}</span>
              </span>
            </div>
            <p class="font-body text-body-md text-on-surface-variant">
              会员编号：<span class="font-mono text-on-surface">{{ profile.number }}</span> · 绑定手机：<span
                class="font-mono text-on-surface"
                >{{ profile.maskedPhone }}</span
              >
            </p>
            <div class="flex flex-wrap items-center gap-5 pt-1">
              <span class="font-body text-label-md text-on-surface-variant"
                >可用积分：<strong class="font-mono text-primary tabular-nums">{{
                  profile.points
                }}</strong></span
              >
              <span class="font-body text-label-md text-on-surface-variant"
                >已认证设备：<strong class="font-mono text-on-surface tabular-nums">{{
                  profile.devices
                }}</strong></span
              >
            </div>
          </div>
        </div>
        <div class="flex flex-wrap items-center gap-3 shrink-0">
          <RouterLink
            class="inline-flex items-center justify-center gap-2 px-6 py-3 rounded-full bg-primary text-on-primary font-body font-medium shadow-[0_0_24px_rgba(34,211,238,0.25)] hover:bg-on-primary-container transition-colors duration-state-change"
            to="/user/profile"
          >
            <span aria-hidden="true" class="material-symbols-outlined text-[18px]">manage_accounts</span>
            <span class="text-label-lg font-body">编辑个人资料</span>
          </RouterLink>
        </div>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-6">
      <div class="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-6">
        <div>
          <span class="font-label text-label-md text-primary uppercase">MY ORDERS</span>
          <h2 class="font-headline text-headline-md text-on-surface mt-1">我的订单快捷入口</h2>
        </div>
        <RouterLink
          class="inline-flex items-center gap-1.5 text-label-lg text-primary hover:text-on-primary-container transition-colors"
          to="/shopping/orders"
        >
          <span class="font-body text-label-lg">查看全部订单</span>
          <span aria-hidden="true" class="material-symbols-outlined text-[18px]">chevron_right</span>
        </RouterLink>
      </div>
      <div class="grid grid-cols-2 lg:grid-cols-4 gap-4 items-stretch">
        <RouterLink
          :key="status.id"
          :to="{ path: '/shopping/orders', query: { status: status.id } }"
          class="group p-5 rounded-lg bg-surface-container border border-outline-variant hover:border-primary transition-colors flex flex-col justify-between gap-4"
          v-for="status in orderStatuses"
        >
          <div class="flex items-center justify-between">
            <div
              :class="
                status.count
                  ? 'bg-primary-container text-on-primary-container'
                  : 'bg-surface-container-high text-on-surface-variant group-hover:text-primary'
              "
              class="w-10 h-10 rounded-md flex items-center justify-center transition-colors"
            >
              <span aria-hidden="true" class="material-symbols-outlined text-[22px]">{{ status.icon }}</span>
            </div>
            <span
              :class="status.count ? 'text-primary' : 'text-on-surface'"
              class="font-mono text-headline-md tabular-nums"
              >{{ status.count }}</span
            >
          </div>
          <div>
            <h3 class="font-title text-title-md text-on-surface">{{ status.title }}</h3>
            <p class="font-label text-label-md text-on-surface-variant mt-0.5">{{ status.description }}</p>
          </div>
        </RouterLink>
      </div>
    </section>

    <section class="max-w-[1320px] mx-auto px-6 lg:px-10 py-10" id="account-security">
      <div class="grid grid-cols-1 lg:grid-cols-12 gap-6 items-stretch">
        <div
          class="lg:col-span-6 p-6 lg:p-8 rounded-xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-6"
        >
          <div class="flex flex-col gap-5">
            <div class="flex items-center justify-between">
              <div>
                <span class="font-label text-label-md text-primary uppercase">ACCOUNT SECURITY</span>
                <h2 class="font-headline text-headline-md text-on-surface mt-1">账户安全设置</h2>
              </div>
              <span
                class="px-3 py-1 rounded-full bg-primary-container text-on-primary-container font-label text-label-md"
                >安全等级：高</span
              >
            </div>
            <div class="flex flex-col gap-3">
              <div
                class="p-4 rounded-md bg-surface-container-low border border-outline-variant flex items-center justify-between gap-4"
              >
                <div class="flex items-center gap-3">
                  <span aria-hidden="true" class="material-symbols-outlined shrink-0 text-primary text-[20px]"
                    >smartphone</span
                  >
                  <div>
                    <p class="font-body text-title-md text-on-surface">绑定手机号</p>
                    <p class="font-body text-body-md text-on-surface-variant">
                      {{ profile.maskedPhone }} · 用于登录验证与物流通知
                    </p>
                  </div>
                </div>
                <span class="font-label text-label-md text-primary shrink-0">已验证</span>
              </div>
              <div
                class="p-4 rounded-md bg-surface-container-low border border-outline-variant flex items-center justify-between gap-4"
              >
                <div class="flex items-center gap-3">
                  <span aria-hidden="true" class="material-symbols-outlined shrink-0 text-primary text-[20px]"
                    >lock</span
                  >
                  <div>
                    <p class="font-body text-title-md text-on-surface">登录密码</p>
                    <p class="font-body text-body-md text-on-surface-variant">
                      建议定期更换高强度字母数字组合
                    </p>
                  </div>
                </div>
                <span class="font-label text-label-md text-on-surface-variant shrink-0">已设置</span>
              </div>
              <div
                class="p-4 rounded-md bg-surface-container-low border border-outline-variant flex items-center justify-between gap-4"
              >
                <div class="flex items-center gap-3">
                  <span aria-hidden="true" class="material-symbols-outlined shrink-0 text-primary text-[20px]"
                    >verified_user</span
                  >
                  <div>
                    <p class="font-body text-title-md text-on-surface">双重身份验证 (2FA)</p>
                    <p class="font-body text-body-md text-on-surface-variant">
                      新设备登录与大额支付需二次校验
                    </p>
                  </div>
                </div>
                <span class="font-label text-label-md text-primary shrink-0">已开启</span>
              </div>
            </div>
          </div>
          <RouterLink
            class="w-full inline-flex items-center justify-center gap-2 px-5 py-3 rounded-md bg-surface-container-high text-on-surface border border-outline-variant hover:border-primary hover:text-primary transition-colors"
            to="/user/profile"
          >
            <span class="font-body text-label-lg">管理安全中心与登录设备</span>
            <span aria-hidden="true" class="material-symbols-outlined text-[18px]">arrow_forward</span>
          </RouterLink>
        </div>

        <div
          class="lg:col-span-6 p-6 lg:p-8 rounded-xl bg-surface-container border border-outline-variant flex flex-col justify-between gap-6"
        >
          <div>
            <span class="font-label text-label-md text-on-secondary-container uppercase">USER SERVICES</span>
            <h2 class="font-headline text-headline-md text-on-surface mt-1">常用服务与账户权益</h2>
          </div>
          <div class="grid grid-cols-1 sm:grid-cols-2 gap-4 flex-1">
            <button
              @click="showPreview('收货地址管理')"
              class="group p-5 rounded-lg bg-surface-container-low border border-outline-variant hover:border-primary transition-colors flex flex-col justify-between gap-4 text-left"
              type="button"
            >
              <div
                class="w-10 h-10 rounded-md bg-surface-container-high text-primary flex items-center justify-center"
              >
                <span aria-hidden="true" class="material-symbols-outlined text-[20px]">location_on</span>
              </div>
              <div>
                <h3
                  class="font-title text-title-md text-on-surface group-hover:text-primary transition-colors"
                >
                  收货地址管理
                </h3>
                <p class="font-body text-body-md text-on-surface-variant mt-1">
                  已保存 2 个常用地址（含张江默认地址）
                </p>
              </div>
            </button>
            <button
              @click="showPreview('电子发票与保修')"
              class="group p-5 rounded-lg bg-surface-container-low border border-outline-variant hover:border-primary transition-colors flex flex-col justify-between gap-4 text-left"
              type="button"
            >
              <div
                class="w-10 h-10 rounded-md bg-surface-container-high text-primary flex items-center justify-center"
              >
                <span aria-hidden="true" class="material-symbols-outlined text-[20px]">receipt_long</span>
              </div>
              <div>
                <h3
                  class="font-title text-title-md text-on-surface group-hover:text-primary transition-colors"
                >
                  电子发票与保修
                </h3>
                <p class="font-body text-body-md text-on-surface-variant mt-1">
                  一键开具增值税发票与下载序列号保卡
                </p>
              </div>
            </button>
            <button
              @click="showPreview('专属极客客服')"
              class="group p-5 rounded-lg bg-surface-container-low border border-outline-variant hover:border-primary transition-colors flex flex-col justify-between gap-4 text-left"
              type="button"
            >
              <div
                class="w-10 h-10 rounded-md bg-surface-container-high text-primary flex items-center justify-center"
              >
                <span aria-hidden="true" class="material-symbols-outlined text-[20px]">support_agent</span>
              </div>
              <div>
                <h3
                  class="font-title text-title-md text-on-surface group-hover:text-primary transition-colors"
                >
                  专属极客客服
                </h3>
                <p class="font-body text-body-md text-on-surface-variant mt-1">
                  7×24 小时硬件工程师在线技术支持
                </p>
              </div>
            </button>
            <button
              @click="showPreview('会员积分兑换')"
              class="group p-5 rounded-lg bg-surface-container-low border border-outline-variant hover:border-primary transition-colors flex flex-col justify-between gap-4 text-left"
              type="button"
            >
              <div
                class="w-10 h-10 rounded-md bg-surface-container-high text-primary flex items-center justify-center"
              >
                <span aria-hidden="true" class="material-symbols-outlined text-[20px]">loyalty</span>
              </div>
              <div>
                <h3
                  class="font-title text-title-md text-on-surface group-hover:text-primary transition-colors"
                >
                  会员积分兑换
                </h3>
                <p class="font-body text-body-md text-on-surface-variant mt-1">
                  {{ profile.points }} 积分可兑换配件抵扣券与延保
                </p>
              </div>
            </button>
          </div>
        </div>
      </div>
    </section>
  </main>
</template>
