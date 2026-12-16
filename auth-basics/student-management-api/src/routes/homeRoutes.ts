import { Router } from "express";
import { welcomeUser } from "../controllers/homeController.js";

const router = Router();

router.get("/", welcomeUser);

export default router;