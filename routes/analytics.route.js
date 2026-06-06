import { Router } from "express";
import { getTotalEnrollments } from "../controllers/analytic.controller.js";

const AnalyticRouter =  Router();

AnalyticRouter.get('/total-enroll',getTotalEnrollments)

export default AnalyticRouter;