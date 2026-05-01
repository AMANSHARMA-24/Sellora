import mongoose from "mongoose"

const dbConnect = async()=>{
  try{
    const result = await mongoose.connect(process.env.MONGODB_URL)
    console.log("dbConnected");
  }catch(err){
    console.log(err);  
  }
}
export default dbConnect;