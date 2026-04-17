<template>
  <div class="cart">
    <h2>Carrito</h2>

    <div v-for="(item, i) in cart" :key="i">
      <p>{{ item.title }}</p>
      <button @click="removeFromCart(i)">❌</button>
    </div>
  </div>
</template>

<script setup>
import { useCart } from "@/composables/useCart"
const { cart, removeFromCart } = useCart()
</script>

<style>
.cart {
  position: fixed;
  right: 0;
  top: 0;
  width: 300px;
  background: white;
  height: 100vh;
  padding: 20px;
}
</style>