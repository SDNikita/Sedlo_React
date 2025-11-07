const express = require('express');
const cors = require('cors');
const sequelize = require('./db');
const Product = require('./models/Product');
const Review = require('./models/Review');
const path = require('path');
const app = express();

app.use(cors());
app.use(express.json());
app.use('/static', express.static(path.join(__dirname, 'static')));
// Проверка подключения и запуск сервера
const start = async () => {
    try {
        await sequelize.authenticate();
        await sequelize.sync(); // Эта команда синхронизирует модели с таблицами

        app.listen(5000, () => console.log('Сервер запущен на порту 5000'));
    } catch (e) {
        console.log('Ошибка подключения:', e);
    }
};

// Эндпоинт для получения товаров из БД
app.get('/api/products', async (req, res) => {
  try {
    const productsFromDb = await Product.findAll();
    res.json(productsFromDb);
  } catch (error) {
    console.error('Ошибка при получении товаров:', error);
    res.status(500).json({ message: 'Ошибка сервера при загрузке товаров' });
  }
});


const User = require('./models/User'); // Импортируй модель в начале

// Эндпоинт регистрации
app.post('/api/register', async (req, res) => {
    console.log("Пришли данные на регистрацию:", req.body); 
    try {
        const { name, email, password } = req.body;
        const user = await User.create({ name, email, password });
        console.log("Пользователь успешно создан:", user.id); 
        res.json(user);
    } catch (e) {
        console.error("ОШИБКА БД:", e); 
        res.status(500).json(e);
    }
});
app.get('/api/reviews', async (req, res) => {
    try {
        const reviews = await Review.findAll({ order: [['createdAt', 'DESC']] });
        res.json(reviews);
    } catch (e) {
        res.status(500).json({ message: "Ошибка при получении отзывов" });
    }
});

// 2. Оставить отзыв
app.post('/api/reviews', async (req, res) => {
    const newReview = await Review.create(req.body); // Обязательно await
    res.json(newReview);
});
start();