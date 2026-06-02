const pool = require("../../config/db");

const createTask = async (
  title,
  userId,
) => {

  const query = `
    INSERT INTO tasks
    (title, user_id)
    VALUES ($1, $2)
    RETURNING *
  `;

  const result =
    await pool.query(
      query,
      [title, userId],
    );

  return result.rows[0];
};

const updateTask = async (
  taskId,
  data,
  userId,
) => {

  const result =
  await pool.query(
    `
    UPDATE tasks
    SET title = $1,
        completed = $2
    WHERE id = $3
      AND user_id = $4
    RETURNING *
    `,
    [
      data.title,
      data.completed,
      taskId,
      userId,
    ],
  );

  return result.rows[0];
};


const deleteTask = async (
  taskId,
  userId,
) => {

  await pool.query(
    `
    DELETE FROM tasks
    WHERE id = $1
      AND user_id = $2
    `,
    [
      taskId,
      userId,
    ],
  );
};

module.exports = {
  createTask,
  updateTask,
  deleteTask,
};