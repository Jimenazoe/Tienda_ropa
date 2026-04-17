<template>
  <div v-if="product">
    <img :src="product.image" width="200" />

    <h2>{{ product.title }}</h2>

    <p>{{ product.description }}</p>

    <p><b>$ {{ product.price }}</b></p>
  </div>
</template>

<script setup>
import { useRoute } from "vue-router"
import { ref, onMounted } from "vue"

const route = useRoute()
const product = ref(null)

onMounted(async () => {
  const res = await fetch(`https://fakestoreapi.com/products/${route.params.id}`)
  product.value = await res.json()
})
</script>