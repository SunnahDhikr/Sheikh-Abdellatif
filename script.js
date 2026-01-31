// ====================================
// Quran Audio Data
// ====================================
const quranLibrary = [
    {
        id: 1,
        surahName: "Quran Rezitation",
        fileName: "Quran/2_5447449833474370403.mp3",
        reciter: "Sheikh Abdellatif"
    }
];

// ====================================
// PDF Data - Sheikh Abdellatif Bibliothek
// ====================================
const pdfLibrary = [
    {
        id: 1,
        title: "Wann darf man 'Allah wa rasuluhu A'lam' sagen und wann 'Allahu a'lam'?",
        category: "hadith",
        description: "Detaillierte Erklärung über die korrekte Verwendung dieser wichtigen islamischen Ausdrücke.",
        fileName: "pdfs/Wann_darf_man_Allah_wa_rasuluhu_A'lam_sagen_und_wann_ALlahu_a'lam.pdf",
        icon: "📜",
        thumbnail: "thumbnails/pdf_1.png"
    },
    {
        id: 2,
        title: "Was ist der Unterschied zwischen al-Quran und Hadith al-Qudsi?",
        category: "hadith",
        description: "Umfassende Analyse der Unterschiede zwischen dem Heiligen Quran und Hadith al-Qudsi.",
        fileName: "pdfs/Was_ist_der_Unterschied_zwischen_al_Quran_und_Hadith_al_Qudsi_2.pdf",
        icon: "📖",
        thumbnail: "thumbnails/pdf_2.png"
    },
    {
        id: 3,
        title: "Zu welchem Zeitpunkt hat der Prophet ﷺ Siwak benutzt?",
        category: "sira",
        description: "Überlieferungen über die Verwendung des Siwak (Zahnholz) durch den Propheten Muhammad ﷺ.",
        fileName: "pdfs/Zu welchem Zeitpunkt hat Nabii ass. Siwak benutzt (1).pdf",
        icon: "🌙",
        thumbnail: "thumbnails/pdf_3.png"
    },
    {
        id: 4,
        title: "Schmeiss dein Handy weg wenn du mit den Brüdern sitzt",
        category: "akhlaq",
        description: "Islamvortrag über gutes Benehmen und Respekt in Versammlungen.",
        fileName: "pdfs/Schmeiss_dein_Handy_weg_wenn_du_mit_den_Brüdern_sitzt_Islamvortrag.pdf",
        icon: "💎",
        thumbnail: "thumbnails/pdf_15.png"
    },
    {
        id: 5,
        title: "Al-Ahbash und ihre Aqidah - Teil 1",
        category: "aqeedah",
        description: "Analyse der Glaubenslehre der Al-Ahbash Gruppierung.",
        fileName: "pdfs/Al-Ahbash und ihre Aqidah Teil 1.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_5.png"
    },
    {
        id: 6,
        title: "Darf man Hilfe bei den Gräbern suchen?",
        category: "aqeedah",
        description: "Sheikh Abdellatif erklärt die islamische Position zum Thema Gräber und Hilfesuche.",
        fileName: "pdfs/Sheikh Abdellatif Darf man Hilfe bei den Gräbern suchen (1).pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_6.png"
    },
    {
        id: 7,
        title: "Qunut im Witr-Gebet",
        category: "fiqh",
        description: "Erklärung des Qunut und wie es im Witr-Gebet rezitiert wird.",
        fileName: "pdfs/Qunut Witr .pdf",
        icon: "⚖️",
        thumbnail: "thumbnails/pdf_7.png"
    },
    {
        id: 8,
        title: "Was ist wenn ich im Gebet Najs entdecke?",
        category: "fiqh",
        description: "Sheikh Abdellatif erklärt was zu tun ist, wenn man Unreinheit während des Gebets entdeckt.",
        fileName: "pdfs/Was_ist_wenn_ich_im_Gebet_Najs_entdecke_mit_Sheikh_Abdellatif_1.pdf",
        icon: "⚖️",
        thumbnail: "thumbnails/pdf_8.png"
    },
    {
        id: 9,
        title: "Eine Frage an die Schiiten (Rafida) mit Verstand",
        category: "aqeedah",
        description: "Kritische Auseinandersetzung mit schiitischen Glaubensinhalten.",
        fileName: "pdfs/Eine Frage an die Schiiten Rafida mit Verstand.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_9.png"
    },
    {
        id: 10,
        title: "Frage an die Schiiten Teil 3 - Eigene Mutter beleidigen",
        category: "aqeedah",
        description: "Teil 3 der Serie über problematische Aspekte der schiitischen Lehre.",
        fileName: "pdfs/Frage an die Schiiten Teil 3 eigene Mutter beleidigen.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_10.png"
    },
    {
        id: 11,
        title: "Frage an die Schiiten Teil 4 - Ummu Kulthum bint Ali",
        category: "aqeedah",
        description: "Teil 4 der kritischen Auseinandersetzung mit schiitischen Überlieferungen.",
        fileName: "pdfs/_Frage an die Schiiten Teil 4 Ummu Kulthum bin Ali ra..pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_11.png"
    },
    {
        id: 12,
        title: "Tayammum auf der Vagina der Frau - Frage an die Schiiten Teil 2",
        category: "aqeedah",
        description: "Teil 2 der kritischen Untersuchung schiitischer Rechtsmeinungen.",
        fileName: "pdfs/Tayammum_auf_der_Vagina_der_Frau_Frage_an_die_Schiiten_Teil_2_.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_12.png"
    },
    {
        id: 13,
        title: "Warum beten die Schiiten kein Taraweh Gebet?",
        category: "fiqh",
        description: "Erklärung der Unterschiede in der Gebetspraxis zwischen Sunniten und Schiiten.",
        fileName: "pdfs/Warum beten die Schiiten kein Taraweh Gebet (2) (1).pdf",
        icon: "⚖️",
        thumbnail: "thumbnails/pdf_13.png"
    },
    {
        id: 14,
        title: "Meine Familie verbietet mir das Tragen eines Jilbab",
        category: "akhlaq",
        description: "Ratschlag für Schwestern, deren Familien gegen das Tragen des Jilbab sind.",
        fileName: "pdfs/Meine_Familie_verbietet_mir_das_Tragen_eines_Jilbab,_obwohl_diese.pdf",
        icon: "💎",
        thumbnail: "thumbnails/pdf_14.png"
    },
    {
        id: 15,
        title: "Die Aqidah von Imam Malik ibn Anas",
        category: "aqeedah",
        description: "Die Glaubenslehre des großen Imams Malik ibn Anas - Grundlagen der Aqidah.",
        fileName: "pdfs/Die Aqidah von Imam Malik ibn Anas.pdf",
        icon: "🕌",
        thumbnail: "thumbnails/pdf_4.png"
    },
    {
        id: 16,
        title: "Die Brüderlichkeit in Deutschland ist ausgestorben",
        category: "akhlaq",
        description: "Sheikh Abdellatif über den Verlust der Brüderlichkeit unter Muslimen in Deutschland.",
        fileName: "pdfs/Sheikh_Abdellatif_Die_Brüderlichkeit_in_Deutschland_ist_ausgestorben.pdf",
        icon: "💎",
        thumbnail: "thumbnails/pdf_16.png"
    },
    {
        id: 17,
        title: "Yasin und Taha - Namen von Muhammad ﷺ",
        category: "sira",
        description: "Erklärung über die Namen des Propheten Muhammad ﷺ - Yasin und Taha.",
        fileName: "pdfs/Yasin und Taha Namen von Muhammad saws.pdf",
        icon: "🌙",
        thumbnail: "thumbnails/pdf_17.png"
    },
    {
        id: 18,
        title: "من جوامع دعاء النبي - Bittgebete des Propheten",
        category: "hadith",
        description: "Sammlung der umfassenden Bittgebete (Dua) des Propheten Muhammad ﷺ.",
        fileName: "pdfs/_⁨من جوامع دعاء النبي بطاقة⁩.pdf",
        icon: "📜",
        thumbnail: "thumbnails/pdf_18.png"
    }
];

// ====================================
// State Management
// ====================================
let currentCategory = 'alle';
let searchQuery = '';
let currentPDF = null;

// ====================================
// Quran Audio Player
// ====================================
const quranAudio = document.getElementById('quranAudio');
const audioSource = document.getElementById('audioSource');
const surahNameDisplay = document.getElementById('surahName');
const quranListContainer = document.getElementById('quranList');

let currentQuranTrack = null;

function renderQuranList() {
    quranListContainer.innerHTML = quranLibrary.map(audio => `
        <div class="quran-item" data-audio-id="${audio.id}">
            <div class="quran-item-icon">🎧</div>
            <div class="quran-item-info">
                <div class="quran-item-title">${audio.surahName}</div>
                <div class="quran-item-reciter">${audio.reciter}</div>
            </div>
            <button class="quran-play-btn" onclick="playQuran(${audio.id})">
                <span>▶️</span>
            </button>
        </div>
    `).join('');
}

function playQuran(audioId) {
    const audio = quranLibrary.find(a => a.id === audioId);
    if (!audio) return;

    currentQuranTrack = audio;
    audioSource.src = audio.fileName;
    surahNameDisplay.textContent = audio.surahName;
    quranAudio.load();
    quranAudio.play();

    // Update active state
    document.querySelectorAll('.quran-item').forEach(item => {
        item.classList.remove('active');
    });
    document.querySelector(`[data-audio-id="${audioId}"]`).classList.add('active');
}

// ====================================
// DOM Elements - PDFs
// ====================================
const pdfGrid = document.getElementById('pdfGrid');
const searchInput = document.getElementById('searchInput');
const filterBtns = document.querySelectorAll('.filter-btn');
const themeToggle = document.getElementById('themeToggle');
const pdfModal = document.getElementById('pdfModal');
const modalClose = document.getElementById('modalClose');
const modalTitle = document.getElementById('modalTitle');
const emptyState = document.getElementById('emptyState');
const pdfViewer = document.getElementById('pdfViewer');

// ====================================
// Initialize App
// ====================================
function init() {
    renderPDFs();
    setupEventListeners();
    addScrollAnimations();
}

// ====================================
// Render PDF Cards
// ====================================
function renderPDFs() {
    const filteredPDFs = pdfLibrary.filter(pdf => {
        const matchesCategory = currentCategory === 'alle' || pdf.category === currentCategory;
        const matchesSearch = pdf.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
            pdf.description.toLowerCase().includes(searchQuery.toLowerCase());
        return matchesCategory && matchesSearch;
    });

    pdfGrid.innerHTML = '';

    if (filteredPDFs.length === 0) {
        pdfGrid.classList.add('hidden');
        emptyState.classList.remove('hidden');
        return;
    }

    pdfGrid.classList.remove('hidden');
    emptyState.classList.add('hidden');

    filteredPDFs.forEach((pdf, index) => {
        const card = createPDFCard(pdf, index);
        pdfGrid.appendChild(card);
    });
}

// ====================================
// Create PDF Card
// ====================================
function createPDFCard(pdf, index) {
    const card = document.createElement('div');
    card.className = 'pdf-card fade-in' + (pdf.thumbnail ? ' has-thumbnail' : '');
    card.style.animationDelay = `${index * 0.1}s`;
    card.onclick = () => openPDF(pdf);

    // Check if PDF has a thumbnail
    if (pdf.thumbnail) {
        card.innerHTML = `
            <div class="pdf-thumbnail">
                <img src="${pdf.thumbnail}" alt="${pdf.title}" loading="lazy">
                <div class="pdf-thumbnail-overlay">
                    <span class="pdf-open-btn">📖 Öffnen</span>
                </div>
            </div>
            <div class="pdf-card-content">
                <span class="pdf-category">${getCategoryLabel(pdf.category)}</span>
                <h3 class="pdf-title">${pdf.title}</h3>
            </div>
        `;
    } else {
        card.innerHTML = `
            <div class="pdf-icon">${pdf.icon}</div>
            <h3 class="pdf-title">${pdf.title}</h3>
            <span class="pdf-category">${getCategoryLabel(pdf.category)}</span>
            <p class="pdf-description">${pdf.description}</p>
        `;
    }

    return card;
}

// ====================================
// Category Labels
// ====================================
function getCategoryLabel(category) {
    const labels = {
        'tafsir': 'Tafsir',
        'hadith': 'Hadith',
        'fiqh': 'Fiqh',
        'aqeedah': 'Aqeedah',
        'sira': 'Sira',
        'akhlaq': 'Akhlaq'
    };
    return labels[category] || category;
}

// ====================================
// Open PDF
// ====================================
function openPDF(pdf) {
    currentPDF = pdf;
    modalTitle.textContent = pdf.title;

    // Check if mobile device
    const isMobile = /iPhone|iPad|iPod|Android/i.test(navigator.userAgent);

    // Get full URL for the PDF
    const pdfUrl = new URL(pdf.fileName, window.location.href).href;

    if (isMobile) {
        // On mobile, use Google Docs Viewer for better compatibility
        const googleViewerUrl = `https://docs.google.com/gview?embedded=true&url=${encodeURIComponent(pdfUrl)}`;
        pdfViewer.src = googleViewerUrl;
    } else {
        // On desktop, use direct iframe
        pdfViewer.src = pdf.fileName;
    }

    pdfModal.classList.add('active');
    document.body.style.overflow = 'hidden';
}

// ====================================
// Close PDF Modal
// ====================================
function closePDFModal() {
    pdfModal.classList.remove('active');
    document.body.style.overflow = 'auto';
    pdfViewer.src = '';
    currentPDF = null;
}

// ====================================
// Event Listeners
// ====================================
function setupEventListeners() {
    // Search
    searchInput.addEventListener('input', (e) => {
        searchQuery = e.target.value;
        renderPDFs();
    });

    // Filters
    filterBtns.forEach(btn => {
        btn.addEventListener('click', () => {
            const category = btn.dataset.category;

            // Update active state
            filterBtns.forEach(b => b.classList.remove('active'));
            btn.classList.add('active');

            // Check if Quran category
            if (category === 'quran') {
                // Hide PDF grid and search, show Quran player
                pdfGrid.style.display = 'none';
                searchInput.parentElement.style.display = 'none';
                document.getElementById('quranPlayerSection').style.display = 'block';
                renderQuranList();
            } else {
                // Show PDF grid and search, hide Quran player
                pdfGrid.style.display = 'grid';
                searchInput.parentElement.style.display = 'block';
                document.getElementById('quranPlayerSection').style.display = 'none';

                currentCategory = category;
                renderPDFs();
            }
        });
    });

    // Theme Toggle
    themeToggle.addEventListener('click', () => {
        document.body.classList.toggle('dark-mode');
        const icon = themeToggle.querySelector('.theme-icon');
        icon.textContent = document.body.classList.contains('dark-mode') ? '☀️' : '🌙';
    });

    // Modal Close
    modalClose.addEventListener('click', closePDFModal);
    pdfModal.addEventListener('click', (e) => {
        if (e.target === pdfModal) {
            closePDFModal();
        }
    });

    // Keyboard shortcuts
    document.addEventListener('keydown', (e) => {
        if (pdfModal.classList.contains('active')) {
            if (e.key === 'Escape') closePDFModal();
        }
    });
}

// ====================================
// Scroll Animations
// ====================================
function addScrollAnimations() {
    const observerOptions = {
        threshold: 0.1,
        rootMargin: '0px 0px -50px 0px'
    };

    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('fade-in-up');
            }
        });
    }, observerOptions);

    document.querySelectorAll('.pdf-card').forEach(card => {
        observer.observe(card);
    });
}

// ====================================
// Initialize on Load
// ====================================
document.addEventListener('DOMContentLoaded', init);
