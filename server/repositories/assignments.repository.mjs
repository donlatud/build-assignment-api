import pool from "../utils/db.mjs";
import { TABLE_NAME, COLUMNS } from "../models/assignments.model.mjs";

export async function createAssignmentData(data) {
  const { title, content, category } = data;
  const result = await pool.query(
    `INSERT INTO ${TABLE_NAME} (${COLUMNS.title}, ${COLUMNS.content}, ${COLUMNS.category})
     VALUES ($1, $2, $3)
     RETURNING *`,
    [title, content, category]
  );
  return result.rows[0];
}

export async function findAllAssignments() {
  const result = await pool.query(
    `SELECT * FROM ${TABLE_NAME} ORDER BY assignment_id ASC`
  );
  return result.rows;
}

export async function findById(assignmentId) {
  const result = await pool.query(
    `SELECT * FROM ${TABLE_NAME} WHERE assignment_id = $1`,
    [assignmentId]
  );
  return result.rows[0] ?? null;
}

export async function updateById(assignmentId, data) {
  const { title, content, category } = data;
  const result = await pool.query(
    `UPDATE ${TABLE_NAME}
     SET ${COLUMNS.title} = $1, ${COLUMNS.content} = $2, ${COLUMNS.category} = $3
     WHERE assignment_id = $4
     RETURNING *`,
    [title, content, category, assignmentId]
  );
  return result.rows[0] ?? null;
}

export async function deleteById(assignmentId) {
  const result = await pool.query(
    `DELETE FROM ${TABLE_NAME} WHERE assignment_id = $1 RETURNING *`,
    [assignmentId]
  );
  return result.rows[0] ?? null;
}
