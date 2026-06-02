const authService = require(
  "./auth.service"
);

const register = async (
  req,
  res
) => {
  try {
    const {
      name,
      email,
      password,
    } = req.body;

    const user =
      await authService.register(
        name,
        email,
        password
      );

    return res.status(201).json({
      success: true,
      data: user,
    });
  } catch (error) {
    return res.status(400).json({
      success: false,
      message: error.message,
    });
  }
};
const login = async (
    req,
    res,
) => {

  try {

    const {
      email,
      password,
    } = req.body;

    const result =
        await authService.login(
            email,
            password,
        );

    return res.json({
      success: true,
      data: result,
    });

  } catch (e) {

    return res.status(400).json({
      success: false,
      message: e.message,
    });

  }
};

module.exports = {
  register,
  login,
};