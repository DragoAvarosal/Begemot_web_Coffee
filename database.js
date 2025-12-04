/* ЭТО ТВОЯ БАЗА ДАННЫХ НА ПК.
   Браузер будет читать данные отсюда при первом запуске.
*/

// 1. БАЗА ПОЛЬЗОВАТЕЛЕЙ
const DB_USERS = [
    // Логин: admin, Пароль: 123
    { username: 'admin', password: '123', role: 'admin' },

    // Логин: user, Пароль: 123
    { username: 'user', password: '123', role: 'user' }
];

// 2. БАЗА БЛЮД (Кофе, Сладости, Десерты)
const DB_DISHES = [
    {
        id: 1,
        category: 'десерты',
        title: 'Панкейки с ягодами',
        price: 130,
        img: 'https://images.unsplash.com/photo-1567620905732-2d1ec7ab7445?w=400',
        desc: 'Пышные блинчики со свежей клубникой и черникой.'
    },
    {
        id: 2,
        category: 'сладости',
        title: 'Сырники Домашние',
        price: 150,
        img: 'https://images.unsplash.com/photo-1588195538326-c5b1e9f80a1b?w=400',
        desc: 'Нежные сырники из фермерского творога со сметаной.'
    },
    {
        id: 3,
        category: 'кофе',
        title: 'Капучино "Бегемот"',
        price: 200,
        img: 'https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=400',
        desc: 'Классический кофе с забавным рисунком на пенке.'
    },
    {
        id: 4,
        category: 'кофе',
        title: 'Латте Макиато',
        price: 220,
        img: 'https://images.unsplash.com/photo-1595928642581-f50f4f3453a5?w=400',
        desc: 'Много молока и нежный эспрессо.'
    }
];