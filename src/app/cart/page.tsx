'use client';

import CartItem from "./components/CartItem";
import OrderSummary from "./components/OrderSummary";
import { newsreader400 } from "../shared/fonts/newreader";
import { useContext } from "react";
import { CartContext } from "../contexts/cart";
import { useClearCart } from "./hooks/useClearCart";
import { useGetOrderSummary } from "./hooks/useGetOrderSummary";

export default function Cart() {
    const { cart, cartQuantity, refetchCart } = useContext(CartContext)
    const { clearCart } = useClearCart()
    const { data: orderSummary, refetchOrderSummary } = useGetOrderSummary()

    const handleClearAll = async () => {
        await clearCart()
        refetchCart()
        refetchOrderSummary()
    }

    return <div className="text-black">
        <div className="flex items-end gap-5 mb-4 mt-10">
            <div className={`${newsreader400.className} text-6xl leading-[46px]`}>Basket</div>
            {cartQuantity ? <div className="text-xl">{cartQuantity} items</div> : null}
        </div>
        <div className="border-t border-gray-200" />
        <div className="flex items-between gap-5 pt-8">
            <div className="w-2/3 flex flex-col gap-5">
                {cart?.products.map(product => <CartItem key={product.id} product={product}/>)}
                {cart && cart.products.length > 0 ? <div className="text-center">
                    <button className="text-white font-semibold bg-greenbold-600 rounded-md px-6 py-3 cursor-pointer" onClick={handleClearAll}>Clear all</button>
                </div> : null}
            </div>
            <div className="flex-grow">
                {cartQuantity ? <OrderSummary orderSummary={orderSummary} /> : null }
            </div>
        </div>
    </div>
}