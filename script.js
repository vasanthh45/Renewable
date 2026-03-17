document.addEventListener('DOMContentLoaded', () => {
    // Reveal elements on scroll
    const cards = document.querySelectorAll('.source-card');
    
    const observer = new IntersectionObserver((entries) => {
        entries.forEach((entry, index) => {
            if (entry.isIntersecting) {
                entry.target.style.opacity = '0';
                entry.target.style.transform = 'translateY(30px)';
                entry.target.style.transition = `all 0.6s cubic-bezier(0.175, 0.885, 0.32, 1.275) ${index * 0.1}s`;
                
                // Force reflow
                void entry.target.offsetWidth;
                
                entry.target.style.opacity = '1';
                entry.target.style.transform = 'translateY(0)';
                observer.unobserve(entry.target);
            }
        });
    }, {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    });

    cards.forEach(card => {
        // Initialize at hidden state before observer kicks in
        card.style.opacity = '0';
        observer.observe(card);
    });

    // Mouse tracking for cards to create a spotlight effect
    cards.forEach(card => {
        card.addEventListener('mousemove', (e) => {
            const rect = card.getBoundingClientRect();
            const x = e.clientX - rect.left;
            const y = e.clientY - rect.top;

            // Target the card-glow element inside the card
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.top = `${y - 100}px`; // 100 is half the width/height of the glow
                glow.style.left = `${x - 100}px`;
                glow.style.opacity = '1';
                
                // Set the gradient color based on the card type
                let color = 'rgba(255,255,255,0.1)';
                if (card.querySelector('.solar-icon')) color = 'rgba(255, 184, 0, 0.15)';
                if (card.querySelector('.wind-icon')) color = 'rgba(182, 250, 255, 0.15)';
                if (card.querySelector('.hydro-icon')) color = 'rgba(0, 119, 255, 0.15)';
                if (card.querySelector('.geo-icon')) color = 'rgba(255, 51, 102, 0.15)';
                
                glow.style.background = `radial-gradient(circle, ${color}, transparent 70%)`;
            }
        });

        card.addEventListener('mouseleave', () => {
            const glow = card.querySelector('.card-glow');
            if (glow) {
                glow.style.opacity = '0';
            }
        });
    });
});
