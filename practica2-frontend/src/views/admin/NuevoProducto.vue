<script setup>
import { ref } from 'vue'
import { useRouter } from 'vue-router'
import axios from 'axios'

const router = useRouter()
const nuevoProducto = ref({
  nombre: '',
  descripcion: '',
  precio: 0,
  stock: 0
})

const crearProducto = async () => {
  try {
    await axios.post('http://localhost:8000/api/productos', nuevoProducto.value)
    alert('¡Producto creado con éxito!')
    router.push('/admin/productos')
  } catch (error) {
    alert('Error al crear el producto.')
  }
}
</script>

<template>
  <div class="form-box">
    <h3>Registrar Nuevo Producto en Inventario</h3>
    <form @submit.prevent="crearProducto" class="vertical-form">
      <div class="form-group">
        <label>Nombre del Producto:</label>
        <input v-model="nuevoProducto.nombre" type="text" placeholder="Ej. Laptop Asus" required />
      </div>
      <div class="form-group">
        <label>Descripción:</label>
        <textarea v-model="nuevoProducto.descripcion" placeholder="Detalles del producto..." required></textarea>
      </div>
      <div class="form-group">
        <label>Precio ($):</label>
        <input v-model.number="nuevoProducto.precio" type="number" step="0.01" required />
      </div>
      <div class="form-group">
        <label>Stock Inicial:</label>
        <input v-model.number="nuevoProducto.stock" type="number" required />
      </div>
      <button type="submit" class="btn-save">Guardar e Ir al Inventario</button>
    </form>
  </div>
</template>

<style scoped>
.form-box { background: white; padding: 30px; border-radius: 8px; border: 1px solid #e2e8f0; max-width: 500px; }
h3 { margin-top: 0; color: #1e293b; padding-bottom: 10px; border-bottom: 2px solid #f1f5f9; }
.vertical-form { display: flex; flex-direction: column; gap: 15px; }
.form-group { display: flex; flex-direction: column; gap: 5px; }
.form-group label { font-weight: 600; color: #475569; font-size: 0.9rem; }
.form-group input, .form-group textarea { padding: 10px; border: 1px solid #cbd5e1; border-radius: 6px; font-size: 1rem; }
.form-group textarea { resize: vertical; height: 80px; }
.btn-save { background: #3b82f6; color: white; border: none; padding: 12px; border-radius: 6px; font-weight: bold; cursor: pointer; font-size: 1rem; margin-top: 10px; }
.btn-save:hover { background: #2563eb; }
</style>