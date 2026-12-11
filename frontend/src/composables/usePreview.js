import { readonly, ref } from 'vue'

const message = ref('')

export const previewMessage = readonly(message)

export function showPreview(label) {
  message.value = `${label}将在后续开放。`
}

export function dismissPreview() {
  message.value = ''
}
