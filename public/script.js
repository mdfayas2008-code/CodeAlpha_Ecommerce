let products = [
    { id: 1, name: "Classic T-Shirt", price: 799, image: "https://images.unsplash.com/photo-1521572163474-6864f9cf17ab?w=500" },
    { id: 2, name: "Stylish Sneakers", price: 2499, image: "https://images.unsplash.com/photo-1542291026-7eec264c27ff?w=500" },
    { id: 3, name: "Smart Watch", price: 1999, image: "https://images.unsplash.com/photo-1523275335684-37898b6baf30?w=500" },
    { id: 4, name: "Backpack", price: 1299, image: "https://images.unsplash.com/photo-1553062407-98eeb64c6a62?w=500" },
    { id: 5, name: "Headphones", price: 1799, image: "https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500" },
    { id: 6, name: "Sunglasses", price: 999, image: "https://images.unsplash.com/photo-1511499767150-a48a237f0083?w=500" }
];

let cart = [];

const productList = document.getElementById("product-list");
const cartCount = document.getElementById("cart-count");
const searchInput = document.getElementById("search");
const cartPanel = document.getElementById("cart-panel");
const cartItems = document.getElementById("cart-items");
const cartTotal = document.getElementById("cart-total");

function displayProducts(items) {
    productList.innerHTML = "";

    items.forEach(product => {
        productList.innerHTML += `
            <div class="product-card">
                <img src="${product.image}" alt="${product.name}">
                <h3>${product.name}</h3>
                <p class="price">₹${product.price}</p>
                <button onclick="addToCart(${product.id})">
                    Add to Cart
                </button>
            </div>
        `;
    });
}

function addToCart(id) {
    const product = products.find(item => item.id === id);
    const existingItem = cart.find(item => item.id === id);

    if (existingItem) {
        existingItem.quantity++;
    } else {
        cart.push({ ...product, quantity: 1 });
    }

    updateCart();
}

function updateCart() {
    let totalQuantity = 0;

    cart.forEach(item => {
        totalQuantity += item.quantity;
    });

    cartCount.textContent = totalQuantity;
    cartItems.innerHTML = "";

    if (cart.length === 0) {
        cartItems.innerHTML = "<p>Your cart is empty!</p>";
    }

    cart.forEach(item => {
        cartItems.innerHTML += `
            <div class="cart-item">
                <h3>${item.name}</h3>
                <p>Price: ₹${item.price}</p>

                <button onclick="changeQuantity(${item.id}, -1)">−</button>
                <span>${item.quantity}</span>
                <button onclick="changeQuantity(${item.id}, 1)">+</button>

                <button onclick="removeItem(${item.id})">Remove</button>

                <p>Subtotal: ₹${item.price * item.quantity}</p>
            </div>
        `;
    });

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.quantity,
        0
    );

    cartTotal.textContent = "Total: ₹" + total;
}

function changeQuantity(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.quantity += amount;

    if (item.quantity <= 0) {
        removeItem(id);
    } else {
        updateCart();
    }
}

function removeItem(id) {
    cart = cart.filter(item => item.id !== id);
    updateCart();
}

// Open cart
document.getElementById("cart-btn").addEventListener("click", () => {
    cartPanel.style.display = "block";
    updateCart();
});

// Close cart
document.getElementById("close-cart").addEventListener("click", () => {
    cartPanel.style.display = "none";
});

// Search products
searchInput.addEventListener("input", function () {
    const searchText = this.value.toLowerCase();

    const filteredProducts = products.filter(product =>
        product.name.toLowerCase().includes(searchText)
    );

    displayProducts(filteredProducts);
});

fetch('/api/products')
    .then(response => response.json())
    .then(data => {
        products = data;
        displayProducts(products);
        updateCart();
    })
    .catch(error => {
        console.error("Product loading error:", error);
        alert("Unable to load products!");
    });

// Checkout
    document.getElementById("checkout-btn").addEventListener("click", () => {
    if (cart.length === 0) {
        alert("Your cart is empty!");
        return;
    }

    fetch('/api/orders', {
        method: 'POST',
        headers: {
            'Content-Type': 'application/json'
        },
        body: JSON.stringify({ items: cart })
    })
    .then(response => response.json())
    .then(data => {
        if (data.orderId) {
            alert("Order placed successfully! Order ID: " + data.orderId);
            cart = [];
            updateCart();
            cartPanel.style.display = "none";
        } else {
            alert(data.message || "Order failed!");
        }
    })
    .catch(error => {
        console.error(error);
        alert("Unable to place order!");
    });
});


// Login functionality
const loginPanel = document.getElementById("login-panel");

document.getElementById("login-btn").addEventListener("click", () => {
    loginPanel.style.display = "block";
});

document.getElementById("login-close").addEventListener("click", () => {
    loginPanel.style.display = "none";
});

document.getElementById("login-submit").addEventListener("click", () => {
    const name = document.getElementById("login-name").value;
    const email = document.getElementById("login-email").value;

    if (name === "" || email === "") {
        alert("Please enter your name and email!");
        return;
    }

    document.getElementById("login-message").textContent =
        "Welcome " + name + "! Login successful.";

    document.getElementById("login-btn").textContent = "Hi, " + name;
});