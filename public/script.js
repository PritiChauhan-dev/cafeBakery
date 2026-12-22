
// =========================================
// MOM'S CAFE & BAKERY - MAIN JAVASCRIPT
// =========================================


// =========================================
// 1. MOBILE NAVIGATION
// =========================================

const menuToggle = document.querySelector('.menu-toggle');
const navbar = document.querySelector('.navbar');

if (menuToggle && navbar) {
    menuToggle.addEventListener('click', () => {
        navbar.classList.toggle('active');

        const isOpen = navbar.classList.contains('active');

        menuToggle.setAttribute('aria-expanded', String(isOpen));
        menuToggle.textContent = isOpen ? '✕' : '☰';
    });

    navbar.querySelectorAll('a').forEach(link => {
        link.addEventListener('click', () => {
            navbar.classList.remove('active');
            menuToggle.setAttribute('aria-expanded', 'false');
            menuToggle.textContent = '☰';
        });
    });
}


// =========================================
// 2. MENU DATA
// =========================================

// Ye sample frontend menu data hai.
// Cafe ke actual menu aur prices ke according ise update karna.

const menuItems = [
    {
        name: "Classic Cappuccino",
        description: "Rich espresso blended with silky steamed milk.",
        category: "Coffee",
        price: 160,
        special: true,
        image: "https://images.unsplash.com/photo-1572442388796-11668a67e53d?w=800"
    },
    {
        name: "Cold Coffee",
        description: "Chilled creamy coffee for a refreshing moment.",
        category: "Coffee",
        price: 180,

        image: "https://images.unsplash.com/photo-1461023058943-07fcbe16d735?w=800"
    },
    {
        name: "Chocolate Pastry",
        description: "Soft layers with delicious chocolate cream.",
        category: "Pastries",
        price: 120,
        special: true,
        image: "https://images.unsplash.com/photo-1488477181946-6428a0291777?w=800"
    },
    {
        name: "Butter Croissant",
        description: "Freshly baked, flaky and buttery.",
        category: "Pastries",
        price: 140,
        image: "https://images.unsplash.com/photo-1555507036-ab1f4038808a?w=800"
    },
    {
        name: "Grilled Sandwich",
        description: "Toasted sandwich with fresh vegetables and cheese.",
        category: "Sandwiches",
        price: 190,
        image: "https://images.unsplash.com/photo-1528735602780-2552fd46c7af?w=800"
    },
    {
        name: "Chocolate Cake",
        description: "Moist chocolate cake with creamy frosting.",
        category: "Desserts",
        price: 450,
        special: true,
        image: "https://images.unsplash.com/photo-1578985545062-69928b1d9587?w=800"
    },
    {
        name: "Chocolate Brownie",
        description: "Rich, fudgy brownie with chocolate goodness.",
        category: "Desserts",
        price: 150,
        image: "https://images.unsplash.com/photo-1606313564200-e75d5e30476c?w=800"
    }
];



// =========================================
// 3. MENU ELEMENTS
// =========================================

// const menuContainer = document.getElementById('menu-container');
const specialsContainer = document.getElementById('specials-container');

const searchInput = document.getElementById('menu-search');
const maxPriceInput = document.getElementById('max-price');

const categoryButtons = document.querySelectorAll('.category-btn');

let selectedCategory = 'All';


// =========================================
// 4. DISPLAY MENU ITEMS
// =========================================


function displayMenu(items) {
    const menuContainer = document.getElementById("menu-container");

    if (!menuContainer) return;

    menuContainer.innerHTML = "";

    if (items.length === 0) {
        menuContainer.innerHTML = `
            <div class="menu-empty">
                <h3>No items found</h3>
                <p>Try another category or search something else.</p>
            </div>
        `;
        return;
    }

    items.forEach(item => {
        const menuCard = document.createElement("article");
        menuCard.className = "menu-card";

        menuCard.innerHTML = `
            <div class="menu-card-image">
                <img
                    src="${item.image}"
                    alt="${item.name}"
                    loading="lazy"
                    onerror="this.style.display='none'"
                >
                <span class="menu-category">${item.category}</span>
            </div>

            <div class="menu-card-content">
                <h3>${item.name}</h3>
                <p>${item.description}</p>

                <div class="menu-card-bottom">
                    <span class="menu-price">₹${item.price}</span>
                    <span class="menu-order-label">Freshly Made</span>
                </div>
            </div>
        `;

        menuContainer.appendChild(menuCard);
    });
}



// =========================================
// 5. MENU SEARCH AND FILTER
// =========================================

function filterMenu() {

    const searchText = searchInput
        ? searchInput.value.trim().toLowerCase()
        : '';

    const maxPrice = maxPriceInput && maxPriceInput.value !== ''
        ? Number(maxPriceInput.value)
        : Infinity;

    const filteredItems = menuItems.filter(item => {

        const matchesCategory =
            selectedCategory === 'All' ||
            item.category === selectedCategory;

        const matchesSearch =
            item.name.toLowerCase().includes(searchText) ||
            item.category.toLowerCase().includes(searchText) ||
            item.description.toLowerCase().includes(searchText);

        const matchesPrice = item.price <= maxPrice;

        return matchesCategory && matchesSearch && matchesPrice;
    });

    displayMenu(filteredItems);
}


// Category buttons

categoryButtons.forEach(button => {

    button.addEventListener('click', () => {

        categoryButtons.forEach(btn => {
            btn.classList.remove('active');
        });

        button.classList.add('active');

        selectedCategory = button.dataset.category;

        filterMenu();
    });

});


// Search input

if (searchInput) {
    searchInput.addEventListener('input', filterMenu);
}


// Maximum price input

if (maxPriceInput) {
    maxPriceInput.addEventListener('input', filterMenu);
}


// Initial menu display

displayMenu(menuItems);


// =========================================
// 6. TODAY'S SPECIALS
// =========================================

function displaySpecials() {

    if (!specialsContainer) return;

    const specialItems = menuItems.filter(item => item.special);

    specialsContainer.innerHTML = specialItems.map(item => `
        <article class="special-card">

            <div class="special-image">
                <img src="${item.image}" alt="${item.name}" loading="lazy">
            </div>

            <div class="special-content">

                <span class="menu-category">${item.category}</span>

                <h3>${item.name}</h3>

                <p>${item.description}</p>

                <strong>₹${item.price}</strong>

            </div>

        </article>
    `).join('');
}

displaySpecials();


// =========================================
// 7. CUSTOMER TESTIMONIALS
// =========================================

// Sample testimonials.
// Actual customer reviews milne par yahan update karna.

const testimonials = [
    {
        name: "Happy Customer",
        message: "Amazing cakes and wonderful coffee. Everything was fresh and delicious!"
    },
    {
        name: "Cafe Lover",
        message: "A beautiful place to relax with friends. Loved the atmosphere and service."
    },
    {
        name: "Dessert Lover",
        message: "The pastries were absolutely delicious. I would definitely visit again!"
    }
];

let currentTestimonial = 0;

const testimonialName = document.getElementById('testimonial-name');
const testimonialMessage = document.getElementById('testimonial-message');

const prevTestimonial = document.getElementById('prev-testimonial');
const nextTestimonial = document.getElementById('next-testimonial');


function displayTestimonial() {

    if (!testimonialName || !testimonialMessage) return;

    const testimonial = testimonials[currentTestimonial];

    testimonialName.textContent = testimonial.name;
    testimonialMessage.textContent = testimonial.message;
}


if (prevTestimonial) {

    prevTestimonial.addEventListener('click', () => {

        currentTestimonial--;

        if (currentTestimonial < 0) {
            currentTestimonial = testimonials.length - 1;
        }

        displayTestimonial();
    });
}


if (nextTestimonial) {

    nextTestimonial.addEventListener('click', () => {

        currentTestimonial++;

        if (currentTestimonial >= testimonials.length) {
            currentTestimonial = 0;
        }

        displayTestimonial();
    });
}


displayTestimonial();


// =========================================
// 8. INQUIRY FORM - BACKEND CONNECTION
// =========================================

const inquiryForm = document.getElementById('inquiry-form');
const formMessage = document.getElementById('form-message');


if (inquiryForm) {

    inquiryForm.addEventListener('submit', async (event) => {

        event.preventDefault();

        const name = document.getElementById('name').value.trim();
        const email = document.getElementById('email').value.trim();
        const phone = document.getElementById('phone').value.trim();
        const message = document.getElementById('message').value.trim();

        const submitButton = inquiryForm.querySelector(
            'button[type="submit"]'
        );

        const originalButtonText = submitButton.textContent;


        // Field validation

        if (!name || !email || !phone || !message) {
            showFormMessage('Please fill in all required fields.', 'error');
            return;
        }

        if (!/^[0-9]{10}$/.test(phone)) {
            showFormMessage('Please enter a valid 10-digit phone number.', 'error');
            return;
        }


        // Loading state

        submitButton.disabled = true;
        submitButton.textContent = 'Sending...';

        showFormMessage('Please wait, your inquiry is being submitted.', 'loading');


        try {

            const response = await fetch('/api/inquiries', {

                method: 'POST',

                headers: {
                    'Content-Type': 'application/json'
                },

                body: JSON.stringify({
                    name,
                    email,
                    phone,
                    message
                })

            });


            const result = await response.json();

            if (!response.ok || result.success !== true) {
                throw new Error(
                    result.message || 'Unable to submit your inquiry.'
                );
            }


            // Success

            showFormMessage(
                result.message || 'Your inquiry has been submitted successfully!',
                'success'
            );

            inquiryForm.reset();


        } catch (error) {

            console.error('Inquiry submission error:', error);

            showFormMessage(
                error.message || 'Something went wrong. Please try again.',
                'error'
            );

        } finally {

            submitButton.disabled = false;
            submitButton.textContent = originalButtonText;

        }

    });

}


// =========================================
// 9. FORM STATUS MESSAGE
// =========================================

function showFormMessage(message, type) {

    if (!formMessage) return;

    formMessage.textContent = message;

    formMessage.className = `form-message ${type}`;
}

