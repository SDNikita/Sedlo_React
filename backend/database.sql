-- Таблица пользователей
CREATE TABLE users (
   id SERIAL PRIMARY KEY,
   username VARCHAR(50) UNIQUE NOT NULL,
   password_hash TEXT NOT NULL,
   email VARCHAR(100) UNIQUE NOT NULL
);

-- Таблица товаров
CREATE TABLE products (
  id SERIAL PRIMARY KEY,
  name VARCHAR(255) NOT NULL,
  description TEXT,
  price INTEGER NOT NULL,
  category VARCHAR(100),
  is_hit BOOLEAN DEFAULT false,
  is_new BOOLEAN DEFAULT false,
  image_url TEXT
);
CREATE TABLE Reviews (
   id SERIAL PRIMARY KEY,
   name VARCHAR(100) NOT NULL,
   email VARCHAR(100) NOT NULL,
   category VARCHAR(50) DEFAULT 'general',
   rating INTEGER CHECK (rating >= 1 AND rating <= 5),
   message TEXT NOT NULL,
   date VARCHAR(20),
   "createdAt" TIMESTAMP WITH TIME ZONE NOT NULL,
   "updatedAt" TIMESTAMP WITH TIME ZONE NOT NULL
);
-- Таблица заказов
CREATE TABLE orders (
    id SERIAL PRIMARY KEY,
    user_id INTEGER REFERENCES users(id),
    total_price INTEGER NOT NULL,
    created_at TIMESTAMP DEFAULT CURRENT_TIMESTAMP
);

-- Вставка тестовых данных
INSERT INTO products (name, price, category, description, image_url, is_hit, is_new, stock_quantity) VALUES
    ('Берсерк', 2990, 'Настольные', 'Стратегическая игра с глубоким сюжетом', '/images/arkhem.png', true, false, 15),
    ('Голливуд', 3490, 'Настольные', 'Игра про создание фильмов', '/images/dune.png', true, false, 10),
    ('Каркассон', 1990, 'Настольные', 'Классическая игра по строительству городов', '/images/krutagidon.png', false, true, 20),
    ('Колонизаторы', 2590, 'Настольные', 'Легендарная экономическая стратегия', '/public/images/sims.png', true, false, 12),
    ('Манчкин', 1490, 'ККИ', 'Юмористическая карточная игра', '/images/munchink.jpg', false, false, 25),
    ('Подземелья и Драконы', 4590, 'НРИ', 'Классическая ролевая система', '/images/DND.jpg', false, true, 8),
    ('Терра Мистика', 3890, 'Настольные', 'Сложная стратегия для опытных игроков', '/images/terra.jpg', true, false, 6),
    ('Эверделл', 3190, 'Настольные', 'Красивая игра в мире животных', '/images/averdel.jpg', false, true, 14);