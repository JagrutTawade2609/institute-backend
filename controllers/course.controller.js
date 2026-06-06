import courseModel from "../models/course.model.js"


export const addCourse = async (req,res) => {
    try{
        console.log(req.body)
        const {title, category, fees, duration} =  req.body;
        if(!title || !category || !fees || !duration){
            return res.status(400).json({ message: "All fields are required!"})
        }
        const course = new courseModel({
            title: title,
            category: category,
            fees: fees,
            duration: duration
        })

        await course.save()
        res.status(201).json({ message: "Course Added Succesfully!"})
    }catch(error){
        res.status(500).json({message: "Failed Adding Course!"})
    }
}

export const getAllCourse = async (req,res) => {
    try{
        const courses = await courseModel.find()
        if(courses.length==0){
           return res.status(404).json("No courses!")
        }
        res.status(200).json(courses)
    }catch(error){
        res.status(500).json({message: "Cannot Fetch courses!"})
    }

}

export const deleteCourse = async (req,res) => {
    try{
        const { id } = req.params
        const course = await courseModel.findByIdAndDelete(id)
        if(!course){
            return res.status(404).json({message: "No course found with this id !"})
        }
        res.status(200).json({message: "Course deleted!"})
    }catch(error){
        res.status(500).json({message: "Error Deleting Course!"})
    }
}