document.addEventListener('DOMContentLoaded', () => {
    // === BACKGROUND MUSIC CONTROL ===
    const bgMusic = document.getElementById('bg-music');
    const musicBtn = document.getElementById('music-btn');
    const playIcon = musicBtn.querySelector('.play');
    const pauseIcon = musicBtn.querySelector('.pause');
    let isPlaying = false;

    // Toggle Music Play/Pause
    function toggleMusic() {
        if (isPlaying) {
            bgMusic.pause();
            playIcon.style.display = 'block';
            pauseIcon.style.display = 'none';
        } else {
            // Browsers block autoplay, so we play on user gesture
            bgMusic.play().then(() => {
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
            }).catch(err => {
                console.log("Audio play blocked: " + err);
            });
        }
        isPlaying = !isPlaying;
    }

    musicBtn.addEventListener('click', toggleMusic);

    // Auto-play attempt on first user interaction with document
    const startAudioOnInteraction = () => {
        if (!isPlaying) {
            bgMusic.play().then(() => {
                isPlaying = true;
                playIcon.style.display = 'none';
                pauseIcon.style.display = 'block';
            }).catch(() => {});
        }
        document.removeEventListener('click', startAudioOnInteraction);
        document.removeEventListener('scroll', startAudioOnInteraction);
    };
    document.addEventListener('click', startAudioOnInteraction);
    document.addEventListener('scroll', startAudioOnInteraction);


    // === COUNTDOWN TIMER ===
    // Wedding Date: Aug 30, 2026, 10:30 AM
    const targetDate = new Date('August 30, 2026 10:30:00').getTime();

    function updateCountdown() {
        const now = new Date().getTime();
        const difference = targetDate - now;

        if (difference <= 0) {
            document.getElementById('days').innerText = '00';
            document.getElementById('hours').innerText = '00';
            document.getElementById('minutes').innerText = '00';
            document.getElementById('seconds').innerText = '00';
            clearInterval(countdownInterval);
            return;
        }

        const days = Math.floor(difference / (1000 * 60 * 60 * 24));
        const hours = Math.floor((difference % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
        const minutes = Math.floor((difference % (1000 * 60 * 60)) / (1000 * 60));
        const seconds = Math.floor((difference % (1000 * 60)) / 1000);

        document.getElementById('days').innerText = String(days).padStart(2, '0');
        document.getElementById('hours').innerText = String(hours).padStart(2, '0');
        document.getElementById('minutes').innerText = String(minutes).padStart(2, '0');
        document.getElementById('seconds').innerText = String(seconds).padStart(2, '0');
    }

    updateCountdown();
    const countdownInterval = setInterval(updateCountdown, 1000);


    // === FLOATING PETALS & HEARTS CANVAS ===
    const canvas = document.getElementById('animation-canvas');
    const ctx = canvas.getContext('2d');

    let particles = [];
    const maxParticles = 35;

    function resizeCanvas() {
        canvas.width = window.innerWidth;
        canvas.height = window.innerHeight;
    }
    window.addEventListener('resize', resizeCanvas);
    resizeCanvas();

    class Particle {
        constructor() {
            this.reset();
            this.y = Math.random() * canvas.height; // initial spread
        }

        reset() {
            this.x = Math.random() * canvas.width;
            this.y = -20;
            this.size = Math.random() * 8 + 6;
            this.speedY = Math.random() * 1.2 + 0.8;
            this.speedX = Math.random() * 1 - 0.5;
            this.rotation = Math.random() * Math.PI * 2;
            this.rotationSpeed = (Math.random() - 0.5) * 0.02;
            this.type = Math.random() > 0.4 ? 'petal' : 'heart';
            // Custom soft colors (blush pink variations & gold hints)
            this.color = this.type === 'petal' 
                ? `rgba(255, ${200 + Math.floor(Math.random() * 40)}, ${210 + Math.floor(Math.random() * 20)}, ${Math.random() * 0.4 + 0.4})`
                : `rgba(212, 175, 55, ${Math.random() * 0.3 + 0.3})`; // soft gold
        }

        update() {
            this.y += this.speedY;
            this.x += this.speedX + Math.sin(this.y / 30) * 0.3; // gentle swaying
            this.rotation += this.rotationSpeed;

            if (this.y > canvas.height + 20 || this.x < -20 || this.x > canvas.width + 20) {
                this.reset();
            }
        }

        draw() {
            ctx.save();
            ctx.translate(this.x, this.y);
            ctx.rotate(this.rotation);
            ctx.fillStyle = this.color;

            if (this.type === 'petal') {
                // Draw a simple rose petal shape
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(-this.size, -this.size, -this.size * 1.5, this.size/2, 0, this.size * 1.5);
                ctx.bezierCurveTo(this.size * 1.5, this.size/2, this.size, -this.size, 0, 0);
                ctx.fill();
            } else {
                // Draw a simple heart shape
                ctx.beginPath();
                ctx.moveTo(0, 0);
                ctx.bezierCurveTo(-this.size/2, -this.size/2, -this.size, 0, 0, this.size);
                ctx.bezierCurveTo(this.size, 0, this.size/2, -this.size/2, 0, 0);
                ctx.fill();
            }
            ctx.restore();
        }
    }

    // Initialize particles
    for (let i = 0; i < maxParticles; i++) {
        particles.push(new Particle());
    }

    function animate() {
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        particles.forEach(p => {
            p.update();
            p.draw();
        });
        requestAnimationFrame(animate);
    }
    animate();


    // === FEATURED SLIDESHOW GALLERY ===
    const slides = document.querySelectorAll('.slide');
    const indicators = document.querySelectorAll('.indicator');
    let currentSlide = 0;
    const slideIntervalTime = 4000;
    let slideInterval;

    function showSlide(index) {
        slides.forEach(slide => slide.classList.remove('active'));
        indicators.forEach(ind => ind.classList.remove('active'));
        
        slides[index].classList.add('active');
        indicators[index].classList.add('active');
        currentSlide = index;
    }

    function nextSlide() {
        let next = (currentSlide + 1) % slides.length;
        showSlide(next);
    }

    function startSlideshow() {
        slideInterval = setInterval(nextSlide, slideIntervalTime);
    }

    function resetSlideshow() {
        clearInterval(slideInterval);
        startSlideshow();
    }

    // Indicators click
    indicators.forEach((indicator, idx) => {
        indicator.addEventListener('click', () => {
            showSlide(idx);
            resetSlideshow();
        });
    });

    startSlideshow();


    // === GALLERY GRID LIGHTBOX WITH SWIPE SUPPORT ===
    const galleryGrid = document.getElementById('gallery-grid');
    const lightbox = document.getElementById('lightbox');
    const lightboxImg = document.getElementById('lightbox-img');
    const lightboxClose = document.querySelector('.lightbox-close');
    const lightboxPrev = document.querySelector('.lightbox-prev');
    const lightboxNext = document.querySelector('.lightbox-next');
    
    let galleryImages = Array.from(document.querySelectorAll('.gallery-item img')).map(img => img.src);
    let activeImageIdx = 0;

    // Refresh image list (for uploaded photos)
    function updateGalleryImages() {
        galleryImages = Array.from(document.querySelectorAll('.gallery-item img')).map(img => img.src);
    }

    // Open Lightbox
    function openLightbox(index) {
        activeImageIdx = index;
        lightboxImg.src = galleryImages[activeImageIdx];
        lightbox.style.display = 'flex';
        document.body.style.overflow = 'hidden'; // Stop page scrolling
    }

    // Close Lightbox
    function closeLightbox() {
        lightbox.style.display = 'none';
        document.body.style.overflow = ''; // Restore scrolling
    }

    function showNextImage() {
        activeImageIdx = (activeImageIdx + 1) % galleryImages.length;
        lightboxImg.src = galleryImages[activeImageIdx];
    }

    function showPrevImage() {
        activeImageIdx = (activeImageIdx - 1 + galleryImages.length) % galleryImages.length;
        lightboxImg.src = galleryImages[activeImageIdx];
    }

    // Grid item click handler
    galleryGrid.addEventListener('click', (e) => {
        const item = e.target.closest('.gallery-item');
        if (item) {
            const index = parseInt(item.getAttribute('data-index'), 10);
            openLightbox(index);
        }
    });

    lightboxClose.addEventListener('click', closeLightbox);
    lightboxNext.addEventListener('click', showNextImage);
    lightboxPrev.addEventListener('click', showPrevImage);

    // Close on click outside the image
    lightbox.addEventListener('click', (e) => {
        if (e.target === lightbox) {
            closeLightbox();
        }
    });

    // Keyboard controls
    document.addEventListener('keydown', (e) => {
        if (lightbox.style.display === 'flex') {
            if (e.key === 'Escape') closeLightbox();
            if (e.key === 'ArrowRight') showNextImage();
            if (e.key === 'ArrowLeft') showPrevImage();
        }
    });

    // Touch Swipe Support on Mobile
    let touchStartX = 0;
    let touchEndX = 0;

    lightbox.addEventListener('touchstart', (e) => {
        touchStartX = e.changedTouches[0].screenX;
    }, { passive: true });

    lightbox.addEventListener('touchend', (e) => {
        touchEndX = e.changedTouches[0].screenX;
        handleSwipe();
    }, { passive: true });

    function handleSwipe() {
        const swipeThreshold = 50; // pixels
        if (touchEndX < touchStartX - swipeThreshold) {
            showNextImage(); // Swiped left
        }
        if (touchEndX > touchStartX + swipeThreshold) {
            showPrevImage(); // Swiped right
        }
    }


    // === UPLOAD PHOTOS IMPLEMENTATION ===
    const fileUpload = document.getElementById('file-upload');

    fileUpload.addEventListener('change', (e) => {
        const files = Array.from(e.target.files);
        if (files.length === 0) return;

        files.forEach(file => {
            if (!file.type.startsWith('image/')) return;

            const reader = new FileReader();
            reader.onload = (event) => {
                const newImgUrl = event.target.result;
                
                // 1. Add to gallery grid
                const newIndex = document.querySelectorAll('.gallery-item').length;
                const newItem = document.createElement('div');
                newItem.className = 'gallery-item';
                newItem.setAttribute('data-index', newIndex);
                newItem.innerHTML = `
                    <img src="${newImgUrl}" alt="User Uploaded Photo" loading="lazy">
                    <div class="gallery-overlay">
                        <span class="zoom-icon">🔍</span>
                    </div>
                `;
                galleryGrid.appendChild(newItem);

                // 2. Add to Featured Slideshow dynamically
                const slideshowWrapper = document.querySelector('.slideshow-wrapper');
                const indicatorsContainer = document.querySelector('.slideshow-indicators');
                
                // Add new slide
                const newSlide = document.createElement('div');
                newSlide.className = 'slide';
                newSlide.innerHTML = `<img src="${newImgUrl}" alt="User Uploaded Slideshow" class="featured-img" loading="lazy">`;
                slideshowWrapper.appendChild(newSlide);

                // Add new indicator
                const newIndIndex = indicatorsContainer.children.length;
                const newIndicator = document.createElement('span');
                newIndicator.className = 'indicator';
                newIndicator.setAttribute('data-slide', newIndIndex);
                newIndicator.addEventListener('click', () => {
                    showSlide(newIndIndex);
                    resetSlideshow();
                });
                indicatorsContainer.appendChild(newIndicator);

                // Update references
                updateGalleryImages();
            };
            reader.readAsDataURL(file);
        });

        // Reset input value to allow uploading same file again
        fileUpload.value = '';
    });


    // === WHATSAPP GUEST WISHES FORM ===
    const wishesForm = document.getElementById('wishes-form');
    const whatsappNum = '917510354885'; // Actual formatted phone number

    wishesForm.addEventListener('submit', (e) => {
        e.preventDefault();

        const name = document.getElementById('guest-name').value.trim();
        const message = document.getElementById('guest-message').value.trim();

        if (!name || !message) return;

        // Custom template layout
        const formattedText = `Wedding Wishes ❤️\n\nFrom:\n${name}\n\nMessage:\n${message}\n\nCongratulations Shimna & Ronak ❤️`;

        // URL Encoded string
        const encodedText = encodeURIComponent(formattedText);
        const waUrl = `https://wa.me/${whatsappNum}?text=${encodedText}`;

        // Open in new tab/app redirect
        window.open(waUrl, '_blank');

        // Reset form input
        wishesForm.reset();
    });
});
