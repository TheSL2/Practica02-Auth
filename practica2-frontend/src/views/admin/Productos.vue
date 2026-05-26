<script setup>
import { ref, onMounted } from 'vue'
import { useAuthStore } from '@/stores/auth'
import axios from 'axios'

const authStore = useAuthStore()
const productos = ref([])
const cargando = ref(true)
const errorMsg = ref('')

const nuevoProducto = ref({
  nombre: '',
  descripcion: '',
  precio: 0,
  stock: 0
})

const cargarProductosAdmin = async () => {
  try {
    const response = await axios.get('http://localhost:8000/api/productos')
    productos.value = response.data
  } catch (error) {
    console.error(error)
    errorMsg.value = 'No se pudieron cargar los productos. Verifica tu sesión.'
  } finally {
    cargando.value = false
  }
}

const crearProducto = async () => {
  try {
    await axios.post('http://localhost:8000/api/productos', nuevoProducto.value)
    nuevoProducto.value = { nombre: '', descripcion: '', precio: 0, stock: 0 }
    await cargarProductosAdmin()
    alert('¡Producto creado con éxito en el panel administrativo!')
  } catch (error) {
    alert('Error al crear el producto.')
  }
}

onMounted(() => {
  cargarProductosAdmin()
})
</script>

<template>
  <div class="admin-productos-container">
    <div class="form-box">
      <h3>Agregar Nuevo Producto</h3>
      <form @submit.prevent="crearProducto" class="grid-form">
        <input v-model="nuevoProducto.nombre" type="text" placeholder="Nombre" required />
        <input v-model="nuevoProducto.descripcion" type="text" placeholder="Descripción" required />
        <input v-model.number="nuevoProducto.precio" type="number" step="0.01" placeholder="Precio" required />
        <input v-model.number="nuevoProducto.stock" type="number" placeholder="Stock" required />
        <button type="submit" class="btn-add">Guardar Producto</button>
      </form>
    </div>

    <div class="table-box">
      <h3>Inventario Actual de la API</h3>
      <p v-if="cargando" class="info-text">Cargando inventario seguro...</p>
      <p v-else-if="errorMsg" class="error-text">⚠️ {{ errorMsg }}</p>
      
      <table v-else class="admin-table">
        <thead>
          <tr>
            <th>ID</th>
            <th>Nombre</th>
            <th>Descripción</th>
            <th>Precio</th>
            <th>Stock</th>
          </tr>
        </thead>
        <tbody>
          <tr v-for="prod in productos" :key="prod.id">
            <td>{{ prod.id }}</td>
            <td class="font-bold">{{ prod.nombre }}</td>
            <td>{{ prod.descripcion }}</td>
            <td class="text-green">${{ prod.precio }}</td>
            <td>{{ prod.stock }} u</td>
          </tr>
        </tbody>
      </table>
    </div>
  </div>
</template>

<style scoped>
.admin-productos-container { display: flex; flex-direction: column; gap: 30px; }
.form-box, .table-box { background: white; padding: 25px; border-radius: 8px; border: 1px solid #e2e8f0; }
h3 { margin-top: 0; color: #1e293b; border-bottom: 2px solid #f1f5f9; padding-bottom: 10px; }
.grid-form { display: grid; grid-template-columns: repeat(auto-fit, minmax(200px, 1fr)); gap: 15px; align-items: center; }
.grid-form input { padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 0.95rem; }
.btn-add { background: #10b981; color: white; border: none; padding: 11px; border-radius: 6px; font-weight: bold; cursor: pointer; }
.admin-table { width: 100%; border-collapse: collapse; margin-top: 15px; text-align: left; }
.admin-table th, .admin-table td { padding: 12px 15px; border-bottom: 1px solid #e2e8f0; }
.admin-table th { background: #f8fafc; color: #64748b; font-weight: 600; }
.font-bold { font-weight: bold; color: #334155; }
.text-green { color: #10b981; font-weight: bold; }
.info-text { color: #64748b; font-style: italic; }
.error-text { color: #ef4444; }
</style>