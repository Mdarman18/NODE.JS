import express from "express";
import Path from "path";
import cookieParser from "cookie-parser";
import { fileURLToPath } from "url";
import User from "./model/connection.js";
import bcrypt from "bcrypt";
import jwt from "jsonwebtoken";

const route = express();

// fix for __dirname in ES module
const __filename = fileURLToPath(import.meta.url);
const __dirname = Path.dirname(__filename);

// middlewares
route.use(express.json());
route.use(express.urlencoded({ extended: true }));
route.set("view engine", "ejs");
route.use(express.static(Path.join(__dirname, "public")));
route.use(cookieParser());

// route
route.get("/", (req, res) => {
  res.render("view");
});
route.post("/new", (req, res) => {
  const { username, email, Password } = req.body;
  bcrypt.genSalt(10, (err, salt) => {
    bcrypt.hash(Password, salt, async (err, hash) => {
      let newUser = await User.create({
        username,
        email,
        Password: hash,
      });
      let token = jwt.sign({ email }, "nobro");
      res.cookie("token", token);
      res.send(newUser);
      console.log(req.cookies);
    });
  });
});
route.get("/login", (req, res) => {
  res.render("Login");
});
route.post("/login", async (req, res) => {
  const { email, Password } = req.body;
  let user = await User.findOne({
    email,
  });
  if (!user) {
    return res.send("something is wrong");
  }
  bcrypt.compare(Password, user.Password, (err, result) => {
    if (result) {
      let token = jwt.sign({ email }, "nobro");
      res.cookie("token", token);
      res.send("you cn login");
    } else {
      res.send("somethignis wrong");
    }
  });
});
route.get("/logout", (req, res) => {
  res.cookie("token", "");
  res.redirect("/");
});

// start server
route.listen(3100, () => {
  console.log("server is running on http://localhost:3100");
});
