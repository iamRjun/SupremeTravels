const authService = require("../services/authService");

exports.register = async (req, res) => {
  try {
    const { name, email, password, age, sex } = req.body;

    // Call service for business logic
    const result = await authService.register({
      name,
      email,
      password,
      age,
      sex,
    });

    // Send response (controller's job)
    res.status(201).json({
      success: true,
      message: "User registered successfully",
      user: result.user,
    });
  } catch (error) {
    console.error("Registration error:", error.message || error);

    // Use error status from service or default to 500
    const statusCode = error.status || 500;

    res.status(statusCode).json({
      error: error.message || "Server error",
    });
  }
};

exports.login = async (req, res) => {
  try {
    const { email, password } = req.body;

    // Call service for business logic
    const result = await authService.login({ email, password });

    // Send response (controller's job)
    res.json({
      success: true,
      message: "Login successful",
      user: result.user,
    });
  } catch (error) {
    console.error("Login error:", error.message || error);

    // Use error status from service or default to 500
    const statusCode = error.status || 500;

    res.status(statusCode).json({
      error: error.message || "Server error",
    });
  }
};
