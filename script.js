document.addEventListener('DOMContentLoaded', () => {
    
    // --- 1. Dynamic Year in Footer ---
    document.getElementById('year').textContent = new Date().getFullYear();

    // --- 2. Navbar Functionality ---
    const navbar = document.getElementById('navbar');
    const hamburger = document.getElementById('hamburger');
    const navMenu = document.getElementById('nav-menu');
    const navLinks = document.querySelectorAll('.nav-link');

    // Sticky Scroll Effect
    window.addEventListener('scroll', () => {
        if (window.scrollY > 50) {
            navbar.classList.add('scrolled');
        } else {
            navbar.classList.remove('scrolled');
        }
    });

    // Mobile Menu Toggle
    hamburger.addEventListener('click', () => {
        hamburger.classList.toggle('active');
        navMenu.classList.toggle('active');
    });

    // Close mobile menu when a link is clicked
    navLinks.forEach(link => {
        link.addEventListener('click', () => {
            hamburger.classList.remove('active');
            navMenu.classList.remove('active');
        });
    });

    // --- 3. Scroll Animations (Intersection Observer) ---
    const observerOptions = {
        threshold: 0.15
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('in-view');
                observer.unobserve(entry.target);
            }
        });
    }, observerOptions);

    const revealElements = document.querySelectorAll('.scroll-reveal');
    revealElements.forEach(el => observer.observe(el));


    // --- 4. Booking Form Validation & Modal ---
    const bookingForm = document.getElementById('bookingForm');
    const successModal = document.getElementById('successModal');
    const closeModalBtn = document.getElementById('closeModal');

    bookingForm.addEventListener('submit', (e) => {
        e.preventDefault();
        
        let isValid = true;
        
        // Simple validation inputs
        const inputs = bookingForm.querySelectorAll('input[required], select[required]');
        
        inputs.forEach(input => {
            const formGroup = input.parentElement;
            if (!input.value.trim()) {
                formGroup.classList.add('error');
                isValid = false;
            } else {
                formGroup.classList.remove('error');
            }
            
            // Email Validation
            if (input.type === 'email' && input.value) {
                const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
                if (!emailPattern.test(input.value)) {
                    formGroup.classList.add('error');
                    isValid = false;
                }
            }

            // Phone Validation (simple length check)
            if (input.type === 'tel' && input.value) {
                if (input.value.length < 10) {
                    formGroup.classList.add('error');
                    isValid = false;
                }
            }
        });

        if (isValid) {
            // Show Success Modal
            successModal.classList.add('show');
            bookingForm.reset();
        }
    });

    // Close Modal
    closeModalBtn.addEventListener('click', () => {
        successModal.classList.remove('show');
    });

    // Close modal on outside click
    window.addEventListener('click', (e) => {
        if (e.target == successModal) {
            successModal.classList.remove('show');
        }
    });


    // --- 5. Reviews Carousel ---
    const track = document.getElementById('reviewsTrack');
    const slides = Array.from(track.children);
    const nextBtn = document.querySelector('.next-btn');
    const prevBtn = document.querySelector('.prev-btn');
    let currentSlideIndex = 0;

    const updateSlidePosition = () => {
        const slideWidth = slides[0].getBoundingClientRect().width;
        track.style.transform = `translateX(-${currentSlideIndex * slideWidth}px)`;
    };

    // Recalculate on resize to keep alignment
    window.addEventListener('resize', updateSlidePosition);

    nextBtn.addEventListener('click', () => {
        currentSlideIndex++;
        if (currentSlideIndex >= slides.length) {
            currentSlideIndex = 0;
        }
        updateSlidePosition();
    });

    prevBtn.addEventListener('click', () => {
        currentSlideIndex--;
        if (currentSlideIndex < 0) {
            currentSlideIndex = slides.length - 1;
        }
        updateSlidePosition();
    });

    // Auto Play Reviews
    setInterval(() => {
        currentSlideIndex++;
        if (currentSlideIndex >= slides.length) {
            currentSlideIndex = 0;
        }
        updateSlidePosition();
    }, 5000);


    // --- 6. Gallery Lightbox ---
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const galleryItems = document.querySelectorAll('.gallery-item');

    galleryItems.forEach(item => {
        item.addEventListener('click', () => {
            const imgSrc = item.getAttribute('data-src');
            lightboxImg.src = imgSrc;
            lightbox.classList.add('show');
        });
    });

    lightboxClose.addEventListener('click', () => {
        lightbox.classList.remove('show');
    });

    lightbox.addEventListener('click', (e) => {
        if (e.target !== lightboxImg) {
            lightbox.classList.remove('show');
        }
    });

});