const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const User = sequelize.define('user', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    // Сопоставляем поле name с колонкой username
    name: {
        type: DataTypes.STRING,
        field: 'username', // <--- Важно!
        allowNull: false
    },
    email: { type: DataTypes.STRING, unique: true, allowNull: false },
    // Сопоставляем поле password с колонкой password_hash
    password: {
        type: DataTypes.TEXT,
        field: 'password_hash', // <--- Важно!
        allowNull: false
    }
}, {
    tableName: 'users', // <--- Указываем точное имя таблицы из твоего SQL
    timestamps: false    // Если в твоем SQL нет колонок createdAt/updatedAt
});

module.exports = User;