<template>
  <div class="card">
    <img :src="product.image" />

    <h3>{{ product.title }}</h3>
    <p>$ {{ product.price }}</p>

    <button @click="addToCart(product)">
      Agregar
    </button>

    <NuxtLink :to="`/product/${product.id}`">
      Ver detalle
    </NuxtLink>
  </div>
</template>

<script setup>
import { useCart } from "@/composables/useCart"
const { addToCart } = useCart()

defineProps({ product: Object })
</script>

<style>
.card {
  background: white;
  padding: 15px;
  border-radius: 12px;
  text-align: center;
  transition: 0.3s;
}

.card:hover {
  transform: scale(1.05);
}

button {
  background: black;
  color: white;
  padding: 8px;
  margin-top: 10px;
}
</style>