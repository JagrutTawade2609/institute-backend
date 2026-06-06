import studentModel from "../models/student.model.js";


export const addStudent = async (req,res) => {
    try{
        console.log(req.body)
        const {name, email, mobile } =  req.body;
        if(!name || !email || !mobile){
            return res.status(400).json({ message: "All fields are required!"})
        }
        const existingStudent = await studentModel.findOne({email: email})
        if(existingStudent){
           return res.status(400).json({message: "Email Already Exist!"})
        }
        const student = new studentModel({
            name: name,
            email: email,
            mobile: mobile
        })

        await student.save()
        res.status(201).json({ message: "Student Added Succesfully!"})
    }catch(error){
        res.status(500).json({message: "Failed Adding Student!"})
    }
}


export const getAllStudent = async (req,res) => {
    try{
        const students = await studentModel.find()
        if(students.length==0){
           return res.status(404).json("No students!")
        }
        res.status(200).json(students)
    }catch(error){
        res.status(500).json({message: "Cannot Fetch Students!"})
    }

}

export const deleteStudent = async (req,res) => {
    try{
        const { id } = req.params
        const student = await studentModel.findByIdAndDelete(id)
        if(!student){
            return res.status(404).json({message: "No student found!"})
        }
        res.status(200).json({message: "Student deleted!"})
    }catch(error){
        res.status(500).json({message: "Cannot Delete Student!"})
    }
}