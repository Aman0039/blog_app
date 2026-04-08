require("dotenv").config();

const path = require('path');
const express = require("express");
const dbConnect = require("./models/dbConnect");

const userRouter = require("./routes/user.router");

const app = express();

//PORT
PORT = process.env.PORT || 3000;

dbConnect();

app.set("view engine", "ejs")
app.set("views", path.resolve("./views"))

app.use(express.urlencoded({ extended: false }));

app.get("/", (req, res) => {
    res.status(200).render("home")
})

app.use("/user", userRouter);


//server
app.listen(PORT, () => {
    console.log(`server started on PORT:${PORT}`);
})