import { Router } from "express";
import { signup } from "../controllers/signupController";

const router = Router();



router.use("/signup", signup);



export default router;