import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const ExecutiveGame = ({ onBack, onWin }) => {
    const [showStory, setShowStory] = useState(true);
    const [phase, setPhase] = useState(1);
    const [selectedCards, setSelectedCards] = useState([]);
    const [gameState, setGameState] = useState('playing');
    const [message, setMessage] = useState('Istana Negara: Menunggu Arahan Fase 1');
    const [shake, setShake] = useState(false);

    const cards = [
        { id: 'president', label: 'PRESIDEN', icon: '👑', desc: 'Kepala Negara & Pemerintahan' },
        { id: 'minister', label: 'MENTERI', icon: '📜', desc: 'Pelaksana Kebijakan Teknis' },
        { id: 'vp', label: 'WAKIL PRESIDEN', icon: '⚖️', desc: 'Penyeimbang & Pengganti' },
        { id: 'oversight', label: 'PENGAWAS', icon: '🏛️', desc: 'Lembaga Kontrol Konstitusi' }
    ];

    const phases = {
        1: { title: "Fase 1: Penerapan Kebijakan", hint: "Siapa yang berwenang menetapkan dan menjalankan kebijakan teknis?" },
        2: { title: "Fase 2: Audit Konstitusi", hint: "Presiden harus menghindar dari konflik kepentingan. Siapa yang mengawasi jalannya pemerintahan?" },
        3: { title: "Fase 3: Stabilitas Nasional", hint: "Negara butuh simbol persatuan mutlak untuk meredam kekacauan." }
    };

    const handleCardToggle = (id) => {
        if (gameState !== 'playing') return;

        if (selectedCards.includes(id)) {
            setSelectedCards(selectedCards.filter(c => c !== id));
        } else {
            if (selectedCards.length >= 2) {
                setMessage('Hanya 2 pejabat yang boleh aktif!');
                setShake(true);
                setTimeout(() => setShake(false), 300);
                return;
            }
            setSelectedCards([...selectedCards, id]);
        }
    };

    const handleExecute = () => {
        if (selectedCards.length !== 2) {
            setMessage('Pilih tepat 2 pejabat!');
            setShake(true);
            setTimeout(() => setShake(false), 300);
            return;
        }

        const hasPres = selectedCards.includes('president');
        const hasMin = selectedCards.includes('minister');
        const hasVP = selectedCards.includes('vp');
        const hasOver = selectedCards.includes('oversight');

        // Rules Engine
        // 1. Menteri tidak boleh aktif bersamaan dengan Lembaga Pengawas
        if (hasMin && hasOver) {
            triggerError("Konflik Kepentingan! Menteri tidak bisa diawasi langsung saat bekerja.");
            return;
        }

        // 2. Lembaga Pengawas hanya boleh aktif jika Presiden tidak sedang mengambil keputusan langsung
        if (hasPres && hasOver) {
            triggerError("Pelanggaran Protokol! Pengawas tidak bisa mengintervensi Presiden langsung.");
            return;
        }

        // 3. Presiden tidak boleh menjalankan kebijakan tanpa Menteri (Phase 1 Context imply Policy)
        // Implemented flexibly per phase logic below

        let success = false;
        let successMsg = "";

        // Phase Logic
        if (phase === 1) {
            // Goal: Policy Execution. P + M
            if (hasPres && hasMin) {
                success = true;
                successMsg = "Kebijakan Sah! Presiden menetapkan, Menteri melaksanakan.";
            } else {
                if (hasPres && !hasMin) triggerError("Presiden butuh Menteri untuk teknis kebijakan.");
                else if (!hasPres && hasMin) triggerError("Menteri tidak punya wewenang menetapkan kebijakan.");
                else triggerError("Kombinasi tidak valid untuk eksekusi kebijakan.");
            }
        }
        else if (phase === 2) {
            // Goal: Checks and Balances. P recused. M conflicting with O. 
            // Valid pairs left: VP + O.
            if (hasVP && hasOver) {
                success = true;
                successMsg = "Audit Berjalan! Wapres memimpin saat Presiden absen, diawasi Lembaga.";
            } else {
                if (hasPres) triggerError("Presiden harus absen saat audit independen.");
                else if (hasMin) triggerError("Menteri tidak boleh terlibat dalam tim audit (Konflik).");
                else triggerError("Gagal membentuk tim audit yang sah.");
            }
        }
        else if (phase === 3) {
            // Goal: Stability. P + VP.
            if (hasPres && hasVP) {
                success = true;
                successMsg = "Stabilitas Terjaga! Dwi-Tunggal memimpin negara melewati krisis.";
            } else {
                if (!hasPres) triggerError("Stabilitas butuh Kepala Negara.");
                else if (!hasVP) triggerError("Presiden butuh dukungan wakil untuk persatuan penuh.");
                else triggerError("Gagal menyatukan simbol negara.");
            }
        }

        if (success) {
            if (phase === 3) {
                setGameState('won');
                setMessage("Negara Selamat! Konstitusi ditegakkan.");
            } else {
                setMessage(successMsg);
                setSelectedCards([]);
                setTimeout(() => {
                    setPhase(p => p + 1);
                    setMessage(`Istana Negara: Menunggu Arahan Fase ${phase + 1}`);
                }, 2000);
            }
        }
    };

    const triggerError = (msg) => {
        setGameState('lost');
        setMessage(msg);
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const handleReset = () => {
        setPhase(1);
        setSelectedCards([]);
        setGameState('playing');
        setMessage('Istana Negara: Menunggu Arahan Fase 1');
    };

    return (
        <div className={`fixed inset-0 z-[100] bg-slate-950 flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden font-body text-white ${shake ? 'animate-shake' : ''}`}>

            {/* Elegant Background */}
            <div className="absolute inset-0 z-0 opacity-10 pointer-events-none">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1541872703-74c5963631df?q=80&w=2000')] bg-cover bg-center grayscale"></div>
            </div>

            <AnimatePresence mode="wait">
                {showStory ? (
                    <motion.div
                        key="story"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, y: -20 }}
                        className="relative z-10 max-w-4xl text-center p-8"
                    >
                        <h1 className="text-4xl md:text-6xl font-cinematic text-yellow-500 mb-8 tracking-widest drop-shadow-2xl">
                            LEMBAGA <span className="text-white">EKSEKUTIF</span>
                        </h1>

                        <div className="bg-slate-900/80 p-8 rounded-2xl border border-yellow-500/20 backdrop-blur-sm mb-10 text-left">
                            <p className="text-slate-300 mb-6 leading-relaxed">
                                <strong className="text-yellow-500">Latar Belakang:</strong><br />
                                Negara dalam kondisi krisis konstitusi. Stabilitas pemerintahan kini bergantung pada keputusan Anda sebagai Arsitek Pemerintahan.
                            </p>
                            <p className="text-slate-300 mb-6 leading-relaxed">
                                <strong className="text-yellow-500">Misi Anda:</strong><br />
                                Mengaktifkan pejabat eksekutif yang tepat untuk menyelesaikan masalah tanpa melanggar prinsip <em>Checks and Balances</em>.
                            </p>
                            <ul className="grid grid-cols-1 md:grid-cols-2 gap-4 text-xs md:text-sm text-slate-400">
                                <li className="flex items-center gap-2"><span className="text-xl">⚠️</span> Hanya 2 pejabat aktif per sesi.</li>
                                <li className="flex items-center gap-2"><span className="text-xl">📜</span> Presiden wajib didampingi Menteri untuk kebijakan.</li>
                                <li className="flex items-center gap-2"><span className="text-xl">🏛️</span> Pengawas tidak boleh aktif saat Presiden bekerja.</li>
                                <li className="flex items-center gap-2"><span className="text-xl">🚫</span> Menteri & Pengawas dilarang aktif bersamaan.</li>
                            </ul>
                        </div>

                        <button
                            onClick={() => setShowStory(false)}
                            className="px-10 py-4 bg-yellow-600 hover:bg-yellow-500 text-black font-black uppercase tracking-widest rounded-full transition-all shadow-lg"
                        >
                            AMBIL ALIH KEKUASAAN
                        </button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="game"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="relative z-10 w-full max-w-6xl flex flex-col items-center"
                    >
                        {/* Header */}
                        <div className="text-center mb-10">
                            <h2 className="text-2xl font-cinematic text-slate-400 tracking-[0.3em] uppercase mb-2">Sidang Kabinet Darurat</h2>
                            <h1 className="text-4xl md:text-5xl font-cinematic text-yellow-500 tracking-widest">{phases[phase].title}</h1>
                            <p className="text-slate-500 mt-4 max-w-2xl mx-auto italic">"{phases[phase].hint}"</p>
                        </div>

                        {/* Status Bar */}
                        <div className={`mb-10 px-8 py-3 rounded-full border ${gameState === 'lost' ? 'bg-red-950/50 border-red-500 text-red-400' : 'bg-slate-900/50 border-slate-700 text-slate-300'} backdrop-blur-sm transition-colors duration-300 font-bold tracking-wide uppercase text-sm`}>
                            {message}
                        </div>

                        {/* Cards */}
                        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 w-full mb-12">
                            {cards.map((card) => {
                                const isSelected = selectedCards.includes(card.id);
                                return (
                                    <motion.button
                                        key={card.id}
                                        whileHover={{ y: -10 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={() => handleCardToggle(card.id)}
                                        className={`relative p-8 rounded-xl border transition-all duration-300 flex flex-col items-center gap-4 group ${isSelected
                                                ? 'bg-yellow-950/40 border-yellow-500 shadow-[0_0_20px_rgba(234,179,8,0.2)]'
                                                : 'bg-slate-900/60 border-slate-700 hover:border-yellow-500/50'
                                            }`}
                                    >
                                        <div className="text-6xl mb-2 filter drop-shadow-lg group-hover:scale-110 transition-transform">{card.icon}</div>
                                        <div className={`text-sm font-black uppercase tracking-wider ${isSelected ? 'text-yellow-500' : 'text-slate-400'}`}>{card.label}</div>
                                        <div className="text-[10px] text-slate-600 uppercase font-bold">{card.desc}</div>

                                        {isSelected && <div className="absolute top-3 right-3 w-3 h-3 bg-yellow-500 rounded-full shadow-lg"></div>}
                                    </motion.button>
                                );
                            })}
                        </div>

                        {/* Action Area */}
                        <div className="flex justify-center h-20">
                            <AnimatePresence mode="wait">
                                {gameState === 'playing' ? (
                                    <motion.button
                                        key="exec"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        onClick={handleExecute}
                                        disabled={selectedCards.length !== 2}
                                        className={`px-12 py-4 rounded-full font-cinematic uppercase tracking-widest text-lg transition-all shadow-xl ${selectedCards.length === 2
                                                ? 'bg-emerald-700 hover:bg-emerald-600 text-white cursor-pointer'
                                                : 'bg-slate-800 text-slate-600 cursor-not-allowed'
                                            }`}
                                    >
                                        SAHKAN KEPUTUSAN
                                    </motion.button>
                                ) : gameState === 'lost' ? (
                                    <motion.button
                                        key="retry"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        onClick={handleReset}
                                        className="px-10 py-4 bg-red-600 hover:bg-red-500 text-white font-bold uppercase tracking-widest rounded-full shadow-lg"
                                    >
                                        EVALUASI ULANG
                                    </motion.button>
                                ) : null}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Victory Screen */}
            <AnimatePresence>
                {gameState === 'won' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-[200] bg-yellow-600/95 flex flex-col items-center justify-center p-8 text-center"
                    >
                        <h1 className="text-6xl md:text-8xl font-cinematic text-black mb-6 drop-shadow-md">KEDAULATAN PULIH</h1>
                        <p className="text-black/80 font-bold uppercase tracking-widest max-w-2xl mb-12 text-lg">
                            "Negara selamat bukan karena kekuasaan mutlak, tetapi karena pengelolaan Lembaga Eksekutif yang sesuai aturan dan konstitusi."
                        </p>
                        <button onClick={onWin} className="px-12 py-5 bg-black text-yellow-500 font-black uppercase tracking-[0.3em] rounded-full hover:scale-105 transition-transform shadow-2xl">
                            SELESAI
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx>{`
                @font-face {
                     font-family: 'Cinematic';
                     src: url('https://fonts.googleapis.com/css2?family=Cinzel+Decorative:wght@700;900&display=swap');
                }
                .font-cinematic {
                     font-family: 'Cinzel Decorative', serif;
                }
                @keyframes shake {
                    0%, 100% { transform: translate(0, 0); }
                    10%, 30%, 50%, 70%, 90% { transform: translate(-5px, 0); }
                    20%, 40%, 60%, 80% { transform: translate(5px, 0); }
                }
                .animate-shake {
                    animation: shake 0.4s cubic-bezier(.36,.07,.19,.97) both;
                }
            `}</style>
        </div>
    );
};

export default ExecutiveGame;
