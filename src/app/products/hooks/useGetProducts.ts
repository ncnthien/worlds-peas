import { Product } from "@/app/shared/types/product";
import { useEffect, useState } from "react";

export function useGetProducts() {
  const [products, setProducts] = useState<Product[]>([]);

  const fetchProducts = () => {
    fetch("http://localhost:3000/api/products")
      .then((res) => res.json())
      .then(({ data }) => setProducts(data));
  };

  useEffect(() => {
    fetchProducts();
  }, []);

  return { data: products };
}
