import mongoose, { Schema } from "mongoose";

const courseSchema = new Schema({
    title: {type: String, required: true},
    category: {type: String, required: true},
    fees: {type: Number, required: true},
    duration: {type: String, required: true},
    createdAt: {type: Date, required: true, default: Date.now}
})

const courseModel = mongoose.model("courses", courseSchema);
export default courseModel;