<script setup>
import { ref } from 'vue'
import { useAuthStore } from '../stores/auth'
import { useRouter } from 'vue-router'

const authStore = useAuthStore()
const router = useRouter()

const email = ref('')
const password = ref('')

const unLogin = async () => {
  const exito = await authStore.login({ email: email.value, password: password.value })
  if (exito) {
    router.push('/dashboard')
  }
}
</script>

<template>
  <div class="auth-container">
    <h2>Iniciar Sesión</h2>
    <p v-if="authStore.errorMessage" class="error">{{ authStore.errorMessage }}</p>
    
    <form @submit.prevent="unLogin">
      <input type="email" v-model="email" placeholder="Correo electrónico" required />
      <input type="password" v-model="password" placeholder="Contraseña" required />
      
      <button type="submit" :disabled="authStore.loading">
        {{ authStore.loading ? 'Cargando...' : 'Ingresar' }}
      </button>
    </form>
    <p>¿No tienes cuenta? <router-link to="/register">Regístrate aquí</router-link></p>
  </div>
</template>