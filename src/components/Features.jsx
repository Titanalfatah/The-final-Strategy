import React from 'react';
import { motion } from 'framer-motion';
import { useTranslation } from 'react-i18next';

const icons = ["⚔️", "💎", "🤝", "🛡️"];

const container = {
    hidden: { opacity: 0 },
    show: {
        opacity: 1,
        transition: {
            staggerChildren: 0.2
        }
    }
};

const item = {
    hidden: { opacity: 0, y: 30 },
    show: { opacity: 1, y: 0, transition: { type: "spring", stiffness: 50 } }
};

const Features = () => {
    const { t } = useTranslation();
    const featuresList = t('features.items', { returnObjects: true });

    return (
        <section id="features" className="py-24 bg-game-black relative">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="text-center mb-16">
                    <motion.h2
                        initial={{ opacity: 0, y: 20 }}
                        whileInView={{ opacity: 1, y: 0 }}
                        viewport={{ once: true }}
                        className="text-4xl md:text-5xl font-cinematic text-transparent bg-clip-text bg-gradient-to-r from-game-gold to-yellow-600 mb-4"
                    >
                        {t('features.title')}
                    </motion.h2>
                    <div className="w-24 h-1 bg-game-crimson mx-auto"></div>
                </div>

                <motion.div
                    variants={container}
                    initial="hidden"
                    whileInView="show"
                    viewport={{ once: true }}
                    className="grid md:grid-cols-2 lg:grid-cols-4 gap-8"
                >
                    {featuresList.map((feature, index) => (
                        <motion.div
                            key={index}
                            variants={item}
                            className="bg-white/5 border border-white/10 p-8 rounded-sm hover:-translate-y-2 transition-transform duration-300 hover:border-game-gold/30 hover:bg-white/10 group"
                        >
                            <div className="text-4xl mb-6 group-hover:scale-110 transition-transform duration-300">{icons[index]}</div>
                            <h3 className="text-xl font-bold text-white mb-3 font-cinematic uppercase tracking-wide group-hover:text-game-gold transition-colors">
                                {feature.title}
                            </h3>
                            <p className="text-gray-400 text-sm leading-relaxed">
                                {feature.desc}
                            </p>
                        </motion.div>
                    ))}
                </motion.div>
            </div>
        </section>
    );
};

export default Features;
