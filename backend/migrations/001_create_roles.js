exports.up = (pgm) => {
  // Create roles table
  pgm.createTable("roles", {
    id: {
      type: "SERIAL",
      primaryKey: true,
      notNull: true,
    },
    rollname: {
      type: "VARCHAR(50)",
      unique: true,
      notNull: true,
    },
  });

  // Insert default roles
  pgm.sql(`
    INSERT INTO roles (rollname)
    VALUES ('passenger'), ('operator'), ('admin')
    ON CONFLICT (rollname) DO NOTHING;
  `);
};

exports.down = (pgm) => {
  pgm.dropTable("roles");
};
