import { Router } from "express";
import { checkAuthenticatedUsers } from "../middlewares/checkAuthenticatedUsers.js";
import { checkAdmin } from "../middlewares/checkAdmin.js";
import { verifyUser } from "../controllers/auth_controllers/adminverification.controller.js";

const router = Router();

router.patch("/verify-user", checkAuthenticatedUsers, checkAdmin, verifyUser);

export default router;
