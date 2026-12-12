const express = require("express");
const mongoose = require("mongoose")
const jwt = require("jsonwebtoken")
const cors = require("cors")
const bcrypt = require("bcrypt");
const { default: Users } = require("./Users");
const { default: Reservations } = require("./Reservations");
const { default: Reviews } = require("./Reviews");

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
app.post('/reservation/:userid', async(req,res)=>{
    try{
        const {typeCar , classCar , dateTimeReservation , methodPay , deliveryCar} = req.body;
        const id = req.params.userid;
        const newReservation = new Reservations( {typeCar , classCar , dateTimeReservation , methodPay , deliveryCar,user:id})
       
        await newReservation.save();
     res.status(200).json({message:"Вы отправили заявку"})
    }catch(e){
        console.log(e)
    }
})
app.get("/reservationuser/:userid", async(req,res)=>{
    try{
        const userid = req.params.userid;
        const reservationForUser = await Reservations.find({user:userid})
        res.status(200).json(reservationForUser)

    }catch(e){
        console.log(e)
    }
})
app.get('/reservationsforadmin', async(req,res)=>{
    try{
 const reservationsForAdmin = await Reservations.find().populate("user","-password")
        res.status(200).json(reservationsForAdmin)

    }catch(e){
        console.log(e)
    }
})
app.put('/statusChange/:id', async(req,res)=>{
    try{
        const id = req.params.id;
        const {status} = req.body;
        await Reservations.findByIdAndUpdate(id,{status},{runValidators:true,new:true})
        res.status(200).json({message:"Статус сменён!"})
    }catch(e){
        console.log(e)
    }
})

app.post('/review/:id',async(req,res)=>{
    try{
        const id = req.params.id;
        const {review,userid} = req.body;
        await Reservations.findByIdAndUpdate(id,{checkReview:false},{runValidators:true, new:true})
        const newReview = new Reviews({review,user:userid})
        await newReview.save();
        res.status(200).json({message:'Вы отправили отзыв '})
    }catch(e){
        console.log(e)
    }
})
app.get('/reviewsforadmin', async(req,res)=>{
    try{
 const reviewsForAdmin = await Reviews.find().populate("user","-password")
        res.status(200).json(reviewsForAdmin)

    }catch(e){
        console.log(e)
    }
})
app.get("/reviewsuser/:userid", async(req,res)=>{
    try{
        const userid = req.params.userid;
        const reviewForUser = await Reviews.find({user:userid})
        res.status(200).json(reviewForUser)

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