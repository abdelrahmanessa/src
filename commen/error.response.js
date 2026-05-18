
export const errorhandling=(err,req,res,next)=>{
   return   res.json({message:"error handing",data:err.message})

}