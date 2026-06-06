import { Router } from "express";
import { addStudent, getAllStudent, deleteStudent } from "../controllers/student.controller.js";

const StudentRouter = Router();

StudentRouter.get('/get-student', getAllStudent);
StudentRouter.post('/add-student',addStudent);
StudentRouter.delete('/delete-student/:id',deleteStudent)
export default StudentRouter;