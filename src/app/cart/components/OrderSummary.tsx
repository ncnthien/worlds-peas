import { OrderSummary } from "@/app/shared/types/cart"
import Image from "next/image"

export default function OrderSummaryTable({ orderSummary }: { orderSummary?: OrderSummary }) {

    return <div>
        <div className="border-2 rounded-xl border-gray-200 p-6 bg-worldpeasbg-50">
            <div className="font-semibold mb-8 text-xl">Order summary</div>
            <div className="mb-8">
                <div className="flex justify-between mb-4">
                    <div>Subtotal</div>
                    <div>${orderSummary?.subtotal ? Number(orderSummary.subtotal).toFixed(2) : ""}</div>
                </div>
                <div className="flex justify-between mb-4">
                    <div>Shipping</div>
                    <div>${orderSummary?.shipping ? Number(orderSummary.shipping).toFixed(2) : ""}</div>
                </div>
                <div className="flex justify-between mb-4">
                    <div>Tax</div>
                    <div>${orderSummary?.tax ? Number(orderSummary.tax).toFixed(2) : ""}</div>
                </div>
                <div className="flex justify-between font-semibold">
                    <div>Total</div>
                    <div>${orderSummary?.total ? Number(orderSummary.total).toFixed(2) : ""}</div>
                </div>
            </div>
            <button className="flex w-full justify-between p-3 bg-greenbold-600 rounded-md text-white font-semibold">
                <div>Continue to payment</div>
                <div className="relative w-8"><Image src="/arrow.svg" alt="" fill /></div>
            </button>
        </div>
    </div>
}