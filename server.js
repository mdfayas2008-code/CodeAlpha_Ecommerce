const express = require('express');
const path = require('path');
const db = require('./database');

const app = express();
const PORT = 3000;

app.use(express.json());
app.use(express.static(path.join(__dirname, 'public')));

// Get all products
app.get('/api/products', (req, res) => {
    const products = db.prepare('SELECT * FROM products').all();
    res.json(products);
});

// Add product
app.post('/api/products', (req, res) => {
    const { id, name, price, image } = req.body;

    db.prepare(`
        INSERT INTO products (id, name, price, image)
        VALUES (?, ?, ?, ?)
    `).run(id, name, price, image);

    res.json({ message: 'Product added successfully' });
});

// Place an order
app.post('/api/orders', (req, res) => {
    const { items } = req.body;

    if (!items || items.length === 0) {
        return res.status(400).json({ message: 'Cart is empty' });
    }

    const total = items.reduce(
        (sum, item) => sum + item.price * item.quantity, 0
    );

    const createOrder = db.transaction(() => {
        const result = db.prepare(
            'INSERT INTO orders (total) VALUES (?)'
        ).run(total);

        const orderId = result.lastInsertRowid;

        const insertItem = db.prepare(`
            INSERT INTO order_items
            (order_id, product_id, quantity, price)
            VALUES (?, ?, ?, ?)
        `);

        items.forEach(item => {
            insertItem.run(
                orderId, item.id, item.quantity, item.price
            );
        });

        return orderId;
    });

    const orderId = createOrder();
    res.json({ message: 'Order placed successfully', orderId });
});

// Server start
app.listen(PORT, () => {
    console.log(`Fayas Store running at http://localhost:${PORT}`);
});