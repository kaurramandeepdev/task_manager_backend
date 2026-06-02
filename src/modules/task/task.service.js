const taskRepository =
require('./task.repository');

const createTask = async (
  title,
  userId,
) => {

  const task =
    await taskRepository.createTask(
      title,
      userId,
    );

  return task;
};
const updateTask = (
  taskId,
  data,
  userId,
) => {

  return taskRepository.updateTask(
    taskId,
    data,
    userId,
  );
};

const deleteTask = (
  taskId,
  userId,
) => {

  return taskRepository.deleteTask(
    taskId,
    userId,
  );
};

module.exports = {
  createTask,
  updateTask,
  deleteTask,
};