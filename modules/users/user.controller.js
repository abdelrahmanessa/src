
import { Router } from "express";
import { signup,login,updateLogged,deleteuser,getuserbyid } from "./user.services.js";
import { auth } from "../../middleware/auth.js";
import jwt from "jsonwebtoken";
const router=Router();


router.post('/users/signup',async(req,res)=>{
    let adduser=await signup(req.body)
res.json(adduser)
})

router.post('/users/login',async(req,res)=>{


    let loginuser=await login(req.body)
    res.json(loginuser);
})
router.patch('/users',auth,async(req,res)=>{

    let userlogged= await updateLogged(req.user.userId,req.body)
        res.json(userlogged);

})
router.delete('/users',auth,async(req,res)=>{
    let deleteemail=await deleteuser(req.user.userId)
    res.json(deleteemail)
})
router.get('/users',auth,async(req,res)=>{ 
    let getid=await getuserbyid(req.user.userId)
    res.json(getid)
})

export default router