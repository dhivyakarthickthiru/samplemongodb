const jwt = require('jsonwebtoken');
const User=require('../models/user')

const auth = {

    isAuthenticated:async(req,res,next)=>{

        try{
        
                    //token get from the postman view panni pakka console.log() method
                    const token=req.cookies?.token;

                    
                     
                    
                    // if token not provided
                    if(!token){
                        return res.status(500).json({message:'user not logged in'});
                    }
        
                    const decoded=jwt.verify(token,process.env.JWT_SECRET);
                    // decoded is null invalid token
        
                    if(!decoded){
                        return res.status(500).json({message:'unauthorized access'});
                    }
        
                    //get the userid from the token
                    // console.log(decoded.id)-> this method database la ulla id fetch panni vs code la pakrathuk
        
                    req.userId=decoded.id;
        
                    
                    //call the next middleware

                    next();
        
                }catch(error){
                    return res.status(500).json({message:`error fetching user data:$(error.message)`})
                }



    },

    allowRoles:(roles)=>{
        return  async (req,res,next)=>{
            //get the userid from the requst object

            const userId=req.userId;

            //get the user from the database object

            const user= await User.findById(userId);
            

            //get the role of the user
            const role=user.role;

            //check if the role is is allowed
            if(!roles.includes(role)){
                return res.status(401).json({message:'unauthorized access'});
            }

            // ellame correct na allow pannanum

            next();

        }

    }

}

module.exports=auth;