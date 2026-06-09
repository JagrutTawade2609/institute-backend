import { Router } from "express";
import { getTotalEnrollments } from "../controllers/analytic.controller.js";
import { courseStudentCount } from "../controllers/analytic.controller.js";
import { revenuePerCourse } from "../controllers/analytic.controller.js";
import { topCourses } from "../controllers/analytic.controller.js";

const AnalyticRouter =  Router();

AnalyticRouter.get('/total-enroll',getTotalEnrollments);
AnalyticRouter.get("/course-student-count", courseStudentCount);
AnalyticRouter.get("/revenue",revenuePerCourse);
AnalyticRouter.get("/top-courses",topCourses);

export default AnalyticRouter;