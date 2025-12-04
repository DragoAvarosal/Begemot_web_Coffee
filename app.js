/* === ГЛАВНЫЙ ФАЙЛ ЛОГИКИ === */

// Глобальные переменные (хранят данные в памяти, пока сайт открыт)
let users = [];
let dishes = [];
let currentUser = null;

// 1. Инициализация (запуск)
function init() {
    // --- ЗАГРУЗКА ПОЛЬЗОВАТЕЛЕЙ ---
    // Сначала проверяем, есть ли сохраненные данные в браузере (LocalStorage)
    const storedUsers = localStorage.getItem('begemot_users_save');
    if (storedUsers) {
        users = JSON.parse(storedUsers);
    } else {
        // Если нет, берем из файла data_users.js
        users = FILE_USERS_DATA;
    }

    // --- ЗАГРУЗКА БЛЮД ---
    const storedDishes = localStorage.getItem('begemot_dishes_save');
    if (storedDishes) {
        dishes = JSON.parse(storedDishes);
    } else {
        // Если нет, берем из файла data_dishes.js
        dishes = FILE_DISHES_DATA;
    }

    // Проверка, не залогинен ли уже пользователь
    const session = localStorage.getItem('begemot_session');
    if(session) currentUser = JSON.parse(session);

    updateUI();
    renderMenu(dishes);
}

// 2. Функции интерфейса (Навигация)
function nav(screenId) {
    document.querySelectorAll('.screen').forEach(s => s.classList.remove('active'));

    if (screenId === 'home') {
        document.getElementById('screen-home').classList.add('active');
        renderMenu(dishes);
    } else if (screenId === 'login') {
        document.getElementById('screen-login').classList.add('active');
    } else if (screenId === 'register') {
        document.getElementById('screen-register').classList.add('active');
    } else if (screenId === 'admin') {
        if(currentUser && currentUser.role === 'admin') {
            document.getElementById('screen-admin').classList.add('active');
        } else {
            alert('Сюда можно только админу!');
            nav('login');
        }
    } else if (screenId === 'detail') {
        document.getElementById('screen-detail').classList.add('active');
    }

    window.scrollTo(0,0);
}

// 3. Меню и Блюда
function renderMenu(items) {
    const container = document.getElementById('menu-container');
    container.innerHTML = '';

    items.forEach(item => {
        const div = document.createElement('div');
        div.className = 'dish-card';
        div.onclick = () => showDetail(item.id);
        div.innerHTML = `
            <img src="${item.img}" class="card-img">
            <div class="card-info">
                <h3>${item.title}</h3>
                <div class="card-price">${item.price} ₸</div>
            </div>
        `;
        container.appendChild(div);
    });
}

function filterCategory(cat) {
    document.querySelectorAll('.filter-btn').forEach(b => b.classList.remove('active'));
    event.target.classList.add('active');

    if(cat === 'all') renderMenu(dishes);
    else renderMenu(dishes.filter(d => d.category === cat));
}

function showDetail(id) {
    const dish = dishes.find(d => d.id === id);
    if(!dish) return;

    document.getElementById('d-img').src = dish.img;
    document.getElementById('d-title').innerText = dish.title;
    document.getElementById('d-desc').innerText = dish.desc;
    document.getElementById('d-price').innerText = dish.price + ' ₸';
    document.getElementById('d-cat').innerText = dish.category.toUpperCase();

    nav('detail');
}

// 4. Регистрация и Вход
function register() {
    const u = document.getElementById('reg-user').value;
    const p = document.getElementById('reg-pass').value;

    if(!u || !p) { alert('Заполни все поля!'); return; }
    if(users.find(user => user.username === u)) { alert('Такой логин уже занят'); return; }

    const newUser = { username: u, password: p, role: 'user' };
    users.push(newUser);

    // СОХРАНЕНИЕ В "ФАЙЛ" (LocalStorage)
    localStorage.setItem('begemot_users_save', JSON.stringify(users));

    alert('Аккаунт создан! Теперь войди.');
    nav('login');
}

function login() {
    const u = document.getElementById('login-user').value;
    const p = document.getElementById('login-pass').value;

    const user = users.find(x => x.username === u && x.password === p);

    if(user) {
        currentUser = user;
        localStorage.setItem('begemot_session', JSON.stringify(user)); // Запомнить вход
        updateUI();
        alert(`Привет, ${u}!`);
        nav('home');
    } else {
        alert('Неверный логин или пароль');
    }
}

function logout() {
    currentUser = null;
    localStorage.removeItem('begemot_session');
    updateUI();
    nav('home');
}

function updateUI() {
    const guestPanel = document.getElementById('guest-panel');
    const userPanel = document.getElementById('user-panel');
    const adminBtn = document.getElementById('admin-btn');
    const nameDisplay = document.getElementById('username-display');

    if(currentUser) {
        guestPanel.style.display = 'none';
        userPanel.style.display = 'flex';
        nameDisplay.innerText = `👤 ${currentUser.username}`;
        adminBtn.style.display = (currentUser.role === 'admin') ? 'inline-block' : 'none';
    } else {
        guestPanel.style.display = 'block';
        userPanel.style.display = 'none';
    }
}

// 5. Админка: Добавить блюдо
function addDish() {
    const title = document.getElementById('new-title').value;
    const cat = document.getElementById('new-cat').value;
    const price = document.getElementById('new-price').value;
    const img = document.getElementById('new-img').value || "https://via.placeholder.com/400";
    const desc = document.getElementById('new-desc').value;

    if(!title || !price) { alert('Введи название и цену!'); return; }

    const newDish = {
        id: Date.now(),
        title, category: cat, price, img, desc
    };

    dishes.push(newDish);

    // СОХРАНЕНИЕ В "ФАЙЛ" (LocalStorage)
    localStorage.setItem('begemot_dishes_save', JSON.stringify(dishes));

    alert('Блюдо добавлено!');
    nav('home');
}

function makeOrder() {
    if(!currentUser) {
        alert('Пожалуйста, войди или зарегистрируйся, чтобы заказать!');
        nav('login');
    } else {
        alert('Ваш заказ принят! Официант уже бежит к вам 🏃‍♂️');
    }
}

// ЗАПУСК
init();