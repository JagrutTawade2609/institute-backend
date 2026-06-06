import enrollModel from "../models/enrollment.model.js";

export const addEnrolls = async (req, res) => {
    try {
        const { studentId, courseId, status} = req.body;
        const enrollment = await enrollModel({
            studentId: studentId,
            courseId: courseId,
            status: status
        })
        await enrollment.save()
        res.status(201).json(enrollment)
    } catch (error) {
        res.status(500).json({message: "Enrollment failed"})
    }
}

export const getEnrolls = async (req, res) => {
    try { 
        const enrollments = await enrollModel.find().populate("studentId").populate("courseId");
        res.status(200).json(enrollments);
    } catch (error) {
        res.status(500).json({message: "Failed to fetch enrollments"})
    }
}