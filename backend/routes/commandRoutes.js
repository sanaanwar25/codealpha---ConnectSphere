const express = require("express");
const router = express.Router();
const Command = require("../models/Command");

/* CREATE COMMAND */
router.post("/", async (req, res) => {
    try {
        const cmd = await Command.create({
            user: req.body.userId,
            text: req.body.text
        });

        res.json(cmd);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* GET COMMANDS */
router.get("/", async (req, res) => {
    try {
        const cmds = await Command.find()
            .populate("user")
            .populate("replies.user")
            .sort({ createdAt: -1 });

        res.json(cmds);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

/* REPLY */
router.post("/reply/:id", async (req, res) => {
    try {
        const cmd = await Command.findById(req.params.id);

        if (!cmd) return res.status(404).json({ error: "Command not found" });

        cmd.replies.push({
            user: req.body.userId,
            text: req.body.text
        });

        await cmd.save();
        res.json(cmd);
    } catch (err) {
        res.status(500).json({ error: err.message });
    }
});

module.exports = router;