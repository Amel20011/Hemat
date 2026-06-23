(function() {
    const lobbyOverlay = document.getElementById('lobbyOverlay');
    const lobbyFormWrap = document.getElementById('lobbyFormWrap');
    const lobbyWelcomeMsg = document.getElementById('lobbyWelcomeMsg');
    const guestNameInput = document.getElementById('guestNameInput');
    const welcomeGuestNameDisplay = document.getElementById('welcomeGuestNameDisplay');
    const btnLanjut = document.getElementById('btnLanjut');
    const btnBukaUndangan = document.getElementById('btnBukaUndangan');
    const petalsContainer = document.getElementById('petalsContainer');
    const lightboxOverlay = document.getElementById('lightboxOverlay');
    const lightboxImg = document.getElementById('lightboxImg');
    const lightboxClose = document.getElementById('lightboxClose');
    const toastEl = document.getElementById('toastEl');
    const btnSaveDate = document.getElementById('btnSaveDate');
    const galleryGrid = document.getElementById('galleryGrid');

    let guestName = '';

    // Petals
    function createPetals() {
        const count = 22;
        const types = ['', 'type2', 'type3'];
        for (let i = 0; i < count; i++) {
            const petal = document.createElement('div');
            petal.classList.add('petal');
            const type = types[Math.floor(Math.random() * types.length)];
            if (type) petal.classList.add(type);
            const size = Math.random() * 18 + 10;
            petal.style.width = size + 'px';
            petal.style.height = size + 'px';
            petal.style.left = Math.random() * 100 + '%';
            petal.style.animationDuration = (Math.random() * 14 + 10) + 's';
            petal.style.animationDelay = (Math.random() * 16) + 's';
            petal.style.opacity = '0';
            petalsContainer.appendChild(petal);
        }
    }
    createPetals();

    // Lobby
    btnLanjut.addEventListener('click', () => {
        const name = guestNameInput.value.trim();
        if (!name) {
            guestNameInput.focus();
            guestNameInput.style.borderColor = '#e57373';
            setTimeout(() => guestNameInput.style.borderColor = 'rgba(255,255,255,0.2)', 1500);
            showToast('Silakan tuliskan nama Anda terlebih dahulu.');
            return;
        }
        guestName = name;
        welcomeGuestNameDisplay.textContent = guestName;
        lobbyFormWrap.classList.add('inactive');
        lobbyWelcomeMsg.classList.add('active');
        document.getElementById('lobbyContent').scrollIntoView({ behavior: 'smooth' });
    });

    guestNameInput.addEventListener('keydown', (e) => {
        if (e.key === 'Enter') { e.preventDefault(); btnLanjut.click(); }
    });

    btnBukaUndangan.addEventListener('click', () => {
        lobbyOverlay.classList.add('hidden');
        document.body.style.overflow = '';
        setTimeout(() => document.getElementById('hero').scrollIntoView({ behavior: 'smooth' }), 400);
        setTimeout(observeFadeSections, 600);
    });

    document.body.style.overflow = 'hidden';
    new MutationObserver(() => {
        if (lobbyOverlay.classList.contains('hidden')) document.body.style.overflow = '';
    }).observe(lobbyOverlay, { attributes: true, attributeFilter: ['class'] });

    // Countdown dengan animasi premium
    const targetDate = new Date('2026-07-05T09:00:00+08:00');
    function updateCountdown() {
        const now = new Date();
        const diff = targetDate - now;
        const daysEl = document.getElementById('cd-days');
        const hoursEl = document.getElementById('cd-hours');
        const minutesEl = document.getElementById('cd-minutes');
        const secondsEl = document.getElementById('cd-seconds');

        if (diff <= 0) {
            [daysEl, hoursEl, minutesEl, secondsEl].forEach(el => el.textContent = '0');
            return;
        }

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const minutes = Math.floor((diff / (1000 * 60)) % 60);
        const seconds = Math.floor((diff / 1000) % 60);

        function animateNumber(el, newValue) {
            if (el.textContent !== String(newValue)) {
                el.classList.add('changing');
                setTimeout(() => {
                    el.textContent = newValue;
                    el.classList.remove('changing');
                }, 400);
            }
        }

        animateNumber(daysEl, days);
        animateNumber(hoursEl, String(hours).padStart(2, '0'));
        animateNumber(minutesEl, String(minutes).padStart(2, '0'));
        animateNumber(secondsEl, String(seconds).padStart(2, '0'));
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    // Save Date
    btnSaveDate.addEventListener('click', () => {
        const ics = [
            'BEGIN:VCALENDAR','VERSION:2.0','PRODID:-//Wedding//IrwanMarnianti//ID',
            'BEGIN:VEVENT','DTSTART:20260705T010000Z','DTEND:20260705T070000Z',
            'SUMMARY:Pernikahan Muh. Irwan & Marnianti',
            'DESCRIPTION:Resepsi di Patiorang, Batulappa, Pinrang',
            'LOCATION:Patiorang, Batulappa, Kab. Pinrang, Sulawesi Selatan',
            'BEGIN:VALARM','TRIGGER:-PT24H','ACTION:DISPLAY','DESCRIPTION:Pengingat pernikahan besok!','END:VALARM',
            'END:VEVENT','END:VCALENDAR'
        ].join('\r\n');
        const blob = new Blob([ics], { type: 'text/calendar' });
        const url = URL.createObjectURL(blob);
        const a = document.createElement('a');
        a.href = url;
        a.download = 'Pernikahan_Irwan_Marnianti.ics';
        document.body.appendChild(a); a.click(); document.body.removeChild(a);
        URL.revokeObjectURL(url);
        showToast('Tanggal disimpan!');
    });

    // Gallery
    const photoData = { src: 'https://picsum.photos/800/450?random=50', alt: 'Foto Keluarga Irwan' };
    const item = document.createElement('div');
    item.className = 'gallery-item';
    const img = document.createElement('img');
    img.src = photoData.src;
    img.alt = photoData.alt;
    img.loading = 'lazy';
    img.onerror = () => img.src = 'data:image/svg+xml,<svg xmlns="http://www.w3.org/2000/svg" width="800" height="450"><rect fill="%231a2a40" width="800" height="450" rx="16"/><text x="400" y="225" text-anchor="middle" fill="%23c9a96e" font-size="32" font-family="Great Vibes, cursive">Foto Keluarga Irwan</text></svg>';
    item.appendChild(img);
    item.addEventListener('click', () => openLightbox(photoData.src, photoData.alt));
    galleryGrid.appendChild(item);

    function openLightbox(src, alt) {
        lightboxImg.src = src;
        lightboxImg.alt = alt;
        lightboxOverlay.classList.add('active');
        document.body.style.overflow = 'hidden';
    }
    function closeLightbox() {
        lightboxOverlay.classList.remove('active');
        document.body.style.overflow = '';
        lightboxImg.src = '';
    }
    lightboxClose.addEventListener('click', closeLightbox);
    lightboxOverlay.addEventListener('click', (e) => { if (e.target === lightboxOverlay) closeLightbox(); });
    document.addEventListener('keydown', (e) => { if (e.key === 'Escape' && lightboxOverlay.classList.contains('active')) closeLightbox(); });

    // Wishes
    const wishForm = document.getElementById('wishForm');
    const wishesList = document.getElementById('wishesList');
    const WISH_KEY = 'wedding_wishes_irwan';
    function loadWishes() {
        const wishes = JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
        renderWishes(wishes);
    }
    function renderWishes(wishes) {
        wishesList.innerHTML = wishes.length === 0
            ? '<p style="text-align:center;color:var(--text-muted);padding:20px;font-family:\'Great Vibes\',cursive;">Belum ada ucapan. Jadilah yang pertama!</p>'
            : wishes.slice().reverse().map(w => `
                <div class="wish-item">
                    <div class="wish-name">${escapeHTML(w.name)}</div>
                    <div class="wish-text">"${escapeHTML(w.text)}"</div>
                    <div class="wish-doa">🙏 ${escapeHTML(w.doa)}</div>
                </div>`).join('');
    }
    wishForm.addEventListener('submit', (e) => {
        e.preventDefault();
        const name = document.getElementById('wishName').value.trim();
        const text = document.getElementById('wishText').value.trim();
        const doa = document.getElementById('wishDoa').value.trim();
        if (!name || !text || !doa) return showToast('Mohon lengkapi semua kolom.');
        const wishes = JSON.parse(localStorage.getItem(WISH_KEY) || '[]');
        wishes.push({ name, text, doa, timestamp: Date.now() });
        localStorage.setItem(WISH_KEY, JSON.stringify(wishes));
        wishForm.reset();
        renderWishes(wishes);
        showToast('Ucapan dan doa telah terkirim!');
        document.getElementById('wishes').scrollIntoView({ behavior: 'smooth' });
    });
    loadWishes();

    // Fade-in observer
    const fadeSections = document.querySelectorAll('.fade-in-section');
    function observeFadeSections() {
        const observer = new IntersectionObserver((entries) => {
            entries.forEach(entry => {
                if (entry.isIntersecting) {
                    entry.target.classList.add('visible');
                    observer.unobserve(entry.target);
                }
            });
        }, { threshold: 0.15, rootMargin: '0px 0px -40px 0px' });
        fadeSections.forEach(s => observer.observe(s));
    }
    observeFadeSections();
    window.addEventListener('scroll', () => {
        fadeSections.forEach(s => {
            if (!s.classList.contains('visible') && s.getBoundingClientRect().top < window.innerHeight - 80) {
                s.classList.add('visible');
            }
        });
    }, { passive: true });

    // Toast
    let toastTimer;
    function showToast(msg) {
        clearTimeout(toastTimer);
        toastEl.textContent = msg;
        toastEl.classList.add('show');
        toastTimer = setTimeout(() => toastEl.classList.remove('show'), 2800);
    }

    function escapeHTML(str) {
        const div = document.createElement('div');
        div.textContent = str;
        return div.innerHTML;
    }

    window.addEventListener('load', () => {
        lobbyOverlay.classList.remove('hidden');
        document.body.style.overflow = 'hidden';
    });
})();
