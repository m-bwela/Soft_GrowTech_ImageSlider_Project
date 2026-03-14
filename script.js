// ======= DOM ELEMENTS =======
const Slides = document.querySelectorAll('.slide');
const Track = document.getElementById('slidesTrack');
const PrevBtn = document.getElementById('prevBtn');
const NextBtn = document.getElementById('nextBtn');
const DotsContainer = document.getElementById('dots');
const ThumbsContainer = document.getElementById('thumbs');
const Progress = document.getElementById('progressBar');
const CurrentSlide = document.getElementById('current-slide');
const TotalSlides = document.getElementById('total-slides');

// ======= STATE =======
const totalSlides = Slides.length;
const Auto_Delay = 5000; // 5 seconds

let current = 0;
let timer = null;
let progTimer = null;
let progStart = null;

// ======= Build Dots and Thumbnails =======
TotalSlides.textContent = String(totalSlides).padStart(2, '0');

Slides.forEach((slide, i) => {
    // Create dot
    const dot = document.createElement('button');
    dot.className = 'dot' + (i === 0 ? ' active' : '');
    dot.setAttribute('aria-label', `Go to slide ${i + 1}`);
    dot.addEventListener('click', () => {
        goTo(i);
    });
    DotsContainer.appendChild(dot);

    // Create thumbnail
    const bg = slide.querySelector('.slide-bg').style.backgroundImage;
    const thumb = document.createElement('div');
    thumb.className = 'thumb' + (i === 0 ? ' active' : '');
    thumb.style.backgroundImage = bg;
    thumb.setAttribute('role', 'button');
    thumb.setAttribute('aria-label', `Go to slide ${i + 1}`);
    thumb.addEventListener('click', () => {
        goTo(i);
    });
    if (ThumbsContainer) ThumbsContainer.appendChild(thumb);
});

// ======= Functions =======
function goTo(index, restartTimer = true) {
    // Remove active classes
    Slides[current].classList.remove('active');
    const dots = document.querySelectorAll('.dot');
    const thumbs = document.querySelectorAll('.thumb');
    if (dots[current]) dots[current].classList.remove('active');
    if (thumbs[current]) thumbs[current].classList.remove('active');

    current = [index + totalSlides] % totalSlides; // Wrap around

    // Add active classes
    Slides[current].classList.add('active');
    document.querySelectorAll('.dot')[current].classList.add('active');
    document.querySelectorAll('.thumb')[current].classList.add('active');
    
    // Translate track
    if (Track) Track.style.transform = `translateX(-${current * 100}%)`;

    // Update current slide number
    CurrentSlide.textContent = String(current + 1).padStart(2, '0');

    // Restart auto timer
    if (restartTimer) {
        resetProgress();
        startAuto();
    }
}

// Auto Advance
function startAuto() {
    clearTimeout(timer);
    timer = setTimeout(() => {
        goTo(current + 1);
    }, Auto_Delay);
}

// Progress Bar
function resetProgress() {
    cancelAnimationFrame(progTimer);
    Progress.style.transition = 'none';
    Progress.style.width = '0%';
    // Force reflow to reset transition
    void Progress.offsetWidth;
    progStart = performance.now();
    animateProgress();
}

function animateProgress() {
    const elapsed = performance.now() - progStart;
    const pct = Math.min((elapsed / Auto_Delay) * 100, 100); // Cap at 100%
    if (Progress) Progress.style.width = pct + '%';
    if (pct < 100) {
        progTimer = requestAnimationFrame(animateProgress);
    }
}

// ======= Event Listeners =======
if (PrevBtn) PrevBtn.addEventListener('click', () => { goTo(current - 1); });
if (NextBtn) NextBtn.addEventListener('click', () => { goTo(current + 1); });

// Keyboard navigation
document.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') {
        goTo(current - 1);
    };
    if (e.key === 'ArrowRight') {
        goTo(current + 1);
    }
});

// Touch / Swipe support
let touchStartX = 0;
let touchStartY = 0;
const section = document.getElementById('sliderSection');

if (section) {
    section.addEventListener('touchstart', (e) => {
    touchStartX = e.changedTouches[0].screenX;
    touchStartY = e.changedTouches[0].screenY; // Initialize to prevent NaN
    }, { passive: true });

    section.addEventListener('touchend', (e) => {
    const deltaX = e.changedTouches[0].screenX - touchStartX;
    const deltaY = e.changedTouches[0].screenY - touchStartY;
    if (Math.abs(deltaX) > Math.abs(deltaY) && Math.abs(deltaX) > 50) {
        deltaX < 0 ? goTo(current + 1) : goTo(current - 1);
    }
    }, { passive: true });
    // Mouse Drag support
    let isDragging = false;
    let dragStartX = 0;

    section.addEventListener('mousedown', (e) => {
        dragStartX = e.screenX;
        isDragging = true;
    });
    section.addEventListener('mousemove', (e) => {
        if (!isDragging) return;
        e.preventDefault(); // Prevent text selection
    });
    section.addEventListener('mouseup', (e) => {
        if (!isDragging) return;
        const deltaX = e.screenX - dragStartX;
        if (Math.abs(deltaX) > 60) {
            deltaX < 0 ? goTo(current + 1) : goTo(current - 1);
        }
        isDragging = false;
    });
    section.addEventListener('mouseleave', () => { isDragging = false; });

    // Pause on Hover
    section.addEventListener('mouseenter', () => {
        clearTimeout(timer);
        cancelAnimationFrame(progTimer);
    });
    section.addEventListener('mouseleave', () => {
        // Resume auto and progress bar
        startAuto();
        const width = Progress ? parseFloat(Progress.style.width) || 0 : 0;
        progStart = performance.now() - (width / 100) * Auto_Delay;
        animateProgress();
    });
};

// ======= Initialize =======
if (Slides.length) {
    Slides[0].classList.add('active');
}
resetProgress();
startAuto();