const express = require("express")
const bcrypt = require("bcrypt")
const jwt = require("jsonwebtoken")
const db = require("./db")

const router = express.Router();

router.get("/", async(req, res) => {
    try {
        const userId = req.user.userId;
        const [rows, fields] = await db.execute("SELECT * FROM users WHERE id = ?",
            [userId]
        );
        if(rows.length === 0) {
            return res.status(400).json({message: "User Not found."})
        }

        res.json({user: rows[0]})

    } catch (error) {
        console.log("Error fetching user info", error);
        res.status(500).json({message: "Server Error"})
    }
});

router.get("/all", async(req, res) => {
    try {
        const [rows, fields] = await db.execute("SELECT * FROM users ORDER BY id DESC"
        );
        if(rows.length === 0) {
            return res.status(400).json({message: "User Not found."})
        }

        res.json({user: rows})

    } catch (error) {
        console.log("Error fetching user info", error);
        res.status(500).json({message: "Server Error"})
    }
});

module.exports = router;