import { ProductWithWantity } from "@/app/shared/types/cart"
import Image from "next/image"

interface CartItemProps {
    className?: string
    product: ProductWithWantity
}

export default function CartItem({ className, product }: CartItemProps) {
    return <div className={className}>
        <div className="flex rounded-xl border-2 border-gray-200 overflow-hidden">
            <div className="w-40 aspect-square relative">
                <Image src={product.img} alt="" fill style={{ objectFit: "cover" }} />
            </div>
            <div className="flex justify-between items-start p-6 flex-grow bg-worldpeasbg-50">
                <div>
                    <div className="font-semibold text-xl mb-1">{product.name}</div>
                    <div className="text-greenbold-600 font-semibold text-xl mb-3">${product.price} / {product.unit}</div>
                    <div className="bg-white w-32 border-2 border-gray-200 py-2 px-4 rounded-full flex justify-between">
                        <div className="font-semibold">{product.quantity} {product.unit}</div>
                        <div className="relative w-4">
                            <Image src="/pencil.svg" alt="" fill />
                        </div>
                    </div>
                </div>
                <div className="font-semibold">${product.price * product.quantity}</div>
            </div>
        </div>
    </div>
}