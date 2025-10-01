import { Product } from '@/app/shared/types/product'
import Image from 'next/image'

type ProductItemProps = {
    className?: string
    product: Product
    onAddToCartClicked?: (product: Product) => void
}

export default function ProductItem({ className, product, onAddToCartClicked }: ProductItemProps) {
    return <div className={className}>
        <div className="border-2 border-gray-200 rounded-2xl pb-7 bg-worldpeasbg-50 overflow-hidden">
            <div className="relative w-full h-96">
                <Image src={product.img} alt="" fill style={{ objectFit: "cover" }} />
            </div>
            <div className="p-6 mb-2">
                <div className="font-semibold text-xl mb-1">{product.name}</div>
                <div className="font-semibold text-xl text-greenbold-600 mb-4">${product.price} / {product.unit}</div>
                <div className="text-sm">{product.description}</div>
            </div>
            <div className="text-center">
                <button className="bg-greenbold-600 text-white py-3 px-5 rounded-md cursor-pointer" onClick={() => onAddToCartClicked?.(product)}>Add to cart</button>
            </div>
        </div>
    </div>
}