// Mobile Menu Toggle
const mobileToggle = document.getElementById('mobile-toggle');
const navbar = document.getElementById('navbar');

mobileToggle.addEventListener('click', () => {
    navbar.classList.toggle('active');
    const icon = mobileToggle.querySelector('i');
    if(navbar.classList.contains('active')) {
        icon.classList.remove('fa-bars');
        icon.classList.add('fa-times');
    } else {
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    }
});

// Close mobile menu on link click
document.querySelectorAll('.nav-links a, .nav-buttons a').forEach(link => {
    link.addEventListener('click', () => {
        navbar.classList.remove('active');
        const icon = mobileToggle.querySelector('i');
        icon.classList.remove('fa-times');
        icon.classList.add('fa-bars');
    });
});

// Header scroll effect
const header = document.getElementById('header');

window.addEventListener('scroll', () => {
    if (window.scrollY > 50) {
        header.classList.add('scrolled');
    } else {
        header.classList.remove('scrolled');
    }
});

// Order items functionality with Toast Notification
const orderBtns = document.querySelectorAll('.order-item-btn, #orderBtn');
const toast = document.getElementById('toast');

orderBtns.forEach(btn => {
    btn.addEventListener('click', (e) => {
        e.preventDefault();
        showToast("Great choice! Item added to your order.");
    });
});

function showToast(message) {
    toast.textContent = message;
    toast.classList.add('show');
    
    setTimeout(() => {
        toast.classList.remove('show');
    }, 3000);
}

// Reservation Form Handling
const bookForm = document.getElementById('bookForm');

bookForm.addEventListener('submit', (e) => {
    e.preventDefault();
    // Simulate form submission
    const btn = bookForm.querySelector('button');
    const originalText = btn.textContent;
    
    btn.textContent = 'Confirming...';
    btn.style.opacity = '0.8';
    
    setTimeout(() => {
        btn.textContent = 'Table Reserved Successfully!';
        btn.style.background = '#10b981'; // Success Green
        btn.style.color = '#ffffff';
        showToast("Your reservation has been confirmed. We look forward to serving you!");
        bookForm.reset();
        
        setTimeout(() => {
            btn.textContent = originalText;
            btn.style.background = '';
            btn.style.opacity = '1';
        }, 4000);
    }, 1500);
});
