const jwt = require('jsonwebtoken');

exports.auth = (req,res,next)=>{
    const authHeader = req.headers.authorization || "";
    const token = this.authHeader.startWith("Bearer")
    ? authHeader
    : null;

    if(!token){
        return res.status(401).json ({ message : "ไม่มีสิทธิเข้าถึง"});
    }
    try{
        const decoded = jwt.verify(token , process.env.JWT_SECRET);
        req.user = decoded;
        next();
    }catch(err){
        return res.status(401).json ({ message : "ไม่มีสิทธิเข้าถึง"});
    }
};


exports.role = (...roles) => (req, res, next) => {
  if (!req.user) {
    return res.status(401).json({ message: "Unauthorized" });
  }
  if (!roles.includes(req.user.role)) {
    return res.status(403).json({ message: "Forbidden" });
  }
  next();
};


