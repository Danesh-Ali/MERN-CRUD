import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();

const DB_URL = process.env.MONGODB_URL || "mongodb://127.0.0.1:27017/CRUD";

export const connectDB = async () => {
    try {

        mongoose.connect(DB_URL)
        console.log("Database connected")

    } catch (error) {
        console.log("Data ERROR: ", error)
    }
}