import express from "express";
import bodyParser from "body-parser";
import cors from "cors"
import dotenv from "dotenv";
dotenv.config();

const app = express();

//Database method
import { connectDatabase } from "./src/config/mongoDb.js";

//Imports Routes
import userRoutes from "./src/features/users/user.route.js";
import postRoutes from "./src/features/posts/post.route.js";

//Middleware
app.use(bodyParser.json());
app.use(bodyParser.urlencoded({ extended: true }));
app.use(cors())

//Routes
app.use("/api/users", userRoutes);
app.use("/api/posts", postRoutes);

app.get("/", (req, res) => {
  res.json({
    Status: "Success",
    msg: "Hello world",
  });
});

// MUST be last
app.use((req, res) => {
  res.status(404).json({
    message: `Route not found: ${req.originalUrl}`
  });
});

app.listen(process.env.PORT, () => {
  connectDatabase();
  console.log(`Server is running on ${process.env.PORT}`);
});
