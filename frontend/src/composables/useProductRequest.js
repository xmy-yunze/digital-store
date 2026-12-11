import { ref, shallowRef, watch } from 'vue'

export function useProductRequest(input, load) {
  const data = shallowRef(null)
  const pending = ref(true)
  const failed = ref(false)
  const attempt = ref(0)

  watch(
    [input, attempt],
    async ([value], _, onCleanup) => {
      let stale = false
      onCleanup(() => {
        stale = true
      })
      data.value = null
      pending.value = true
      failed.value = false

      try {
        const result = await load(value)
        if (!stale) data.value = result
      } catch {
        if (!stale) failed.value = true
      } finally {
        if (!stale) pending.value = false
      }
    },
    { immediate: true },
  )

  function retry() {
    attempt.value += 1
  }

  return { data, pending, failed, retry }
}
