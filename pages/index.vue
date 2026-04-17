<template>
  <div>
  

    <!-- BUSCADOR -->
    <input v-model="search" placeholder="Buscar..." class="input"/>

    <!-- SECCIÓN HOMBRE -->
    <h2>Hombre</h2>
    <div class="grid">
      <ProductCard
        v-for="p in hombres"
        :key="p.id"
        :product="p"
      />
    </div>

    <!-- SECCIÓN MUJER -->
    <h2>Mujer</h2>
    <div class="grid">
      <ProductCard
        v-for="p in mujeres"
        :key="p.id"
        :product="p"
      />
    </div>

  </div>
</template>

<script setup>
import { ref, onMounted, computed } from "vue"
import ProductCard from "@/components/ProductCard.vue"

const products = ref([])
const search = ref("")

onMounted(async () => {
  const res = await fetch("https://fakestoreapi.com/products")
  products.value = await res.json()
})

// FILTRO GENERAL
const filtrados = computed(() => {
  return products.value.filter(p =>
    p.title.toLowerCase().includes(search.value.toLowerCase())
  )
})

// SECCIONES
const hombres = computed(() => {
  return filtrados.value.filter(p => p.category === "men's clothing")
})

const mujeres = computed(() => {
  return filtrados.value.filter(p => p.category === "women's clothing")
})
</script>

<style>
.input {
  margin: 20px;
  padding: 10px;
  width: 300px;
}

.grid {
  display: grid;
  grid-template-columns: repeat(auto-fill, minmax(220px, 1fr));
  gap: 20px;
  padding: 20px;
}
</style>