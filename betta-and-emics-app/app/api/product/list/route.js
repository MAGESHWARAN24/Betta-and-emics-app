import connectDB from '@/config/db'
import authSeller from '@/lib/authSeller'
import Product from '@/models/Product'
import { getAuth } from '@clerk/nextjs/server'
import { NextResponse } from "next/server"

export async function GET(request)
{
    try
    {
        await connectDB()
        const products = await Product.find({})
        console.log(products)
        return NextResponse.json({ success: true, message: "not authoried", products })
    }
    catch (error)
    {
        return NextResponse.json({ success: true, message: error.message })
    }
}
