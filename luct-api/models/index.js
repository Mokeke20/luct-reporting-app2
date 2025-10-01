const { Sequelize, DataTypes } = require('sequelize');

const sequelize = new Sequelize(
  process.env.DB_NAME || 'luct_db',
  process.env.DB_USER || 'root',
  process.env.DB_PASS || '',
  { host: process.env.DB_HOST || 'localhost', dialect: 'mysql', logging: false }
);

const User = sequelize.define('User', {
  email: { type: DataTypes.STRING, unique: true, allowNull: false },
  password: { type: DataTypes.STRING, allowNull: false },
  role: { type: DataTypes.ENUM('lecturer','prl','pl','student'), allowNull: false }
}, { tableName: 'users', timestamps: false });

module.exports = { sequelize, User };