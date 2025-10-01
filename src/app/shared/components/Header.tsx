'use client'

import Link from "next/link"
import { newsreader500 } from "../fonts/newreader"
import { useContext } from "react"
import { CartContext } from "@/app/contexts/cart"

export function Header() {
    const { cart } = useContext(CartContext)

    const cartQuantity = cart?.products.reduce((total, product) => total + product.quantity, 0) ?? 0
    const cartButtonText = cartQuantity ? `Basket (${cartQuantity})` : 'Basket'

    const menu = [
        { href: "/products", content: 'Shop' },
        { href: "/", content: 'Newstand' },
        { href: "/", content: 'Who we are' },
        { href: "/", content: 'My profile' },
        { href: "/cart", content: cartButtonText, className: "text-white bg-greenbold-600 px-6 py-3.5 rounded font-semibold" }
    ]

    return (<div>
        <div className="px-24">
            <div className="flex justify-between items-center py-8">
            <div className={`text-greenbold-600 text-[32px] ${newsreader500.className} leading-none`}>World Peas</div>
            <div className="flex items-center gap-12 text-black">
                {
                    menu.map(nav => (
                        <Link key={nav.content} href={nav.href} className={nav.className}>{nav.content}</Link>
                    ))
                }
            </div>
            </div>
        </div>
    </div>)
}