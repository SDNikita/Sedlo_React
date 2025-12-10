-- Создание базы данных
CREATE DATABASE sedlo_games;

-- Подключение к базе
\c sedlo_games;

-- Создание таблицы товаров
CREATE TABLE products (
    id SERIAL PRIMARY KEY,
    name VARCHAR(255) NOT NULL,
    price DECIMAL(10, 2) NOT NULL,
    category VARCHAR(100) NOT NULL,
    description TEXT,
    image_url VARCHAR(500),
    is_hit BOOLEAN DEFAULT false,
    is_new BOOLEAN DEFAULT false,
    stock_quantity INTEGER DEFAULT 0,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Вставка тестовых данных
INSERT INTO products (name, price, category, description, image_url, is_hit, is_new, stock_quantity) VALUES
('Береэрк', 2990.00, 'Настольные', 'Стратегическая игра с глубоким сюжетом', '/uploads/berzerk.jpg', true, false, 15),
('Голливуд', 3490.00, 'Настольные', 'Игра про создание фильмов', '/uploads/hollywood.jpg', true, false, 10),
('Каркассон', 1990.00, 'Настольные', 'Классическая игра по строительству городов', '/uploads/carcassonne.jpg', false, true, 20),
('Колонизаторы', 2590.00, 'Настольные', 'Легендарная экономическая стратегия', '/uploads/catan.jpg', true, false, 12),
('Манчкин', 1490.00, 'ККИ', 'Юмористическая карточная игра', '/uploads/munchkin.jpg', false, false, 25),
('Подземелья и Драконы', 4590.00, 'НРИ', 'Классическая ролевая система', '/uploads/dnd.jpg', false, true, 8),
('Терра Мистика', 3890.00, 'Настольные', 'Сложная стратегия для опытных игроков', '/uploads/terra-mystica.jpg', true, false, 6),
('Эверделл', 3190.00, 'Настольные', 'Красивая игра в мире животных', '/uploads/everdell.jpg', false, true, 14);