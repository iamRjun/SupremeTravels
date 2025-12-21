exports.up = (pgm) => {
  pgm.createTable("users", {
    userid: {
      // Changed from 'id' to 'userid'
      type: "SERIAL",
      primaryKey: true,
      notNull: true,
    },
    name: {
      // Changed from 'full_name' to 'name'
      type: "VARCHAR(100)",
      notNull: true,
    },
    email: {
      type: "VARCHAR(255)",
      unique: true,
      notNull: true,
    },
    password: {
      // Changed from 'password_hash' to 'password'
      type: "VARCHAR(255)",
      notNull: true,
    },
    age: {
      type: "INTEGER",
      // Inline constraint removed
    },
    sex: {
      type: "VARCHAR(10)",
      // Inline constraint removed
    },
    role_id: {
      type: "INTEGER",
      references: "roles(id)",
      onDelete: "SET NULL",
      default: 1, // Default to passenger role (id 1)
    },
  });

  // Add constraints explicitly
  pgm.addConstraint(
    "users",
    "users_age_check",
    "CHECK(age >= 18 AND age <= 100)"
  );
  pgm.addConstraint(
    "users",
    "users_sex_check",
    "CHECK(sex IN ('male', 'female', 'other'))"
  );

  // Add indexes
  pgm.createIndex("users", "email");
  pgm.createIndex("users", "role_id");
};

exports.down = (pgm) => {
  pgm.dropTable("users");
};
