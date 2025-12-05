// src/usermodel/connection.js
import mongoose from "mongoose";

mongoose
  .connect("mongodb://localhost:27017/user-login")
  .then(() => console.log("✅ MongoDB connected"))
  .catch((err) => console.error("❌ MongoDB connection failed:", err));

const UserSchema = new mongoose.Schema({
  username: String,
  email: String,
  Password: String,
});

export default mongoose.model("User", UserSchema);
