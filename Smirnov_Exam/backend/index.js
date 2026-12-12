const express = require("express");
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const cors = require("cors")
const bcrypt = require("bcrypt");
const { default: Users } = require("./Users");

const app = express();
app.use(cors());
app.use(express.json());

app.post("/register", async(req,res)=>{
    try{
        const {login,password,email,fullname,phone} = req.body;
        const loginMatch = await Users.findOne({login});
        if(loginMatch){
            return res.status(403).json({message:"Логин уже зарегистрирован"})
        }
        const hashPass = await bcrypt.hash(password,10);
        const newuser = new Users({login,password:hashPass,email,fullname,phone})
        await newuser.save();
        res.status(200).json({message:"Пользователь создан"})
    }catch(e){
        console.log(e)
    }
})
app.post("/auth", async(req,res)=>{
    try{
        const {login,password} = req.body;
        const user = await Users.findOne({login});
        if(!user){
            return res.status(403).json({message:"Логин не зарегистрирован"})
        }
        const checkPass = await bcrypt.compare(password,user.password);
        if(!checkPass){
            return res.status(403).json({message:"Пароль не совпадает с данным логином"})
        }
        const token = jwt.sign({id:user._id, role: user.role},"SECRET_KEY",{expiresIn:"24h"})
        res.status(200).json({message:"Вы авторизовались",token})
    }catch(e){
        console.log(e)
    }
})

async function Start(){
    try{
        await mongoose.connect("mongodb://localhost:27017/Smirnov_Demo")
        app.listen(9000,()=>{console.log("Запущен")})
    }catch(e){
        console.log(e)
    }
}
Start();