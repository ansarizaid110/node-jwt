const express = require("express")
const bodyParser = require("body-parser")
const authRoutes = require("./auth")
const userRoutes = require("./user")
const guard = require("./authGuard")

const app = express();

app.use(bodyParser.json());
app.use("/auth", authRoutes)
app.use("/user", guard, userRoutes)

const PORT = process.env.PORT || 3000

app.listen(PORT, () => {
    console.log(`Server running on port ${PORT}`);
})