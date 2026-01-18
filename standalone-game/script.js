// State Game
let phase = 1;
let selectedUnits = [];
let isGameOver = false;

// DOM Elements
const phaseDisplay = document.getElementById('phase-display');
const messageDisplay = document.getElementById('message-display');
const deploymentArea = document.getElementById('deployment-area');
const unitBtns = document.querySelectorAll('.unit-btn');
const deployBtn = document.getElementById('deploy-btn');
const resetBtn = document.getElementById('reset-btn');
const overlay = document.getElementById('overlay');
const overlayTitle = document.getElementById('overlay-title');
const overlayMsg = document.getElementById('overlay-msg');
const overlayIcon = document.getElementById('overlay-icon');
const overlayBtn = document.getElementById('overlay-btn');

// Konstanta Unit
const UNIT_MAP = {
    warrior: { icon: '⚔️', name: 'Prajurit' },
    archer: { icon: '🏹', name: 'Pemanah' },
    shield: { icon: '🛡️', name: 'Perisai' }
};

// Toggle unit selection
unitBtns.forEach(btn => {
    btn.addEventListener('click', () => {
        if (isGameOver) return;

        const unit = btn.dataset.unit;

        if (selectedUnits.includes(unit)) {
            selectedUnits = selectedUnits.filter(u => u !== unit);
            btn.classList.remove('selected');
        } else {
            if (selectedUnits.length >= 2) {
                updateMessage("Hanya 2 unit yang boleh aktif!");
                return;
            }
            selectedUnits.push(unit);
            btn.classList.add('selected');
        }

        updateDeployment();
    });
});

// Update visual deployment area
function updateDeployment() {
    deploymentArea.innerHTML = '';
    selectedUnits.forEach(u => {
        const div = document.createElement('div');
        div.className = 'active-unit';
        div.innerHTML = `
            <span class="icon">${UNIT_MAP[u].icon}</span>
            <span class="tag">SIAGA</span>
        `;
        deploymentArea.appendChild(div);
    });
}

function updateMessage(msg) {
    messageDisplay.textContent = msg;
}

// Logika Pengiriman Pasukan
deployBtn.addEventListener('click', () => {
    if (selectedUnits.length === 0) return;

    const hasWarrior = selectedUnits.includes('warrior');
    const hasArcher = selectedUnits.includes('archer');
    const hasShield = selectedUnits.includes('shield');

    // Rule 2: Warrior needs Shield
    if (hasWarrior && !hasShield) {
        gameOver('Serangan mendadak! Prajurit gugur tanpa perlindungan perisai.');
        return;
    }

    // Rule 3: Archer + Warrior Conflict (kecuali fase terakhir)
    if (hasArcher && hasWarrior && phase < 3) {
        gameOver('Konflik internal! Pemanah dan Prajurit berselisih.');
        return;
    }

    // Check Phase Solutions
    if (phase === 1) {
        if (hasShield && hasWarrior && selectedUnits.length === 2) {
            nextPhase('Fase 1 Berhasil! Musuh gelombang pertama mundur.');
        } else {
            gameOver('Strategi Fase 1 Salah! Benteng terancam.');
        }
    } else if (phase === 2) {
        if (hasShield && hasArcher && selectedUnits.length === 2) {
            nextPhase('Fase 2 Berhasil! Hujan panah mematikan.');
        } else {
            gameOver('Strategi Fase 2 Salah! Pertahanan jebol.');
        }
    } else if (phase === 3) {
        if (hasWarrior && hasArcher && selectedUnits.length === 2) {
            win();
        } else {
            gameOver('Strategi Fase Akhir Gagal! Musuh menembus tembok.');
        }
    }
});

function gameOver(msg) {
    isGameOver = true;
    document.body.classList.add('shake');
    setTimeout(() => document.body.classList.remove('shake'), 500);

    showOverlay('MISI GAGAL', msg, '😵', 'COBA LAGI');
}

function nextPhase(msg) {
    updateMessage(msg);
    selectedUnits = [];
    unitBtns.forEach(b => b.classList.remove('selected'));
    updateDeployment();

    setTimeout(() => {
        phase++;
        phaseDisplay.textContent = `${phase} / 3`;
        updateMessage(`Siapkan pertahanan Fase ${phase}!`);
    }, 2000);
}

function win() {
    showOverlay('VICTORY!', 'Benteng bertahan. Komandan menang karena strategi, bukan kekuatan semata.', '🏆', 'MAIN LAGI');
}

function showOverlay(title, msg, icon, btnText) {
    overlayTitle.textContent = title;
    overlayMsg.textContent = msg;
    overlayIcon.textContent = icon;
    overlayBtn.textContent = btnText;
    overlay.classList.remove('hidden');
}

function reset() {
    phase = 1;
    selectedUnits = [];
    isGameOver = false;
    phaseDisplay.textContent = `1 / 3`;
    updateMessage('Komandan, siapkan pertahanan Fase 1!');
    unitBtns.forEach(b => b.classList.remove('selected'));
    updateDeployment();
    overlay.classList.add('hidden');
}

resetBtn.addEventListener('click', reset);
overlayBtn.addEventListener('click', reset);
