import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const BridgeGame = ({ onBack, onWin }) => {
    const [farmerSide, setFarmerSide] = useState('left'); // 'left' or 'right'
    const [items, setItems] = useState({
        tiger: 'left',
        chicken: 'left',
        corn: 'left',
    });
    const [selectedItem, setSelectedItem] = useState(null); // Item currently with farmer
    const [gameState, setGameState] = useState('playing'); // 'playing', 'won', 'lost'
    const [message, setMessage] = useState('Bantu petani menyeberangkan semua objek!');
    const [steps, setSteps] = useState(0);

    const checkGameState = (newItems, newFarmerSide) => {
        // Check losing conditions
        const leftItems = Object.entries(newItems).filter(([_, side]) => side === 'left').map(([id]) => id);
        const rightItems = Object.entries(newItems).filter(([_, side]) => side === 'right').map(([id]) => id);

        const checkSide = (sideItems, sideName) => {
            if (newFarmerSide !== sideName) {
                if (sideItems.includes('tiger') && sideItems.includes('chicken')) {
                    setGameState('lost');
                    setMessage('Game Over! Harimau memakan ayam!');
                    return true;
                }
                if (sideItems.includes('chicken') && sideItems.includes('corn')) {
                    setGameState('lost');
                    setMessage('Game Over! Ayam mematuk jagung!');
                    return true;
                }
            }
            return false;
        };

        if (checkSide(leftItems, 'left')) return;
        if (checkSide(rightItems, 'right')) return;

        // Check winning conditions
        if (rightItems.length === 3 && newFarmerSide === 'right') {
            setGameState('won');
            setMessage('Victory! Semua berhasil menyeberang!');
        }
    };

    const handleItemClick = (id) => {
        if (gameState !== 'playing') return;
        if (items[id] !== farmerSide) return;

        if (selectedItem === id) {
            setSelectedItem(null);
        } else {
            setSelectedItem(id);
        }
    };

    const handleCross = () => {
        if (gameState !== 'playing') return;

        const newFarmerSide = farmerSide === 'left' ? 'right' : 'left';
        const newItems = { ...items };

        if (selectedItem) {
            newItems[selectedItem] = newFarmerSide;
        }

        setFarmerSide(newFarmerSide);
        setItems(newItems);
        setSelectedItem(null);
        setSteps(s => s + 1);

        // Check results after animation delay would normally finish, 
        // but React state updates are immediate for logic.
        checkGameState(newItems, newFarmerSide);
    };

    const resetGame = () => {
        setFarmerSide('left');
        setItems({ tiger: 'left', chicken: 'left', corn: 'left' });
        setSelectedItem(null);
        setGameState('playing');
        setMessage('Bantu petani menyeberangkan semua objek!');
        setSteps(0);
    };

    const renderItem = (id, emoji, label) => (
        <motion.div
            layoutId={id}
            onClick={() => handleItemClick(id)}
            className={`cursor-pointer w-full p-2 py-4 rounded-xl flex flex-col items-center transition-all border ${selectedItem === id
                ? 'bg-game-gold/20 border-game-gold shadow-[0_0_15px_rgba(212,175,55,0.3)]'
                : 'bg-white/5 border-white/10 hover:bg-white/10'
                }`}
            whileHover={{ y: -4 }}
            whileTap={{ scale: 0.95 }}
        >
            <span className="text-4xl mb-1">{emoji}</span>
            <span className="text-[10px] font-black text-white/80 uppercase tracking-widest">{label}</span>
            {items[id] === farmerSide && selectedItem !== id && (
                <div className="mt-2 px-2 py-0.5 bg-game-gold/10 rounded text-[8px] text-game-gold font-black uppercase tracking-tighter animate-pulse">
                    Pilih
                </div>
            )}
            {selectedItem === id && (
                <div className="mt-2 px-2 py-0.5 bg-game-gold rounded text-[8px] text-black font-black uppercase tracking-tighter">
                    Dimuat
                </div>
            )}
        </motion.div>
    );

    return (
        <div className="fixed inset-0 z-[100] bg-game-black overflow-y-auto select-none font-body">
            <div className="min-h-full w-full flex flex-col items-center justify-center p-4 md:p-12 lg:p-16 text-white">
                {/* Dynamic Background */}
                <div className="fixed inset-0 overflow-hidden pointer-events-none z-0">
                    <div className="absolute top-[-10%] left-[-10%] w-[40%] h-[40%] bg-game-crimson/10 blur-[120px] rounded-full"></div>
                    <div className="absolute bottom-[-10%] right-[-10%] w-[40%] h-[40%] bg-game-gold/10 blur-[120px] rounded-full"></div>
                    <div className="absolute inset-0 bg-[url('https://www.transparenttextures.com/patterns/carbon-fibre.png')] opacity-10"></div>
                </div>

                <div className="relative z-10 w-full max-w-6xl flex flex-col h-full">
                    {/* Top Header Section */}
                    <div className="flex flex-col items-center mb-6 pt-2">
                        <motion.div
                            initial={{ y: -20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            className="flex items-center gap-4 mb-2"
                        >
                            <div className="h-px w-8 bg-game-gold/50"></div>
                            <span className="text-game-gold text-[10px] tracking-[0.5em] uppercase font-bold">Misi Strategi</span>
                            <div className="h-px w-8 bg-game-gold/50"></div>
                        </motion.div>
                        <motion.h1
                            initial={{ scale: 0.9, opacity: 0 }}
                            animate={{ scale: 1, opacity: 1 }}
                            className="text-4xl md:text-6xl font-cinematic text-white tracking-widest text-center"
                        >
                            TEKA-TEKI <span className="text-game-gold">JEMBATAN</span> TUA
                        </motion.h1>
                    </div>

                    {/* Info Bar / HUD */}
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4 items-center mb-8 px-6 py-3 bg-white/5 backdrop-blur-md rounded-xl border border-white/10">
                        <div className="flex items-center justify-center md:justify-start gap-4">
                            <div className="flex flex-col">
                                <span className="text-[10px] text-gray-500 uppercase tracking-widest font-bold">Langkah</span>
                                <span className="text-2xl font-cinematic text-game-gold leading-none">{steps}</span>
                            </div>
                        </div>

                        <div className="flex justify-center order-first md:order-none">
                            <div className={`px-6 py-2 rounded-full border border-white/10 bg-black/40 text-[11px] font-bold uppercase tracking-[0.2em] text-center transition-all duration-500 ${gameState === 'lost' ? 'text-game-crimson border-game-crimson/50' : 'text-gray-300'}`}>
                                {message}
                            </div>
                        </div>

                        <div className="flex justify-center md:justify-end">
                            <button
                                onClick={onBack}
                                className="group flex items-center gap-2 text-gray-500 hover:text-white transition-all uppercase text-[10px] font-bold tracking-widest"
                            >
                                <span className="h-px w-4 bg-gray-600 group-hover:bg-white transition-all"></span>
                                KEMBALI KE MENU
                            </button>
                        </div>
                    </div>

                    {/* Main Game Stage */}
                    <div className="relative flex-1 min-h-[400px] w-full flex items-center justify-between gap-6 p-6 rounded-2xl bg-black/40 border border-white/5 overflow-hidden shadow-2xl">

                        {/* River & Bridge Infrastructure */}
                        <div className="absolute inset-0 z-0">
                            {/* Water Body */}
                            <div className="absolute inset-0 bg-gradient-to-b from-[#0a1525] to-[#070b14]">
                                {/* Flowing Lines */}
                                <div className="absolute inset-0 opacity-10">
                                    {[...Array(12)].map((_, i) => (
                                        <motion.div
                                            key={i}
                                            style={{ top: `${i * 10}%` }}
                                            animate={{ x: [-30, 30, -30] }}
                                            transition={{ duration: 5 + i, repeat: Infinity, ease: "easeInOut" }}
                                            className="absolute h-px w-full bg-blue-500/50"
                                        ></motion.div>
                                    ))}
                                </div>
                            </div>

                            {/* The Bridge */}
                            <div className="absolute inset-x-0 top-1/2 -translate-y-1/2 h-36">
                                {/* Bridge Main Body */}
                                <div className="absolute inset-0 bg-gradient-to-b from-[#1a120a] to-[#0a0704] border-y-2 border-amber-900/20 shadow-[0_0_60px_rgba(0,0,0,0.8)]">
                                    {/* Planks Container */}
                                    <div className="flex h-full w-full opacity-10">
                                        {[...Array(30)].map((_, i) => (
                                            <div key={i} className="flex-1 border-r border-black h-full"></div>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </div>

                        {/* Left Bank */}
                        <div className="relative z-10 w-[160px] md:w-[200px] h-full flex flex-col justify-center">
                            <div className="bg-black/40 backdrop-blur-xl rounded-2xl border border-white/10 p-5 flex flex-col gap-5 shadow-2xl">
                                <div className="flex flex-col items-center gap-1 border-b border-white/10 pb-3">
                                    <span className="text-[10px] font-black text-game-gold tracking-[0.3em] uppercase italic">Territory</span>
                                    <p className="text-sm font-cinematic text-white uppercase tracking-widest">Darat Kiri</p>
                                </div>
                                <div className="flex flex-col gap-4">
                                    {items.tiger === 'left' && selectedItem !== 'tiger' && renderItem('tiger', '🐯', 'Harimau')}
                                    {items.chicken === 'left' && selectedItem !== 'chicken' && renderItem('chicken', '🐔', 'Ayam')}
                                    {items.corn === 'left' && selectedItem !== 'corn' && renderItem('corn', '🌽', 'Jagung')}
                                    {/* Placeholder for empty bank */}
                                    {Object.values(items).filter(v => v === 'left').length === 0 && !selectedItem && (
                                        <div className="h-24 flex items-center justify-center border-2 border-dashed border-white/5 rounded-xl text-[10px] text-gray-600 uppercase italic">Zona Kosong</div>
                                    )}
                                </div>
                            </div>
                        </div>

                        {/* Moving Agent Area (Centered Over Bridge) */}
                        <div className="relative flex-1 h-full flex items-center justify-center min-w-[200px]">
                            <motion.div
                                animate={{
                                    x: farmerSide === 'left' ? '-100%' : '100%',
                                }}
                                transition={{ type: "spring", stiffness: 45, damping: 20 }}
                                className="relative z-30"
                            >
                                <div className="relative flex flex-col items-center">
                                    {/* Boat Visual - Improved geometry */}
                                    <div className="w-56 h-24 bg-gradient-to-br from-[#4d331a] via-[#2a1b0a] to-[#1a120a] rounded-[50%_50%_35%_35%] border border-amber-800/20 border-b-[6px] border-black shadow-[0_30px_50px_rgba(0,0,0,0.8)] flex flex-col items-center justify-center">
                                        <div className="flex items-center gap-2 mb-6 translate-y-2">
                                            <motion.span
                                                animate={{ rotateY: farmerSide === 'left' ? 0 : 180 }}
                                                className="text-7xl drop-shadow-[0_15px_15px_rgba(0,0,0,0.6)]"
                                            >
                                                👨‍🌾
                                            </motion.span>

                                            <AnimatePresence mode="wait">
                                                {selectedItem && (
                                                    <motion.div
                                                        key={selectedItem}
                                                        initial={{ scale: 0, x: 30, opacity: 0 }}
                                                        animate={{ scale: 1.1, x: 0, opacity: 1 }}
                                                        exit={{ scale: 0, x: 30, opacity: 0 }}
                                                        className="text-5xl bg-black/40 p-3 rounded-full border border-white/10 backdrop-blur-md shadow-2xl"
                                                    >
                                                        {selectedItem === 'tiger' ? '🐯' : selectedItem === 'chicken' ? '🐔' : '🌽'}
                                                    </motion.div>
                                                )}
                                            </AnimatePresence>
                                        </div>
                                        <div className="absolute inset-0 bg-gradient-to-t from-black/50 to-transparent pointer-events-none rounded-[50%_50%_35%_35%]"></div>
                                    </div>
                                    {/* Massive shadow for depth */}
                                    <div className="mt-6 w-44 h-5 bg-black/60 blur-2xl rounded-full"></div>
                                </div>
                            </motion.div>
                        </div>

                        {/* Right Bank */}
                        <div className="relative z-10 w-[160px] md:w-[200px] h-full flex flex-col justify-center">
                            <div className="bg-black/60 backdrop-blur-xl rounded-2xl border border-white/10 p-5 flex flex-col gap-5 shadow-2xl">
                                <div className="flex flex-col items-center gap-1 border-b border-white/10 pb-3">
                                    <span className="text-[10px] font-black text-game-gold tracking-[0.3em] uppercase italic">Territory</span>
                                    <p className="text-sm font-cinematic text-white uppercase tracking-widest">Darat Kanan</p>
                                </div>
                                <div className="flex flex-col gap-4">
                                    {items.tiger === 'right' && selectedItem !== 'tiger' && renderItem('tiger', '🐯', 'Harimau')}
                                    {items.chicken === 'right' && selectedItem !== 'chicken' && renderItem('chicken', '🐔', 'Ayam')}
                                    {items.corn === 'right' && selectedItem !== 'corn' && renderItem('corn', '🌽', 'Jagung')}
                                    {/* Placeholder for empty bank */}
                                    {Object.values(items).filter(v => v === 'right').length === 0 && !selectedItem && (
                                        <div className="h-24 flex items-center justify-center border-2 border-dashed border-white/5 rounded-xl text-[10px] text-gray-600 uppercase italic">Zona Kosong</div>
                                    )}
                                </div>
                            </div>
                        </div>
                    </div>

                    {/* Final Controls Section */}
                    <div className="mt-8 mb-4 h-32 flex flex-col items-center justify-center gap-4">
                        <motion.button
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={handleCross}
                            disabled={gameState !== 'playing'}
                            className={`group relative overflow-hidden px-20 py-4 rounded-full text-2xl font-cinematic uppercase tracking-[0.3em] transition-all shadow-2xl ${gameState === 'playing'
                                ? 'bg-game-gold text-black shadow-game-gold/20'
                                : 'bg-white/5 text-gray-600 cursor-not-allowed'
                                }`}
                        >
                            <span className="relative z-10 flex items-center gap-4">
                                {farmerSide === 'left' ? 'SEBRANGKAN' : 'KEMBALI'}
                                <span className="text-sm font-sans">
                                    {farmerSide === 'left' ? '➔' : '⬅'}
                                </span>
                            </span>
                            <div className="absolute inset-0 bg-gradient-to-r from-transparent via-white/40 to-transparent -translate-x-full group-hover:translate-x-full transition-transform duration-700"></div>
                        </motion.button>

                        <AnimatePresence>
                            {gameState !== 'playing' && (
                                <motion.button
                                    initial={{ opacity: 0, y: 10 }}
                                    animate={{ opacity: 1, y: 0 }}
                                    onClick={resetGame}
                                    className="flex items-center gap-2 text-[11px] font-bold text-gray-400 hover:text-white uppercase tracking-widest transition-colors"
                                >
                                    🔄 Ulangi Misi
                                </motion.button>
                            )}
                        </AnimatePresence>
                    </div>
                </div>

                {/* Overlays */}
                <AnimatePresence>
                    {/* Simplified Lost Overlay */}
                    {gameState === 'lost' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 z-[110] bg-black/95 flex flex-col items-center justify-center p-8 backdrop-blur-md"
                        >
                            <span className="text-9xl mb-6">😵</span>
                            <h2 className="text-6xl font-cinematic text-game-crimson mb-2">MISI GAGAL</h2>
                            <p className="text-gray-400 mb-8 uppercase tracking-widest text-xs font-bold">{message}</p>
                            <button onClick={resetGame} className="px-12 py-4 bg-game-crimson text-white font-bold rounded-full hover:scale-105 transition-transform">COBA LAGI</button>
                        </motion.div>
                    )}

                    {/* Simplified Won Overlay */}
                    {gameState === 'won' && (
                        <motion.div
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            className="absolute inset-0 z-[110] bg-game-gold/95 flex flex-col items-center justify-center p-8 backdrop-blur-md"
                        >
                            <span className="text-9xl mb-6">🏆</span>
                            <h2 className="text-7xl font-cinematic text-black mb-2">VICTORY!</h2>
                            <p className="text-black/60 mb-8 font-black uppercase tracking-widest text-sm">Selesai dalam {steps} Langkah</p>
                            <div className="flex gap-4">
                                <button onClick={onWin} className="px-10 py-4 bg-black text-white font-bold rounded-full hover:scale-105 transition-transform flex items-center gap-2">
                                    MISI BERIKUTNYA <span>➔</span>
                                </button>
                                <button onClick={resetGame} className="px-10 py-4 bg-white/40 text-black font-bold rounded-full hover:scale-105 transition-transform">ULANGI</button>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default BridgeGame;
