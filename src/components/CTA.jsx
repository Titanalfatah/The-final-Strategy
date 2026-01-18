import React from 'react';
import { useTranslation } from 'react-i18next';

const CTA = ({ onPlay }) => {
    const { t } = useTranslation();

    return (
        <section id="cta" className="py-32 relative flex items-center justify-center overflow-hidden bg-game-black">
            {/* Background gradients */}
            <div className="absolute inset-0 bg-gradient-to-t from-game-crimson/20 via-transparent to-transparent"></div>

            <div className="relative z-10 text-center max-w-4xl px-4">
                <h2 className="text-5xl md:text-7xl font-cinematic text-white mb-8 tracking-wider">
                    {t('cta.title')}
                </h2>
                <p className="text-xl text-gray-400 mb-12 max-w-2xl mx-auto font-light">
                    {t('cta.desc')}
                </p>

                <button
                    onClick={onPlay}
                    className="px-12 py-5 bg-transparent border-2 border-game-gold text-game-gold text-xl font-bold uppercase tracking-[0.2em] hover:bg-game-gold hover:text-black transition-all duration-300 hover:shadow-[0_0_40px_rgba(212,175,55,0.6)]"
                >
                    {t('cta.button')}
                </button>
            </div>
        </section>
    );
};

export default CTA;
