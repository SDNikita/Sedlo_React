// App.js
import React, { useState, useEffect } from 'react';
import './App.css';

const App = () => {
  const [activeSection, setActiveSection] = useState('start');
  const [cartItems, setCartItems] = useState([]);
  const [showOrderModal, setShowOrderModal] = useState(false);
  const [feedback, setFeedback] = useState({
    name: '',
    email: '',
    rating: 5,
    message: '',
    category: 'general'
  });
  const [products, setProducts] = useState([]);

  // Состояния для слайдера отзывов
  const [reviews, setReviews] = useState([]);
  const [currentReviewIndex, setCurrentReviewIndex] = useState(0);
  const [slideDirection, setSlideDirection] = useState('next'); // 'next' или 'prev'

  // Состояния для фильтров
  const [activeFilters, setActiveFilters] = useState({
    hit: false,
    new: false,
    category: 'all'
  });

    const [regData, setRegData] = useState({ name: '', email: '', password: '' });
    const handleRegister = async (e) => {
        e.preventDefault();
        try {
            const response = await fetch('http://localhost:5000/api/register', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(regData)
            });
            const data = await response.json();
            alert(data.message);
        } catch (err) {
            console.error("Ошибка:", err);
        }
    };
  // Импортируем модель (проверь правильность пути к файлу)
  useEffect(() => {
    fetch('http://localhost:5000/api/products') // адрес твоего сервера
      .then(res => res.json())
      .then(data => {
        setProducts(data); // сохраняем товары из БД в стейт
      })
      .catch(err => console.error("Ошибка при получении товаров:", err));
  }, []);
  // Загрузка отзывов из localStorage при загрузке компонента
  useEffect(() => {
      fetch('http://localhost:5000/api/reviews')
          .then(res => res.json())
          .then(data => setReviews(data))
          .catch(err => console.error("Ошибка загрузки отзывов:", err));
  }, []);

  // Автоматическое перелистывание слайдов
  useEffect(() => {
    if (reviews.length > 1) {
      const interval = setInterval(() => {
        nextReview();
      }, 5000); // Смена каждые 5 секунд

      return () => clearInterval(interval);
    }
  }, [reviews.length, currentReviewIndex]);

  // Функция для фильтрации товаров
 const getFilteredProducts = () => {
    // Добавим проверку: если продуктов еще нет, возвращаем пустой массив
    if (!products) return [];

    return products.filter(product => {
      const matchesHit = !activeFilters.hit || product.isHit;
      const matchesNew = !activeFilters.new || product.isNew;
      const matchesCategory = activeFilters.category === 'all' || product.category === activeFilters.category;
      
      return matchesHit && matchesNew && matchesCategory;
    });
  };

  const filteredProducts = getFilteredProducts();

  // Функция для переключения фильтров хит/новинки
  const toggleFilter = (filterType) => {
    setActiveFilters(prev => ({
      ...prev,
      [filterType]: !prev[filterType]
    }));
  };

  // Функция для выбора категории
  const selectCategory = (category) => {
    setActiveFilters(prev => ({
      ...prev,
      category: category
    }));
  };

  // Функция для сброса всех фильтров
  const resetFilters = () => {
    setActiveFilters({
      hit: false,
      new: false,
      category: 'all'
    });
  };

  // добавление продуктов в корзину
  const addToCart = (product) => {
    setCartItems([...cartItems, product]);
  };

  //очистка корзины
  const clearCart = () => {
    setCartItems([]);
  };

  //оформление корзины
  const handleCheckout = () => {
    if (cartItems.length > 0) {
      setShowOrderModal(true);
    }
  };

  const closeOrderModal = () => {
    setShowOrderModal(false);
  };

  const handleFeedbackChange = (e) => {
    const { name, value } = e.target;
    setFeedback(prev => ({
      ...prev,
      [name]: value
    }));
  };

  //отправка формы
    const handleFeedbackSubmit = async (e) => {
        e.preventDefault();

        try {
            const response = await fetch('http://localhost:5000/api/reviews', {
                method: 'POST',
                headers: { 'Content-Type': 'application/json' },
                body: JSON.stringify(feedback)
            });

            if (response.ok) {
                const savedReview = await response.json();

                // Обновляем список отзывов на экране, добавляя новый в начало
                setReviews([savedReview, ...reviews]);

                alert('Спасибо за ваш отзыв! Он сохранен в базе данных.');

                // Очистка формы
                setFeedback({
                    name: '', email: '', rating: 5, message: '', category: 'general'
                });
            }
        } catch (err) {
            console.error('Ошибка при отправке отзыва:', err);
            alert('Не удалось отправить отзыв. Проверьте соединение с сервером.');
        }
    };

  // Функции для слайдера отзывов
  const nextReview = () => {
    setSlideDirection('next');
    setCurrentReviewIndex((prevIndex) => 
      prevIndex === reviews.length - 1 ? 0 : prevIndex + 1
    );
  };

  const prevReview = () => {
    setSlideDirection('prev');
    setCurrentReviewIndex((prevIndex) => 
      prevIndex === 0 ? reviews.length - 1 : prevIndex - 1
    );
  };

  const goToReview = (index) => {
    const direction = index > currentReviewIndex ? 'next' : 'prev';
    setSlideDirection(direction);
    setCurrentReviewIndex(index);
  };

  // Рендер звезд рейтинга
  const renderStars = (rating) => {
    return (
      <div className="review-stars">
        {[1, 2, 3, 4, 5].map((star) => (
          <span
            key={star}
            className={`review-star ${star <= rating ? 'active' : ''}`}
          >
            ★
          </span>
        ))}
      </div>
    );
  };

  // Рендер слайдера отзывов
  const renderReviewsSlider = () => {
    if (reviews.length === 0) return null;

    return (
      <div className="reviews-slider-section">
        <h3>Что говорят наши клиенты</h3>
        <div className="reviews-slider">
          <button className="slider-arrow prev" onClick={prevReview}>
            ‹
          </button>
          
          <div className="slider-container">
            <div 
              className={`review-slide ${slideDirection}`}
              key={currentReviewIndex}
            >
              <div className="review-card">
                <div className="review-header">
                  <div className="reviewer-info">
                    <h4>{reviews[currentReviewIndex].name}</h4>
                    <span className="review-date">{reviews[currentReviewIndex].date}</span>
                  </div>
                  <div className="review-rating">
                    {renderStars(reviews[currentReviewIndex].rating)}
                    <span className="rating-value">{reviews[currentReviewIndex].rating}/5</span>
                  </div>
                </div>
                <div className="review-category">
                  Категория: {reviews[currentReviewIndex].category}
                </div>
                <p className="review-message">"{reviews[currentReviewIndex].message}"</p>
              </div>
            </div>
          </div>
          
          <button className="slider-arrow next" onClick={nextReview}>
            ›
          </button>
        </div>
        
        {/* Индикаторы слайдов */}
        {reviews.length > 1 && (
          <div className="slider-indicators">
            {reviews.map((_, index) => (
              <button
                key={index}
                className={`indicator ${index === currentReviewIndex ? 'active' : ''}`}
                onClick={() => goToReview(index)}
              />
            ))}
          </div>
        )}
        
        <div className="reviews-stats">
          <p>Всего отзывов: {reviews.length}</p>
        </div>
      </div>
    );
  };

  //центральная функция, которая определяет, какой контент показывать
  const renderSection = () => {
    switch (activeSection) {
      case 'start':
        return (
          <div className="section-content">
            <h2>Sedlo — ваш проводник в мир настольных игр</h2>
            <p>
              Sedlo — это не просто магазин, а место силы для всех любителей настольных игр. 
              Наша миссия — быть вашим надежным проводником и помочь найти именно ту игру, 
              которая подарит самые яркие эмоции вам и вашим близким.
            </p>
            
            <h3>Наша философия и принципы</h3>
            <p>
              <strong>Кураторский подход.</strong> Мы не гонимся за количеством, мы ценим качество и уникальность. 
              Около 20% нашего ассортимента составляют редкие и малознакомые широкой публике игры.
            </p>
            <p>
              <strong>Успех, проверенный сообществом.</strong> Мы активно следим за мировыми трендами 
              и краудфандинговыми платформами, такими как Kickstarter.
            </p>
          </div>
        );
      
      case 'catalog':
  return (
    <div className="section-content">
      <div className="catalog-header">
        {/* Сделали заголовок динамическим */}
        <h2>Все {products.length}</h2>
        
        <div className="categories">
          <span 
            className={activeFilters.category === 'all' ? 'category active' : 'category'}
            onClick={() => selectCategory('all')}
          >
            Все товары
          </span>
          {/* Добавили категории, которые точно есть в твоей БД */}
          {['Настольные', 'ККИ', 'НРИ', 'Аксессуары'].map(cat => (
            <span 
              key={cat}
              className={activeFilters.category === cat ? 'category active' : 'category'}
              onClick={() => selectCategory(cat)}
            >
              {cat}
            </span>
          ))}
        </div>
        
        <div className="price-filter">
          <h3>Цена 0 - 19990 руб.</h3>
        </div>

        <div className="filters">
          <div className="filters-header">
            <h3>Фильтры</h3>
            <button className="reset-filters" onClick={resetFilters}>
              Сбросить все
            </button>
          </div>
          
          <div className="filter-tags">
            <span 
              className={`filter-tag ${activeFilters.hit ? 'active' : ''}`}
              onClick={() => toggleFilter('hit')}
            >
              Хит {activeFilters.hit && '✓'}
            </span>
            <span 
              className={`filter-tag ${activeFilters.new ? 'active' : ''}`}
              onClick={() => toggleFilter('new')}
            >
              Новинки {activeFilters.new && '✓'}
            </span>
          </div>
        </div>
      </div>

      <div className="products-grid">
        {filteredProducts.length > 0 ? (
          filteredProducts.map(product => (
            <div key={product.id} className="product-card">
              <div className="product-image">
                <img 

                  src={`http://localhost:5000/static/images/${product.imageUrl}`}
                  alt={product.name}
                  onError={(e) => {
                    e.target.src = '/images/placeholder.jpg';
                  }}
                />
              </div>
              <div className="product-badges">
                {product.isHit && <span className="badge hit">Хит</span>}
                {product.isNew && <span className="badge new">Новинка</span>}
              </div>
              <h4>{product.name}</h4>
              {product.description && (
                <p className="product-description">{product.description}</p>
              )}
              <p className="product-category">{product.category}</p>
              <p className="product-price">{product.price} руб.</p>
              <button 
                className="buy-button"
                onClick={() => addToCart(product)}
              >
                Купить
              </button>
            </div>
          ))
        ) : (
          <div className="no-products">
            <h3>{products.length === 0 ? "Загрузка товаров..." : "Товары не найдены"}</h3>
            {products.length > 0 && <button onClick={resetFilters}>Сбросить фильтры</button>}
          </div>
        )}
      </div>

      <div className="catalog-footer">
        <p>Показано товаров {filteredProducts.length} из {products.length}</p>
      </div>
    </div>
  );
      
      case 'contact':
        return (
          <div className="section-content">
            <h2>Свяжитесь с нами</h2>
            
            <div className="contact-info">
              <div className="contact-section">
                <h3>Магазины</h3>
                <p>Посетите наши фирменные магазины по всей России</p>
              </div>
              
              <div className="contact-section">
                <h3>Почта</h3>
                <p>sales@sedlo.ru</p>
                <p>neObman@sedlo.ru</p>
              </div>
              
              <div className="contact-section">
                <h3>Поддержка</h3>
                <p>Претензии и жалобы: форма на сайте</p>
              </div>
            </div>

            {/* Слайдер отзывов на странице контактов */}
            {renderReviewsSlider()}

            {/* Форма обратной связи */}
            <div className="feedback-form-section">
              <h3>Оставьте отзыв</h3>
              <p>Мы ценим ваше мнение и постоянно работаем над улучшением нашего сервиса</p>
              
              <form className="feedback-form" onSubmit={handleFeedbackSubmit}>
                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="name">Ваше имя *</label>
                    <input
                      type="text"
                      id="name"
                      name="name"
                      value={feedback.name}
                      onChange={handleFeedbackChange}
                      required
                    />
                  </div>
                  
                  <div className="form-group">
                    <label htmlFor="email">Email *</label>
                    <input
                      type="email"
                      id="email"
                      name="email"
                      value={feedback.email}
                      onChange={handleFeedbackChange}
                      required
                    />
                  </div>
                </div>

                <div className="form-row">
                  <div className="form-group">
                    <label htmlFor="category">Тема отзыва</label>
                    <select
                      id="category"
                      name="category"
                      value={feedback.category}
                      onChange={handleFeedbackChange}
                    >
                      <option value="general">Общий отзыв</option>
                      <option value="product">Отзыв о товаре</option>
                      <option value="delivery">Доставка</option>
                      <option value="service">Обслуживание</option>
                      <option value="suggestion">Предложение</option>
                    </select>
                  </div>
                  
                  <div className="form-group">
                    <label>Оценка</label>
                    <div className="rating-stars">
                      {[1, 2, 3, 4, 5].map(star => (
                        <button
                          key={star}
                          type="button"
                          className={`star ${star <= feedback.rating ? 'active' : ''}`}
                          onClick={() => setFeedback(prev => ({ ...prev, rating: star }))}
                        >
                          ★
                        </button>
                      ))}
                      <span className="rating-text">{feedback.rating}/5</span>
                    </div>
                  </div>
                </div>

                <div className="form-group">
                  <label htmlFor="message">Ваш отзыв *</label>
                  <textarea
                    id="message"
                    name="message"
                    value={feedback.message}
                    onChange={handleFeedbackChange}
                    rows="5"
                    placeholder="Поделитесь вашими впечатлениями..."
                    required
                  ></textarea>
                </div>

                <button type="submit" className="submit-feedback">
                  Отправить отзыв
                </button>
              </form>
            </div>

            <div className="retail-info">
              <h3>Для розничных покупателей</h3>
              <p>
                По вопросам, связанным с приобретением, доставкой и помощью в выборе игр и подарков: sales@sedlo.ru
              </p>
              <p>
                По вопросам покупки, доставки: neObman@sedlo.ru
              </p>
              <p>
                Претензии и жалобы относительно брака или комплектации вы можете подать, 
                заполнив удобную форму на сайте: http://sedlo.ru/customerservice
              </p>
            </div>
          </div>
        );
        case 'register':
            return (
                <div className="auth-container">
                    <div className="auth-card">
                        <div className="auth-header">
                            <h2>Создать аккаунт</h2>
                            <p>Присоединяйтесь к сообществу Sedlo</p>
                        </div>

                        <form className="auth-form" onSubmit={handleRegister}>
                            <div className="input-group">
                                <label>Ваше имя</label>
                                <input
                                    type="text"
                                    placeholder="Введите имя..."
                                    onChange={e => setRegData({...regData, name: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label>Электронная почта</label>
                                <input
                                    type="email"
                                    placeholder="email@example.com"
                                    onChange={e => setRegData({...regData, email: e.target.value})}
                                    required
                                />
                            </div>

                            <div className="input-group">
                                <label>Пароль</label>
                                <input
                                    type="password"
                                    placeholder="••••••••"
                                    onChange={e => setRegData({...regData, password: e.target.value})}
                                    required
                                />
                            </div>

                            <button type="submit" className="auth-submit-btn">
                                Зарегистрироваться
                            </button>
                        </form>

                        <div className="auth-footer">
                            <p>Нажимая кнопку, вы соглашаетесь с правилами магазина</p>
                        </div>
                    </div>
                </div>
            );
      case 'facts':
        return (
          <div className="section-content">
            <h2>Факты о Sedlo</h2>
            <div className="facts-grid">
              <div className="fact-card">
                <h3>100% Безопасность</h3>
                <p>Гарантируем безопасность всех покупок и конфиденциальность данных</p>
              </div>
              <div className="fact-card">
                <h3>Проверенные поставщики</h3>
                <p>Работаем напрямую с крупнейшими мировыми издательствами</p>
              </div>
              <div className="fact-card">
                <h3>Эксклюзивные игры</h3>
                <p>20% ассортимента - редкие и эксклюзивные игры для настоящих ценителей</p>
              </div>
            </div>

            {/* Слайдер отзывов на странице фактов */}
            {renderReviewsSlider()}
          </div>
        );
      
      default:
        return (
          <div className="section-content">
            <h2>Добро пожаловать в Sedlo</h2>
            <p>От cena no rodears! 100% Безопасность</p>
          </div>
        );
    }
  };

  const totalPrice = cartItems.reduce((sum, item) => sum + item.price, 0);

  return (
    <div className="app">
      {/* Header */}
      <header className="header">
        <div className="logo">
          <h1>SEDLO</h1>
        </div>
        <nav className="navigation">
          <button 
            className={activeSection === 'start' ? 'nav-button active' : 'nav-button'}
            onClick={() => setActiveSection('start')}
          >
            START
          </button>
          <button 
            className={activeSection === 'facts' ? 'nav-button active' : 'nav-button'}
            onClick={() => setActiveSection('facts')}
          >
            FACTS
          </button>
          <button 
            className={activeSection === 'catalog' ? 'nav-button active' : 'nav-button'}
            onClick={() => setActiveSection('catalog')}
          >
            CATALOG
          </button>
          <button 
            className={activeSection === 'contact' ? 'nav-button active' : 'nav-button'}
            onClick={() => setActiveSection('contact')}
          >
            CONTACT
          </button>
            <button
            className={activeSection === 'register' ? 'nav-button active' : 'nav-button register-btn'}
            onClick={() => setActiveSection('register')}
        >
            РЕГИСТРАЦИЯ
        </button>
          <button className="nav-button buy-now">
            BUY NOW
          </button>
        </nav>
      </header>

      {/* Main Content */}
      <main className="main-content">
        {renderSection()}
      </main>

      {/* Cart Sidebar */}
      <aside className="cart-sidebar">
        <div className="cart-header">
          <h3>Корзина</h3>
        </div>
        <div className="cart-content">
          {cartItems.length === 0 ? (
            <p className="empty-cart">Корзина пуста</p>
          ) : (
            <>
              <p>{cartItems.length} товаров на {totalPrice} руб.</p>
              <div className="cart-items">
                {cartItems.map((item, index) => (
                  <div key={index} className="cart-item">
                    <span>{item.name}</span>
                    <span>{item.price} руб.</span>
                  </div>
                ))}
              </div>
            </>
          )}
        </div>
        <div className="cart-actions">
          <button className="clear-cart" onClick={clearCart}>
            Очистить корзину
          </button>
          <button 
            className="checkout" 
            disabled={cartItems.length === 0}
            onClick={handleCheckout}
          >
            Оформить заказ
          </button>
        </div>
      </aside>

      {/* Модальное окно подтверждения заказа */}
      {showOrderModal && (
        <div className="modal-overlay">
          <div className="modal-content">
            <div className="modal-header">
              <h2>Заказ оформлен!</h2>
              <button className="modal-close" onClick={closeOrderModal}>
                ×
              </button>
            </div>
            <div className="modal-body">
              <div className="order-success">
                <div className="success-icon">✓</div>
                <h3>Ваш заказ оформлен</h3>
                <p>Ожидайте подтверждения по email</p>
                <div className="order-details">
                  <p><strong>Номер заказа:</strong> #{Math.random().toString(36).substr(2, 9).toUpperCase()}</p>
                  <p><strong>Сумма заказа:</strong> {totalPrice} руб.</p>
                  <p><strong>Количество товаров:</strong> {cartItems.length}</p>
                </div>
                <p className="order-note">
                  Мы свяжемся с вами в ближайшее время для уточнения деталей доставки.
                </p>
              </div>
            </div>
            <div className="modal-footer">
              <button className="modal-confirm" onClick={closeOrderModal}>
                Понятно
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default App;