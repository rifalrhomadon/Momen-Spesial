// --- 1. OPEN INVITATION ---
function openInvitation() {
    const envelope = document.querySelector('.envelope');
    const splashScreen = document.getElementById('splash-screen');
    const mainContent = document.getElementById('main-content');

    envelope.classList.add('open');
    launchSparkles();

    setTimeout(() => {
        splashScreen.classList.add('hidden');
        setTimeout(() => {
            mainContent.style.opacity = '1';
            setTimeout(observeElements, 100);
        }, 500);
    }, 1500);
}

// --- 2. SPARKLES ---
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

// --- 3. SCROLL ANIMATION ---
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

// --- 4. 3D TILT EFFECT ---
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

// --- 5. COUNTDOWN ---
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

// --- 6. GUEST BOOK (DENGAN LOCALSTORAGE DAN STRUKTUR BARU) ---

// Fungsi untuk memuat komentar dari LocalStorage
function loadComments() {
    const commentList = document.getElementById('commentList');
    commentList.innerHTML = ''; // Kosongkan list

    // Ambil data dari LocalStorage, jika kosong buat array kosong
    let comments = JSON.parse(localStorage.getItem('weddingComments')) || [];

    // Jika belum ada komentar, tampilkan contoh awal (opsional, agar tidak kosong)
    if (comments.length === 0) {
        comments = [
            {
                name: "Siti Aisyah",
                message: "Semoga menjadi keluarga sakinah, mawaddah warahmah. Aamiin 🤲",
                time: "2 menit yang lalu"
            }
        ];
        // Simpan contoh ini ke localStorage agar muncul saat pertama kali
        localStorage.setItem('weddingComments', JSON.stringify(comments));
    }

    // Tampilkan semua komentar (dari yang terbaru)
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

// Fungsi untuk menyimpan komentar baru
function saveComment(name, message) {
    // Ambil data lama
    let comments = JSON.parse(localStorage.getItem('weddingComments')) || [];
    
    // Tambahkan data baru
    const now = new Date();
    const timeString = now.getHours() + ":" + (now.getMinutes() < 10 ? '0' : '') + now.getMinutes();
    comments.push({
        name: name,
        message: message,
        time: "Baru saja (" + timeString + ")"
    });

    // Simpan kembali ke LocalStorage
    localStorage.setItem('weddingComments', JSON.stringify(comments));
    
    // Reload tampilan komentar
    loadComments();
}

// Event listener form
document.getElementById('guestForm').addEventListener('submit', function(e) {
    e.preventDefault();

    const name = document.getElementById('guestName').value;
    const message = document.getElementById('guestMessage').value;

    if(name && message) {
        saveComment(name, message);
        // Hapus alert agar lebih elegan, cukup reload comment
        this.reset(); // Kosongkan form
    } else {
        alert("Silakan isi Nama dan Ucapan Anda terlebih dahulu!");
    }
});

// Panggil fungsi loadComments saat halaman dimuat
document.addEventListener('DOMContentLoaded', loadComments);