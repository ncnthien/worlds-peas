'use client'

import ProductItem from "./components/ProductItem";
import { useGetProducts } from "@/app/products/hooks/useGetProducts"
import { newsreader400 } from "@/app/shared/fonts/newreader";
import { useContext } from "react";
import { CartContext } from "../contexts/cart";
import { Product } from "@/app/shared/types/product";

export default function Products() {
    const { addToCart, refetchCart } = useContext(CartContext)
    const { data: products } = useGetProducts()

    const tags = [
        {
            name: 'Default',
            isActive: true
        },
        {
            name: 'A-Z',
            isActive: false
        },
        {
            name: 'List view',
            isActive: false
        }
    ]

    const handleAddToCart = async (product: Product) => {
        await addToCart(product.id)
        refetchCart()
    }

    return <div className="text-black">
        <div className="flex justify-between items-center gap-8 mb-4 mt-10">
            <div className="flex items-end gap-6">
                <div className={`${newsreader400.className} text-6xl leading-[46px]`}>Produce</div>
                <div className="text-xl">Fresh -- August 21, 2023</div>
            </div>
            <div className="flex gap-2">
                {tags.map(tag => (
                    <div key={tag.name} className={`font-semibold border-2 border-gray-200 py-2 px-4 rounded-full ${tag.isActive ? "bg-greenbold-600 text-white" : ""}`}>{tag.name}</div>
                ))}
            </div>
        </div>
        <div className="border-t border-gray-200" />
        <div className="flex gap-5 pt-8">
            {products.map(product => (
                <ProductItem key={product.id} className="w-1/3" product={product} onAddToCartClicked={handleAddToCart} />
            ))}
        </div>
    </div>
}