document.addEventListener('DOMContentLoaded', () => {
    // Current Year for Footer
    const yearSpan = document.getElementById('year');
    if (yearSpan) {
        yearSpan.textContent = new Date().getFullYear();
    }

    // Sticky Header Logic
    const header = document.getElementById('header');
    
    if (header) {
        window.addEventListener('scroll', () => {
            if (window.scrollY > 50) {
                header.classList.add('scrolled');
            } else {
                header.classList.remove('scrolled');
            }
        });
    }

    // Mobile Sticky CTA Logic
    const mobileCta = document.getElementById('mobile-cta');
    const heroSection = document.getElementById('hero');
    
    const showMobileCta = () => {
        if (!mobileCta || !heroSection) return;
        
        if (window.innerWidth <= 768) {
            const heroBottom = heroSection.getBoundingClientRect().bottom;
            if (heroBottom < 0) {
                mobileCta.classList.add('visible');
            } else {
                mobileCta.classList.remove('visible');
            }
        } else {
            mobileCta.classList.remove('visible');
        }
    };

    window.addEventListener('scroll', showMobileCta);
    window.addEventListener('resize', showMobileCta);

    // Smooth Scrolling for Anchor Links
    document.querySelectorAll('a[href^="#"]').forEach(anchor => {
        anchor.addEventListener('click', function (e) {
            e.preventDefault();
            
            const targetId = this.getAttribute('href');
            if (targetId === '#') return;
            
            const targetElement = document.querySelector(targetId);
            if (targetElement) {
                // Adjust scroll position for fixed header
                const headerHeight = header ? header.offsetHeight : 0;
                const elementPosition = targetElement.getBoundingClientRect().top;
                const offsetPosition = elementPosition + window.pageYOffset - headerHeight;
                
                window.scrollTo({
                    top: offsetPosition,
                    behavior: 'smooth'
                });
            }
        });
    });

    // Form Submission Handling (Simulated)
    const leadForm = document.getElementById('lead-form');
    const formSuccessMsg = document.getElementById('form-success-msg');
    
    if (leadForm) {
        leadForm.addEventListener('submit', (e) => {
            e.preventDefault();
            
            // In a real scenario, you would send data to your backend/Formspree/Mailchimp here
            const submitBtn = leadForm.querySelector('button[type="submit"]');
            const originalText = submitBtn.textContent;
            
            submitBtn.textContent = 'Sending...';
            submitBtn.disabled = true;
            
            // Simulate API Call
            setTimeout(() => {
                leadForm.reset();
                submitBtn.textContent = originalText;
                submitBtn.disabled = false;
                formSuccessMsg.style.display = 'block';
                
                // Hide success message after 5 seconds
                setTimeout(() => {
                    formSuccessMsg.style.display = 'none';
                }, 5000);
            }, 1500);
        });
    }

    // Chart Animation Logic
    const chartContainer = document.querySelector('.chart-container');
    if (chartContainer) {
        const observerOptions = {
            root: null,
            rootMargin: '0px',
            threshold: 0.4
        };

        const chartObserver = new IntersectionObserver((entries, observer) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    chartContainer.classList.add('animate-chart');
                    chartObserver.unobserve(entry.target);
                }
            });
        }, observerOptions);
        
        chartObserver.observe(chartContainer);
    }
});
