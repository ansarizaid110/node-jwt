const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const db = require("./db")

const router = express.Router();

router.post("/register", async (req, res) => {
    try {
        const {username, email, password} = req.body;
        const hashedPassword = await bcrypt.hash(password, 10);
        const [rows, fields] = await db.execute(
            "INSERT INTO users (username, email, password) VALUES (?, ?, ?)",
            [username, email, hashedPassword]
        );
        res.status(201).json({message: "user created Succesfully."})
    } catch (error) {
        console.log("Register error: ", error)
        res.status(500).json({message: "Server Error"})
    }
});

router.post("/login", async (req, res) => {
    try {
        const {email, password} = req.body;
        const [rows, fields] = await db.execute("SELECT * FROM users WHERE email = ?",
            [email]
        );
        if(rows.length === 0) {
            return res.status(400).json({message: "Invalid Credentials."})
        }

        const user = rows[0];
        const isPasswordMatch = await bcrypt.compare(password, user.password);
        if(!isPasswordMatch) {
            return res.status(400).json({message: "Invalid Credentials."})
        }

        const token = jwt.sign({userId: user.id}, "b2df9426acb4bb8b88a66d983b", {
            expiresIn: "1h"
        });

        res.json({token});

    } catch (error) {
        console.log("Error logging in: ", error);
        res.status(500).json({message: "Server Error"})
    }
})

module.exports = router;