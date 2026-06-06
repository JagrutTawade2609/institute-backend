import { Router } from "express"
import StudentRouter from "./student.route.js";
import CourseRouter from "./course.route.js"
import EnrollRouter from "./enrollment.route.js"
import AnalyticRouter from "./analytics.route.js";
const MainRouter = Router();

MainRouter.use("/students", StudentRouter);
MainRouter.use("/courses",CourseRouter);
MainRouter.use("/enrolls",EnrollRouter);
MainRouter.use("/analytics", AnalyticRouter);
export default MainRouter;