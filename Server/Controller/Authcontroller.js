const User = require('../model/Usermodel')
const bcrypt = require('bcrypt')
const jwt = require('jsonwebtoken')

const signin = async (req,res) => {
    try {
        const {name,email,password} = req.body
        console.log(name,email,password);
        
        const isexisting= await User.findOne({email})
        if(isexisting){
            return res.status(400).json({message:"user already exists"})
        }
        const hashedpassword = await bcrypt.hash(password,10)
        const user = await User.create({name,email,password:hashedpassword})
        return res.status(200).json({user})
        
    } catch (error) {
        res.status(500).json({message:error.message})
    }
}



const login = async (req,res) => {
    try {
        const {email,password} = req.body
        console.log(email);
        
        const user = await User.findOne({email})
        if(!user){
            console.log('User not found');
            return res.status(400).json({message:"user not found"})
            
        }

        const isMatch = await bcrypt.compare(password,user.password)
        if(!isMatch){
            console.log('incorrect password');
            return res.status(400).json({message:"incorrect password"})
        }

        const token = jwt.sign({id:user._id},process.env.JWT_SECRET,{expiresIn:"1d"})
        res.cookie("token",token,{httpOnly:true})

        return res.status(200).json({user})
    } catch (error) {
        res.status(500).json({message:error.message})
        console.log(error);
        
    }
}

const cheak = async (req, res) => {
    try {
        console.log(req.user);
        
        if(!req.user){
            return res.status(401).json({message:"unauthorized"})
        }
        res.status(200).json({ user:req.user, isAuthenticated: true }); 
    } catch (error) {
        res.status(500).json({message:error.message})
    }
};

module.exports = {signin,login,cheak}