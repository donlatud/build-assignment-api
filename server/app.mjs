import "dotenv/config";
import express from "express";
import { pool } from "./utils/db.mjs";

const app = express();
const port = 4001;

app.use(express.json());

app.post("/assignments", async (req, res) => {
  try {
    const { title, content, category } = req.body;

    if (!title || !content || !category) {
      return res.status(400).json({
        message: "Server could not create assignment because there are missing data from client",
      });
    }

    const newAssignment = {
      title,
      content,
      category,
      created_at: new Date(),
      updated_at: new Date(),
      published_at: new Date(),
    };

    await pool.query(
      `INSERT INTO assignments (title, content, category) VALUES ($1, $2, $3)`,
      [
        newAssignment.title,
        newAssignment.content,
        newAssignment.category,
      ]
    );

    return res.status(201).json({ "message": "Created assignment sucessfully" });
  } catch (error) {
    console.error("DB error:", error.message);
    return res.status(500).json({ "message": "Server could not create assignment because database connection" });
  }
});

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
