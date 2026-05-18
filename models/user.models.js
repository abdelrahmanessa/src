
import mongoose from "mongoose";

const userschema=mongoose.Schema({
    name:{
        type:String,
        required:true
    },
     email:{
        type:String,
        required:true,
        unquie:true
    },
     Password:{
        type:String,
        required:true
    },
     Phone:{
        type:String,
        required:true
    },
     age:{
        type:Number,
          min:18,
          max:60
    },
    
})
const usermodel=mongoose.model('user',userschema)
export default usermodel