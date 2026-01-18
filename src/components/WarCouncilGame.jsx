import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const WarCouncilGame = ({ onBack, onWin }) => {
    const [showStory, setShowStory] = useState(true);
    const [phase, setPhase] = useState(1);
    const [selectedCards, setSelectedCards] = useState([]);
    const [gameState, setGameState] = useState('playing'); // playing, won, lost
    const [message, setMessage] = useState('Dewan Perang: Tentukan prioritas Fase 1');
    const [shake, setShake] = useState(false);

    const cards = [
        { id: 'strategy', label: 'STRATEGI', icon: '🧠', desc: 'Taktik & Arah' },
        { id: 'troops', label: 'PASUKAN', icon: '⚔️', desc: 'Garda Depan' },
        { id: 'defense', label: 'PERTAHANAN', icon: '🛡️', desc: 'Benteng Kota' },
        { id: 'logistics', label: 'LOGISTIK', icon: '📦', desc: 'Suplai & Senjata' }
    ];

    const handleCardToggle = (id) => {
        if (gameState !== 'playing') return;

        if (selectedCards.includes(id)) {
            setSelectedCards(selectedCards.filter(c => c !== id));
        } else {
            if (selectedCards.length >= 2) {
                setMessage('Hanya 2 elemen yang boleh aktif!');
                setShake(true);
                setTimeout(() => setShake(false), 300);
                return;
            }
            setSelectedCards([...selectedCards, id]);
        }
    };

    const handleDeploy = () => {
        if (selectedCards.length !== 2) {
            setMessage('Pilih tepat 2 elemen!');
            setShake(true);
            setTimeout(() => setShake(false), 300);
            return;
        }

        const hasStrategy = selectedCards.includes('strategy');
        const hasTroops = selectedCards.includes('troops');
        const hasDefense = selectedCards.includes('defense');
        const hasLogistics = selectedCards.includes('logistics');

        // General Rules Check
        // Rule 2: Pasukan butuh Logistik
        if (hasTroops && !hasLogistics && phase !== 3) {
            // Exception: Phase 3 might override this if specifically allowed, 
            // but strictly per prompt "Pasukan tidak boleh aktif tanpa Logistik".
            // However, Solution 3 is "Strategi + Pasukan". This implies Phase 3 creates an exception to Rule 2 OR Rule 3.
            // Let's look at Solution 3: Strategi + Pasukan. 
            // In Phase 3, if we pick S + T, then L is missing. 
            // So Phase 3 MUST be an exception to "Troops need Logistics".
            // Let's implement Phase 3 exception logic.
        }

        // Let's simplify by checking valid solutions per phase first, then generic failure messages.

        let success = false;
        let diffMsg = "";

        if (phase === 1) {
            // Target: Strategy + Defense
            if (hasStrategy && hasDefense) {
                success = true;
                diffMsg = "Fase 1 Aman! Strategi memperkuat pertahanan kota.";
            } else {
                // Specific Hints for Phase 1 failures
                if (hasTroops) diffMsg = "Terlalu dini mengerahkan pasukan!";
                else if (hasLogistics) diffMsg = "Logistik belum dibutuhkan saat bertahan.";
                else diffMsg = "Kombinasi gagal menahan serangan awal.";
            }
        }
        else if (phase === 2) {
            // Target: Logistics + Troops
            if (hasLogistics && hasTroops) {
                success = true;
                diffMsg = "Fase 2 Sukses! Pasukan maju dengan suplai penuh.";
            } else {
                if (hasTroops && !hasLogistics) diffMsg = "Pasukan kelaparan tanpa logistik!";
                else if (hasStrategy) diffMsg = "Strategi saja tidak cukup untuk memukul mundur musuh.";
                else diffMsg = "Pertahanan kita butuh serangan balik sekarang!";
            }
        }
        else if (phase === 3) {
            // Target: Strategy + Troops
            if (hasStrategy && hasTroops) {
                success = true;
                diffMsg = "KEMENANGAN MUTLAK! Serangan terarah menghancurkan musuh.";
            } else {
                if (hasTroops && !hasLogistics && !hasStrategy) diffMsg = "Pasukan tanpa arah dan logistik hancur sia-sia.";
                else if (hasDefense) diffMsg = "Tidak ada gunanya bertahan lagi, serang!";
                else diffMsg = "Keputusan ragu-ragu menghancurkan kita.";
            }
        }

        // Apply Result
        if (success) {
            if (phase === 3) {
                setGameState('won');
                setMessage(diffMsg);
            } else {
                setMessage(diffMsg);
                setSelectedCards([]);
                setTimeout(() => {
                    setPhase(p => p + 1);
                    setMessage(`Dewan Perang: Tentukan prioritas Fase ${phase + 1}`);
                }, 1500);
            }
        } else {
            // Check specific Fail Conditions for flavor text if not caught above
            if (hasTroops && !hasLogistics && phase !== 3) setMessage("GAME OVER: Pasukan mati kelaparan tanpa Logistik.");
            else if (hasDefense && !hasStrategy) setMessage("GAME OVER: Pertahanan Kota jebol tanpa Strategi.");
            else if (hasStrategy && hasTroops && phase !== 3) setMessage("GAME OVER: Pasukan bergerak kacau tanpa Logistik.");
            else setMessage(diffMsg || "Kombinasi fatal! Kerajaan runtuh.");

            setGameState('lost');
            setShake(true);
            setTimeout(() => setShake(false), 500);
        }
    };

    const handleReset = () => {
        setPhase(1);
        setSelectedCards([]);
        setGameState('playing');
        setMessage('Dewan Perang: Tentukan prioritas Fase 1');
    };

    return (
        <div className={`fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center p-6 md:p-12 overflow-hidden font-body text-white ${shake ? 'animate-shake' : ''}`}>

            <AnimatePresence mode="wait">
                {showStory ? (
                    <motion.div
                        key="story"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 1.5 }}
                        className="relative z-[150] w-full max-w-4xl min-h-screen flex flex-col items-center justify-center p-8 text-center"
                    >
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                            className="text-orange-500 text-[10px] tracking-[0.8em] font-black uppercase mb-4"
                        >
                            Laporan Intelijen: Tengah Malam
                        </motion.div>

                        <motion.h2
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1.5, duration: 1.2 }}
                            className="text-4xl md:text-6xl font-cinematic text-white mb-10 tracking-[0.2em]"
                        >
                            DEWAN <span className="text-orange-600">PERANG</span>
                        </motion.h2>

                        <div className="space-y-8 text-zinc-400 font-medium leading-[1.8] max-w-2xl mb-16 text-sm md:text-base">
                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 2.5, duration: 1 }}
                            >
                                Komandan, musuh telah mengepung kota dari segala arah.
                                Ini adalah pertahanan terakhir sebelum fajar menyingsing.
                            </motion.p>

                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 4, duration: 1 }}
                                className="bg-white/5 p-6 rounded-2xl border-l-2 border-orange-500 text-left"
                            >
                                <p className="text-orange-500 text-xs font-black uppercase mb-2">Protokol Darurat:</p>
                                <ul className="space-y-2 text-xs md:text-sm text-zinc-300">
                                    <li>• Pasukan <span className="text-white">tidak boleh bergerak</span> tanpa Logistik.</li>
                                    <li>• Pertahanan Kota <span className="text-white">wajib didukung</span> Strategi.</li>
                                    <li>• Jangan biarkan Pasukan bergerak sendirian tanpa arah.</li>
                                </ul>
                            </motion.div>

                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 5.5, duration: 1 }}
                                className="text-white italic"
                            >
                                "Nasib ribuan nyawa bergantung pada keputusanmu di meja ini."
                            </motion.p>
                        </div>

                        <motion.button
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 7, duration: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowStory(false)}
                            className="px-16 py-6 bg-orange-600 rounded-full text-xl md:text-2xl font-cinematic text-white tracking-[0.4em] shadow-[0_0_50px_rgba(234,88,12,0.3)] transition-all duration-500"
                        >
                            MULAI RAPAT
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="game"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="relative z-10 w-full h-full flex flex-col items-center justify-center py-10"
                    >
                        {/* Background Atmosphere */}
                        <div className="absolute inset-0 z-0 opacity-20 pointer-events-none">
                            <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1533052472778-9556ae881514?q=80&w=2000')] bg-cover bg-center grayscale blur-sm"></div>
                            <div className="absolute inset-0 bg-gradient-to-b from-zinc-950/80 via-zinc-950/50 to-zinc-950"></div>
                        </div>

                        {/* Header */}
                        <div className="relative z-10 flex flex-col items-center mb-10">
                            <div className="text-orange-600 text-[10px] uppercase tracking-[0.5em] font-black mb-2">Misi IV</div>
                            <h1 className="text-4xl md:text-6xl font-cinematic text-white tracking-widest text-center shadow-black drop-shadow-2xl">
                                DEWAN <span className="text-orange-600">PERANG</span>
                            </h1>
                        </div>

                        {/* HUD */}
                        <div className="relative z-10 w-full max-w-3xl flex justify-between items-end mb-8 px-4">
                            <div className="flex flex-col">
                                <span className="text-zinc-500 text-xs uppercase tracking-widest font-black">Gelombang</span>
                                <span className="text-3xl font-cinematic text-orange-500">{phase} <span className="text-zinc-700 text-lg">/ 3</span></span>
                            </div>
                            <div className={`text-sm md:text-base font-bold bg-zinc-900/80 border border-white/10 px-6 py-3 rounded-xl uppercase tracking-wider transition-colors duration-300 ${gameState === 'lost' ? 'text-red-500 border-red-500/50' : 'text-zinc-300'}`}>
                                {message}
                            </div>
                        </div>

                        {/* Card Grid */}
                        <div className="relative z-10 grid grid-cols-2 md:grid-cols-4 gap-4 md:gap-8 w-full max-w-5xl mb-12">
                            {cards.map((card) => {
                                const isSelected = selectedCards.includes(card.id);
                                return (
                                    <motion.button
                                        key={card.id}
                                        whileHover={{ y: -5, scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleCardToggle(card.id)}
                                        className={`relative flex flex-col items-center justify-center p-6 md:p-8 rounded-2xl border-2 transition-all duration-300 h-48 md:h-64 group ${isSelected
                                            ? 'bg-orange-950/40 border-orange-500 shadow-[0_0_30px_rgba(234,88,12,0.2)]'
                                            : 'bg-zinc-900/60 border-white/5 hover:border-white/20 hover:bg-zinc-800/60'
                                            }`}
                                    >
                                        <span className={`text-5xl md:text-7xl mb-6 transition-transform duration-300 ${isSelected ? 'scale-110 drop-shadow-[0_0_15px_rgba(234,88,12,0.8)]' : 'grayscale group-hover:grayscale-0'}`}>
                                            {card.icon}
                                        </span>
                                        <span className={`text-xs md:text-sm font-black uppercase tracking-[0.2em] mb-2 ${isSelected ? 'text-white' : 'text-zinc-500'}`}>
                                            {card.label}
                                        </span>
                                        <span className="text-[9px] md:text-[10px] text-zinc-600 uppercase tracking-wider font-bold text-center">
                                            {card.desc}
                                        </span>

                                        {isSelected && (
                                            <div className="absolute top-3 right-3 w-2 h-2 bg-orange-500 rounded-full shadow-[0_0_10px_#ea580c]"></div>
                                        )}
                                    </motion.button>
                                )
                            })}
                        </div>

                        {/* Action Bar */}
                        <div className="relative z-10 h-24 flex items-center justify-center w-full">
                            <AnimatePresence mode="wait">
                                {gameState === 'playing' && (
                                    <motion.button
                                        key="deploy"
                                        initial={{ opacity: 0, y: 20 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -20 }}
                                        onClick={handleDeploy}
                                        className={`px-16 py-5 rounded-full text-xl font-cinematic uppercase tracking-[0.3em] shadow-2xl transition-all ${selectedCards.length === 2
                                            ? 'bg-green-700 text-white hover:bg-green-600 shadow-[0_0_30px_rgba(21,128,61,0.4)]'
                                            : 'bg-zinc-800 text-zinc-500 cursor-not-allowed'
                                            }`}
                                        disabled={selectedCards.length !== 2}
                                    >
                                        EKSEKUSI
                                    </motion.button>
                                )}

                                {gameState === 'lost' && (
                                    <motion.button
                                        key="retry"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        onClick={handleReset}
                                        className="px-12 py-5 bg-red-600 text-white font-black uppercase tracking-[0.2em] rounded-full hover:bg-red-500 shadow-[0_0_30px_rgba(220,38,38,0.4)]"
                                    >
                                        ULANGI SKENARIO
                                    </motion.button>
                                )}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Victory Overlay */}
            <AnimatePresence>
                {gameState === 'won' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="fixed inset-0 z-[200] bg-orange-600/95 flex flex-col items-center justify-center p-8 text-center"
                    >
                        <div className="text-8xl mb-6">🌅</div>
                        <h2 className="text-6xl md:text-8xl font-cinematic text-black mb-6">FAJAR TIBA</h2>
                        <p className="text-black/80 font-black uppercase tracking-[0.3em] max-w-2xl mb-12 text-sm md:text-base leading-relaxed">
                            "Kerajaan bertahan bukan karena kekuatan terbesar,
                            tetapi karena keputusan yang tepat di saat genting."
                        </p>
                        <div className="flex gap-4">
                            <button onClick={onWin} className="px-10 py-4 bg-black text-white font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform">SELESAI</button>
                            <button onClick={onBack} className="px-10 py-4 bg-white/20 text-black font-black uppercase tracking-widest rounded-full hover:bg-white/30 transition-colors">MENU</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx>{`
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

export default WarCouncilGame;
