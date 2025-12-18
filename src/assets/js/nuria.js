// NURIA Theme JavaScript Functionality

import BasePage from "./base-page";

class NuriaLanding extends BasePage {
    onReady() {
        this.initHeaderScroll();
        this.initFAQAccordion();
        this.initTestimonialsSlider();
        this.initSmoothScroll();
    }

    /**
     * Header scroll effect
     */
    initHeaderScroll() {
        const header = document.querySelector('.store-header');
        if (header) {
            window.addEventListener('scroll', () => {
                const currentScroll = window.pageYOffset;
                if (currentScroll > 20) {
                    header.classList.add('scrolled');
                } else {
                    header.classList.remove('scrolled');
                }
            });
        }
    }

    /**
     * FAQ Accordion functionality
     */
    initFAQAccordion() {
        const faqItems = document.querySelectorAll('.nuria-faq .faq-item');
        faqItems.forEach(item => {
            const question = item.querySelector('.faq-question');
            if (question) {
                question.addEventListener('click', () => {
                    const isActive = item.classList.contains('active');
                    
                    // Close all items
                    faqItems.forEach(faq => faq.classList.remove('active'));
                    
                    // Open clicked item if it wasn't active
                    if (!isActive) {
                        item.classList.add('active');
                    }
                });
            }
        });
    }

    /**
     * Testimonials Slider
     */
    initTestimonialsSlider() {
        const container = document.querySelector('.nuria-testimonials .testimonials-container');
        const prevBtn = document.querySelector('.testimonials-prev');
        const nextBtn = document.querySelector('.testimonials-next');
        const dotsContainer = document.querySelector('.testimonials-dots');
        
        if (!container) return;
        
        let currentIndex = 0;
        const getItemsPerView = () => {
            if (window.innerWidth >= 1024) return 3;
            if (window.innerWidth >= 768) return 2;
            return 1;
        };
        
        const totalItems = container.children.length;
        let itemsPerView = getItemsPerView();
        let maxIndex = Math.max(0, totalItems - itemsPerView);

        const updateSlider = () => {
            itemsPerView = getItemsPerView();
            maxIndex = Math.max(0, totalItems - itemsPerView);
            const translateX = -(currentIndex * (100 / itemsPerView));
            container.style.transform = `translateX(${translateX}%)`;
            
            if (prevBtn) prevBtn.disabled = currentIndex === 0;
            if (nextBtn) nextBtn.disabled = currentIndex >= maxIndex;
            
            if (dotsContainer && window.innerWidth < 1024) {
                updateDots();
            }
        };

        const updateDots = () => {
            if (!dotsContainer) return;
            dotsContainer.innerHTML = '';
            for (let i = 0; i <= maxIndex; i++) {
                const dot = document.createElement('button');
                dot.className = `w-2 h-2 rounded-full transition-all ${i === currentIndex ? 'bg-primary w-6' : 'bg-gray-300'}`;
                dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
                dot.addEventListener('click', () => {
                    currentIndex = i;
                    updateSlider();
                });
                dotsContainer.appendChild(dot);
            }
        };

        if (prevBtn) {
            prevBtn.addEventListener('click', () => {
                if (currentIndex > 0) {
                    currentIndex--;
                    updateSlider();
                }
            });
        }

        if (nextBtn) {
            nextBtn.addEventListener('click', () => {
                if (currentIndex < maxIndex) {
                    currentIndex++;
                    updateSlider();
                }
            });
        }

        // Handle window resize
        window.addEventListener('resize', () => {
            const newItemsPerView = getItemsPerView();
            if (newItemsPerView !== itemsPerView) {
                currentIndex = 0;
                updateSlider();
            }
        });

        // Initialize dots for mobile
        if (window.innerWidth < 1024 && dotsContainer) {
            updateDots();
        }
    }

    /**
     * Smooth scroll for anchor links
     */
    initSmoothScroll() {
        document.querySelectorAll('a[href^="#"]').forEach(anchor => {
            anchor.addEventListener('click', function (e) {
                const href = this.getAttribute('href');
                if (href !== '#' && href !== '') {
                    e.preventDefault();
                    const target = document.querySelector(href);
                    if (target) {
                        const headerOffset = 80;
                        const elementPosition = target.getBoundingClientRect().top;
                        const offsetPosition = elementPosition + window.pageYOffset - headerOffset;

                        window.scrollTo({
                            top: offsetPosition,
                            behavior: 'smooth'
                        });
                    }
                }
            });
        });
    }
}

// Initialize for landing page
NuriaLanding.initiateWhenReady(['landing-page']);

