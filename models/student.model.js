import mongoose, { Schema } from "mongoose";

const studentSchema = new Schema({
    name: {type: String, required: true},
    email: {type: String, required: true, unique: true},
    mobile: {type: String, required: true},
    createdAt: {type: Date, required: true, default: Date.now}
})

const studentModel = mongoose.model("students", studentSchema);
export default studentModel;