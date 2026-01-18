import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const FortGame = ({ onBack, onWin }) => {
    const [showStory, setShowStory] = useState(true);
    const [phase, setPhase] = useState(1); // 1, 2, 3
    const [selectedUnits, setSelectedUnits] = useState([]); // ['warrior', 'archer', 'shield']
    const [gameState, setGameState] = useState('playing'); // 'playing', 'lost', 'won'
    const [message, setMessage] = useState('Komandan, siapkan pertahanan Fase 1!');
    const [shake, setShake] = useState(false);

    const units = [
        { id: 'warrior', name: 'Prajurit', icon: '⚔️', desc: 'Serangan Jarak Dekat' },
        { id: 'archer', name: 'Pemanah', icon: '🏹', desc: 'Serangan Jarak Jauh' },
        { id: 'shield', name: 'Perisai', icon: '🛡️', desc: 'Pertahanan Mutlak' }
    ];

    const handleUnitToggle = (id) => {
        if (gameState !== 'playing') return;

        if (selectedUnits.includes(id)) {
            setSelectedUnits(selectedUnits.filter(u => u !== id));
        } else {
            if (selectedUnits.length >= 2) {
                setMessage('Hanya 2 unit yang boleh aktif secara bersamaan!');
                return;
            }
            setSelectedUnits([...selectedUnits, id]);
        }
    };

    const handleDeploy = () => {
        if (selectedUnits.length === 0) {
            setMessage('Pilih setidaknya satu unit!');
            return;
        }

        const hasWarrior = selectedUnits.includes('warrior');
        const hasArcher = selectedUnits.includes('archer');
        const hasShield = selectedUnits.includes('shield');

        // Check Rules first
        // Rule: Warrior needs Shield (Except in Phase 3 for final assault)
        if (hasWarrior && !hasShield && phase < 3) {
            triggerGameOver('Serangan mendadak! Prajurit gugur karena tidak ada perlindungan perisai.');
            return;
        }

        // Rule: Internal Conflict between Archer and Warrior in early phases
        if (hasArcher && hasWarrior && phase < 3) {
            triggerGameOver('Konflik internal! Pemanah dan Prajurit berselisih tanpa penengah.');
            return;
        }

        // Check Phase Solutions
        if (phase === 1) {
            if (hasShield && hasWarrior && selectedUnits.length === 2) {
                nextPhase('Fase 1 Berhasil! Musuh gelombang pertama terpukul mundur.');
            } else {
                triggerGameOver('Strategi Fase 1 Salah! Benteng terancam runtuh besok.');
            }
        } else if (phase === 2) {
            if (hasShield && hasArcher && selectedUnits.length === 2) {
                nextPhase('Fase 2 Berhasil! Hujan panah menghancurkan formasi musuh.');
            } else {
                if (hasWarrior) {
                    triggerGameOver('Salah! Prajurit tidak berguna melawan serangan jarak jauh musuh.');
                } else {
                    triggerGameOver('Strategi Fase 2 Salah! Kita butuh serangan jarak jauh & perlindungan.');
                }
            }
        } else if (phase === 3) {
            if (hasWarrior && hasArcher && selectedUnits.length === 2) {
                setGameState('won');
                setMessage('Benteng bertahan! Strategi Komandan berhasil menghalau semua serangan.');
            } else {
                triggerGameOver('Strategi Fase Akhir Gagal! Serangan balik harus total (Prajurit + Pemanah).');
            }
        }
    };

    const triggerGameOver = (msg) => {
        setGameState('lost');
        setMessage(msg);
        setShake(true);
        setTimeout(() => setShake(false), 500);
    };

    const nextPhase = (msg) => {
        setMessage(msg);
        setSelectedUnits([]);
        setTimeout(() => {
            setPhase(prev => {
                const next = prev + 1;
                setMessage(`Siapkan pertahanan Fase ${next}!`);
                return next;
            });
        }, 2000);
    };

    const resetGame = () => {
        setPhase(1);
        setSelectedUnits([]);
        setGameState('playing');
        setMessage('Komandan, siapkan pertahanan Fase 1!');
    };

    return (
        <div className={`fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-start p-4 md:p-8 overflow-y-auto select-none font-body text-white ${shake ? 'animate-shake' : ''}`}>

            {/* Dynamic War Background */}
            <div className="fixed inset-0 z-0 pointer-events-none overflow-hidden">
                <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/dark-matter.png')] opacity-30"></div>
                <div className="absolute bottom-0 left-0 right-0 h-full bg-gradient-to-t from-orange-900/10 via-black to-black"></div>
                <div className="absolute top-[-20%] right-[-20%] w-[60%] h-[60%] bg-orange-600/5 blur-[150px] rounded-full"></div>
            </div>

            <AnimatePresence mode="wait">
                {showStory ? (
                    <motion.div
                        key="story"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0, scale: 1.05 }}
                        transition={{ duration: 1.5 }}
                        className="relative z-[150] w-full max-w-4xl min-h-screen flex flex-col items-center justify-center p-8 text-center py-20"
                    >
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.8, duration: 1 }}
                            className="text-orange-500 text-[10px] tracking-[0.8em] font-black uppercase mb-4"
                        >
                            Panduan Komandan Strategi
                        </motion.div>

                        <motion.h2
                            initial={{ y: 30, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 1.5, duration: 1.2 }}
                            className="text-5xl md:text-7xl font-cinematic text-white mb-10 tracking-[0.2em]"
                        >
                            MANUAL <span className="text-orange-600">PERTEMPURAN</span>
                        </motion.h2>

                        <div className="space-y-8 text-zinc-400 font-medium leading-[1.8] max-w-3xl mb-16 text-sm md:text-base">
                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 2.5, duration: 1 }}
                                className="bg-white/5 p-6 rounded-2xl border border-white/5"
                            >
                                <p className="text-orange-500 font-black uppercase tracking-widest mb-3 text-xs">Misi Utama</p>
                                <p>
                                    Komandan, Anda harus mempertahankan benteng melalui <span className="text-white">3 Gelombang Serangan</span>.
                                    Setiap gelombang membutuhkan kombinasi <span className="text-white">2 Unit</span> yang berbeda.
                                    Musuh akan menyesuaikan taktik mereka di setiap fase.
                                </p>
                            </motion.div>

                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 4.5, duration: 1 }}
                                className="grid grid-cols-1 md:grid-cols-3 gap-4"
                            >
                                <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                                    <p className="text-xl mb-2">⚔️</p>
                                    <p className="text-[10px] text-white font-black mb-1 uppercase">Prajurit</p>
                                    <p className="text-[11px] text-zinc-500">Kuat menyerang, namun butuh perlindungan Perisai.</p>
                                </div>
                                <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                                    <p className="text-xl mb-2">🏹</p>
                                    <p className="text-[10px] text-white font-black mb-1 uppercase">Pemanah</p>
                                    <p className="text-[11px] text-zinc-500">Menghalau formasi dari jauh, tidak bisa bersatu dengan Prajurit di awal.</p>
                                </div>
                                <div className="bg-zinc-900/50 p-4 rounded-xl border border-white/5">
                                    <p className="text-xl mb-2">🛡️</p>
                                    <p className="text-[10px] text-white font-black mb-1 uppercase">Perisai</p>
                                    <p className="text-[11px] text-zinc-500">Wajib untuk melindungi unit lain dari serangan mendadak.</p>
                                </div>
                            </motion.div>

                            <motion.div
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 7, duration: 1 }}
                                className="text-zinc-500 italic p-4 border-l-2 border-orange-600 bg-orange-600/5"
                            >
                                <p>
                                    "Jika Anda mengirim Prajurit tanpa Perisai, mereka akan gugur.
                                    Jika Anda menyatukan Pemanah dan Prajurit tanpa pengawasan yang tepat di awal,
                                    akan terjadi konflik internal."
                                </p>
                            </motion.div>

                            <motion.p
                                initial={{ y: 20, opacity: 0 }}
                                animate={{ opacity: 1, y: 0 }}
                                transition={{ delay: 9.5, duration: 1 }}
                                className="font-black text-white uppercase tracking-[0.2em]"
                            >
                                Perhatikan pesan di setiap fase. Tentukan pilihan Anda!
                            </motion.p>
                        </div>

                        <motion.button
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            transition={{ delay: 11, duration: 1 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowStory(false)}
                            className="px-16 py-6 bg-orange-600 rounded-full text-2xl font-cinematic text-white tracking-[0.4em] shadow-[0_0_50px_rgba(234,88,12,0.3)]"
                        >
                            SAYA MENGERTI
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="game"
                        initial={{ opacity: 0, scale: 0.95 }}
                        animate={{ opacity: 1, scale: 1 }}
                        className="relative z-10 w-full max-w-6xl flex flex-col h-full items-center"
                    >
                        {/* Header Section */}
                        <div className="flex flex-col items-center mb-10 pt-6">
                            <motion.div
                                initial={{ opacity: 0, y: -20 }}
                                animate={{ opacity: 1, y: 0 }}
                                className="flex items-center gap-4 mb-2"
                            >
                                <div className="h-px w-12 bg-orange-600/40"></div>
                                <span className="text-orange-500 text-[11px] tracking-[0.7em] uppercase font-black">Misi Strategi II</span>
                                <div className="h-px w-12 bg-orange-600/40"></div>
                            </motion.div>
                            <motion.h1
                                initial={{ scale: 0.95, opacity: 0 }}
                                animate={{ scale: 1, opacity: 1 }}
                                className="text-5xl md:text-7xl font-cinematic text-white tracking-[0.15em] text-center drop-shadow-[0_10px_30px_rgba(0,0,0,0.5)]"
                            >
                                BENTENG <span className="text-orange-600 text-glow">TERAKHIR</span>
                            </motion.h1>
                        </div>

                        {/* HUD / Strategy Bar */}
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-6 items-center mb-10 px-10 py-5 bg-zinc-900/40 backdrop-blur-xl rounded-2xl border border-white/5 shadow-[0_20px_50px_rgba(0,0,0,0.3)]">
                            <div className="flex items-center justify-center md:justify-start">
                                <div className="flex flex-col">
                                    <span className="text-[10px] text-zinc-500 uppercase tracking-widest font-black mb-1">Status Gelombang</span>
                                    <div className="flex items-baseline gap-2">
                                        <span className="text-3xl font-cinematic text-orange-500 leading-none">{phase}</span>
                                        <span className="text-zinc-700 text-xl font-cinematic">/ 3</span>
                                    </div>
                                </div>
                            </div>

                            <div className="flex justify-center">
                                <div className={`px-8 py-3 rounded-xl border border-white/5 bg-black/60 text-[11px] font-bold uppercase tracking-[0.15em] text-center min-w-[280px] transition-all duration-500 ${gameState === 'lost' ? 'text-red-500 border-red-500/20 shadow-[0_0_20px_rgba(239,68,68,0.1)]' : 'text-zinc-300'}`}>
                                    {message}
                                </div>
                            </div>

                            <div className="flex justify-center md:justify-end">
                                <button
                                    onClick={onBack}
                                    className="group flex items-center gap-3 text-zinc-500 hover:text-white transition-all uppercase text-[10px] font-black tracking-[0.2em]"
                                >
                                    <span className="h-px w-6 bg-zinc-800 group-hover:bg-white transition-all"></span>
                                    KEMBALI KE MENU
                                </button>
                            </div>
                        </div>

                        {/* Main Battlefield Canvas */}
                        <div className="relative flex-1 min-h-[450px] w-full flex flex-col items-center justify-center p-10 rounded-[3rem] bg-black/60 border border-white/5 shadow-2xl overflow-hidden mb-10">

                            {/* Dark Cinematic Environment */}
                            <div className="absolute inset-0 z-0 pointer-events-none">
                                {/* Fortress Texture at Bottom */}
                                <div className="absolute bottom-0 inset-x-0 h-40 bg-gradient-to-t from-zinc-950 via-zinc-900 to-transparent border-t border-zinc-800/50">
                                    <div className="absolute inset-0 opacity-5 flex">
                                        {[...Array(30)].map((_, i) => (
                                            <div key={i} className="flex-1 border-r border-black h-full"></div>
                                        ))}
                                    </div>
                                </div>
                                {/* Ambient Glows */}
                                <div className="absolute top-0 left-1/4 w-1/2 h-1/2 bg-orange-600/5 blur-[120px] rounded-full"></div>
                            </div>

                            {/* Deployment Zone */}
                            <div className="relative z-20 flex gap-12 items-end mb-20 min-h-[140px] pt-12">
                                <AnimatePresence mode="popLayout">
                                    {selectedUnits.length > 0 ? (
                                        selectedUnits.map((u) => {
                                            const unitData = units.find(item => item.id === u);
                                            return (
                                                <motion.div
                                                    key={u}
                                                    layoutId={`active-${u}`}
                                                    initial={{ y: 60, opacity: 0, scale: 0.5 }}
                                                    animate={{ y: 0, opacity: 1, scale: 1 }}
                                                    exit={{ y: 60, opacity: 0, scale: 0.5 }}
                                                    className="flex flex-col items-center"
                                                >
                                                    <div className="text-[70px] md:text-[80px] mb-4 filter drop-shadow-[0_15px_25px_rgba(0,0,0,0.6)]">
                                                        {unitData.icon}
                                                    </div>
                                                    <div className="px-5 py-1 bg-orange-600/20 rounded-full border border-orange-500/40 backdrop-blur-md">
                                                        <span className="text-[9px] font-black uppercase text-orange-500 tracking-[0.2em] italic">Aktif</span>
                                                    </div>
                                                </motion.div>
                                            );
                                        })
                                    ) : (
                                        <motion.div
                                            initial={{ opacity: 0 }}
                                            animate={{ opacity: 1 }}
                                            className="flex flex-col items-center justify-center space-y-6 opacity-30 px-24 py-12 border-2 border-dashed border-zinc-800/80 rounded-[4rem]"
                                        >
                                            <div className="text-6xl text-zinc-800">💂‍♂️</div>
                                            <span className="text-[11px] uppercase tracking-[0.5em] font-black text-center leading-relaxed text-zinc-600">
                                                KOMANDAN, <br /> TENTUKAN STRATEGI
                                            </span>
                                        </motion.div>
                                    )}
                                </AnimatePresence>
                            </div>

                            {/* Interaction Zone / Dock */}
                            <div className="relative z-30 grid grid-cols-3 gap-8 w-full max-w-3xl mt-auto">
                                {units.map((u) => (
                                    <motion.button
                                        key={u.id}
                                        layoutId={`btn-${u.id}`}
                                        whileHover={{ y: -8, scale: 1.02 }}
                                        whileTap={{ scale: 0.98 }}
                                        onClick={() => handleUnitToggle(u.id)}
                                        className={`group relative p-8 rounded-[2rem] border transition-all duration-500 flex flex-col items-center gap-3 overflow-hidden ${selectedUnits.includes(u.id)
                                            ? 'bg-orange-600 border-orange-400 shadow-[0_25px_50px_rgba(234,88,12,0.4)]'
                                            : 'bg-zinc-900/60 border-white/5 hover:border-orange-500/30'
                                            }`}
                                    >
                                        <span className={`text-6xl transition-transform duration-500 ${selectedUnits.includes(u.id) ? 'scale-110' : 'group-hover:scale-110'}`}>
                                            {u.icon}
                                        </span>
                                        <span className={`text-[12px] font-black uppercase tracking-[0.2em] transition-colors ${selectedUnits.includes(u.id) ? 'text-white' : 'text-zinc-500 group-hover:text-zinc-300'}`}>
                                            {u.name}
                                        </span>

                                        {selectedUnits.includes(u.id) ? (
                                            <motion.div
                                                layoutId={`indicator-${u.id}`}
                                                className="absolute top-4 right-4 w-3 h-3 bg-white rounded-full shadow-[0_0_15px_white]"
                                                animate={{ opacity: [1, 0.5, 1] }}
                                                transition={{ repeat: Infinity, duration: 2 }}
                                            />
                                        ) : (
                                            <div className="mt-2 text-[9px] font-black text-orange-500 opacity-0 group-hover:opacity-100 transition-opacity tracking-widest uppercase italic">Pilih Unit</div>
                                        )}
                                    </motion.button>
                                ))}
                            </div>
                        </div>

                        {/* Final Action Bar */}
                        <div className="flex flex-col items-center justify-center min-h-[160px] pb-10 w-full mt-auto relative z-[60]">
                            <AnimatePresence mode="wait">
                                {gameState === 'playing' ? (
                                    <motion.button
                                        key="deploy"
                                        initial={{ opacity: 0, y: 30 }}
                                        animate={{ opacity: 1, y: 0 }}
                                        exit={{ opacity: 0, y: -30 }}
                                        whileHover={{ scale: 1.05, boxShadow: "0 0 40px rgba(234, 88, 12, 0.4)" }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={handleDeploy}
                                        className="group relative overflow-hidden px-24 py-6 bg-orange-600 rounded-full text-3xl font-cinematic uppercase tracking-[0.4em] shadow-[0_20px_60px_rgba(234,88,12,0.3)] transition-all duration-300"
                                    >
                                        <span className="relative z-10 text-white">KIRIM PASUKAN</span>
                                        <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-1000"></div>
                                    </motion.button>
                                ) : gameState === 'lost' ? (
                                    <motion.button
                                        key="retry"
                                        initial={{ opacity: 0, scale: 0.9 }}
                                        animate={{ opacity: 1, scale: 1 }}
                                        whileHover={{ scale: 1.05 }}
                                        whileTap={{ scale: 0.95 }}
                                        onClick={resetGame}
                                        className="group px-16 py-6 bg-zinc-900 border border-red-500/40 rounded-full text-base font-black uppercase tracking-[0.3em] flex items-center gap-4 hover:bg-zinc-800 transition-all shadow-xl"
                                    >
                                        <span className="group-hover:rotate-[-180deg] transition-transform duration-500">🔄</span>
                                        <span className="text-red-500">ULANGI STRATEGI</span>
                                    </motion.button>
                                ) : null}
                            </AnimatePresence>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Victory Transition Overlay */}
            <AnimatePresence>
                {gameState === 'won' && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-orange-600 flex flex-col items-center justify-center p-8 text-center"
                    >
                        <motion.div
                            animate={{ y: [0, -20, 0] }}
                            transition={{ repeat: Infinity, duration: 3 }}
                            className="text-[120px] md:text-[200px] mb-8 drop-shadow-[0_20px_50px_rgba(0,0,0,0.5)]"
                        >
                            👑
                        </motion.div>
                        <h2 className="text-6xl md:text-9xl font-cinematic text-black mb-4 leading-none">VICTORY</h2>
                        <p className="text-black font-black uppercase tracking-[0.5em] max-w-2xl mb-12 text-[10px] md:text-sm opacity-60">
                            Benteng bertahan. Komandan menang karena strategi, bukan kekuatan semata.
                        </p>
                        <div className="flex flex-col md:flex-row gap-4 md:gap-6">
                            <button onClick={onWin} className="px-10 py-4 md:px-12 md:py-5 bg-black text-white font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-2xl text-xs md:text-base">MISI TERAKHIR ➔</button>
                            <button onClick={resetGame} className="px-10 py-4 md:px-12 md:py-5 bg-black/40 text-white font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-2xl text-xs md:text-base border border-white/20">ULANGI</button>
                            <button onClick={onBack} className="px-10 py-4 md:px-12 md:py-5 bg-white text-black font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-2xl text-xs md:text-base">MENU</button>
                        </div>
                    </motion.div>
                )}
            </AnimatePresence>

            <style jsx>{`
        @keyframes shake {
            0%, 100% { transform: translateX(0); }
            25% { transform: translateX(-10px); }
            75% { transform: translateX(10px); }
        }
        .animate-shake {
            animation: shake 0.5s cubic-bezier(.36,.07,.19,.97) both;
        }
        .text-glow {
            text-shadow: 0 0 20px rgba(234, 88, 12, 0.5);
        }
    `}</style>
        </div>
    );
};

export default FortGame;
