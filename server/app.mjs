import "dotenv/config";
import express from "express";
import assignmentsRoutes from "./routes/assignmentsRoutes.mjs";

const app = express();
const port = 4001;

app.use(express.json());
app.use("/assignments", assignmentsRoutes);

app.listen(port, () => {
  console.log(`Server is running at ${port}`);
});
