import mongoose, { Schema } from "mongoose";

const enrollSchema = new Schema({
    studentId: {type: Schema.Types.ObjectId, ref: "students", required: true},
    courseId: {type: Schema.Types.ObjectId, ref: "courses", required: true},
    enrollmentDate: {type: Date, default: Date.now},
    status: { type: String, enum: ["Active", "Completed"]}
})

const enrollModel = mongoose.model("enrolls", enrollSchema);
export default enrollModel;