// Product data
const products = [
    {
        id: 1,
        name: "Premium Denim Jacket",
        price: 89.99,
        category: "men",
        image: "./Denim.jpg",
        description: "Classic denim jacket with premium stitching"
    },
    {
        id: 2,
        name: "Silk Blouse",
        price: 59.99,
        category: "women",
        image: "./SilkBlouse.jpg",
        description: "Elegant silk blouse for any occasion"
    },
    {
        id: 3,
        name: "Leather Wallet",
        price: 39.99,
        category: "accessories",
        image: "./LeatherWallet.jpg",
        description: "Genuine leather wallet with multiple compartments"
    },
    {
        id: 4,
        name: "Chino Pants",
        price: 49.99,
        category: "men",
        image: "./ChinoPants.jpg",
        description: "Comfortable and stylish chino pants"
    }
];

// Load featured products
function loadFeaturedProducts() {
    const container = document.getElementById('featured-products');
    if (!container) return;

    // Display first 4 products as featured
    const featured = products.slice(0, 4);
    
    featured.forEach(product => {
        const productCard = document.createElement('div');
        productCard.className = 'product-card bg-white rounded-xl overflow-hidden shadow-md';
        productCard.innerHTML = `
            <img src="${product.image}" alt="${product.name}" class="w-full h-64 object-cover">
            <div class="p-4">
                <h3 class="font-bold text-lg mb-2">${product.name}</h3>
                <p class="text-gray-600 mb-3">$${product.price.toFixed(2)}</p>
                <button onclick="addToCart(${product.id})" class="w-full bg-indigo-600 text-white py-2 rounded-lg hover:bg-indigo-700 transition duration-300">
                    Add to Cart
                </button>
            </div>
        `;
        container.appendChild(productCard);
    });
}

// Cart functionality
let cart = [];

function addToCart(productId) {
    const product = products.find(p => p.id === productId);
    if (product) {
        const existingItem = cart.find(item => item.id === productId);
        if (existingItem) {
            existingItem.quantity += 1;
        } else {
            cart.push({...product, quantity: 1});
        }
        updateCartCount();
        alert(`${product.name} added to cart!`);
    }
}

function updateCartCount() {
    const count = cart.reduce((total, item) => total + item.quantity, 0);
    const cartCount = document.getElementById('cart-count');
    if (cartCount) {
        cartCount.textContent = count;
        cartCount.style.display = count > 0 ? 'flex' : 'none';
    }
}

// Form validation
function validateForm(formId) {
    const form = document.getElementById(formId);
    if (form) {
        form.addEventListener('submit', function(e) {
            e.preventDefault();
            let isValid = true;
            
            // Validate email if present
            const emailInput = form.querySelector('input[type="email"]');
            if (emailInput) {
                const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailRegex.test(emailInput.value)) {
                    isValid = false;
                    alert('Please enter a valid email address');
                }
            }
            
            // Validate required fields
            const requiredInputs = form.querySelectorAll('[required]');
            requiredInputs.forEach(input => {
                if (!input.value.trim()) {
                    isValid = false;
                    input.classList.add('border-red-500');
                } else {
                    input.classList.remove('border-red-500');
                }
            });
            
            if (isValid) {
                alert('Form submitted successfully!');
                form.reset();
            }
        });
    }
}

// Initialize form validation on page load
document.addEventListener('DOMContentLoaded', function() {
    validateForm('login-form');
    validateForm('register-form');
    validateForm('checkout-form');
});