import mongoose  from "mongoose";


export const databaseConnection = ()=>{


    mongoose.connect('mongodb://localhost:27017/assignment9').then((
        
    )=>{

        console.log('the mongoose is running');
        
    }).catch((err)=>{

        console.log(err);
        
    })
}