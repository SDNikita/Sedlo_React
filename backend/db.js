const { Sequelize } = require('sequelize');
require('dotenv').config();

const sequelize = new Sequelize(
    process.env.DB_NAME || 'postgres',
    process.env.DB_USER || 'postgres',
    process.env.DB_PASSWORD || 'ceretol',
    {
        host: 'localhost',
        dialect: 'postgres',
        port: 5433
    }
);

module.exports = sequelize;