<script setup>
import { reactive, ref } from 'vue'
import StoreImage from '../../components/StoreImage.vue'
import { showPreview } from '../../composables/usePreview.js'
import { profile, updateProfile } from '../../data/user.js'

const fields = [
  { key: 'name', label: '用户昵称', type: 'text', required: true },
  { key: 'city', label: '常驻城市', type: 'text' },
  { key: 'email', label: '电子邮箱', type: 'email', required: true },
  { key: 'phone', label: '手机号码', type: 'tel', required: true },
]
const draft = reactive({})
const errors = ref({})
const saved = ref(false)
const form = ref(null)

function reset() {
  for (const { key } of fields) draft[key] = profile[key]
  draft.bio = profile.bio
  errors.value = {}
  saved.value = false
}

reset()

function edit() {
  saved.value = false
  form.value?.elements.namedItem('name')?.focus()
}

function save() {
  saved.value = false
  const values = Object.fromEntries(Object.entries(draft).map(([key, value]) => [key, value.trim()]))
  const problems = {}
  if (Array.from(values.name).length < 2 || Array.from(values.name).length > 20)
    problems.name = '请输入 2–20 个字符的有效用户昵称'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(values.email))
    problems.email = '请输入正确的电子邮箱格式（如 name@domain.com）'
  if (!/^1[3-9]\d{9}$/.test(values.phone)) problems.phone = '请输入 11 位有效的中国大陆手机号码'
  errors.value = problems
  if (Object.keys(problems).length) return
  updateProfile(values)
  reset()
  saved.value = true
}
</script>

<template>
  <section class="mb-8 flex flex-wrap items-end justify-between gap-4 border-b border-outline-variant pb-6">
    <div>
      <span class="font-label text-label-md uppercase text-primary">User Profile · /user/profile</span>
      <h1 class="mt-1 font-headline text-headline-lg-mobile lg:text-headline-lg">个人资料设置</h1>
    </div>
    <RouterLink
      to="/user"
      class="inline-flex items-center gap-2 text-label-lg text-primary hover:text-on-primary-container"
    >
      <span class="material-symbols-outlined" aria-hidden="true">arrow_back</span>返回个人中心
    </RouterLink>
  </section>

  <div class="grid items-start gap-8 pb-4 lg:grid-cols-12">
    <aside class="rounded-xl border border-outline-variant bg-surface-container p-7 lg:col-span-4">
      <div class="flex flex-col items-center">
        <div class="size-28 rounded-full bg-gradient-to-tr from-primary to-secondary p-0.5">
          <StoreImage
            :src="profile.image"
            :alt="profile.alt"
            icon="person"
            class="size-full overflow-hidden rounded-full object-cover"
          />
        </div>
        <h2 class="mt-5 break-all font-headline text-headline-md">{{ profile.name }}</h2>
        <span
          class="mt-2 rounded-full bg-secondary-container px-3 py-1 font-label text-label-md text-on-secondary-container"
          >{{ profile.membership }}</span
        >
        <button type="button" class="store-button mt-5" @click="showPreview('更换头像')">
          <span class="material-symbols-outlined" aria-hidden="true">photo_camera</span>更换头像
        </button>
      </div>
      <dl class="mt-5 flex flex-col gap-3 border-t border-outline-variant pt-5 text-body-md">
        <div class="flex justify-between gap-3">
          <dt class="text-on-surface-variant">会员编号</dt>
          <dd class="font-mono">{{ profile.number }}</dd>
        </div>
        <div class="flex justify-between gap-3">
          <dt class="text-on-surface-variant">注册时间</dt>
          <dd class="font-mono">{{ profile.registeredAt }}</dd>
        </div>
        <div class="flex justify-between gap-3">
          <dt class="text-on-surface-variant">实名认证</dt>
          <dd class="text-primary">{{ profile.verified }}</dd>
        </div>
      </dl>
    </aside>

    <section
      class="min-w-0 rounded-xl border border-outline-variant bg-surface-container p-6 lg:col-span-8 lg:p-8"
    >
      <header
        class="mb-6 flex flex-wrap items-center justify-between gap-3 border-b border-outline-variant pb-5"
      >
        <div>
          <h2 class="font-headline text-title-lg">基本资料与联系方式</h2>
          <p class="mt-1 text-body-md text-on-surface-variant">
            用于订单通知、电子发票开具及专属硬件权益核验
          </p>
        </div>
        <button type="button" class="store-button" @click="edit">
          <span class="material-symbols-outlined" aria-hidden="true">edit</span>编辑资料
        </button>
      </header>
      <p
        v-if="saved"
        role="status"
        class="mb-6 rounded-md border border-primary/40 bg-primary-container p-4 text-body-md text-on-primary-container"
      >
        个人资料已更新。
      </p>
      <form ref="form" class="flex flex-col gap-5" novalidate @submit.prevent="save">
        <div class="grid gap-5 sm:grid-cols-2">
          <div v-for="field in fields" :key="field.key" class="flex min-w-0 flex-col gap-2">
            <label :for="'profile-' + field.key" class="text-label-lg"
              >{{ field.label
              }}<span v-if="field.required" class="ml-1 text-primary" aria-hidden="true">*</span></label
            >
            <input
              :id="'profile-' + field.key"
              v-model="draft[field.key]"
              :name="field.key"
              :type="field.type"
              :required="field.required"
              :aria-invalid="Boolean(errors[field.key])"
              :aria-describedby="errors[field.key] ? 'error-' + field.key : undefined"
              class="store-input w-full"
              :class="{ 'font-mono': field.type !== 'text', 'border-error': errors[field.key] }"
            />
            <p
              v-if="errors[field.key]"
              :id="'error-' + field.key"
              role="alert"
              class="text-label-md text-error"
            >
              {{ errors[field.key] }}
            </p>
          </div>
        </div>
        <div class="flex flex-col gap-2">
          <label for="profile-bio" class="text-label-lg">极客签名 / 设备偏好</label>
          <textarea id="profile-bio" v-model="draft.bio" rows="3" class="store-input w-full" />
        </div>
        <div class="flex flex-wrap justify-end gap-3 border-t border-outline-variant pt-4">
          <button type="button" class="store-button px-5 py-3" @click="reset">取消</button>
          <button type="submit" class="store-button-primary px-5 py-3">保存修改</button>
        </div>
      </form>
    </section>
  </div>
</template>
