import {
  createAssignmentService,
  getAllAssignmentsService,
  getAssignmentByIdService,
  updateAssignmentService,
  deleteAssignmentService,
} from "../services/assignments.service.mjs";

export async function createAssignmentController(req, res) {
  try {
    const body = req.body;
    const data = await createAssignmentService(body);
    res.status(201).json({ success: true, data });
  } catch (err) {
    res.status(500).json({ success: false, error: err.message });
  }
}

export async function getAssignmentsController(req, res) {
  try {
    const data = await getAllAssignmentsService();
    res.status(200).json({ data });
  } catch (err) {
    res.status(500).json({
      message:
        "Server could not read assignment because database connection",
    });
  }
}

export async function getAssignmentByIdController(req, res) {
  try {
    const assignmentId = req.params.assignmentId;
    const data = await getAssignmentByIdService(assignmentId);
    if (data == null) {
      res.status(404).json({
        message: "Server could not find a requested assignment",
      });
      return;
    }
    res.status(200).json({ data });
  } catch (err) {
    res.status(500).json({
      message:
        "Server could not read assignment because database connection",
    });
  }
}

export async function updateAssignmentController(req, res) {
  try {
    const assignmentId = req.params.assignmentId;
    const body = req.body;
    const data = await updateAssignmentService(assignmentId, body);
    if (data == null) {
      res.status(404).json({
        message: "Server could not find a requested assignment to update",
      });
      return;
    }
    res.status(200).json({ message: "Updated assignment successfully" });
  } catch (err) {
    res.status(500).json({
      message:
        "Server could not read assignment because database connection",
    });
  }
}

export async function deleteAssignmentController(req, res) {
  try {
    const assignmentId = req.params.assignmentId;
    const data = await deleteAssignmentService(assignmentId);
    if (data == null) {
      res.status(404).json({
        message: "Server could not find a requested assignment to delete",
      });
      return;
    }
    res.status(200).json({ message: "Deleted assignment successfully" });
  } catch (err) {
    res.status(500).json({
      message:
        "Server could not delete assignment because database connection",
    });
  }
}
