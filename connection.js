import mongoose from "mongoose";

export default async function Connection() {
    const db = await mongoose.connect('mongodb+srv://sunishams2004:1JCuwpX4iHJffSz2@cluster0.4oexvjv.mongodb.net/');
    console.log("database connected");
    
   return db; 
}