// --- 1. OPEN INVITATION (KERTAS MELUNCUR KELUAR + PUTAR MUSIK) ---
function openInvitation() {
    const wrapper = document.querySelector('.envelope-wrapper');
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');
    const musicBtn = document.getElementById('musicToggle');
    const bgMusic = document.getElementById('bgMusic');

    // Tambahkan class 'open' untuk memicu animasi kertas keluar
    wrapper.classList.add('open');
    
    // Tembakkan Sparkles
    launchSparkles();

    // Mulai putar musik saat amplop terbuka
    // Note: Browser modern (Chrome, Safari) mewajibkan interaksi pengguna untuk memutar audio. 
    // Klik amplop sudah memenuhi syarat ini.
    bgMusic.play().then(() => {
        // Jika berhasil diputar, tampilkan tombol kontrol
        musicBtn.style.display = 'flex';
        musicBtn.classList.add('playing');
        musicBtn.innerText = '🔊';
    }).catch(e => {
        console.log("Autoplay diblokir browser. Tamu harus klik tombol play manual.");
    });

    // Tunggu kertas meluncur keluar, lalu fade out splash screen
    setTimeout(() => {
        splashScreen.classList.add('hidden');
        setTimeout(() => {
            mainContent.style.opacity = '1';
            setTimeout(observeElements, 100);
        }, 500);
    }, 2000);
}

// --- 2. TOGGLE MUSIK (PLAY / PAUSE) ---
function toggleMusic() {
    const bgMusic = document.getElementById('bgMusic');
    const musicBtn = document.getElementById('musicToggle');

    if (bgMusic.paused) {
        bgMusic.play();
        musicBtn.classList.add('playing');
        musicBtn.innerText = '🔊';
    } else {
        bgMusic.pause();
        musicBtn.classList.remove('playing');
        musicBtn.innerText = '🔇';
    }
}

// --- 3. SPARKLES ---
function launchSparkles() {
    const container = document.getElementById('sparkleContainer');
    const count = 60;
    for (let i = 0; i < count; i++) {
        const sparkle = document.createElement('div');
        sparkle.classList.add('sparkle');
        sparkle.style.left = Math.random() * 100 + '%';
        sparkle.style.animationDuration = Math.random() * 2 + 1.5 + 's';
        sparkle.style.animationDelay = Math.random() * 1.5 + 's';
        sparkle.style.width = Math.random() * 6 + 3 + 'px';
        sparkle.style.height = sparkle.style.width;
        container.appendChild(sparkle);
    }
    setTimeout(() => { container.innerHTML = ''; }, 4500);
}

// --- 4. SCROLL ANIMATION ---
function observeElements() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('visible');
            }
        });
    }, { threshold: 0.1, rootMargin: "0px 0px -50px 0px" });

    const elements = document.querySelectorAll('.fade-scroll');
    elements.forEach(el => observer.observe(el));
}

// --- 5. 3D TILT EFFECT ---
const tiltElements = document.querySelectorAll('.tilt-effect');
tiltElements.forEach(card => {
    card.addEventListener('mousemove', (e) => {
        const rect = card.getBoundingClientRect();
        const x = e.clientX - rect.left; 
        const y = e.clientY - rect.top;
        const centerX = rect.width / 2;
        const centerY = rect.height / 2;
        const rotateX = ((y - centerY) / centerY) * -10;
        const rotateY = ((x - centerX) / centerX) * 10;
        card.style.transform = `perspective(1000px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) scale(1.02)`;
    });
    card.addEventListener('mouseleave', () => {
        card.style.transform = `perspective(1000px) rotateX(0deg) rotateY(0deg) scale(1)`;
    });
});

// --- 6. COUNTDOWN ---
const targetDate = new Date(2026, 6, 21, 8, 0, 0).getTime(); 
const timer = setInterval(function() {
    const now = new Date().getTime();
    const distance = targetDate - now;
    if (distance < 0) {
        clearInterval(timer);
        document.getElementById("days").innerText = "00";
        document.getElementById("hours").innerText = "00";
        document.getElementById("minutes").innerText = "00";
        document.getElementById("seconds").innerText = "00";
        return;
    }
    document.getElementById("days").innerText = Math.floor(distance / (1000 * 60 * 60 * 24));
    document.getElementById("hours").innerText = Math.floor((distance % (1000 * 60 * 60 * 24)) / (1000 * 60 * 60));
    document.getElementById("minutes").innerText = Math.floor((distance % (1000 * 60 * 60)) / (1000 * 60));
    document.getElementById("seconds").innerText = Math.floor((distance % (1000 * 60)) / 1000);
}, 1000);

// --- 7. COPY TO CLIPBOARD (BRI) ---
function copyNumber(elementId, bankName) {
    const textToCopy = document.getElementById(elementId).innerText;
    if (navigator.clipboard) {
        navigator.clipboard.writeText(textToCopy).then(() => {
            const btn = event.target;
            const originalText = btn.innerText;
            btn.innerText = "✅ Tersalin!";
            btn.style.background = "#4CAF50";
            btn.style.color = "white";
            btn.style.borderColor = "#4CAF50";

            setTimeout(() => {
                btn.innerText = originalText;
                btn.style.background = "transparent";
                btn.style.color = "var(--dusty-rose)";
                btn.style.borderColor = "var(--rose-gold)";
            }, 2500);
        });
    } else {
        const textArea = document.createElement("textarea");
        textArea.value = textToCopy;
        document.body.appendChild(textArea);
        textArea.select();
        document.execCommand("copy");
        document.body.removeChild(textArea);
        alert("Nomor rekening " + bankName + " berhasil disalin!");
    }
}

// --- 8. GUEST BOOK (LOCALSTORAGE) ---
function loadComments() {
    const commentList = document.getElementById('commentList');
    commentList.innerHTML = ''; 

    let comments = JSON.parse(localStorage.getItem('weddingComments')) || [];

    if (comments.length === 0) {
        comments = [
            {
                name: "Siti Aisyah",
                message: "Semoga menjadi keluarga sakinah, mawaddah warahmah. Aamiin 🤲",
                time: "2 menit yang lalu"
            }
        ];
        localStorage.setItem('weddingComments', JSON.stringify(comments));
    }

    comments.slice().reverse().forEach(comment => {
        const newComment = document.createElement('div');
        newComment.className = 'comment-item';
        newComment.innerHTML = `
            <div class="comment-header">
                <div class="comment-name">${comment.name}</div>
                <div class="comment-time">${comment.time}</div>
            </div>
            <div class="comment-message">${comment.message}</div>
        `;
        commentList.appendChild(newComment);
    });
}

function saveComment(name, message) {
    let comments = JSON.parse(localStorage.getItem('weddingComments')) || [];
    const now = new Date();
    const timeString = now.getHours() + ":" + (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
    comments.push({
        name: name,
        message: message,
        time: "Baru saja (" + timeString + ")"
    });
    localStorage.setItem('weddingComments', JSON.stringify(comments));
    loadComments();
}

document.getElementById('guestForm').addEventListener('submit', function(e) {
    e.preventDefault();
    const name = document.getElementById('guestName').value;
    const message = document.getElementById('guestMessage').value;
    if(name && message) {
        saveComment(name, message);
        this.reset();
    } else {
        alert("Silakan isi Nama dan Ucapan Anda terlebih dahulu!");
    }
});

document.addEventListener('DOMContentLoaded', loadComments);