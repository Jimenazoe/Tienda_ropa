import { ref } from "vue"

const cart = ref([])

export const useCart = () => {

  const addToCart = (product) => {
    cart.value.push(product)
  }

  const removeFromCart = (index) => {
    cart.value.splice(index, 1)
  }

  return {
    cart,
    addToCart,
    removeFromCart
  }
}