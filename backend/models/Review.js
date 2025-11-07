const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Review = sequelize.define('review', {
    id: { type: DataTypes.INTEGER, primaryKey: true, autoIncrement: true },
    name: { type: DataTypes.STRING, allowNull: false },
    email: { type: DataTypes.STRING, allowNull: false },
    category: { type: DataTypes.STRING, defaultValue: 'general' },
    rating: { type: DataTypes.INTEGER, defaultValue: 5 },
    message: { type: DataTypes.TEXT, allowNull: false },
    date: { type: DataTypes.STRING } // Можно использовать DataTypes.DATE, но для простоты оставим строку
});

module.exports = Review;