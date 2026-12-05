import "dotenv/config";
import express from "express";
import connectDB from "./config/database.js";
import User from "./model/user.js";
const app = express();


app.use(express.json());

connectDB()
    .then(() => {
        console.log("Database connection established");
        app.listen(7777, () => {
            console.log("Server running on port 7777");
        });
    })
    .catch((err) => {
        console.error("Database connection failed:", err);
        process.exit(1);
    });


app.post("/signup", async (req, res) => {

    const user = new User({
        firstName: "Murugan",
        lastName: "R",
        email: "murugaabi3@gmail.com"
    })

    await user.save();

    res.send("User saved successfully ")

})