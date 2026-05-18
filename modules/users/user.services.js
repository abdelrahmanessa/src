import usermodel from "../../models/user.models.js"
import bcrypt from 'bcrypt'
import jwt from 'jsonwebtoken'
import { generatetoken } from "../../utlis/token.js";
import { get } from "mongoose";
export const signup =async(data)=>{
let{name,email,Password,Phone,age}=data;

let existeduser=await usermodel.findOne({email})
   if(existeduser){
        return({message:"Email already exists "})
    }
    const haspassword=await bcrypt.hash(Password,8)
    const token= await jwt.sign(Phone,'route')
let user = await usermodel.insertOne({name,email,Password:haspassword,Phone:token,age})
if(user){

    return ({message:"user added successfully.",user})
}
else{
    return({message:"there is error when signup"})
}
}
export const login =async (data)=>{

    let {email,Password}=data;

    let existedemail= await usermodel.findOne({email})
    if(existedemail){

        let userdata=await bcrypt.compare(Password,existedemail.Password)
        if(userdata){
            let token=await generatetoken({userId:existedemail._id})
            console.log(token,'this is token');
            
            
        return ({message:" login  successfully",token})

        }

              return ({message:"invalid password "})
    
    }

    return ({message:"invalid email"})

}


export const updateLogged =async(id,data)=>{
  let {name,email,Phone,age}=data;
        let existedemail= await usermodel.findOne({email})
if (existedemail){
   return {message:"email already exists"}

}
     let getuser= await usermodel.findById(id)
     if(getuser){
        getuser.name=name,
         getuser.age=age,
        getuser.Phone=Phone,
        getuser.email=email
 getuser.save();
        return({message:"updatted user",getuser})
     }
     
}
export const deleteuser=async(id)=>{


    let deleteteduser= await usermodel.findByIdAndDelete(id)
    console.log(deleteteduser);
    
  if(deleteteduser){
    return({message:"user is deleted ",deleteteduser})
}
else{
    return({message:"user not found "})
}
 
}
export const getuserbyid =async(id)=>{
 let getuserbyId= await usermodel.findById(id)
 if(getuserbyId){
 return({message:"the user is : ",getuserbyId})
 }
 else{      
  return({message:"user not found"})
 }
}
