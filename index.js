import bodyParser from "body-parser";
import express from "express";
import path from "path";

const app = express();
const port = 3000;

// Middleware
app.use(bodyParser.urlencoded({ extended: true }));

// Variables to store signup info
var username = "";
var password = "";

// Default route → show signup page first
app.get("/", (req, res, next) => {
    res.sendFile(path.join(process.cwd(), "views", "sign-up.html"));
});

// Signup form submission → save username & password, then redirect to login
app.post("/signup", (req, res, next) => {
    username = req.body.username;
    password = req.body.password;
    console.log("Signed up with:", username, password);
    res.redirect("/login");
});

// Show login page
app.get("/login", (req, res, next) => {
    res.sendFile(path.join(process.cwd(), "views", "log-in.html"));
});

// Login form submission → validate credentials
app.post("/login", (req, res, next) => {
    const inputUser = req.body.username;
    const inputPass = req.body.password;

    if (inputUser === username && inputPass === password) {
        res.redirect("/home");
    } else {
        res.send("<script>alert('Username or Password incorrect'); window.location.href='/login';</script>");
    }
});

// Homepage (only after correct login)
app.get("/home", (req, res, next) => {
    if (username && password) {
        res.sendFile(path.join(process.cwd(), "views", "index.html"));
    } else {
        res.redirect("/");
    }
});

// Start server
app.listen(port, () => {
    console.log(`Server running on http://localhost:${port}`);
});
