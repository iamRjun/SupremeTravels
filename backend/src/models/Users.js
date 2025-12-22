const db = require("../config/database");

class User {
  static async create({ name, email, password, age, sex, role_id = 1 }) {
    const query = `
      INSERT INTO users (name, email, password, age, sex, role_id) 
      VALUES ($1, $2, $3, $4, $5, $6) 
      RETURNING userid, name, email, age, sex, role_id, created_at
    `;
    const values = [name, email, password, age, sex, role_id];
    const result = await db.query(query, values);
    return result.rows[0];
  }

  static async findByEmail(email) {
    const query = "SELECT * FROM users WHERE email = $1";
    const result = await db.query(query, [email]);
    return result.rows[0];
  }
}

module.exports = User;
