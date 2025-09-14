
// Scroll functionality
const scrollContainer = document.getElementById('products-scroll');
const scrollLeftBtn = document.getElementById('scroll-left');
const scrollRightBtn = document.getElementById('scroll-right');

// Navigation toggle
const menuToggle = document.querySelector('.menu-toggle');
const navLinks = document.querySelector('.nav-links');

menuToggle.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

document.querySelectorAll('.nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        navLinks.classList.remove('active');
    });
});

// Hide/show scroll buttons
scrollContainer.addEventListener('scroll', () => {
    scrollLeftBtn.style.display = 'flex';
    scrollRightBtn.style.display = 'flex';
});

scrollLeftBtn.addEventListener('click', () => {
    scrollContainer.scrollBy({ left: -350, behavior: 'smooth' });
});

scrollRightBtn.addEventListener('click', () => {
    scrollContainer.scrollBy({ left: 350, behavior: 'smooth' });
});



//order functionality
const orderModal = document.getElementById('orderModal');
const orderButtons = document.querySelectorAll('.order-btn');
const closeModal = document.querySelector('.close-modal');
const productNameInput = document.getElementById('productName');
const productPriceInput = document.getElementById('productPrice');
const orderForm = document.getElementById('orderForm');
const quantityInput = document.getElementById('quantity');
const totalPriceField = document.getElementById('totalPrice');

orderButtons.forEach(button => {
    button.addEventListener('click', (e) => {
        e.preventDefault();
        const product = button.getAttribute('data-product');
        const price = parseFloat(button.getAttribute('data-price'));

        productNameInput.value = product;
        productPriceInput.value = price;
        quantityInput.value = 1;

        // Pehla total set karo
        totalPriceField.value = price.toFixed(2);

        orderModal.style.display = 'block';
        document.body.style.overflow = 'hidden';
    });
});

// Jab quantity change ho to price update karo
quantityInput.addEventListener('input', () => {
    const price = parseFloat(productPriceInput.value);
    const qty = parseInt(quantityInput.value) || 1;
    totalPriceField.value = (price * qty).toFixed(2);
});

closeModal.addEventListener('click', () => {
    orderModal.style.display = 'none';
    document.body.style.overflow = 'auto';
});

window.addEventListener('click', (e) => {
    if (e.target === orderModal) {
        orderModal.style.display = 'none';
        document.body.style.overflow = 'auto';
    }
});

orderForm.addEventListener('submit', (e) => {
    e.preventDefault();

    const productName = productNameInput.value;
    const productPrice = productPriceInput.value;
    const quantity = quantityInput.value;
    const totalPrice = totalPriceField.value;

    localStorage.setItem('orderDetails', JSON.stringify({
        product: productName,
        price: productPrice,
        quantity: quantity,
        total: totalPrice
    }));

    window.location.href = 'thank-you.html';
});
