const User=require('../models/user');
const bcrypt=require('bcrypt');
const jwt=require('jsonwebtoken');
require('dotenv').config();


const authController={

    registerUser : async(req,res)=>{
        try{


             //if no user registered in the system
            //first registerd inthe user got a admin role

            const{name,email,password}=req.body;

            //user already same mailid or phone number la iruntha allow panna kudathu

            const user=await User.find({email});

            if(user.length > 0){
                return res.status(400).json({message:'user already exist'});
            }

            
            //encrypt password password ye decrypt panna password eduka mudiyatha alavuku

            const hashedPassword=await bcrypt.hash(password,10)

            const newUser=new User({
                name,
                email,
                password:hashedPassword
            });
            //save panrathuku munnadi user a adminavo or useravo mathiranum

            const users=await User.find();

            if(users.length==0){
                newUser.role = 'admin';
            }

            
            const savedUser=await newUser.save();
            //password nu oru field  hide panna this method projection method

            const{password:pass,__v,...userData}=savedUser.toObject();

            //

            return res.status(200).json({message:'register user endpoint',user :userData});

        }catch(error){
            return res.status(500).json({message:`user registration failed:${error.message}`})

        }
    },



    loginUser: async(req,res)=>{

       try{

        //postman la ulla email,password destructure panni req edukurom

        const {email,password}=req.body;

        //apdi edutha data la ulla email already iruka illaya check panrom
        const user=await User.find({email});

        if(user.length==0){
            return res.status(400).json({message:'user not registered'});
        }

        //next password check postman la ulla password and database la ulla password match illaina

        const isPaaswordValid=await  bcrypt.compare(password,user[0].password)

        if(!isPaaswordValid){
            return res.status(400).json({message:'password is incorrect'});
        }

        //if login is successfull generate tokens

        const token = await jwt.sign({id:user[0]._id},process.env.JWT_SECRET,{expiresIn:'3h'});

        //store the cookies using the token
        res.cookie('token',token,{
            httpOnly:true,
            secure:false,
            sameSite:'Strict'
        });

        // password and email is correct

        return res.status(200).json({message:'login successful'});

       }catch(error){
        return res.status(500).json({message:`user login failed:${error.message}`}) 

       }
        
    },
    me:async(req,res)=>{
        try{

           

           // get the use id if the user logged in from the req object
        
            const userId=req.userId;
            //get the userid from the token
            // console.log(decoded.id)-> this method database la ulla id fetch panni vs code la pakrathuk

            const user=await User.findById(userId).select('-password -__v');

            // if fetch user id return logged in user

            return res.status(200).json({message:'user logged in',user:user})

        }catch(error){
            return res.status(500).json({message:`error fetching user data:${error.message}`})
        }
    },
    logout:async(req,res)=>{
        try{
            res.clearCookie('token');
            return res.status(200).json({message:'logout succesful'});

        }catch(error){
            return res.status(500).json({message:`logout failed:${error.message}`})

        }
    }

}

module.exports=authController;
