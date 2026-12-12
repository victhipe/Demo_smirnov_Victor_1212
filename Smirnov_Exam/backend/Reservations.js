import mongoose, { Schema,model } from "mongoose";

const reservationsSchema = new Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref:"Users"},
    typeCar: {type: String} ,
    classCar: {type: String},
    dateTimeReservation: {type: Date},
    methodPay: String,
    status: {type: String, default:"Новая"},
    checkReview: {type:Boolean,default: true },
    deliveryCar: String
})
export default model("Reservations",reservationsSchema,"Reservations" );