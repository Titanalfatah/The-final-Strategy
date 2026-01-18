import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const Story = () => {
    const { t } = useTranslation();

    return (
        <section id="story" className="py-24 bg-game-dark relative overflow-hidden">
            {/* Decorative elements */}
            <div className="absolute top-0 left-0 w-64 h-64 bg-game-crimson/10 rounded-full blur-[100px]"></div>
            <div className="absolute bottom-0 right-0 w-96 h-96 bg-game-gold/5 rounded-full blur-[120px]"></div>

            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
                <div className="grid md:grid-cols-2 gap-12 items-center">
                    <motion.div
                        initial={{ opacity: 0, x: -50 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8 }}
                        className="space-y-8"
                    >
                        <h2 className="text-4xl md:text-5xl font-cinematic text-white border-l-4 border-game-crimson pl-6">
                            {t('story.title_prefix')} <span className="text-game-crimson">{t('story.title_suffix')}</span>
                        </h2>
                        <p className="text-lg text-gray-400 leading-relaxed font-light">
                            {t('story.p1')}
                        </p>
                        <p className="text-lg text-gray-400 leading-relaxed font-light">
                            {t('story.p2')}
                        </p>
                        <div className="pt-4">
                            <span className="text-game-gold font-cinematic text-xl tracking-widest border-b border-game-gold/30 pb-1">
                                {t('story.quote')}
                            </span>
                        </div>
                    </motion.div>

                    {/* Visual placeholder for Story Art */}
                    <motion.div
                        initial={{ opacity: 0, scale: 0.95 }}
                        whileInView={{ opacity: 1, scale: 1 }}
                        viewport={{ once: true }}
                        transition={{ duration: 0.8, delay: 0.2 }}
                        className="relative h-[500px] w-full bg-black/50 border border-white/5 p-4 group"
                    >
                        <div className="absolute inset-0 bg-gradient-to-t from-game-black via-transparent to-transparent opacity-80 z-10"></div>
                        {/* Abstract grid/map visual */}
                        <div className="w-full h-full bg-gray-900 overflow-hidden relative">
                            <div className="absolute top-[20%] left-[30%] w-32 h-32 bg-game-crimson rounded-full blur-[80px] opacity-60"></div>
                            <div className="grid grid-cols-6 grid-rows-6 w-full h-full opacity-20">
                                {[...Array(36)].map((_, i) => (
                                    <div key={i} className="border border-white/10"></div>
                                ))}
                            </div>
                            {/* Text overlay on image */}
                            <div className="absolute bottom-10 left-10 z-20">
                                <div className="text-6xl font-black text-white/10 uppercase">{t('story.lore_bg')}</div>
                            </div>
                        </div>
                        {/* Corner accents */}
                        <div className="absolute top-0 left-0 w-4 h-4 border-t-2 border-l-2 border-game-gold"></div>
                        <div className="absolute bottom-0 right-0 w-4 h-4 border-b-2 border-r-2 border-game-gold"></div>
                    </motion.div>
                </div>
            </div>
        </section>
    );
};

export default Story;
