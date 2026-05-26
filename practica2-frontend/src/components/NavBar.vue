<script setup>
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const salir = async () => {
  await authStore.logout()
  router.push('/login')
}
</script>

<template>
  <nav class="navbar">
    <span v-if="authStore.user">Hola, <strong>{{ authStore.user.name }}</strong></span>
    <span v-else>Cargando...</span>
    
    <button @click="salir" class="btn-logout">Cerrar Sesión</button>
  </nav>
</template>