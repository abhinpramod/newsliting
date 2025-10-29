const jwt =  require('jsonwebtoken');
const User = require('../model/Usermodel');
const protectRouteuser = async (req, res, next) => {

  try {
    const token = req.cookies?.token;

    
    
    if (!token) {
      console.log(token);
      return res.status(401).json({ msg: "Unauthorized: No token found" });
    }


    const decoded = jwt.verify(token, process.env.JWT_SECRET);
    if (!decoded) {
       
        
      return res.status(401).json({ msg: "Unauthorized: Invalid token" });
      
    }

   

   

    req.user =true

    next();
  } catch (error) {
    console.error("Error from protectRoute:", error.message);
    res.status(500).json({ msg: "Internal server error" });
  }
};

module.exports = protectRouteuser;