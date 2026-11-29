// ==========================================
// PINEAPPLE CAFE - MAIN JAVASCRIPT
// ==========================================

// Replace this with the cafe's actual WhatsApp number.
// Sri Lankan format: 94 followed by the number without the first 0.
const WHATSAPP_NUMBER = "947XXXXXXXX";

// ==========================================
// MENU DATA
// ==========================================

const menuItems = [
    {
        id: 1,
        name: "Classic Chicken Burger",
        category: "Burgers",
        description: "Juicy chicken, fresh lettuce, cheese and our special sauce.",
        price: 1250,
        image: "https://images.unsplash.com/photo-1550547660-d9450f859349?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 2,
        name: "Cheese Beef Burger",
        category: "Burgers",
        description: "A delicious beef patty with melted cheese and fresh toppings.",
        price: 1650,
        image: "https://images.unsplash.com/photo-1568901346375-23c9450c58cd?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 3,
        name: "Crispy Chicken Burger",
        category: "Burgers",
        description: "Golden crispy chicken with creamy mayonnaise.",
        price: 1450,
        image: "https://images.unsplash.com/photo-1606755962773-d324e0a13086?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 4,
        name: "Margherita Pizza",
        category: "Pizza",
        description: "Classic pizza with mozzarella, tomato and fresh basil.",
        price: 1800,
        image: "https://images.unsplash.com/photo-1513104890138-7c749659a591?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 5,
        name: "Chicken Supreme Pizza",
        category: "Pizza",
        description: "Chicken, cheese, peppers and our signature pizza sauce.",
        price: 2450,
        image: "https://images.unsplash.com/photo-1571407970349-bc81e7e96d47?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 6,
        name: "Chicken Fried Rice",
        category: "Meals",
        description: "Flavourful fried rice with chicken and fresh vegetables.",
        price: 1250,
        image: "https://images.unsplash.com/photo-1603133872878-684f208fb84b?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 7,
        name: "Grilled Chicken Meal",
        category: "Meals",
        description: "Grilled chicken served with delicious sides.",
        price: 1850,
        image: "https://images.unsplash.com/photo-1532550907401-a500c9a57435?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 8,
        name: "Chocolate Brownie",
        category: "Desserts",
        description: "Rich chocolate brownie with a soft, fudgy centre.",
        price: 750,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 9,
        name: "Chocolate Cake",
        category: "Desserts",
        description: "Moist chocolate cake with delicious chocolate frosting.",
        price: 850,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 10,
        name: "Iced Coffee",
        category: "Drinks",
        description: "Refreshing chilled coffee with creamy milk.",
        price: 650,
        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 11,
        name: "Fresh Mango Juice",
        category: "Drinks",
        description: "Fresh tropical mango juice, served chilled.",
        price: 550,
        image: "https://images.unsplash.com/photo-1546173159-315724a31696?auto=format&fit=crop&w=700&q=85"
    },
    {
        id: 12,
        name: "Iced Lemon Tea",
        category: "Drinks",
        description: "Cool and refreshing lemon tea.",
        price: 450,
        image: "https://images.unsplash.com/photo-1556679343-c7306c1976bc?auto=format&fit=crop&w=700&q=85"
    }
];

// ==========================================
// ELEMENT REFERENCES
// ==========================================

const menuGrid = document.getElementById("menuGrid");
const menuCategories = document.getElementById("menuCategories");

const cartDrawer = document.getElementById("cartDrawer");
const cartBackdrop = document.getElementById("cartBackdrop");
const cartItemsContainer = document.getElementById("cartItems");

const cartCount = document.getElementById("cartCount");
const cartTotal = document.getElementById("cartTotal");

const menuToggle = document.getElementById("menuToggle");
const navLinks = document.getElementById("navLinks");

let cart = [];

// ==========================================
// FORMAT CURRENCY
// ==========================================

function formatPrice(price) {
    return "LKR " + price.toLocaleString("en-LK");
}

// ==========================================
// DISPLAY MENU
// ==========================================

function displayMenu(category = "All") {

    const filteredItems = category === "All"
        ? menuItems
        : menuItems.filter(item => item.category === category);

    menuGrid.innerHTML = "";

    filteredItems.forEach(item => {

        const card = document.createElement("div");

        card.className = "food-card";

        card.innerHTML = `
            <div class="food-image">
                <img src="${item.image}"
                     alt="${item.name}"
                     loading="lazy">

                <span class="food-category">
                    ${item.category}
                </span>
            </div>

            <div class="food-info">

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <div class="food-bottom">

                    <span class="food-price">
                        ${formatPrice(item.price)}
                    </span>

                    <button
                        class="add-btn"
                        data-id="${item.id}">
                        + Add to Cart
                    </button>

                </div>

            </div>
        `;

        menuGrid.appendChild(card);

    });

}

// ==========================================
// MENU CATEGORY FILTER
// ==========================================

menuCategories.addEventListener("click", function(event) {

    const button = event.target.closest(".category-btn");

    if (!button) return;

    document.querySelectorAll(".category-btn").forEach(btn => {
        btn.classList.remove("active");
    });

    button.classList.add("active");

    displayMenu(button.dataset.category);

});

// ==========================================
// ADD ITEMS TO CART
// ==========================================

menuGrid.addEventListener("click", function(event) {

    const button = event.target.closest(".add-btn");

    if (!button) return;

    const itemId = Number(button.dataset.id);

    const existingItem = cart.find(item => item.id === itemId);

    if (existingItem) {

        existingItem.quantity++;

    } else {

        const selectedItem = menuItems.find(item => item.id === itemId);

        if (!selectedItem) return;

        cart.push({
            ...selectedItem,
            quantity: 1
        });

    }

    updateCart();

    button.textContent = "Added ✓";

    setTimeout(() => {
        button.textContent = "+ Add to Cart";
    }, 800);

});

// ==========================================
// UPDATE CART
// ==========================================

function updateCart() {

    cartItemsContainer.innerHTML = "";

    if (cart.length === 0) {

        cartItemsContainer.innerHTML = `
            <p class="empty-cart">
                Your cart is empty.
                Let's add something delicious! 🍍
            </p>
        `;

    }

    let total = 0;
    let totalQuantity = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        totalQuantity += item.quantity;

        const cartItem = document.createElement("div");

        cartItem.className = "cart-item";

        cartItem.innerHTML = `
            <div>

                <h4>${item.name}</h4>

                <small>${formatPrice(item.price)} each</small>

                <div class="quantity-controls">

                    <button
                        data-action="decrease"
                        data-id="${item.id}">
                        −
                    </button>

                    <strong>${item.quantity}</strong>

                    <button
                        data-action="increase"
                        data-id="${item.id}">
                        +
                    </button>

                </div>

                <button
                    class="remove-item"
                    data-action="remove"
                    data-id="${item.id}">
                    Remove
                </button>

            </div>

            <strong>${formatPrice(itemTotal)}</strong>
        `;

        cartItemsContainer.appendChild(cartItem);

    });

    cartCount.textContent = totalQuantity;

    cartTotal.textContent = formatPrice(total);

}

// ==========================================
// CART QUANTITY AND REMOVE ACTIONS
// ==========================================

cartItemsContainer.addEventListener("click", function(event) {

    const button = event.target.closest("button");

    if (!button) return;

    const itemId = Number(button.dataset.id);

    const action = button.dataset.action;

    const selectedItem = cart.find(item => item.id === itemId);

    if (!selectedItem) return;

    if (action === "increase") {
        selectedItem.quantity++;
    }

    if (action === "decrease") {

        selectedItem.quantity--;

        if (selectedItem.quantity <= 0) {
            cart = cart.filter(item => item.id !== itemId);
        }

    }

    if (action === "remove") {
        cart = cart.filter(item => item.id !== itemId);
    }

    updateCart();

});

// ==========================================
// OPEN AND CLOSE CART
// ==========================================

function openCart() {

    cartDrawer.classList.add("open");

    cartBackdrop.classList.add("show");

    cartDrawer.setAttribute("aria-hidden", "false");

    document.body.classList.add("cart-open");

}

function closeCart() {

    cartDrawer.classList.remove("open");

    cartBackdrop.classList.remove("show");

    cartDrawer.setAttribute("aria-hidden", "true");

    document.body.classList.remove("cart-open");

}

document.getElementById("viewCartBtn").addEventListener("click", openCart);

document.getElementById("closeCartBtn").addEventListener("click", closeCart);

cartBackdrop.addEventListener("click", closeCart);

// ==========================================
// WHATSAPP ORDERING
// ==========================================

function openWhatsApp(message) {

    if (!/^94\d{9}$/.test(WHATSAPP_NUMBER)) {

        alert(
            "Please configure the cafe's real WhatsApp number in script.js before placing orders."
        );

        return;

    }

    const url =
        "https://wa.me/" +
        WHATSAPP_NUMBER +
        "?text=" +
        encodeURIComponent(message);

    window.open(url, "_blank", "noopener,noreferrer");

}

// ==========================================
// SEND CART ORDER TO WHATSAPP
// ==========================================

document.getElementById("checkoutBtn").addEventListener("click", function() {

    if (cart.length === 0) {

        alert("Your cart is empty! Please add some food first.");

        return;

    }

    let message = "Hello Pineapple Cafe! 🍍\n\n";

    message += "I would like to place an order:\n\n";

    let total = 0;

    cart.forEach(item => {

        const itemTotal = item.price * item.quantity;

        total += itemTotal;

        message +=
            "• " +
            item.name +
            " x " +
            item.quantity +
            " = " +
            formatPrice(itemTotal) +
            "\n";

    });

    message += "\n----------------------\n";

    message += "Total: " + formatPrice(total);

    message += "\n\nPlease confirm my order. Thank you!";

    openWhatsApp(message);

});

// ==========================================
// WHATSAPP CONTACT LINKS
// ==========================================

const generalMessage = encodeURIComponent(
    "Hello Pineapple Cafe! I would like to know more about your cafe."
);

function setWhatsAppLinks() {

    const validNumber = /^94\d{9}$/.test(WHATSAPP_NUMBER);

    if (!validNumber) return;

    const contactLink = "https://wa.me/" + WHATSAPP_NUMBER;

    document.getElementById("contactWhatsApp").href =
        contactLink + "?text=" + generalMessage;

    document.getElementById("bottomWhatsApp").href =
        contactLink + "?text=" + generalMessage;

}

setWhatsAppLinks();

// ==========================================
// MOBILE NAVIGATION
// ==========================================

menuToggle.addEventListener("click", function() {

    const isOpen = navLinks.classList.toggle("active");

    menuToggle.textContent = isOpen ? "✕" : "☰";

    menuToggle.setAttribute("aria-expanded", String(isOpen));

});

function closeMobileMenu() {

    navLinks.classList.remove("active");

    menuToggle.textContent = "☰";

    menuToggle.setAttribute("aria-expanded", "false");

}

document.querySelectorAll(".nav-links a").forEach(link => {

    link.addEventListener("click", closeMobileMenu);

});

// Close mobile menu using Escape or by clicking outside.
document.addEventListener("keydown", event => {

    if (event.key === "Escape") {

        closeMobileMenu();

        closeCart();

    }

});

document.addEventListener("click", event => {

    const clickedInsideNavigation = event.target.closest(".navbar");

    if (!clickedInsideNavigation && navLinks.classList.contains("active")) {

        closeMobileMenu();

    }

});

// ==========================================
// PREMIUM SCROLL INTERACTIONS
// ==========================================

// Floating WhatsApp shortcut.
const floatingWhatsApp = document.getElementById("floatingWhatsApp");

const isWhatsAppConfigured = /^94\d{9}$/.test(WHATSAPP_NUMBER);

if (floatingWhatsApp && isWhatsAppConfigured) {

    floatingWhatsApp.href =
        "https://wa.me/" + WHATSAPP_NUMBER + "?text=" + generalMessage;

}

// Reveal content as it enters the viewport.
const revealTargets = document.querySelectorAll(
    ".section-heading, .highlight-item, .food-card, .promo-content, " +
    ".gallery-item, .about-image, .about-content, .contact-card, .contact-banner"
);

if ("IntersectionObserver" in window) {

    const revealObserver = new IntersectionObserver((entries, observer) => {

        entries.forEach(entry => {

            if (entry.isIntersecting) {

                entry.target.classList.add("is-visible");

                observer.unobserve(entry.target);

            }

        });

    }, {
        threshold: 0.12,
        rootMargin: "0px 0px -35px 0px"
    });

    revealTargets.forEach((element, index) => {

        element.classList.add("reveal");

        element.style.setProperty(
            "--reveal-delay",
            `${(index % 4) * 70}ms`
        );

        revealObserver.observe(element);

    });

} else {

    revealTargets.forEach(element => {
        element.classList.add("is-visible");
    });

}

// ==========================================
// BACK TO TOP BUTTON
// ==========================================

const backToTopButton = document.getElementById("backToTop");

function updateScrollControls() {

    const hasScrolled = window.scrollY > 450;

    if (backToTopButton) {

        backToTopButton.classList.toggle("visible", hasScrolled);

    }

    if (floatingWhatsApp) {

        floatingWhatsApp.classList.toggle(
            "visible",
            hasScrolled && isWhatsAppConfigured
        );

    }

}

window.addEventListener("scroll", updateScrollControls, {
    passive: true
});

updateScrollControls();

if (backToTopButton) {

    backToTopButton.addEventListener("click", () => {

        window.scrollTo({
            top: 0,
            behavior: "smooth"
        });

    });

}

// ==========================================
// STICKY HEADER EFFECT
// ==========================================

const siteHeader = document.getElementById("header");

window.addEventListener("scroll", () => {

    if (siteHeader) {

        siteHeader.classList.toggle("scrolled", window.scrollY > 30);

    }

}, {
    passive: true
});

// ==========================================
// CURRENT YEAR
// ==========================================

document.getElementById("currentYear").textContent =
    new Date().getFullYear();

// ==========================================
// INITIALIZE WEBSITE
// ==========================================

displayMenu();

updateCart();

console.log("🍍 Pineapple Cafe website loaded successfully!");