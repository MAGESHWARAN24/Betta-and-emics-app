import connectDB from "@/config/db"
import authSeller from "@/lib/authSeller"
import Product from "@/models/Product"
import User from "@/models/User"
import { getAuth } from "@clerk/nextjs/server"
import { v2 as cloudinary } from "cloudinary"
import { NextResponse } from "next/server"

export async function POST(request)
{
    try
    {
        const { userId } = await getAuth(request)
        const { cartItems } = await request.json()
        const user = await User.findById(userId)
        user.cartItems = cartItems
        await user.save()

        return NextResponse.json({ success: true })
    }
    catch (error)
    {
        return NextResponse.json({ success: true, message: error.message })
    }
}
