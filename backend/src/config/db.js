import mongoose from "mongoose";



export const connectDB =async ()=>{
    try {
        await mongoose.connect(process.env.MONGODB_URI);
        console.log("database connected succesfully");
    } catch (error) {
        console.log('error connecting to it');
        process.exit(1);
    }
}