const hamburger = document.querySelector('.hamburger');
const navLinks = document.querySelector('.nav-links');

hamburger.addEventListener('click', () => {
    navLinks.classList.toggle('active');
});

const trackBtn = document.getElementById('track-btn');
const trackingResult = document.getElementById('tracking-result');
const statusSteps = document.getElementById('status-steps');

const mockData = {
    'GLX12345': [
        { step: 'Order Placed', completed: true },
        { step: 'Picked Up', completed: true },
        { step: 'In Transit', completed: true },
        { step: 'Out for Delivery', completed: false },
        { step: 'Delivered', completed: false }
    ],
    'GLX67890': [
        { step: 'Order Placed', completed: true },
        { step: 'Picked Up', completed: true },
        { step: 'In Transit', completed: true },
        { step: 'Out for Delivery', completed: true },
        { step: 'Delivered', completed: true }
    ]
};

trackBtn.addEventListener('click', () => {
    const number = document.getElementById('tracking-number').value.trim().toUpperCase();
    statusSteps.innerHTML = '';

    if (mockData[number]) {
        mockData[number].forEach(item => {
            const div = document.createElement('div');
            div.className = 'status-step';
            if (item.completed) div.classList.add('completed');
            div.textContent = item.step;
            statusSteps.appendChild(div);
        });
        trackingResult.classList.remove('hidden');
    } else {
        statusSteps.innerHTML = '<p style="color:red;">Tracking number not found. Try GLX12345 or GLX67890.</p>';
        trackingResult.classList.remove('hidden');
    }
});

const quoteForm = document.getElementById('quote-form');
const quoteResult = document.getElementById('quote-result');

quoteForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const weight = quoteForm.querySelector('input[type="number"]').value;
    const service = quoteForm.querySelector('select').value;

    let rate = 0;
    if (service === 'Road') rate = 2;
    else if (service === 'Sea') rate = 1;
    else if (service === 'Air') rate = 10;

    const estimated = weight * rate * 10; 
    quoteResult.textContent = `Estimated Cost: $${estimated.toFixed(2)} USD`;
});
const testimonials = document.querySelectorAll('.testimonial');
let current = 0;

function showNext() {
    testimonials[current].classList.remove('active');
    current = (current + 1) % testimonials.length;
    testimonials[current].classList.add('active');
}

setInterval(showNext, 5000); // Change every 5 seconds
testimonials[0].classList.add('active');
// Hero Slider Functionality
let slideIndex = 0;
showSlides();

function showSlides() {
    const slides = document.querySelectorAll('.slide');
    const dots = document.querySelectorAll('.dot');

    slides.forEach(slide => slide.classList.remove('active'));
    dots.forEach(dot => dot.classList.remove('active'));

    slideIndex++;
    if (slideIndex >= slides.length) slideIndex = 0;

    slides[slideIndex].classList.add('active');
    dots[slideIndex].classList.add('active');

    setTimeout(showSlides, 5000); 
}

function currentSlide(n) {
    slideIndex = n;
    showSlides();
}
const accordionToggles = document.querySelectorAll('.accordion-toggle');

accordionToggles.forEach(toggle => {
    toggle.addEventListener('click', () => {
        const item = toggle.parentElement;
        item.classList.toggle('active');
    });
});

document.querySelectorAll('.accordion-toggle').forEach(button => {
            button.addEventListener('click', () => {
                const item = button.parentElement;
                item.classList.toggle('active');
            });
        });