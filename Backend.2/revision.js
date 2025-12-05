import express from "express";
import path from "path";
import { fileURLToPath } from "url";
const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const route = express();
// connection mongodb
import { MongoClient, ObjectId } from "mongodb";
const url = "mongodb://localhost:27017";
const client = new MongoClient(url);
const dbName = "student";
let db;
await client.connect();
console.log("connected suceesfully");
db = client.db(dbName);
// set ejs fileURLToPath
route.set("view engine", "ejs");
// route.use(express.static(path.join(__dirname, "../public")));
route.use(express.static(path.join(__dirname, "public")));
// middlewre
route.use(express.json()); // for JSON requests
route.use(express.urlencoded({ extended: true }));

route.get("/", (req, res) => {
  res.render("home");
});
route.post("/submit", async (req, res) => {
  const { studentName, studentSid } = req.body;

  const collection = db.collection("students");
  const result = await collection.insertOne({
    studentName: studentName,
    studentSid: Number(studentSid),
  });
  res.send("success");
  console.log("insert element", result.insertedId);
});
route.delete("/delete", async (req, res) => {
  const { studentName, studentSid } = req.body;
  const collection = db.collection("students");
  const result = await collection.deleteOne({
    studentName: studentName,
    studentSid: Number(studentSid),
  });
  if (result.deletedCount === 0) {
    return res.status(404).json({ massage: "Student not found" });
  }
  res.json({ message: `Deleted${result.deletedCount}student` });
});
route.get("/update", (req, res) => {
  res.render("new");
});
route.put("/update-file", async (req, res) => {
  const { newName, studentSid } = req.body;
  const result = await db
    .collection("students")
    .updateOne(
      { studentSid: Number(studentSid) },
      { $set: { studentName: newName.trim() } }
    );
  if (result.matchedCount === 0) {
    return res.status(404).json({ message: "student not found" });
  }
  res.json({ message: `sucessfully` });
});

route.listen(3100);
