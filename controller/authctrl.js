const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const JWT_SECRET = process.env.JWT_SECRET;
const User = require('../model/user_model');

exports.register = async (req, res) => {
    try {
        const { email, password, first_name, last_name } = req.body;
        console.log(req.body);

        if (!email || !password) {
            return res.status(400).json({
                message: "ไม่มี Email หรือ รหัสผ่าน จ้า!!!"
            });
        }

        const existing = await User.checkemail(email);
        if (existing) {
            return res.status(400).json({
                message: "Email นี้ถูกใช้แล้วจ้าาา"
            });
        }

        const hashed = await bcrypt.hash(password, 10);

        await User.createuser(
            email,
            hashed,
            first_name,
            last_name
        );

        res.status(200).json({
            message: "สมัครสมาชิกสำเร็จแล้วจ้าาาา"
        });

    } catch (e) {
        res.status(500).json({
            message: "สมัครไม่สำเร็จจ้าาา ลองใหม่นะงับ",
            err: e.message
        });
    }
};

exports.login = async (req,res)=>{
    const {email , password} = req.body;
    console.log("Login" , req.body)
    try{
        const user = await User.checkemail(email)
        if(!user)
            return res.status(400).json({ message : "Email ไม่ถูกต้องจ้า ลองใหม่นะงับ"})

        const ok = await bcrypt.compare(password , user.password);
        if(!ok)
            return res.status(400).json ({ message : "รหัสผ่านไม่ถูกต้องจ้า ลองใหม่นะงับ"})

        const token = jwt.sign(
            { id : user.id , email : user.email , role : user.role , avatar : user.avatar},
            JWT_SECRET,
            { expiresIn : "12h"}
        );
        res.json({
            token , 
            Profile:{
                id: user.id ,
                email : user.email,
                role : user.role,
                first_name : user.first_name,
                last_name : user.last_name,
                avatar : user.avatar
            }
        });
    }catch (e) {
        res.status(500).json ({ message : "เข้าสู่ระบบไม่สำเร็จ" , err : e.message});
    }
};