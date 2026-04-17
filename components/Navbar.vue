<template>
  <nav class="nav">
    <h1>Fashion Zoe's</h1>

    <button @click="$emit('toggleCart')">
      🛒 ({{ cart.length }})
    </button>
  </nav>
</template>

<script setup>
import { useCart } from "@/composables/useCart"
const { cart } = useCart()
</script>

<style>
.nav {
  display: flex;
  justify-content: space-between;
  padding: 15px;
  background: black;
  color: white;
}
</style>