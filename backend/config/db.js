import mongoose from "mongoose";


export const connectDb=async()=>{
    try {
        await mongoose.connect(process.env.DATA_BASE_URI);
        console.log('mongoose connect correctly');
    } catch (error) {
        console.log(`error occurs:${error}`);
        process.exit(1)
    }
}