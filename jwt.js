const jwt=require('jsonwebtoken');

const jwtAuthMiddleware =(req,res,next)=>{

    //first check if the request header has authorization or not
    const authorization= req.header('Authorization');
    if(!authorization) return res.status(401).send({error: 'token not found'});
    //extract the jwt token from request header
    const token=req.headers.authorization.split(' ')[1];
    if(!token) return res.status(401).json({error: 'Unauthorized'});

    try{
        //Verify the JWT Token
        const decoded = jwt.verify(token, process.env.SECRET_KEY); //agar token verify ho jata hai then it will return the payload, jo payload apne use kiya tha is token ko create krte time

        //now we want ki jo bhi decoded payload aya ham us value ko server me pass krna chah rhe hai.
        //attach user information to the request object 
        req.user= decoded; 
        next();

    }catch(err){
        console.error(err);
        res.status(401).json({error: 'Invalid Token'});

    }
}

//function to generate token
const generateToken= (userData)=>{
    //generate a new JWT token using user data
    return jwt.sign(userData, process.env.SECRET_KEY,{expires:30});
}
module.exports={jwtAuthMiddleware,generateToken};