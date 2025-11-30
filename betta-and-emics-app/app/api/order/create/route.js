import { inngest } from "@/config/inngest";
import Product from "@/models/Product";
import User from "@/models/User";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request)
{
    try
    {
        const { userId } = getAuth(request)
        const { address, items } = await request.json()

        if (!address || items.length === 0)
        {
            return NextResponse.json({ success: false, message: "Invalid data" })
        }

        const amount = await items.reduce(async (acc, curr) =>
        {
            const product = await Product.findById(curr.product)
            return await acc + product.offerPrice * curr.quantity
        }, 0)

        const data = await inngest.send({
            name: 'order/created',
            data: {
                userId,
                address,
                items,
                amount,
                date: Date.now()
            }
        })

        console.log(data)

        const user = await User.findById(userId)
        user.cartItems = {}
        await user.save();

        return NextResponse.json({ success: true, message: "Order placed" })
    }
    catch (error)
    {
        console.log(error)
        return NextResponse.json({ success: false, message: error.message })
    }
}