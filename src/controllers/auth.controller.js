const userModel=require("../models/user.model");


async function registerUserController(req,res){
    try {
        const {username,email,password}=req.body;
        if(!username || !email || !password){
            return res.status(400).json({error:'All fields are required'});
        }
        // Check if user already exists
        const existingUser=await userModel.findOne({email});
        if(existingUser){
            return res.status(400).json({error:'Email already registered'});
        }
        // Create new user
        const newUser=new userModel({username,email,password});
        await newUser.save();
        res.json({message:'User registered successfully'});
    } catch (error) {
        res.status(500).json({error:'Server error'});
    }
}

module.exports={registerUserController};
