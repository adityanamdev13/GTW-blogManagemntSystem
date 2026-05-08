import express from "express";
import {
    addComment,
    getCommentsByBlogId,
    deleteComment,
} from "../controllers/comment.controller.js";
import { requirelogin } from "../middlewares/auth.middleware.js";

import { commentValidation } from "../validations/comment.validation.js";
import validate from "../utils/validationChecker.js";

const router = express.Router();

router.post("/add", requirelogin, commentValidation, validate, addComment);
router.get("/blog/:blogId", getCommentsByBlogId);
router.delete("/delete/:id", requirelogin, deleteComment);

export default router;
