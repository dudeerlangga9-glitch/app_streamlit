// Data produk
const products = [
    {id: 1, name: "Sepatu Sneakers", price: 350000, img: "https://picsum.photos/200?1"},
    {id: 2, name: "Headset Gaming", price: 250000, img: "https://picsum.photos/200?2"},
    {id: 3, name: "Kaos Polos", price: 75000, img: "https://picsum.photos/200?3"},
    {id: 4, name: "Jam Tangan Digital", price: 150000, img: "https://picsum.photos/200?4"},
];

let cart = {};

function formatRupiah(num) {
    return "Rp" + num.toString().replace(/\B(?=(\d{3})+(?!\d))/g, ".");
}

// Render Produk
function loadProducts() {
    const container = document.getElementById("products");
    container.innerHTML = "";

    products.forEach(p => {
        container.innerHTML += `
            <div class="product">
                <img src="${p.img}">
                <h3>${p.name}</h3>
                <p>${formatRupiah(p.price)}</p>
                <button onclick="addToCart(${p.id})">Tambah</button>
            </div>
        `;
    });
}

// Tambah ke keranjang
function addToCart(id) {
    if (!cart[id]) cart[id] = {qty: 0};
    cart[id].qty++;

    updateCart();
}

// Render keranjang
function updateCart() {
    const cartItems = document.getElementById("cart-items");
    const cartCount = document.getElementById("cart-count");
    const cartTotal = document.getElementById("cart-total");

    let totalItems = 0;
    let totalPrice = 0;

    cartItems.innerHTML = "";

    for (let id in cart) {
        const product = products.find(p => p.id == id);
        const qty = cart[id].qty;

        totalItems += qty;
        totalPrice += qty * product.price;

        cartItems.innerHTML += `
            <div class="cart-row">
                <span>${product.name} x${qty}</span>
                <span>${formatRupiah(product.price * qty)}</span>
            </div>
        `;
    }

    cartCount.textContent = totalItems;
    cartTotal.textContent = formatRupiah(totalPrice);
}

// Toggle keranjang
function toggleCart() {
    document.getElementById("cart").classList.toggle("show");
}

// Kosongkan
function clearCart() {
    cart = {};
    updateCart();
}

// Checkout
function checkout() {
    if (Object.keys(cart).length === 0) {
        alert("Keranjang masih kosong!");
        return;
    }
    alert("Checkout berhasil (demo)");
    clearCart();
}

// Search
document.getElementById("search").addEventListener("input", function() {
    const q = this.value.toLowerCase();

    const container = document.getElementById("products");
    container.innerHTML = "";

    products
        .filter(p => p.name.toLowerCase().includes(q))
        .forEach(p => {
            container.innerHTML += `
                <div class="product">
                    <img src="${p.img}">
                    <h3>${p.name}</h3>
                    <p>${formatRupiah(p.price)}</p>
                    <button onclick="addToCart(${p.id})">Tambah</button>
                </div>
            `;
        });
});

// Jalankan awal
loadProducts();
updateCart();