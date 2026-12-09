import { Router } from "express";
import { getHome, getSchedule, getRequestInfo } from "../controllers/radio.controller.js";


const router = Router();

router.get("/", getHome);
router.get("/schedule", getSchedule);
router.get("/requests", getRequestInfo);


export default router;