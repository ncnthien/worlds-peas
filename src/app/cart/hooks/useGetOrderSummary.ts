import { OrderSummary } from "@/app/shared/types/cart";
import { useEffect, useState } from "react";

export function useGetOrderSummary() {
  const [orderSummary, setOrderSummary] = useState<OrderSummary>();

  const fetchOrderSummary = () => {
    fetch("http://localhost:3000/api/order-summary")
      .then((res) => res.json())
      .then((data) => setOrderSummary(data));
  };

  useEffect(() => {
    fetchOrderSummary();
  }, []);

  return { data: orderSummary, refetchOrderSummary: fetchOrderSummary };
}
