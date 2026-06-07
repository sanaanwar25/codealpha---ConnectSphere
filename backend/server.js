const express = require("express");
const cors = require("cors");

const connectDB = require("./config/db");

const userRoutes = require("./routes/userRoutes");
const postRoutes = require("./routes/postRoutes");
const commandRoutes = require("./routes/commandRoutes");

const app = express();

/* ================= DATABASE ================= */

connectDB();

/* ================= MIDDLEWARE ================= */

app.use(cors());

app.use(express.json({
    limit: "50mb"
}));

app.use(express.urlencoded({
    extended: true,
    limit: "50mb"
}));

/* ================= ROUTES ================= */

app.use("/api/users", userRoutes);

app.use("/api/posts", postRoutes);

app.use("/api/commands", commandRoutes);

/* ================= TEST ROUTE ================= */

app.get("/", (req, res) => {

    res.send("ConnectSphere Running 🚀");
});

/* ================= START SERVER ================= */

const PORT = 5000;

app.listen(PORT, () => {

    console.log(`Server running on port ${PORT}`);
});

