const User = require("../models/Users");

class AuthService {
  /**
   * Register a new user (business logic only)
   */
  async register(userData) {
    const { name, email, password, age, sex } = userData;

    // Check if user exists
    const existingUser = await User.findByEmail(email);
    if (existingUser) {
      throw {
        status: 400,
        message: "Email already registered",
      };
    }

    // Create user
    const user = await User.create({ name, email, password, age, sex });

    return {
      user,
    };
  }

  /**
   * Login user (business logic only)
   */
  async login(credentials) {
    const { email, password } = credentials;

    // Find user
    const user = await User.findByEmail(email);
    if (!user) {
      throw {
        status: 401,
        message: "Invalid credentials",
      };
    }

    // Check password (plain text for now)
    if (user.password !== password) {
      throw {
        status: 401,
        message: "Invalid credentials",
      };
    }

    // Remove password from response
    const { password: _, ...userWithoutPassword } = user;

    return {
      user: userWithoutPassword,
    };
  }
}

// Export an instance
module.exports = new AuthService();
