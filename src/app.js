import "dotenv/config";
import express from "express";
import connectDB from "./config/database.js";
import User from "./model/user.js";

const app = express();
app.use(express.json());

app.get("/user", async (req, res) => {
    const userEmailId = req.body.email
    const user = await User.findOne({ email: userEmailId })
    res.send(user)
})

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

    const reqBody = req.body
    const user = new User(reqBody)
    await user.save();
    res.send("User saved successfully ")

})