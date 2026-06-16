import mongoose from "mongoose";

 export const connectDB=  async() =>{
  try {
    await mongoose.connect(process.env.MONGO_URL);
    console.log("Connected")
  } catch (error) {
    console.error("Error occured: " , error)
  
  }

 }