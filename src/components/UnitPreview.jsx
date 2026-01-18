import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const unitData = [
    { image: "/Baldric_Ironward.png", color: "bg-red-900/40" },
    { image: "/Elowen_Aureliane.png", color: "bg-purple-900/40" },
    { image: "/Alaric_von_Ravens.png", color: "bg-yellow-900/40" }
];

const unitStats = [
    { atk: 8, def: 10, spd: 4 }, // Baldric (Paladin/Tank profile)
    { atk: 10, def: 3, spd: 9 }, // Elowen (Ranger/Assassin profile)
    { atk: 9, def: 7, spd: 6 }  // Alaric (Commander/Tactical profile)
];

const UnitPreview = () => {
    const { t } = useTranslation();
    const unitsList = t('units.list', { returnObjects: true });
    const statLabels = t('units.stats', { returnObjects: true });

    return (
        <section className="py-24 bg-gradient-to-b from-game-dark to-game-black relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="mb-16">
                    <motion.h2
                        initial={{ opacity: 0, x: -20 }}
                        whileInView={{ opacity: 1, x: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-cinematic text-white mb-2"
                    >
                        {t('units.title')}
                    </motion.h2>
                    <p className="text-gray-400">{t('units.subtitle')}</p>
                </div>

                <div className="grid md:grid-cols-3 gap-12 mt-24">
                    {unitsList.map((unit, index) => (
                        <motion.div
                            key={index}
                            initial={{ opacity: 0, y: 30 }}
                            whileInView={{ opacity: 1, y: 0 }}
                            viewport={{ once: true }}
                            transition={{ delay: index * 0.2 }}
                            className="relative group bg-gray-900/50 backdrop-blur-sm rounded-xl border border-white/5 hover:border-game-gold/30 transition-all duration-500 pt-24"
                        >
                            {/* Card Background Accent */}
                            <div className={`absolute top-0 left-0 w-full h-40 ${unitData[index].color} rounded-t-xl opacity-20 group-hover:opacity-40 transition-opacity duration-500`}></div>

                            {/* Pop-out Character Image */}
                            <div className="absolute -top-24 left-1/2 -translate-x-1/2 w-full h-64 pointer-events-none">
                                <motion.img
                                    src={unitData[index].image}
                                    alt={unit.name}
                                    className="w-full h-full object-contain drop-shadow-[0_20px_20px_rgba(0,0,0,0.8)] group-hover:scale-110 group-hover:-translate-y-4 transition-all duration-700"
                                />
                            </div>

                            <div className="p-8 relative z-10">
                                <div className="flex justify-between items-start mb-6">
                                    <div>
                                        <h3 className="text-3xl font-cinematic text-white group-hover:text-game-gold transition-colors">{unit.name}</h3>
                                        <span className="text-xs uppercase tracking-widest text-game-gold/60 font-bold">{unit.faction}</span>
                                    </div>
                                    <div className="px-3 py-1 bg-white/5 border border-white/10 rounded-full text-[10px] uppercase tracking-tighter text-gray-400 group-hover:text-white transition-colors">{unit.role}</div>
                                </div>

                                <div className="space-y-4">
                                    <div className="space-y-1">
                                        <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                                            <span>{statLabels.atk}</span>
                                            <span className="text-game-crimson">{unitStats[index].atk * 10}%</span>
                                        </div>
                                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${unitStats[index].atk * 10}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.5, delay: 0.5, ease: "circOut" }}
                                                className="h-full bg-gradient-to-r from-game-crimson to-red-500"
                                            ></motion.div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                                            <span>{statLabels.def}</span>
                                            <span className="text-blue-500">{unitStats[index].def * 10}%</span>
                                        </div>
                                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${unitStats[index].def * 10}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.5, delay: 0.7, ease: "circOut" }}
                                                className="h-full bg-gradient-to-r from-blue-700 to-blue-400"
                                            ></motion.div>
                                        </div>
                                    </div>

                                    <div className="space-y-1">
                                        <div className="flex justify-between text-[10px] uppercase tracking-widest text-gray-500 font-bold">
                                            <span>{statLabels.spd}</span>
                                            <span className="text-green-500">{unitStats[index].spd * 10}%</span>
                                        </div>
                                        <div className="h-1.5 bg-white/5 rounded-full overflow-hidden border border-white/5">
                                            <motion.div
                                                initial={{ width: 0 }}
                                                whileInView={{ width: `${unitStats[index].spd * 10}%` }}
                                                viewport={{ once: true }}
                                                transition={{ duration: 1.5, delay: 0.9, ease: "circOut" }}
                                                className="h-full bg-gradient-to-r from-green-700 to-green-400"
                                            ></motion.div>
                                        </div>
                                    </div>
                                </div>

                                <div className="mt-8 pt-6 border-t border-white/5 opacity-0 group-hover:opacity-100 transition-opacity duration-500">
                                    <button className="w-full py-3 text-xs font-bold uppercase tracking-[0.2em] text-game-gold border border-game-gold/20 hover:bg-game-gold hover:text-black transition-all">
                                        Inspect Unit
                                    </button>
                                </div>
                            </div>
                        </motion.div>
                    ))}
                </div>
            </div>
        </section>
    );
};

export default UnitPreview;
