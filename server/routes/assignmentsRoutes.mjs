import express from "express";
import {
  createAssignmentController,
  getAssignmentsController,
  getAssignmentByIdController,
  updateAssignmentController,
  deleteAssignmentController,
} from "../controllers/assignments.controller.mjs";

const router = express.Router();

router.get("/", getAssignmentsController);
router.get("/:assignmentId", getAssignmentByIdController);
router.put("/:assignmentId", updateAssignmentController);
router.delete("/:assignmentId", deleteAssignmentController);
router.post("/", createAssignmentController);

export default router;
