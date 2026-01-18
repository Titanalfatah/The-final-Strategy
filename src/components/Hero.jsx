import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Hero = ({ onPlay }) => {
    const { t } = useTranslation();

    return (
        <div id="hero" className="relative h-screen flex items-center justify-center overflow-hidden bg-game-black pt-20">
            {/* Background Effect */}
            <div className="absolute inset-0 z-0">
                <div className="absolute inset-0 bg-gradient-to-b from-transparent via-game-black/60 to-game-black z-10"></div>
                <div className="absolute inset-0 bg-[radial-gradient(circle_at_center,_#333_0%,_#000_100%)] opacity-40"></div>
                {/* Abstract shapes or grid to simulate tactical map */}
                <motion.div
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 0.2 }}
                    transition={{ duration: 2 }}
                    className="absolute inset-0"
                    style={{ backgroundImage: 'radial-gradient(circle, #8a0a1a 1px, transparent 1px)', backgroundSize: '40px 40px' }}>
                </motion.div>
            </div>

            <div className="relative z-20 text-center px-4 max-w-6xl mx-auto flex flex-col items-center">
                <motion.div
                    initial={{ opacity: 0, y: -20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ duration: 0.8, delay: 0.2 }}
                    className="mb-8 inline-block px-4 py-1 border border-game-gold/30 rounded-full bg-black/50 backdrop-blur-sm text-game-gold text-sm tracking-[0.3em] uppercase"
                >
                    {t('hero.pill')}
                </motion.div>

                <h1 className="text-5xl md:text-7xl lg:text-9xl font-black text-transparent bg-clip-text bg-gradient-to-b from-white via-gray-200 to-gray-600 mb-6 drop-shadow-[0_10px_10px_rgba(0,0,0,0.8)] leading-tight">
                    <motion.span
                        initial={{ opacity: 0, x: -50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.4 }}
                        className="block"
                    >
                        {t('hero.title_top')}
                    </motion.span>
                    <motion.span
                        initial={{ opacity: 0, x: 50 }}
                        animate={{ opacity: 1, x: 0 }}
                        transition={{ duration: 1, delay: 0.6 }}
                        className="text-game-crimson block"
                    >
                        {t('hero.title_bot')}
                    </motion.span>
                </h1>

                <motion.p
                    initial={{ opacity: 0 }}
                    animate={{ opacity: 1 }}
                    transition={{ duration: 1, delay: 1 }}
                    className="text-lg md:text-2xl text-gray-400 mb-10 max-w-3xl mx-auto font-light leading-relaxed drop-shadow-lg"
                >
                    {t('hero.desc')} <br />
                    <span className="text-game-gold font-semibold">{t('hero.desc_highlight')}</span>
                </motion.p>

                <motion.button
                    onClick={onPlay}
                    initial={{ opacity: 0, scale: 0.9 }}
                    animate={{ opacity: 1, scale: 1 }}
                    whileHover={{ scale: 1.05 }}
                    transition={{ duration: 0.5, delay: 1.2 }}
                    className="group relative inline-flex items-center justify-center px-10 py-5 text-xl font-bold text-white transition-all duration-300 bg-game-crimson/90 font-cinematic uppercase tracking-[0.2em] overflow-hidden hover:bg-game-crimson shadow-[0_0_30px_rgba(138,10,26,0.4)] border-2 border-transparent hover:border-game-gold/50"
                >
                    <span className="relative z-10 flex items-center gap-3">
                        {t('nav.play')}
                    </span>
                    <div className="absolute inset-0 -translate-x-full group-hover:translate-x-0 bg-gradient-to-r from-transparent via-white/20 to-transparent transition-transform duration-700 ease-in-out"></div>
                </motion.button>
            </div>
        </div>
    );
};

export default Hero;
