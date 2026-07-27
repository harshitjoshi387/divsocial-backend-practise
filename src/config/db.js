const { Sequelize, DataTypes } = require("sequelize");
require("dotenv").config();

const sequelize = new Sequelize(
  process.env.DB_NAME,
  process.env.DB_USER,
  process.env.DB_PASSWORD,
  {
    host: process.env.DB_HOST,
    dialect: "mysql",
    logging: false, // true karoge toh saari SQL queries console mein dikhengi (debugging ke liye useful)
    pool: {
      max: 10,
      min: 0,
      acquire: 30000,
      idle: 10000
    }  }
);

// Connection test karne ka function
const connectDB = async () => {
  try {
    await sequelize.authenticate();
    console.log("MySQL se connection successful!");
  } catch (err) {
    console.error("Connection fail ho gaya:", err.message);
  }
};

module.exports = { sequelize, connectDB };