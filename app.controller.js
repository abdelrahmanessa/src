
import express from 'express';
import { databaseConnection } from './databases/connection.js';
import userrouter from './modules/users/user.controller.js'
import notesrouter from './modules/notes/note.controller.js'
import { errorhandling } from './commen/error.response.js';

export const bootstrap = ()=>{



    const app=express();
    databaseConnection();
        app.use(express.json())
    app.use(userrouter)
    app.use(notesrouter)
    app.use('{*dummy}',(req,res)=>{
        res.json({message:"there is error"})
    })
    app.use(errorhandling)
    app.listen(3000,()=>{

        console.log("the app is listen at port 3000");
        
    })

}