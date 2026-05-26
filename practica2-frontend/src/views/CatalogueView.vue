<script setup>
import { ref, computed, onMounted } from 'vue'
import axios from 'axios'
import { useCarritoStore } from '../stores/carrito'

const productos = ref([])
const cargando = ref(true)
const busqueda = ref('')
const carrito = useCarritoStore()

onMounted(async () => {
  try {
    const response = await axios.get('http://localhost:8000/api/productos')
    productos.value = response.data
  } catch (error) {
    console.error('Error al cargar el catálogo:', error)
  } finally {
    cargando.value = false
  }
})

const productosFiltrados = computed(() =>
  productos.value.filter(p =>
    p.nombre.toLowerCase().includes(busqueda.value.toLowerCase())
  )
)
</script>

<template>
  <div class="catalogo-container">
    <h2>Catálogo de Productos</h2>

    <div class="search-box">
      <input 
        v-model="busqueda" 
        type="text" 
        placeholder="Buscar producto por nombre..."
        class="search-input"
      />
    </div>

    <div v-if="cargando" class="loading">Cargando catálogo...</div>

    <div v-else>
      <p v-if="productosFiltrados.length === 0" class="no-results">
        No se encontraron productos que coincidan con "{{ busqueda }}".
      </p>

      <div class="products-grid">
        <div v-for="producto in productosFiltrados" :key="producto.id" class="product-card">
          <div>
            <h3>{{ producto.nombre }}</h3>
            <p class="description">{{ producto.descripcion }}</p>
            <p class="precio">${{producto.precio }}</p>
            <p class="stock">Disponibles: {{ producto.stock }}</p>
          </div>
          
          <div class="acciones-card">
            <router-link :to="'/catalogo/' + producto.id" class="btn-detail">
              Ver Detalles
            </router-link>

            <button @click="carrito.agregar(producto)" class="btn-cart">
              <template v-if="carrito.cantidadDeProducto(producto.id) > 0">
                En carrito ({{ carrito.cantidadDeProducto(producto.id) }})
              </template>
              <template v-else>
                Agregar al carrito
              </template>
            </button>
          </div>
        </div>
      </div>
    </div>

    <div class="back-home">
      <router-link to="/">Inicio</router-link>
    </div>
  </div>
</template>

<style scoped>
.catalogo-container { max-width: 1000px; margin: 0 auto; padding: 20px; font-family: sans-serif; }
h2 { color: #1e293b; border-bottom: 2px solid #e2e8f0; padding-bottom: 10px; margin-bottom: 20px; }
.search-box { margin-bottom: 25px; }
.search-input { width: 100%; padding: 12px 16px; border-radius: 8px; border: 1px solid #cbd5e1; font-size: 1rem; box-sizing: border-box; }
.search-input:focus { border-color: #3b82f6; outline: none; box-shadow: 0 0 0 3px rgba(59, 130, 246, 0.15); }
.products-grid { display: grid; grid-template-columns: repeat(auto-fit, minmax(280px, 1fr)); gap: 20px; }
.product-card { background: white; padding: 20px; border-radius: 8px; border: 1px solid #e2e8f0; display: flex; flex-direction: column; justify-content: space-between; }
.product-card h3 { margin: 0 0 8px 0; color: #1e293b; }
.description { color: #64748b; font-size: 0.95rem; margin-bottom: 12px; line-height: 1.4; }
.precio { font-size: 1.3rem; font-weight: bold; color: #10b981; margin: 0 0 4px 0; }
.stock { font-size: 0.85rem; color: #94a3b8; margin-bottom: 15px; }

.acciones-card {
  display: flex;
  gap: 10px;
  margin-top: auto;
}
.btn-detail, .btn-cart {
  flex: 1;
  display: block;
  text-align: center;
  padding: 10px;
  border-radius: 6px;
  font-weight: bold;
  font-size: 0.9rem;
  border: none;
  cursor: pointer;
  box-sizing: border-box;
}
.btn-detail { background: #3b82f6; color: white; text-decoration: none; }
.btn-detail:hover { background: #2563eb; }

/* Estilo del botón de añadir al carrito */
.btn-cart { background: #10b981; color: white; }
.btn-cart:hover { background: #059669; }

.loading, .no-results { text-align: center; color: #64748b; font-style: italic; padding: 40px 0; }
.back-home { margin-top: 30px; text-align: center; }
.back-home a { color: #64748b; text-decoration: none; font-weight: 500; }
.back-home a:hover { color: #1e293b; }
</style>