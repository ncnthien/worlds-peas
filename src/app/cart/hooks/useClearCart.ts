export function useClearCart() {
  const clearCart = () => {
    return fetch("http://localhost:3000/api/cart", { method: "DELETE" });
  };

  return { clearCart };
}
