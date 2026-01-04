import mongoose from "mongoose";
// const mongo_uri="mongodb://localhost:27017/expenseCrud";
const mongo_uri="mongodb+srv://harsha:12345@cluster0.uauly4c.mongodb.net/expenseCrud";
const connectDb=async()=>{
    try {
        await mongoose.connect(mongo_uri);
        console.log("mongodb connected succesfull");
        
    } catch (error) {
        console.log(error)
    }
};

export default connectDb;