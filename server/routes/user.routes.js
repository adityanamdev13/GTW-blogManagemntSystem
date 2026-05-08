import express from "express";
import {
    createUser,
    login,
    getProfile,
    logout,
} from "../controllers/user.controller.js";

import { registerValidation, loginValidation } from "../validations/user.validation.js";
import validate from "../utils/validationChecker.js";
import { requirelogin } from "../middlewares/auth.middleware.js";

const router = express.Router();

router.post("/register", registerValidation, validate, createUser);
router.post("/login", loginValidation, validate, login);
router.get("/profile", getProfile);
router.post("/logout", logout);

export default router;
