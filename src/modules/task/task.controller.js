const taskService =
require('./task.service');

const createTask = async (
  req,
  res,
) => {

  try {

    const { title } = req.body;

    const task =
      await taskService.createTask(
        title,
        req.user.id,
      );

    return res.status(201).json({
      success: true,
      data: task,
    });

  } catch (error) {

    return res.status(500).json({
      success: false,
      message: error.message,
    });

  }
};

const updateTask = async (
  req,
  res,
) => {

  const task =
  await taskService.updateTask(
    req.params.id,
    req.body,
    req.user.id,
  );

  res.json({
    success: true,
    data: task,
  });
};
const deleteTask = async (
  req,
  res,
) => {

  await taskService.deleteTask(
    req.params.id,
    req.user.id,
  );

  res.json({
    success: true,
    message:
      'Task deleted',
  });
};
module.exports = {
  createTask,
  updateTask,
  deleteTask,
};