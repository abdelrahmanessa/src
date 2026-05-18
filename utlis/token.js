
import jwt from 'jsonwebtoken'

export const generatetoken =async(data)=>{

    let token = await jwt.sign(data,'route',{expiresIn:"1h"})
    return token
}
