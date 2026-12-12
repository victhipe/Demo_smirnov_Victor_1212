import { Schema,model } from "mongoose";

const usersSchema = new Schema({
    login: {type: String, unique:true, required:true},
    email: {type: String},
    phone: {type: String},
    fullname: String,
    password: {type: String, required:true},
    role: {type: String, default: "user", enum:['admin','user']}
})
export default model("Users",usersSchema,"Users" )