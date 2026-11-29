const db = require('./database');

const products = [
    [1, 'Classic T-Shirt', 799, 'https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500'],
    [2, 'Stylish Sneakers', 2499, 'https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500'],
    [3, 'Smart Watch', 1999, 'https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500'],
    [4, 'Backpack', 1299, 'https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500'],
    [5, 'Headphones', 1799, 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500'],
    [6, 'Sunglasses', 999, 'https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500']
];

const insert = db.prepare(`
    INSERT OR IGNORE INTO products (id, name, price, image)
    VALUES (?, ?, ?, ?)
`);

products.forEach(product => insert.run(...product));

console.log('6 products added successfully!');
db.close();