import { Inngest } from "inngest";
import connectDB from "./db";
import User from "@/models/User";
import Order from "@/models/Order";

// Create a client to send and receive events
export const inngest = new Inngest({ id: "betta-and-emics-app", eventKey: process.env.INNGEST_EVENT_KEY });

export const syncUserCreate = inngest.createFunction(
    {
        id: "sync-user-from-clerk"
    },
    {
        event: 'clerk/user.created',
    },
    async ({ event }) =>
    {
        const { id, first_name, last_name, email_addresses, image_url } = event.data
        const userData = {
            _id: id,
            email: email_addresses[0].email_address,
            name: first_name + ' ' + last_name,
            imageUrl: image_url
        }
        await connectDB()
        await User.create(userData)
    }
)


export const syncUserUpdate = inngest.createFunction(
    {
        id: "update-sync-user-from-clerk"
    },
    {
        event: 'clerk/user.updated',
    },
    async ({ event }) =>
    {
        const { id, first_name, last_name, email_addresses, image_url } = event.data
        const userData = {
            _id: id,
            email: email_addresses[0].email_address,
            name: first_name + ' ' + last_name,
            imageUrl: image_url
        }
        console.log(userData, 'update')
        await connectDB()
        console.log(userData)
        await User.findByIdAndUpdate(id, userData)
    }
)

export const syncUserDelete = inngest.createFunction(
    {
        id: "delete-sync-user-from-clerk"
    },
    {
        event: 'clerk/user.deleted',
    },
    async ({ event }) =>
    {
        const { id } = event.data

        await connectDB()
        await User.findByIdAndDelete(id)
    }
)


export const createUserOrder = inngest.createFunction(
    {
        id: 'betta-and-emics-app-create-user-order',
        batchEvents: {
            maxSize: 5,
            timeout: '5s'
        }
    },
    {
        event: {
            id: 'order/created'
        }
    },
    async ({ events }) =>
    {
        const orders = events.map((event) =>
        {
            return {
                userId: event.data.userId,
                items: event.data.items,
                amount: event.data.amount,
                address: event.data.address,
                date: event.data.date
            }
        })

        console.log(orders)

        await connectDB()
        await Order.insertMany(orders)

        return { success: true, processed: orders.length }
    }
)