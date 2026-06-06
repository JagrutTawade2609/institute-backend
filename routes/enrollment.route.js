import { Router } from "express";
import { addEnrolls, getEnrolls } from "../controllers/enroll.controller.js";

const EnrollRouter = Router();

EnrollRouter.post("/add-enrolls", addEnrolls)
EnrollRouter.get("/get-enrolls", getEnrolls)

export default EnrollRouter;