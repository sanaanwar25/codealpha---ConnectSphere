const express = require("express");
const router = express.Router();
const Post = require("../models/Post");

/* ================= CREATE POST ================= */
router.post("/create", async (req, res) => {
    try {
        const { userId, content, images } = req.body;

        if (!userId) {
            return res.status(400).json({ message: "userId missing" });
        }

        const post = new Post({
            user: userId,   // ✅ FIXED HERE
            content,
            images
        });

        await post.save();
        res.json(post);

    } catch (err) {
        console.log(err);
        res.status(500).json({ error: err.message });
    }
});

/* ================= GET POSTS ================= */
router.get("/", async (req, res) => {
    try {
        const posts = await Post.find()
            .populate("user")
            .populate("comments.user")
            .sort({ createdAt: -1 });

        res.json(posts);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ================= LIKE ================= */
router.put("/like/:id", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        if (!post.likes.includes(req.body.userId)) {
            post.likes.push(req.body.userId);
        } else {
            post.likes = post.likes.filter(
                id => id.toString() !== req.body.userId
            );
        }

        await post.save();
        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ================= COMMENT ================= */
router.post("/comment/:id", async (req, res) => {
    try {
        const post = await Post.findById(req.params.id);

        post.comments.push({
            user: req.body.userId,
            text: req.body.text
        });

        await post.save();
        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* ================= REPLY ================= */
router.post("/reply/:postId/:commentId", async (req, res) => {
    try {
        const post = await Post.findById(req.params.postId);

        const comment = post.comments.id(req.params.commentId);

        if (!comment) {
            return res.status(404).json({ message: "Comment not found" });
        }

        comment.replies.push({
            user: req.body.userId,
            text: req.body.text
        });

        await post.save();
        res.json(post);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;