const bcrypt = require("bcrypt");
const authRepository = require("./auth.repository");
const jwt = require("jsonwebtoken");

const register = async (
  name,
  email,
  password
) => {
  const existingUser =
    await authRepository.getUserByEmail(
      email
    );

  if (existingUser) {
    throw new Error(
      "Email already exists"
    );
  }

  const hashedPassword =
    await bcrypt.hash(password, 10);

  const user =
    await authRepository.createUser(
      name,
      email,
      hashedPassword
    );

  return user;
};
const login = async (
  email,
  password,
) => {

  const user =
      await authRepository.getUserByEmail(
          email,
      );

  if (!user) {
    throw new Error(
        "Invalid credentials",
    );
  }

  const isMatch =
      await bcrypt.compare(
          password,
          user.password,
      );

  if (!isMatch) {
    throw new Error(
        "Invalid credentials",
    );
  }

  const token = jwt.sign(
      {
        id: user.id,
        email: user.email,
      },
      process.env.JWT_SECRET,
      {
        expiresIn: "7d",
      },
  );

  return {
    token,
    user: {
      id: user.id,
      name: user.name,
      email: user.email,
    },
  };
};

module.exports = {
  register,
  login,
};