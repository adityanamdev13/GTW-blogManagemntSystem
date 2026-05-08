import express from "express";
import {
    createBlog,
    getAllBlogs,
    getBlogById,
    updateBlog,
    deleteBlog,
    likeOrUnlikeBlog,
} from "../controllers/blog.controller.js";
import { requirelogin } from "../middlewares/auth.middleware.js";

import { blogValidation } from "../validations/blog.validation.js";
import validate from "../utils/validationChecker.js";

const router = express.Router();

router.post("/create", requirelogin, blogValidation, validate, createBlog);
router.get("/all", getAllBlogs);
router.get("/:id", getBlogById);
router.put("/update/:id", requirelogin, blogValidation, validate, updateBlog);
router.delete("/delete/:id", requirelogin, deleteBlog);

router.post("/like_or_unlike/:id", requirelogin, likeOrUnlikeBlog);

export default router;
