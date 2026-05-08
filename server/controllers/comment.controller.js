import Comment from "../models/comment.model.js";

export const addComment = async (req, res) => {
    try {
        const { content, blogId, parentId } = req.body;
        const author = req.user._id;

        if (!content || !blogId) {
            return res.status(400).send({
                success: false,
                message: "Content and blogId are required",
            });
        }

        const comment = await Comment.create({
            content,
            author,
            blogId,
            parentId: parentId || null,
        });

        const populatedComment = await Comment.findById(comment._id).populate("author", "name email");

        res.status(201).send({
            success: true,
            message: "Comment added successfully",
            data: populatedComment,
        });
    } catch (error) {
        console.error("Add Comment Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

export const getCommentsByBlogId = async (req, res) => {
    try {
        const { blogId } = req.params;

        const comments = await Comment.find({ blogId })
            .populate("author", "name email")
            .sort({ createdAt: -1 });

        res.status(200).send({
            success: true,
            data: comments,
        });
    } catch (error) {
        console.error("Get Comments Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};

export const deleteComment = async (req, res) => {
    try {
        const commentId = req.params.id;
        const userId = req.user._id;

        const comment = await Comment.findById(commentId);

        if (!comment) {
            return res.status(404).send({
                success: false,
                message: "Comment not found",
            });
        }

    
        if (comment.author.toString() !== userId.toString()) {
            return res.status(403).send({
                success: false,
                message: "Unauthorized: You can only delete your own comments",
            });
        }

        let idsToDelete = [commentId];
        let currentLevelIds = [commentId];

        while (currentLevelIds.length > 0) {
            const children = await Comment.find({ parentId: { $in: currentLevelIds } }, { _id: 1 });
            currentLevelIds = children.map(c => c._id);
            if (currentLevelIds.length > 0) {
                idsToDelete.push(...currentLevelIds);
            }
        }

        await Comment.deleteMany({ _id: { $in: idsToDelete } });

        res.status(200).send({
            success: true,
            message: idsToDelete.length > 1 
                ? "Comment and its replies deleted successfully" 
                : "Comment deleted successfully",
            deletedIds: idsToDelete,
            deletedCount: idsToDelete.length
        });
    } catch (error) {
        console.error("Delete Comment Error:", error);
        res.status(500).send({
            success: false,
            message: "Internal server error",
        });
    }
};
