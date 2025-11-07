const { DataTypes } = require('sequelize');
const sequelize = require('../db');

const Product = sequelize.define('Product', {
    name: { type: DataTypes.STRING, allowNull: false },
    description: { type: DataTypes.TEXT },
    price: { type: DataTypes.INTEGER, allowNull: false },
    category: { type: DataTypes.STRING },
    isHit: { type: DataTypes.BOOLEAN, field: 'is_hit' }, // маппинг на имя в БД
    isNew: { type: DataTypes.BOOLEAN, field: 'is_new' },
    imageUrl: { type: DataTypes.STRING, field: 'image_url' },
    stockQuantity: { type: DataTypes.INTEGER, field: 'stock_quantity' }
}, {
    tableName: 'products',
    timestamps: false
});

module.exports = Product;