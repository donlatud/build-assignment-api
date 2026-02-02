import {
  createAssignmentData,
  findAllAssignments,
  findById,
  updateById,
  deleteById,
} from "../repositories/assignments.repository.mjs";

export const createAssignmentService = async (payload) => {
  const { title, content, category } = payload;
  return await createAssignmentData({ title, content, category });
};

export const getAllAssignmentsService = async () => {
  return await findAllAssignments();
};

export const getAssignmentByIdService = async (assignmentId) => {
  return await findById(assignmentId);
};

export const updateAssignmentService = async (assignmentId, payload) => {
  const { title, content, category } = payload;
  return await updateById(assignmentId, { title, content, category });
};

export const deleteAssignmentService = async (assignmentId) => {
  return await deleteById(assignmentId);
};
