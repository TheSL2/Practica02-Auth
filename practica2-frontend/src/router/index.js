import { createRouter, createWebHistory } from 'vue-router'
import { useAuthStore } from '@/stores/auth'

const routes = [

  { 
    path: '/', 
    component: () => import('@/views/HomeView.vue')
  },
  { 
    path: '/catalogo', 
    component: () => import('@/views/CatalogueView.vue')
  },
  { 
    path: '/catalogo/:id', 
    component: () => import('@/views/ProductoDetalle.vue'),
    props: true
  },
  { 
    path: '/login', 
    name: 'login', 
    component: () => import('@/views/LoginView.vue')
  },

  {
    path: '/admin',
    component: () => import('@/layouts/AdminLayout.vue'),
    meta: { requiresAuth: true },
    children: [
      { 
        path: '', 
        name: 'admin-dashboard', 
        component: () => import('@/views/admin/Dashboard.vue')
      },
      { 
        path: 'productos', 
        component: () => import('@/views/admin/Productos.vue')
      },
      { path: 'nuevo', 
        name: 'admin-nuevo', 
        component: () => import('@/views/admin/NuevoProducto.vue') 
      }
    ]
  },
  {
    path: '/register',
    name: 'register',
    component: () => import('../views/RegisterView.vue')
  },
  {
    path: '/carrito',
    name: 'carrito',
    component: () => import('../views/CartView.vue')
  },

  { 
    path: '/:pathMatch(.*)*', 
    name: 'NotFound', 
    component: () => import('@/views/NotFound.vue')
  }
]

const router = createRouter({
  history: createWebHistory(import.meta.env.BASE_URL),
  routes
})

router.beforeEach(async (to, from, next) => {
  const authStore = useAuthStore()

  if (to.meta.requiresAuth && !authStore.isAuthenticated) {
  
    return next({ path: '/login', query: { redirect: to.fullPath } })
  }

  next()
})

export default router