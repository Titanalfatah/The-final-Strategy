let phase = 1;
let selectedCards = [];
let isAnimating = false;

const maxPhase = 3;
const container = document.querySelector('.game-container');
const messageBox = document.getElementById('message-box');
const deployBtn = document.getElementById('deploy-btn');
const phaseDisplay = document.getElementById('phase-display');
const victoryScreen = document.getElementById('victory-screen');

// Card Logic
document.querySelectorAll('.card').forEach(card => {
    card.addEventListener('click', () => {
        if (isAnimating) return;

        const id = card.dataset.id;

        if (selectedCards.includes(id)) {
            selectedCards = selectedCards.filter(c => c !== id);
            card.classList.remove('selected');
        } else {
            if (selectedCards.length >= 2) {
                showMessage("Hanya 2 elemen yang boleh aktif!", true);
                shakeScreen();
                return;
            }
            selectedCards.push(id);
            card.classList.add('selected');
        }

        updateDeployButton();
    });
});

function updateDeployButton() {
    if (selectedCards.length === 2) {
        deployBtn.disabled = false;
        deployBtn.classList.add('ready');
    } else {
        deployBtn.disabled = true;
        deployBtn.classList.remove('ready');
    }
}

function showMessage(msg, isError = false) {
    messageBox.textContent = msg;
    if (isError) {
        messageBox.classList.add('error');
    } else {
        messageBox.classList.remove('error');
    }
}

function shakeScreen() {
    container.classList.add('shake');
    setTimeout(() => container.classList.remove('shake'), 400);
}

// Deploy Logic
deployBtn.addEventListener('click', () => {
    if (selectedCards.length !== 2) return;

    const hasStrategy = selectedCards.includes('strategy');
    const hasTroops = selectedCards.includes('troops');
    const hasDefense = selectedCards.includes('defense');
    const hasLogistics = selectedCards.includes('logistics');

    let success = false;
    let feedback = "";

    // Validation Logic
    if (phase === 1) {
        if (hasStrategy && hasDefense) {
            success = true;
            feedback = "Fase 1 Aman! Strategi memperkuat pertahanan kota.";
        } else {
            if (hasTroops) feedback = "Terlalu dini mengerahkan pasukan!";
            else if (hasLogistics) feedback = "Logistik belum dibutuhkan saat bertahan.";
            else feedback = "Pertahanan jebol!";
        }
    } else if (phase === 2) {
        if (hasLogistics && hasTroops) {
            success = true;
            feedback = "Fase 2 Sukses! Pasukan maju dengan suplai penuh.";
        } else {
            if (hasTroops && !hasLogistics) feedback = "Game Over: Pasukan kelaparan tanpa logistik.";
            else if (hasStrategy) feedback = "Strategi saja tidak cukup untuk memukul mundur.";
            else feedback = "Serangan gagal total.";
        }
    } else if (phase === 3) {
        if (hasStrategy && hasTroops) {
            success = true;
            feedback = "KEMENANGAN MUTLAK! Musuh hancur.";
        } else {
            feedback = "Game Over: Serangan akhir gagal.";
        }
    }

    if (success) {
        showMessage(feedback);
        if (phase === maxPhase) {
            setTimeout(() => {
                victoryScreen.classList.remove('hidden');
            }, 1000);
        } else {
            nextPhase();
        }
    } else {
        showMessage(feedback, true);
        shakeScreen();
    }
});

function nextPhase() {
    isAnimating = true;
    setTimeout(() => {
        phase++;
        phaseDisplay.textContent = `${phase} / 3`;
        selectedCards = [];
        document.querySelectorAll('.card').forEach(c => c.classList.remove('selected'));
        updateDeployButton();
        showMessage(`Dewan Perang: Tentukan prioritas Fase ${phase}`);
        isAnimating = false;
    }, 1500);
}
