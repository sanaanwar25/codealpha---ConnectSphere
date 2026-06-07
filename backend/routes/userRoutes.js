const express = require("express");
const router = express.Router();

const User = require("../models/User");

const bcrypt = require("bcryptjs");


/* ================= REGISTER ================= */

router.post("/register", async (req, res) => {

    try {

        const {
            username,
            email,
            password
        } = req.body;

        // check existing user

        const existingUser =
        await User.findOne({ email });

        if(existingUser){

            return res.status(400).json({
                message:"User already exists"
            });

        }

        // hash password

        const salt =
        await bcrypt.genSalt(10);

        const hashedPassword =
        await bcrypt.hash(password, salt);

        // create user

      const newUser = new User({

    username,
    email,
    password: hashedPassword,

    bio: "New to ConnectSphere 🚀",

    profilePic: "",

    location: "India",

    website: "connectsphere.com",

    profession: "Full Stack Developer",

    followers: [],

    following: []

});

        await newUser.save();

        res.status(201).json({
            message:"Registration successful"
        });

    } catch(error){

        console.log(error);

        res.status(500).json({
            message:"Server Error"
        });

    }

});


/* ================= LOGIN ================= */

router.post("/login", async (req, res) => {

    try {

        const {
            email,
            password
        } = req.body;

        // find user

        const user =
        await User.findOne({ email });

        if(!user){

            return res.status(400).json({
                message:"User not found"
            });

        }

        // compare password

        const isMatch =
        await bcrypt.compare(
            password,
            user.password
        );

        if(!isMatch){

            return res.status(400).json({
                message:"Invalid password"
            });

        }

        res.status(200).json({

            message:"Login successful",

            user:{

    _id:user._id,

    username:user.username,

    email:user.email,

    bio:user.bio,

    profilePic:user.profilePic,

    location:user.location,

    website:user.website,

    profession:user.profession,

    followers:user.followers,

    following:user.following

}

        });

    } catch(error){

        console.log(error);

        res.status(500).json({
            message:"Server Error"
        });

    }

});


/* ================= GET USERS ================= */

router.get("/", async (req, res) => {

    try {

        const users =
        await User.find()
        .select("-password");

        res.json(users);

    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});


/* ================= EDIT PROFILE ================= */

router.put("/edit/:id", async (req, res) => {

    try {

        const updatedUser =
        await User.findByIdAndUpdate(

            req.params.id,

            req.body,

            { new:true }

        );

        res.json({
            user:updatedUser
        });

    } catch(error){

        res.status(500).json({
            message:error.message
        });

    }

});


/* ================= FOLLOW / UNFOLLOW ================= */

router.put("/follow", async (req, res) => {

    try {

        const {
            currentUserId,
            targetUserId
        } = req.body;

        const currentUser =
        await User.findById(currentUserId);

        const targetUser =
        await User.findById(targetUserId);

        if(!currentUser || !targetUser){

            return res.status(404).json({
                message:"User not found"
            });

        }

        const alreadyFollowing =
        currentUser.following.includes(targetUserId);

        if(alreadyFollowing){

            // unfollow

            currentUser.following =
            currentUser.following.filter(
                id => id.toString() !== targetUserId
            );

            targetUser.followers =
            targetUser.followers.filter(
                id => id.toString() !== currentUserId
            );

        } else {

            // follow

            currentUser.following.push(targetUserId);

            targetUser.followers.push(currentUserId);

        }

        await currentUser.save();

        await targetUser.save();

        res.json({
            message:alreadyFollowing
            ? "Unfollowed"
            : "Followed"
        });

    } catch(error){

        console.log(error);

        res.status(500).json({
            message:"Server Error"
        });

    }

});

module.exports = router;