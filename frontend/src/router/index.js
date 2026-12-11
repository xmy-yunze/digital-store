import { createRouter, createWebHistory } from 'vue-router'

import HomeView from '../views/HomeView.vue'
import ProductsView from '../views/ProductsView.vue'
import ShoppingView from '../views/ShoppingView.vue'
import UserView from '../views/UserView.vue'
import ProductListView from '../views/products/ProductListView.vue'
import ProductDetailView from '../views/products/ProductDetailView.vue'
import CartView from '../views/shopping/CartView.vue'
import OrdersView from '../views/shopping/OrdersView.vue'
import ProfileView from '../views/user/ProfileView.vue'

const routes = [
  { path: '/', component: HomeView },

  { path: '/products', component: ProductsView },
  { path: '/products/list', component: ProductListView },
  { path: '/products/detail', component: ProductDetailView },

  { path: '/shopping', component: ShoppingView },
  { path: '/shopping/cart', component: CartView },
  { path: '/shopping/orders', component: OrdersView },

  { path: '/user', component: UserView },
  { path: '/user/profile', component: ProfileView },
]

const router = createRouter({
  history: createWebHistory(),
  routes,
  scrollBehavior(to, from, savedPosition) {
    if (savedPosition) return savedPosition
    if (to.hash) return { el: to.hash, top: 112 }
    if (to.path === from.path && to.path !== '/products/detail') return false
    return { top: 0 }
  },
})

export default router
