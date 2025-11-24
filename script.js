// script.js - FINAL VERSION

// --- KONFIGURASI ---
const OWNER_CODE = "kenzowner"; // PASSWORD OWNER
const TOTAL_TOKENS = 50;

// --- DATA 50 TOKEN TETAP (HARDCODED) ---
const FIXED_TOKENS = [
    "KUIS-A1B2-C3D4", "KUIS-E5F6-G7H8", "KUIS-I9J0-K1L2", "KUIS-M3N4-O5P6", "KUIS-Q7R8-S9T0",
    "KUIS-U1V2-W3X4", "KUIS-Y5Z6-A7B8", "KUIS-C9D0-E1F2", "KUIS-G3H4-I5J6", "KUIS-K7L8-M9N0",
    "KUIS-O1P2-Q3R4", "KUIS-S5T6-U7V8", "KUIS-W9X0-Y1Z2", "KUIS-A3B4-C5D6", "KUIS-E7F8-G9H0",
    "KUIS-I1J2-K3L4", "KUIS-M5N6-O7P8", "KUIS-Q9R0-S1T2", "KUIS-U3V4-W5X6", "KUIS-Y7Z8-A9B0",
    "KUIS-C1D2-E3F4", "KUIS-G5H6-I7J8", "KUIS-K9L0-M1N2", "KUIS-O3P4-Q5R6", "KUIS-S7T8-U9V0",
    "KUIS-W1X2-Y3Z4", "KUIS-A5B6-C7D8", "KUIS-E9F0-G1H2", "KUIS-I3J4-K5L6", "KUIS-M7N8-O9P0",
    "KUIS-Q1R2-S3T4", "KUIS-U5V6-W7X8", "KUIS-Y9Z0-A1B2", "KUIS-C3D4-E5F6", "KUIS-G7H8-I9J0",
    "KUIS-K1L2-M3N4", "KUIS-O5P6-Q7R8", "KUIS-S9T0-U1V2", "KUIS-W3X4-Y5Z6", "KUIS-A7B8-C9D0",
    "KUIS-E1F2-G3H4", "KUIS-I5J6-K7L8", "KUIS-M9N0-O1P2", "KUIS-Q3R4-S5T6", "KUIS-U7V8-W9X0",
    "KUIS-Y1Z2-A3B4", "KUIS-C5D6-E7F8", "KUIS-G9H0-I1J2", "KUIS-K3L4-M5N6", "KUIS-OWNER-VIP"
];

// --- INISIALISASI DATABASE LOKAL ---
function initTokenDatabase() {
    const storedTokens = localStorage.getItem('KUIS_TOKENS_DB');
    if (!storedTokens) {
        const tokens = FIXED_TOKENS.map((t, i) => ({
            id: i + 1,
            token: t,
            isUsed: false, 
            usedBy: null
        }));
        localStorage.setItem('KUIS_TOKENS_DB', JSON.stringify(tokens));
        return tokens;
    }
    return JSON.parse(storedTokens);
}

// --- DATA 40 SOAL LENGKAP (PAI) ---
const quizData = [
    { type: "pg", question: "Hukum melaksanakan sujud syukur adalah...", options: ["Wajib", "Haram", "Makruh", "Sunnah"], correct: "Sunnah" },
    { type: "pg", question: "Puasa Tasu'a adalah puasa yang dilakukan pada tanggal...", options: ["10 Muharram", "9 Dzulhijjah", "9 Muharram", "13 Syawal"], correct: "9 Muharram" },
    { type: "pg", question: "Meskipun sunnah, puasa Asyura sangat ditekankan untuk... sebelum berpuasa.", options: ["melakukan mandi taubat", "berjamaah di masjid", "berpuasa 3 hari berturut-turut", "niat"], correct: "niat" },
    { type: "pg", question: "Puasa Arafah dilaksanakan selama jangka waktu...", options: ["3 hari", "2 hari", "1 hari", "7 hari"], correct: "1 hari" },
    { type: "pg", question: "Salah satu bentuk kafarat (tebusan) bagi pelanggaran puasa adalah...", options: ["membayar zakat maal", "membayar fidyah", "melakukan haji", "mengganti dengan puasa wajib"], correct: "membayar fidyah" },
    { type: "pg", question: "Puasa Arafah dilaksanakan pada tanggal... pada bulan Dzulhijjah.", options: ["1 Syawal", "10 Dzulhijjah", "9 Dzulhijjah", "27 Ramadhan"], correct: "9 Dzulhijjah" },
    { type: "pg", question: "Puasa enam hari disunnahkan dilakukan pada...", options: ["bulan Dzulhijjah", "bulan Rajab", "bulan Ramadhan", "bulan Syawal"], correct: "bulan Syawal" },
    { type: "pg", question: "Puasa Ayyamul Bidh dilaksanakan selama...", options: ["2 hari", "3 hari", "4 hari", "5 hari"], correct: "3 hari" },
    { type: "pg", question: "Bagaimana hukum sengaja menyuntikkan dan menelan ludah saat berpuasa?", options: ["membatalkan puasa", "memakruhkan puasa", "tidak membatalkan puasa", "wajib membayar fidyah"], correct: "tidak membatalkan puasa" },
    { type: "pg", question: "Lafal 'Nawaitu shauma ghadan sunnata lillahi ta’ala' adalah bacaan niat puasa...", options: ["wajib Ramadhan", "qadha puasa", "sunnah", "nazar"], correct: "sunnah" },
    { type: "pg", question: "Lafal 'Nawaitu shauma yaumil isnaeni sunnata lillahi ta’ala' adalah bacaan niat puasa...", options: ["sunnah hari Kamis", "sunnah hari Senin", "wajib puasa Ramadhan", "puasa Daud"], correct: "sunnah hari Senin" },
    { type: "pg", question: "Ketika seseorang membaca surah yang mengandung ayat sajadah (seperti An-Najm), yang harus dilakukan adalah...", options: ["sujud sahwi", "sujud tilawah", "sujud syukur", "meninggalkan bacaan"], correct: "sujud tilawah" },
    { type: "pg", question: "Amalan khusus di masjid pada 10 hari terakhir bulan Ramadhan disebut...", options: ["tadarus", "i’tikaf", "shalat tarawih", "qiyamul lail"], correct: "i’tikaf" },
    { type: "pg", question: "Niat puasa termasuk... karena tanpa melaksanakannya, puasa menjadi tidak sah.", options: ["syarat sah puasa", "sunnah puasa", "rukun puasa", "penyempurna puasa"], correct: "rukun puasa" },
    { type: "pg", question: "Orang yang membiasakan sujud syukur akan terhindar dari sikap...", options: ["ragu-ragu", "ghibah", "takabur", "iri hati"], correct: "takabur" },
    { type: "pg", question: "Jika imam salat berjamaah membaca ayat sajadah dan tidak sujud, makmum harus...", options: ["ikut sujud sendiri", "mengingatkan imam", "membatalkan salat", "tetap melanjutkan salat"], correct: "tetap melanjutkan salat" },
    { type: "pg", question: "Mendengar kabar saudara terhindar dari kecelakaan, sikap yang tepat adalah...", options: ["memberi hadiah mahal", "bersujud syukur", "merayakan di rumah", "berpuasa sunnah"], correct: "bersujud syukur" },
    { type: "pg", question: "Sujud syukur diawali dengan...", options: ["takbiratul ihram", "niat", "membaca doa", "rukuk"], correct: "niat" },
    { type: "pg", question: "Saat mendapat nikmat tak terduga dari Allah SWT, seseorang hendaknya melakukan...", options: ["sujud tilawah", "sujud sahwi", "sujud syukur", "shalat sunnah mutlak"], correct: "sujud syukur" },
    { type: "pg", question: "Selain perintah untuk bersujud, ayat sajadah juga bermakna menunjukkan... Allah SWT.", options: ["kebaikan", "keindahan", "keagungan", "kekuasaan"], correct: "kekuasaan" },
    { type: "pg", question: "Setiap anak keturunan Nabi Adam a.s. pasti mempunyai...", options: ["kelebihan", "kesalahan", "kecerdasan", "keberuntungan"], correct: "kesalahan" },
    { type: "pg", question: "Ketika menjumpai ayat sajadah, bagi yang membaca dan yang mendengar disunnahkan untuk...", options: ["sujud", "berdiri", "rukuk", "tahiyat"], correct: "sujud" },
    { type: "pg", question: "Sujud syukur membuat seseorang ingat Allah SWT dan turut... dalam setiap usahanya.", options: ["memohon ampunan", "memohon rezeki", "memohon pertolongan", "memohon keselamatan"], correct: "memohon pertolongan" },
    { type: "pg", question: "Menurut bahasa, kata sahwi (dalam sujud sahwi) memiliki arti...", options: ["khusyuk", "was-was", "sadar", "lupa"], correct: "lupa" },
    { type: "pg", question: "Sujud yang dilakukan di akhir shalat karena terdapat keraguan atau kelupaan jumlah rakaat disebut...", options: ["sujud tilawah", "sujud sahwi", "sujud syukur", "sujud shalat"], correct: "sujud sahwi" },
    { type: "pg", question: "Puasa 6 hari Syawal disunnahkan untuk segera dilaksanakan setelah tanggal...", options: ["1 Syawal", "5 Syawal", "15 Syawal", "1 Dzulhijjah"], correct: "1 Syawal" },
    { type: "pg", question: "Puasa Ayyamul Bidh (hari-hari putih) dilakukan pada tanggal... setiap bulan Hijriyah.", options: ["10, 11, 12", "13, 14, 15", "1, 2, 3", "20, 21, 22"], correct: "13, 14, 15" },
    { type: "pg", question: "Sujud syukur dilakukan sebanyak...", options: ["Satu kali", "Dua kali", "Tiga kali", "Lima kali"], correct: "Satu kali" },
    { type: "pg", question: "Hukum puasa di bulan Ramadhan adalah...", options: ["Sunnah", "Makruh", "Wajib", "Haram"], correct: "Wajib" },
    { type: "pg", question: "Sujud Sahwi dilakukan pada saat...", options: ["Sebelum Salam", "Setelah Salam", "Sebelum Rukuk", "Setelah I'tidal"], correct: "Setelah Salam" },
    { type: "pg", question: "Hukum I'tikaf di 10 hari terakhir Ramadhan adalah...", options: ["Fardhu Kifayah", "Sunnah Muakkad", "Wajib", "Mubah"], correct: "Sunnah Muakkad" },
    { type: "pg", question: "Sujud yang dilakukan di luar shalat karena mendengar ayat sajadah disebut...", options: ["sujud sahwi", "sujud tilawah", "sujud syukur", "sujud sahwi"], correct: "sujud tilawah" },
    { type: "pg", question: "Selain mendapat nikmat, sujud syukur juga dilakukan untuk...", options: ["mendapat rezeki", "menangkal bahaya", "menambah pahala", "mempermudah urusan"], correct: "menangkal bahaya" },
    { type: "pg", question: "Sujud syukur dilakukan tanpa didahului dengan...", options: ["niat", "berwudhu", "menghadap kiblat", "takbiratul ihram"], correct: "takbiratul ihram" },
    { type: "pg", question: "Hukum menelan ludah sendiri saat berpuasa adalah...", options: ["Membatalkan", "Makruh", "Haram", "Mubah"], correct: "Mubah" },
    { type: "pg", question: "Bacaan saat sujud syukur adalah...", options: ["Membaca tasbih", "Membaca surat Al-Fatihah", "Membaca tahiyat akhir", "Membaca shalawat"], correct: "Membaca tasbih" },
    { type: "pg", question: "Puasa Asyura (10 Muharram) hukumnya...", options: ["Wajib", "Sunnah", "Haram", "Makruh"], correct: "Sunnah" },
    { type: "pg", question: "Hikmah utama dari sujud syukur adalah...", options: ["Menghilangkan rasa lapar", "Menjauhi sifat sombong", "Mendapat kenikmatan dunia", "Mempercepat datangnya jodoh"], correct: "Menjauhi sifat sombong" },
    { type: "pg", question: "Ayat sajadah sering dijumpai dalam surah...", options: ["Al-Ikhlas", "An-Nas", "Al-Alaq", "Al-Fatihah"], correct: "Al-Alaq" },
    { type: "pg", question: "Yang termasuk rukun puasa selain niat adalah...", options: ["Menyegerakan berbuka", "Meninggalkan segala yang membatalkan", "Mandi sebelum terbit fajar", "Membaca doa berbuka"], correct: "Meninggalkan segala yang membatalkan" }
];

// --- VARIABEL GLOBAL ---
let currentQuestionIndex = 0;
let score = 0;
let currentUsername = "";
let dbTokens = initTokenDatabase(); 

// --- DOM ELEMENTS ---
const getEl = (id) => document.getElementById(id);
const screens = document.querySelectorAll('.screen');
const visualFeedback = getEl('visual-feedback');
const feedbackIcon = getEl('feedback-icon');

// --- NAVIGASI ---
function showScreen(id) {
    screens.forEach(s => s.classList.remove('active'));
    getEl(id).classList.add('active');
}

// --- 1. CEK LOGIN SAAT LOAD ---
window.onload = () => {
    // Cek apakah user biasa sudah login
    const savedUser = localStorage.getItem('KUIS_USER_NAME');
    if (savedUser) {
        currentUsername = savedUser;
        getEl('display-username').innerText = currentUsername;
        showScreen('start-menu');
    } else {
        // Selalu mulai dari layar token
        showScreen('token-screen');
    }
};

// --- 2. LOGIKA TOKEN USER ---
getEl('token-input').addEventListener('input', (e) => {
    getEl('submit-token').disabled = e.target.value.trim() === "";
});

getEl('submit-token').onclick = () => {
    const inputToken = getEl('token-input').value.trim();
    
    // Cari token di database lokal
    const tokenIndex = dbTokens.findIndex(t => t.token === inputToken);

    if (tokenIndex !== -1) {
        const tokenData = dbTokens[tokenIndex];
        if (tokenData.isUsed) {
            alert("❌ Token ini SUDAH DIGUNAKAN di perangkat lain!");
        } else {
            // Kunci token
            dbTokens[tokenIndex].isUsed = true;
            localStorage.setItem('KUIS_TOKENS_DB', JSON.stringify(dbTokens));
            
            alert("✅ Token Valid! Selamat Datang.");
            showScreen('name-screen');
        }
    } else {
        alert("⚠️ Token TIDAK DITEMUKAN. Pastikan kode benar.");
    }
};

// --- 3. LOGIKA OWNER (KEAMANAN TINGGI) ---

// Tombol kecil di layar depan
getEl('btn-owner-login').onclick = () => {
    getEl('owner-code-input').value = ""; // Reset input
    showScreen('owner-login-screen');
};

// Tombol Submit Kode Owner
getEl('submit-owner-code').onclick = () => {
    const code = getEl('owner-code-input').value.trim();
    
    if (code === OWNER_CODE) {
        // KODE BENAR -> Buka Dashboard
        renderOwnerDashboard();
        showScreen('owner-menu');
    } else {
        // KODE SALAH
        alert("⛔ AKSES DITOLAK! Kode Owner Salah.");
        getEl('owner-code-input').value = ""; // Hapus input
    }
};

function renderOwnerDashboard() {
    const list = getEl('token-list');
    list.innerHTML = '';
    // Selalu ambil data terbaru dari storage
    dbTokens = JSON.parse(localStorage.getItem('KUIS_TOKENS_DB'));
    
    dbTokens.forEach((t, index) => {
        const item = document.createElement('div');
        item.className = 'token-item';
        
        const statusClass = t.isUsed ? 'status-used' : 'status-new';
        const statusIcon = t.isUsed ? '<i class="fas fa-check-circle"></i> Terpakai' : '<i class="fas fa-times-circle"></i> Belum';
        
        // Tombol Salin hanya muncul jika belum terpakai
        const copyBtn = t.isUsed ? '' : `<button onclick="copyToken('${t.token}')" class="btn-copy"><i class="fas fa-copy"></i> Salin</button>`;

        item.innerHTML = `
            <span class="token-code"><b>${index + 1}.</b> ${t.token}</span>
            <span class="${statusClass}">${statusIcon}</span>
            ${copyBtn}
        `;
        list.appendChild(item);
    });
}

// Fungsi Salin Token
window.copyToken = function(text) {
    navigator.clipboard.writeText(text).then(() => {
        alert("Token Tersalin: " + text);
    });
}

// Fungsi Reset Semua Token (Bahaya)
window.resetAllTokens = function() {
    if(confirm("⚠️ PERINGATAN: Ini akan me-reset semua 50 token menjadi baru/belum terpakai. Lanjutkan?")) {
        localStorage.removeItem('KUIS_TOKENS_DB');
        dbTokens = initTokenDatabase(); // Generate ulang dari FIXED_TOKENS
        renderOwnerDashboard();
        alert("✅ Semua token berhasil di-reset!");
    }
}

// --- 4. LOGIKA NAMA & LOGOUT ---
getEl('name-input').addEventListener('input', (e) => {
    getEl('submit-name').disabled = e.target.value.trim() === "";
});

getEl('submit-name').onclick = () => {
    const name = getEl('name-input').value.trim();
    if (name) {
        currentUsername = name;
        localStorage.setItem('KUIS_USER_NAME', name);
        getEl('display-username').innerText = name;
        showScreen('start-menu');
    }
};

window.userLogout = function() {
    if(confirm("Yakin ingin keluar? Token Anda akan dianggap sudah terpakai.")) {
        localStorage.removeItem('KUIS_USER_NAME');
        location.reload();
    }
}

// --- 5. LOGIKA KUIS ---
getEl('btn-latihan').onclick = startQuiz;

function startQuiz() {
    currentQuestionIndex = 0;
    score = 0;
    getEl('current-score').innerText = score;
    showScreen('quiz-area');
    renderQuestion();
}

function renderQuestion() {
    const q = quizData[currentQuestionIndex];
    getEl('q-number').innerText = `Soal ${currentQuestionIndex + 1}/${quizData.length}`;
    getEl('q-text').innerHTML = q.question;
    
    const area = getEl('answer-area');
    area.innerHTML = '';
    
    q.options.forEach(opt => {
        const btn = document.createElement('button');
        btn.className = 'opt-btn';
        btn.innerHTML = opt;
        btn.onclick = () => checkAnswer(opt, q.correct);
        area.appendChild(btn);
    });
}

function checkAnswer(selected, correct) {
    const btns = document.querySelectorAll('.opt-btn');
    btns.forEach(b => b.disabled = true);

    const isCorrect = selected === correct;
    const toast = getEl('result-message');
    
    // Feedback Visual
    visualFeedback.className = `visual-feedback show ${isCorrect ? 'correct' : 'incorrect'}`;
    feedbackIcon.className = isCorrect ? 'fas fa-check' : 'fas fa-times';

    if (isCorrect) {
        score += 100; 
        getEl('current-score').innerText = score;
        toast.innerHTML = "✅ BENAR!";
        toast.className = "toast correct";
    } else {
        toast.innerHTML = `❌ SALAH! Jawaban: ${correct}`;
        toast.className = "toast incorrect";
    }
    
    toast.classList.remove('hidden');

    setTimeout(() => {
        visualFeedback.className = 'visual-feedback hidden';
        toast.classList.add('hidden');
        currentQuestionIndex++;
        
        if (currentQuestionIndex < quizData.length) {
            renderQuestion();
        } else {
            endGame();
        }
    }, 2000);
}

function endGame() {
    showScreen('game-over');
    getEl('final-score').innerText = score;
    
    const maxScore = quizData.length * 100;
    const percent = (score / maxScore) * 100;
    let msg = "";

    if (percent <= 50) msg = "Oon belajar lagi deckk!? 🤪";
    else if (percent <= 60) msg = "Cupu amat 😐";
    else if (percent <= 80) msg = "Segini doang? 🤔";
    else msg = "Kelazz Kink! 🔥👑";

    getEl('result-message-final').innerHTML = `<h2>${msg}</h2>`;
}