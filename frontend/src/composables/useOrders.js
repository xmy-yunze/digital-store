import { ref, readonly } from 'vue'

const items = ref([])

export const orderList = readonly(items)