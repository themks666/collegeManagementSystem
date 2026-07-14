import mongoose from "mongoose"

export const connectDb = async ()=>{
    try {
        await mongoose.connect(process.env.DATABASE_URL)
        console.log("Connected to database");
    } catch (error) {
        console.log(error);
        
    }
}