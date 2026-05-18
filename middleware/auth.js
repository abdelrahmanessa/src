import jwt from "jsonwebtoken";

export const auth = async(req, res, next) => {

    let token =  req.headers.token;

    if (!token) {
        return res.json({ message: "token required" });
    }

    try {
        let decoded = await jwt.verify(token, 'route');
console.log(decoded);

        req.user = decoded; 

       next();

    } catch (error) {
        return res.json({ message: "invalid token" });
    }
}