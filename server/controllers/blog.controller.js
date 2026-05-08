import Blog from "../models/blog.model.js";
import Comment from "../models/comment.model.js";

export const createBlog = async (req, res) => {
    try {
        const { title, description, tags } = req.body;
    
        const author = req.user._id;


        const blog = await Blog.create({
            title,
            description,
            author,
            tags: tags || [],
        });

        res.status(201).send({
            success: true,
            message: "Blog created successfully",
            data: blog,
        });
    } catch (error) {
        console.error("Create Blog Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

export const getAllBlogs = async (req, res) => {
    try {
        const { page = 1, limit = 10, search = "", tag = "" } = req.query;

        const query = {};
        if (search) {
            query.title = { $regex: search, $options: "i" };
        }
        if (tag) {
            query.tags = tag;
        }

        const blogs = await Blog.find(query)
            .populate("author", "name email")
            .sort({ createdAt: -1 })
            .limit(limit * 1)
            .skip((page - 1) * limit)
            .exec();

        const count = await Blog.countDocuments(query);

        res.status(200).send({
            success: true,
            data: blogs,
            totalPages: Math.ceil(count / limit),
            currentPage: page,
            totalBlogs: count,
        });
    } catch (error) {
        console.error("Get All Blogs Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

export const getBlogById = async (req, res) => {
    try {
        const blog = await Blog.findById(req.params.id).populate("author", "name email");
        if (!blog) {
            return res.status(404).send({
                success: false,
                message: "Blog not found",
            });
        }
        res.status(200).send({
            success: true,
            data: blog,
        });
    } catch (error) {
        console.error("Get Blog By Id Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

export const updateBlog = async (req, res) => {
    try {
        const { title, description, tags } = req.body;
        const blogId = req.params.id;
        const userId = req.user._id;

        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.status(404).send({
                success: false,
                message: "Blog not found",
            });
        }

        // Authorization check
        if (blog.author.toString() !== userId.toString()) {
            return res.status(403).send({
                success: false,
                message: "Unauthorized: You can only edit your own blogs",
            });
        }

        const updatedBlog = await Blog.findByIdAndUpdate(
            blogId,
            { title, description, tags },
            { new: true }
        );

        res.status(200).send({
            success: true,
            message: "Blog updated successfully",
            data: updatedBlog,
        });
    } catch (error) {
        console.error("Update Blog Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

export const deleteBlog = async (req, res) => {
    try {
        const blogId = req.params.id;
        const userId = req.user._id;

        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.status(404).send({
                success: false,
                message: "Blog not found",
            });
        }

        // Authorization check
        if (blog.author.toString() !== userId.toString()) {
            return res.status(403).send({
                success: false,
                message: "Unauthorized: You can only delete your own blogs",
            });
        }

        await Blog.findByIdAndDelete(blogId);
        
        // Cleanup: Delete all comments associated with this blog
        await Comment.deleteMany({ blogId });

        res.status(200).send({
            success: true,
            message: "Blog deleted successfully",
        });
    } catch (error) {
        console.error("Delete Blog Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

export const likeOrUnlikeBlog = async (req, res) => {
    try {
        const blogId = req.params.id;
        const userId = req.user._id;

        const blog = await Blog.findById(blogId);

        if (!blog) {
            return res.status(404).send({
                success: false,
                message: "Blog not found",
            });
        }

        const isLiked = blog.likes.includes(userId);

        if (isLiked) {
            // Unlike
            blog.likes = blog.likes.filter((id) => id.toString() !== userId.toString());
        } else {
            // Like
            blog.likes.push(userId);
        }

        await blog.save();

        res.status(200).send({
            success: true,
            message: isLiked ? "Blog unliked" : "Blog liked",
            likesCount: blog.likes.length,
        });
    } catch (error) {
        console.error("Like Blog Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};
