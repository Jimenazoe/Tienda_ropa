<template>
  <div>
    <Navbar @toggleCart="showCart = !showCart"/>

    <Cart v-if="showCart"/>

    <main>
      <slot />
    </main>
  </div>
</template>

<script setup>
import Navbar from "@/components/Navbar.vue"
import Cart from "@/components/Cart.vue"
import { ref } from "vue"

const showCart = ref(false)
</script>

<style>
body {
  margin: 0;
  font-family: Arial;
  background: #f5f5f5;
}
</style>