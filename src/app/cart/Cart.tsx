'use client';
import { useContext } from "react";
import { CartContext } from "../contexts/cart";
import { newsreader400 } from "../shared/fonts/newreader";
import CartItem from "./components/CartItem";
import OrderSummary from "./components/OrderSummary";


export default function Cart() {
    const { cart, cartQuantity } = useContext(CartContext);
    const { clearCart } = useClearCart();

    return <div className="text-black">
        <div className="flex items-end gap-5 mb-4 mt-10">
            <div className={`${newsreader400.className} text-6xl leading-[46px]`}>Basket</div>
            {cartQuantity ? <div className="text-xl">{cartQuantity} items</div> : null}
        </div>
        <div className="border-t border-gray-200" />
        <div className="flex items-between gap-5 pt-8">
            <div className="w-2/3 flex flex-col gap-5">
                {cart?.products.map(product => <CartItem key={product.id} product={product} />)}
            </div>
            <div className="flex-grow">
                {cartQuantity ? <OrderSummary /> : null}
            </div>
        </div>
    </div>;
}
