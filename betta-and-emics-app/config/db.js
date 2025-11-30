import mongoose from "mongoose";

let cached = global.mongoose;

if (!cached)
{
    cached = global.mongoose = { conn: null, promise: null }
}

async function connectDB()
{
    if (cached.connn)
    {
        return cached.connn
    }

    if (!cached.promise)
    {
        const opts = {
            bufferCommands: false
        }

        cached.promise = mongoose.connect(`${process.env.MONGODB_URI}`, opts).then(mongoose => mongoose)
    }

    cached.conn = await cached.promise

    console.log(cached)

    return cached.conn;
}

export default connectDB