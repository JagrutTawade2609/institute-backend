import { Router } from "express"
import { addCourse, deleteCourse, getAllCourse } from "../controllers/course.controller.js";

const CourseRouter = Router();

CourseRouter.post("/add-course", addCourse)
CourseRouter.get("/get-course", getAllCourse)
CourseRouter.delete("/delete/:id",deleteCourse)

export default CourseRouter;