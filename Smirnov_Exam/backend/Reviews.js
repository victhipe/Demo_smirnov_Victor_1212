import mongoose, { Schema,model } from "mongoose";

const reviewsSchema = new Schema({
    user: {type: mongoose.Schema.Types.ObjectId, ref:"Users"},
    review: String
})
export default model("Reviews",reviewsSchema,"Reviews" );