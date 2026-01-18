import React from 'react';
import { useTranslation } from 'react-i18next';

const Footer = () => {
    const { t } = useTranslation();

    return (
        <footer className="bg-black py-12 border-t border-white/10">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex flex-col md:flex-row justify-between items-center">
                    <div className="mb-6 md:mb-0 text-center md:text-left">
                        <h2 className="text-2xl font-cinematic text-white mb-2">{t('footer.brand')}</h2>
                        <p className="text-gray-500 text-sm">{t('footer.tagline')}</p>
                    </div>

                    <div className="flex flex-wrap justify-center gap-6 mb-6 md:mb-0">
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">{t('footer.privacy')}</a>
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">{t('footer.terms')}</a>
                        {/* Press Kit doesn't have a translation key yet, I'll add one if needed or just use current */}
                        <a href="#" className="text-gray-400 hover:text-white transition-colors">Press Kit</a>
                    </div>

                    <div className="text-gray-600 text-sm">
                        © 2026 {t('footer.brand')}. {t('footer.rights')}
                    </div>
                </div>
            </div>
        </footer>
    );
};

export default Footer;
