import express from "express";
import dotenv from "dotenv";
import { connectDb } from "./src/utils/connect.js";
dotenv.config();
const port = process.env.PORT || 3000;

const app = express();
app.listen(port, async() => {
  await connectDb()
  console.log("Server running on port 3000");
});
