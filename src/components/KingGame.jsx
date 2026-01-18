import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const KingGame = ({ onBack, onWin }) => {
    const [showStory, setShowStory] = useState(true);
    const [selectedOption, setSelectedOption] = useState(null);
    const [showIntimidation, setShowIntimidation] = useState(false);
    const [showFeedback, setShowFeedback] = useState(false);
    const [isCorrect, setIsCorrect] = useState(false);

    const options = [
        { id: 1, label: "RAJA SENDIRI", icon: "👑" },
        { id: 2, label: "PUTRA MAHKOTA", icon: "🤴" },
        { id: 3, label: "RAKYAT", icon: "👨‍👩‍👧‍👦" },
        { id: 4, label: "SUMBER DAYA", icon: "💎" },
        { id: 5, label: "WILAYAH", icon: "🗺️" }
    ];

    const intimidationTexts = {
        1: "Apakah kamu yakin ingin mengorbankan nyawamu sendiri? Tanpa kamu, semua bisa hancur…",
        2: "Mengorbankan ahli waris? Masa depan kerajaan akan lenyap, dan perang saudara bisa pecah!",
        3: "Mengorbankan rakyatmu sendiri? Mereka menatapmu dengan harapan… apakah kamu tega mengecewakan mereka?",
        4: "Tanpa persediaan dan harta, banyak rakyat bisa mati kelaparan. Apakah kamu rela bertanggung jawab atas penderitaan itu?",
        5: "Meninggalkan tanah airmu sendiri? Banyak rakyat akan menjadi korban, dan musuh akan semakin mendekat. Benarkah ini yang ingin kamu lakukan?"
    };

    const feedbackTexts = {
        1: "Raja mengorbankan dirinya. Dengan ahli waris siap, kerajaan dan rakyat terselamatkan. Pesan moral: pemimpin terkadang harus menanggung risiko demi keselamatan semua.",
        2: "Putra Mahkota dikorbankan. Kerajaan kehilangan penerus, terjadi kekosongan takhta, dan kemungkinan perang saudara.",
        3: "Rakyat dikorbankan. Raja gagal sebagai pemimpin karena tidak melindungi rakyatnya.",
        4: "Sumber daya dikorbankan. Krisis terjadi, banyak rakyat menderita dan meninggal.",
        5: "Wilayah dikorbankan. Raja gagal membela tanah air, rakyat di wilayah tersebut sengsara."
    };

    const handleOptionSelect = (id) => {
        setSelectedOption(id);
        setShowIntimidation(true);
    };

    const handleConfirm = () => {
        setShowIntimidation(false);
        setShowFeedback(true);
        setIsCorrect(selectedOption === 1);
    };

    const handleReset = () => {
        setShowFeedback(false);
        setSelectedOption(null);
        setIsCorrect(false);
    };

    return (
        <div className="fixed inset-0 z-[100] bg-zinc-950 flex flex-col items-center justify-center p-4 md:p-12 overflow-y-auto select-none font-body text-white">

            {/* Background Polish */}
            <div className="fixed inset-0 pointer-events-none overflow-hidden opacity-20">
                <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1599422314077-f4dfdaa4cd09?q=80&w=2000')] bg-cover bg-center grayscale blur-md"></div>
                <div className="absolute inset-0 bg-gradient-to-t from-zinc-950 via-transparent to-zinc-950"></div>
            </div>

            <AnimatePresence mode="wait">
                {showStory ? (
                    <motion.div
                        key="story"
                        initial={{ opacity: 0, scale: 0.9 }}
                        animate={{ opacity: 1, scale: 1 }}
                        exit={{ opacity: 0, scale: 1.1 }}
                        className="relative z-10 w-full max-w-4xl text-center py-10"
                    >
                        <motion.div
                            initial={{ y: 20, opacity: 0 }}
                            animate={{ y: 0, opacity: 1 }}
                            transition={{ delay: 0.5 }}
                            className="text-red-600 text-[10px] tracking-[0.8em] font-black uppercase mb-6"
                        >
                            Bab 3: Pengorbanan
                        </motion.div>
                        <h1 className="text-5xl md:text-8xl font-cinematic mb-10 tracking-[0.1em]">TEKA-TEKI <span className="text-red-600">RAJA</span></h1>

                        <div className="space-y-8 text-zinc-400 font-medium leading-[1.8] max-w-3xl mx-auto mb-16 text-lg">
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 1.5 }}>
                                Kerajaan kita telah hancur. Raja Iblis berdiri di depan gerbang.
                                Rakyat yang tersisa menanti keputusanmu.
                            </motion.p>
                            <motion.p initial={{ opacity: 0 }} animate={{ opacity: 1 }} transition={{ delay: 3 }}>
                                Pilihlah apa yang harus dikorbankan agar kerajaan ini tetap bernapas.
                                Ingat, setiap pilihan memiliki konsekuensi abadi.
                            </motion.p>
                        </div>

                        <motion.button
                            initial={{ opacity: 0 }}
                            animate={{ opacity: 1 }}
                            transition={{ delay: 4.5 }}
                            whileHover={{ scale: 1.05 }}
                            whileTap={{ scale: 0.95 }}
                            onClick={() => setShowStory(false)}
                            className="px-16 py-6 bg-red-600 rounded-full text-2xl font-cinematic tracking-[0.4em] shadow-[0_0_50px_rgba(220,38,38,0.3)]"
                        >
                            HADAPI PILIHAN
                        </motion.button>
                    </motion.div>
                ) : (
                    <motion.div
                        key="game"
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        className="relative z-10 w-full max-w-6xl flex flex-col items-center"
                    >
                        <div className="text-center mb-16">
                            <h2 className="text-3xl md:text-5xl font-cinematic mb-4">APA YANG AKAN KAMU <span className="text-red-500">KORBANKAN</span>?</h2>
                            <p className="text-zinc-500 uppercase tracking-[0.4em] text-xs font-black">Tentukan Masa Depan Kerajaan</p>
                        </div>

                        <div className="grid grid-cols-1 md:grid-cols-5 gap-6 w-full px-4 mb-20">
                            {options.map((option) => (
                                <motion.button
                                    key={option.id}
                                    whileHover={{ y: -10, scale: 1.02 }}
                                    whileTap={{ scale: 0.98 }}
                                    onClick={() => handleOptionSelect(option.id)}
                                    className="flex flex-col items-center p-10 bg-zinc-900 shadow-2xl rounded-[2.5rem] border border-white/5 hover:border-red-500/50 transition-colors group"
                                >
                                    <span className="text-6xl mb-6 group-hover:scale-125 transition-transform duration-500 filter drop-shadow-[0_0_20px_rgba(255,255,255,0.1)]">{option.icon}</span>
                                    <span className="text-[11px] font-black tracking-[0.2em] text-zinc-500 group-hover:text-red-500 transition-colors text-center">{option.label}</span>
                                </motion.button>
                            ))}
                        </div>

                        <button
                            onClick={onBack}
                            className="text-[10px] font-black text-zinc-600 hover:text-white transition-colors tracking-[0.5em] uppercase"
                        >
                            --- MUNDUR DARI TAKHTA ---
                        </button>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Intimidation Popup */}
            <AnimatePresence>
                {showIntimidation && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className="fixed inset-0 z-[200] bg-black/90 backdrop-blur-xl flex items-center justify-center p-8"
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="bg-zinc-900 border border-white/10 p-12 rounded-[3rem] max-w-xl text-center shadow-[0_0_100px_rgba(0,0,0,0.5)]"
                        >
                            <div className="text-5xl mb-8">⚠️</div>
                            <h3 className="text-2xl font-cinematic mb-8 tracking-widest text-red-500 uppercase leading-relaxed">
                                {intimidationTexts[selectedOption]}
                            </h3>
                            <div className="flex flex-col gap-4">
                                <button
                                    onClick={handleConfirm}
                                    className="px-12 py-5 bg-red-600 text-white font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform shadow-2xl"
                                >
                                    SAYA YAKIN
                                </button>
                                <button
                                    onClick={() => setShowIntimidation(false)}
                                    className="px-12 py-5 bg-zinc-800 text-zinc-400 font-black uppercase tracking-widest rounded-full hover:scale-105 transition-transform"
                                >
                                    PIKIR KEMBALI
                                </button>
                            </div>
                        </motion.div>
                    </motion.div>
                )}
            </AnimatePresence>

            {/* Feedback Popup */}
            <AnimatePresence>
                {showFeedback && (
                    <motion.div
                        initial={{ opacity: 0 }}
                        animate={{ opacity: 1 }}
                        exit={{ opacity: 0 }}
                        className={`fixed inset-0 z-[200] flex items-center justify-center p-8 ${isCorrect ? 'bg-orange-600/95' : 'bg-zinc-950/95'}`}
                    >
                        <motion.div
                            initial={{ scale: 0.9, y: 20 }}
                            animate={{ scale: 1, y: 0 }}
                            className="max-w-2xl text-center"
                        >
                            {isCorrect ? (
                                <>
                                    <div className="text-9xl mb-12 drop-shadow-2xl">👑</div>
                                    <h2 className="text-5xl md:text-7xl font-cinematic mb-6 text-black tracking-widest leading-none">KEPUTUSAN <br /> BIJAKSANA</h2>
                                    <p className="text-black font-black uppercase tracking-[0.3em] mb-12 leading-relaxed opacity-80">
                                        {feedbackTexts[selectedOption]}
                                    </p>
                                    <div className="bg-black/10 border border-white/10 p-8 rounded-3xl mb-12">
                                        <p className="text-black font-black uppercase text-xs tracking-widest italic leading-loose">
                                            "Seorang pemimpin terkadang harus menanggung risiko terbesar demi menyelamatkan rakyat dan kelangsungan kerajaan."
                                        </p>
                                    </div>
                                    <button
                                        onClick={onWin}
                                        className="px-20 py-6 bg-black text-white font-black uppercase tracking-[0.5em] rounded-full hover:scale-105 transition-transform shadow-2xl text-xl"
                                    >
                                        MISI SELANJUTNYA ➔
                                    </button>
                                </>
                            ) : (
                                <>
                                    <div className="text-8xl mb-12 grayscale opacity-50">💀</div>
                                    <h2 className="text-4xl md:text-6xl font-cinematic mb-8 text-white tracking-widest uppercase">KEGAGALAN RAJA</h2>
                                    <p className="text-zinc-500 font-black uppercase tracking-[0.2em] mb-16 leading-loose">
                                        {feedbackTexts[selectedOption]}
                                    </p>
                                    <button
                                        onClick={handleReset}
                                        className="px-12 py-5 bg-white text-black font-black uppercase tracking-[0.3em] rounded-full hover:scale-105 transition-transform shadow-2xl"
                                    >
                                        COBA LAGI
                                    </button>
                                </>
                            )}
                        </motion.div>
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
            `}</style>
        </div>
    );
};

export default KingGame;
