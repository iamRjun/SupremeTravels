exports.up = (pgm) => {
  // Create buses table
  pgm.createTable("buses", {
    busid: {
      // Changed from 'id' to 'busid'
      type: "SERIAL",
      primaryKey: true,
      notNull: true,
    },
    bus_number: {
      type: "VARCHAR(50)",
      unique: true,
      notNull: true,
    },
    bus_name: {
      type: "VARCHAR(255)",
      notNull: true,
    },
    total_seats: {
      type: "INTEGER",
      notNull: true,
      // Removed inline check
    },
    amenities: {
      type: "TEXT",
      default: "AC, TV, Charging",
    },
  });

  // Add constraint for total_seats
  pgm.addConstraint(
    "buses",
    "buses_total_seats_positive",
    "CHECK(total_seats > 0)"
  );

  // Add index on bus_number
  pgm.createIndex("buses", "bus_number");
};

exports.down = (pgm) => {
  pgm.dropTable("buses");
};
