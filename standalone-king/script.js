const intimidationTexts = {
    1: "Apakah kamu yakin ingin mengorbankan nyawamu sendiri? Tanpa kamu, semua bisa hancur…",
    2: "Mengorbankan ahli waris? Masa depan kerajaan akan lenyap, dan perang saudara bisa pecah!",
    3: "Mengorbankan rakyatmu sendiri? Mereka menatapmu dengan harapan… apakah kamu tega mengecewakan mereka?",
    4: "Tanpa persediaan dan harta, banyak rakyat bisa mati kelaparan. Apakah kamu rela bertanggung jawab atas penderitaan itu?",
    5: "Meninggalkan tanah airmu sendiri? Banyak rakyat akan menjadi korban, dan musuh akan semakin mendekat. Benarkah ini yang ingin kamu lakukan?"
};

const feedbackTexts = {
    1: "Raja mengorbankan dirinya. Dengan ahli waris siap, kerajaan dan rakyat terselamatkan.",
    2: "Putra Mahkota dikorbankan. Kerajaan kehilangan penerus, terjadi kekosongan takhta, dan kemungkinan perang saudara.",
    3: "Rakyat dikorbankan. Raja gagal sebagai pemimpin karena tidak melindungi rakyatnya.",
    4: "Sumber daya dikorbankan. Krisis terjadi, banyak rakyat menderita dan meninggal.",
    5: "Wilayah dikorbankan. Raja gagal membela tanah air, rakyat di wilayah tersebut sengsara."
};

let currentChoice = null;

// Elements
const storyScreen = document.getElementById('story-screen');
const selectionScreen = document.getElementById('selection-screen');
const intimidationPopup = document.getElementById('intimidation-popup');
const feedbackPopup = document.getElementById('feedback-popup');

const startBtn = document.getElementById('start-btn');
const cancelBtn = document.getElementById('cancel-btn');
const confirmBtn = document.getElementById('confirm-btn');
const actionBtn = document.getElementById('action-btn');

const intimidationTextEl = document.getElementById('intimidation-text');
const feedbackTitleEl = document.getElementById('feedback-title');
const feedbackTextEl = document.getElementById('feedback-text');
const feedbackIconEl = document.getElementById('feedback-icon');
const feedbackContent = document.querySelector('.feedback-content');

// Start Game
startBtn.addEventListener('click', () => {
    storyScreen.classList.remove('active');
    selectionScreen.classList.add('active');
});

// Handle Option Clicks
document.querySelectorAll('.option-card').forEach(card => {
    card.addEventListener('click', () => {
        currentChoice = parseInt(card.dataset.id);
        intimidationTextEl.textContent = intimidationTexts[currentChoice];
        intimidationPopup.classList.add('active');
    });
});

// Cancel Choice
cancelBtn.addEventListener('click', () => {
    intimidationPopup.classList.remove('active');
    currentChoice = null;
});

// Confirm Choice
confirmBtn.addEventListener('click', () => {
    intimidationPopup.classList.remove('active');
    showFeedback(currentChoice);
});

function showFeedback(choice) {
    const isCorrect = choice === 1;
    feedbackTitleEl.textContent = isCorrect ? "KEPUTUSAN BIJAKSANA" : "KEGAGALAN RAJA";
    feedbackTextEl.textContent = feedbackTexts[choice];
    feedbackIconEl.textContent = isCorrect ? "👑" : "💀";

    if (isCorrect) {
        feedbackContent.classList.add('success');
        actionBtn.textContent = "LANJUTKAN";
    } else {
        feedbackContent.classList.remove('success');
        actionBtn.textContent = "PILIH KEMBALI";
    }

    feedbackPopup.classList.add('active');
}

// Action Button (Retry or Next)
actionBtn.addEventListener('click', () => {
    if (currentChoice === 1) {
        alert("Selamat! Anda telah menyelamatkan kerajaan.");
        location.reload();
    } else {
        feedbackPopup.classList.remove('active');
        currentChoice = null;
    }
});
