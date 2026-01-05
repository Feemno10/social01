const bcrypt = require('bcrypt');
const jwt = require('jsonwebtoken');
const multer = require('multer');
const JWT_SECRET = process.env.JWT_SECRET;
const User = require('../model/user_model');
const e = require('express');
const { patch, param } = require('../routers/authroutes');

exports.updateuser =  async (req,res)=>{
    const userId = Number = (req.params.id);
    const { email , password , first_name , last_name} = req.body

    if(req.user.role !== "ADMIN" && req.user.id !== userId){
        return res.status(403).json ({ message : "คุณไม่มีสิทธิแก้ไขข้อมูลผู้อื่น"});
    }

    try {
    const existing = await User.checkemail(email);
    if (existing && existing.id !== userId) {
      return res.status(400).json({ message: "อีเมลนี้ถูกใช้งานแล้ว" });
    }

    if (password && password.trim() !== "") {
      const hashed = await bcrypt.hash(password, 10);
      await User.updateuser(userId , email , hashed , first_name , last_name);   
    }else {
        await User.updateuserNoPassword(userId , email , first_name , last_name);
    }
    res.json({ message : "แก้ไขข้อมูลสำเร็จจ้า"})
    }catch (e) {
        res.status(500).json ({ message : "แก้ไขข้อมูลไม่สำเร็จน้าาา" , err: e.message});
    }
};

exports.upload = async (req,res) =>{
    const jwt = req.headers.jwt
    if(!jwt) return res.status(401).json ({message : "การเข้าถึงถูกปฏิเสธ"})

        try{
            const id = req.params.id
           if(!req.file) return res.status(400).json({message : "ไม่มีการอัพโหลดไฟล์"})

            const filename = req.file.filename
            const basePath = `${req.protocol}://${req.get("host")}/public/image/`
            const newImageUrl = `${basePath}${filename}`

              const existing = await User.checkid(id)

        if (existing && existing.img_user) {
            const oldFile = existing.img_user.replace(basePath, "")
            const oldPath = path.join(__dirname, "../public/image/", oldFile)

            fs.unlink(oldPath, err => {
                if (err) console.log("Failed to delete old image:", err.message)
            })
        }

        await User.upload(newImageUrl, id)

        res.status(200).json({
            message: "upload success",
            image: newImageUrl
        })

    } catch (e) {
        console.log(e)
        res.status(500).json({ message: "update failed", error: e.message })
    }
}

exports.list = async (req,res) =>{
    try{
        const users = await User.list()

        res.status(200).json({ message : "โหลดรายชื่อผู้ใช้สำเร็จแล้วจ้าาา"});
    }catch (e){
        console.log(e)
        res.status(500).json ({ message : "โหลดรายชื่อไม่สำเร็จจ้าาาา" , err : e.message});
    }
};

exports.setRole = async (req,res) =>{
    try{
        const { id } = req.params;
        if(Number(id) === Number(req.user.id)){
            return res.status(403).json ({message : "ไม่สามารถแก้ไขบทบาทตนเองได้"});
        }
        await User.updateRole(req.params.id , req.body.role);
        res.json({message : "แก้ไขบทบามสำเร็จ"});
    }catch(e){
        res.status(500).json({ message : "แก้ไขบทบาทไม่สำเร็จ",err : e.message});
    }
};

exports.remove = async (req,res)=>{
    try{
        const { id } = req.params;
        if(Number(id) === Number(req.user.id)){
            return res.statusbar(403).json ({ message : "ไม่สามารถลบบัญชีตัวเองได้นะจ๊ะ อย่าหวังเลย"});
        }
        await User.deleteuser(req.params.id);
        res.json({ message : "ลบบัญชีสำเร็จแล้วน้า"});
    }catch(e) {
        res.status(500).json({ message : "ลบบัญชีไม่สำเร็จนะจ๊ะ" , err: e.message})
    }
}