const products = [
    {id:1, name:"Jam Tangan Klasik", price:125000},
    {id:2, name:"Kacamata Trendy", price:75000},
    {id:3, name:"Tas Mini", price:99000},
    {id:4, name:"Headphone Wireless", price:180000},
    {id:5, name:"Case Handphone", price:45000},
    {id:6, name:"Botol Minum", price:55000}
];

let cart = [];

const rupiah = number => {
    return new Intl.NumberFormat("id-ID", {
        style:"currency",
        currency:"IDR",
        maximumFractionDigits:0
    }).format(number);
};

// NOTIFIKASI
function showToast(message) {
    const toast = document.getElementById("toast");

    toast.textContent = message;
    toast.classList.add("show");

    setTimeout(() => {
        toast.classList.remove("show");
    }, 2200);
}

// 1. MENAMBAHKAN PRODUK
function addToCart(id) {
    const product = products.find(item => item.id === id);

    const found = cart.find(item => item.id === id);

    if (found) {
        found.qty++;
    } else {
        cart.push({...product, qty:1});
    }

    renderCart();

    showToast(product.name + " ditambahkan!");
}

// 2. MENGUBAH JUMLAH PRODUK
function changeQty(id, amount) {
    const item = cart.find(product => product.id === id);

    if (!item) return;

    item.qty += amount;

    if (item.qty <= 0) {
        cart = cart.filter(product => product.id !== id);
    }

    renderCart();
}

// 3. MENGHAPUS PRODUK
function removeItem(id) {
    cart = cart.filter(item => item.id !== id);

    renderCart();
}

// 4. MENAMPILKAN KERANJANG DAN TOTAL HARGA
function renderCart() {
    const list = document.getElementById("cartItems");

    const count = cart.reduce(
        (sum, item) => sum + item.qty, 0
    );

    const total = cart.reduce(
        (sum, item) => sum + item.price * item.qty, 0
    );

    document.getElementById("cartCount").textContent = count;

    document.getElementById("cartTotal").textContent =
        rupiah(total);

    if (cart.length === 0) {
        list.innerHTML =
            '<p class="cart-empty">Keranjang masih kosong.</p>';
        return;
    }

    list.innerHTML = cart.map(item => `
        <div class="cart-row">
            <div>
                <strong>${item.name}</strong>

                <small>
                    ${rupiah(item.price)} × ${item.qty}
                </small>

                <div class="qty-controls">
                    <button onclick="changeQty(${item.id},-1)">−</button>

                    <span>${item.qty}</span>

                    <button onclick="changeQty(${item.id},1)">+</button>

                    <button class="remove-btn"
                        onclick="removeItem(${item.id})">
                        Hapus
                    </button>
                </div>
            </div>

            <strong>${rupiah(item.price * item.qty)}</strong>
        </div>
    `).join("");
}

// 5. PENCARIAN DAN FILTER PRODUK
function filterProducts() {
    const keyword = document.getElementById("searchInput")
        .value.toLowerCase();

    const category = document.getElementById("categoryFilter")
        .value;

    let visible = 0;

    document.querySelectorAll(".product-card").forEach(card => {

        const nameMatch = card.dataset.name
            .toLowerCase().includes(keyword);

        const categoryMatch =
            category === "semua" ||
            card.dataset.category === category;

        if (nameMatch && categoryMatch) {
            card.style.display = "";
            visible++;
        } else {
            card.style.display = "none";
        }
    });

    document.getElementById("emptyMessage").hidden =
        visible !== 0;
}

// 6. MEMBUKA KERANJANG
function openCart() {
    document.getElementById("cartPanel")
        .classList.add("open");

    document.getElementById("cartBackdrop")
        .classList.add("show");
}

// MENUTUP KERANJANG
function closeCart() {
    document.getElementById("cartPanel")
        .classList.remove("open");

    document.getElementById("cartBackdrop")
        .classList.remove("show");
}

// TOMBOL TAMBAH PRODUK
document.querySelectorAll(".add-btn").forEach(button => {
    button.addEventListener("click", () => {
        addToCart(Number(button.dataset.id));
    });
});

// EVENT PENCARIAN
document.getElementById("searchInput")
    .addEventListener("input", filterProducts);

// EVENT FILTER
document.getElementById("categoryFilter")
    .addEventListener("change", filterProducts);

// EVENT KERANJANG
document.getElementById("cartButton")
    .addEventListener("click", openCart);

document.getElementById("closeCart")
    .addEventListener("click", closeCart);

document.getElementById("cartBackdrop")
    .addEventListener("click", closeCart);

// 7. DARK MODE DAN LIGHT MODE
document.getElementById("themeToggle")
    .addEventListener("click", () => {
        document.body.classList.toggle("light");
    });

// 8. VALIDASI FORMULIR KONTAK
document.getElementById("contactForm")
    .addEventListener("submit", event => {

        event.preventDefault();

        const name = document.getElementById("customerName")
            .value.trim();

        const email = document.getElementById("customerEmail")
            .value.trim();

        const message = document.getElementById("customerMessage")
            .value.trim();

        if (!name || !email || !message) {
            showToast("Semua kolom harus diisi!");
            return;
        }

        showToast("Terima kasih, " + name + "!");

        event.target.reset();
    });

// 9. CHECKOUT SIMULASI
document.getElementById("checkoutButton")
    .addEventListener("click", () => {

        if (cart.length === 0) {
            showToast("Keranjang masih kosong!");
            return;
        }

        const total = cart.reduce(
            (sum, item) => sum + item.price * item.qty, 0
        );

        showToast("Checkout berhasil! Total: " + rupiah(total));

        cart = [];

        renderCart();
        closeCart();
    });

// 10. MENU NAVIGASI HP
document.getElementById("menuToggle")
    .addEventListener("click", () => {

        document.getElementById("navLinks")
            .classList.toggle("open");
    });