import mongoose from "mongoose"

const userSchema = mongoose.Schema({
  name:{type:String , required:true},
  email:{type:String , required:true , unique:true},
  password:{type:String , required:true , min:6},
  profilePic:{type:String , default:""},
  profilePicPublicId:{type:String},
  role:{
    type:String,
    enum:["admin" , "user"],
    default:"user"
  },
  address:{type:String},
  city:{type:String},
  phone:{type:String , min:10},
  zipCode:{type:String}

},{timeStamps:true})

export const User = mongoose.model("user" , userSchema);
