import connectDB from "@/config/db";
import Address from "@/models/Address";
import User from "@/models/User";
import { getAuth } from "@clerk/nextjs/server";
import { NextResponse } from "next/server";

export async function POST(request)
{
    try
    {
        const { userId } = await getAuth(request)
        const address = await request.json()
        await connectDB()
        const newAddress = await Address.create({ ...address, userId })

        return NextResponse.json({ success: true, message: "Address created", newAddress })
    }
    catch (error)
    {
        console.log(error)
        return NextResponse.json({ success: false, message: error.message })
    }
}