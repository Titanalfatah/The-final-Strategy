import React, { useState } from 'react';
import { useTranslation } from 'react-i18next';

const Navbar = ({ onPlay }) => {
    const [isOpen, setIsOpen] = useState(false);
    const { t, i18n } = useTranslation();

    const changeLanguage = (lng) => {
        i18n.changeLanguage(lng);
    };

    const navLinks = [
        { name: t('nav.home'), href: '#hero' },
        { name: t('nav.story'), href: '#story' },
        { name: t('nav.features'), href: '#features' },
        { name: t('nav.play'), href: '#cta', action: onPlay },
    ];

    return (
        <nav className="fixed w-full z-50 bg-black/90 backdrop-blur-md border-b border-white/5 shadow-2xl">
            <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
                <div className="flex items-center justify-between h-20">
                    <div className="flex-shrink-0 flex items-center gap-3">
                        <img src="/logo.png" alt="The Final Strategi Logo" className="w-10 h-10 object-contain" />
                        <span className="text-xl md:text-2xl font-cinematic text-game-gold font-bold tracking-widest cursor-pointer hover:text-white transition-colors duration-300">
                            The Final Strategi
                        </span>
                    </div>

                    <div className="hidden md:block">
                        <div className="ml-10 flex items-center space-x-8">
                            {navLinks.map((link) => (
                                <button
                                    key={link.name}
                                    onClick={() => link.action ? link.action() : window.location.hash = link.href}
                                    className="relative group px-3 py-2 text-sm font-medium text-gray-300 transition-all duration-300 uppercase tracking-widest hover:text-game-crimson focus:outline-none"
                                >
                                    {link.name}
                                    <span className="absolute bottom-0 left-0 w-full h-0.5 bg-game-crimson transform scale-x-0 group-hover:scale-x-100 transition-transform duration-300"></span>
                                </button>
                            ))}

                            {/* Language Switcher */}
                            <div className="flex items-center gap-2 border-l border-white/10 pl-6">
                                <button
                                    onClick={() => changeLanguage('en')}
                                    className={`text - xs font - bold px - 2 py - 1 rounded transition - colors ${i18n.language === 'en' ? 'bg-game-crimson text-white' : 'text-gray-400 hover:text-white'} `}
                                >
                                    EN
                                </button>
                                <button
                                    onClick={() => changeLanguage('id')}
                                    className={`text - xs font - bold px - 2 py - 1 rounded transition - colors ${i18n.language === 'id' ? 'bg-game-crimson text-white' : 'text-gray-400 hover:text-white'} `}
                                >
                                    ID
                                </button>
                            </div>
                        </div>
                    </div>

                    <div className="-mr-2 flex md:hidden">
                        <button
                            onClick={() => setIsOpen(!isOpen)}
                            className="inline-flex items-center justify-center p-2 rounded-md text-gray-400 hover:text-white hover:bg-gray-700 focus:outline-none"
                        >
                            <span className="sr-only">Open main menu</span>
                            <svg className="h-6 w-6" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                                {isOpen ? (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12" />
                                ) : (
                                    <path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M4 6h16M4 12h16M4 18h16" />
                                )}
                            </svg>
                        </button>
                    </div>
                </div>
            </div>

            {isOpen && (
                <div className="md:hidden bg-black/95 border-b border-white/10">
                    <div className="px-2 pt-2 pb-3 space-y-1 sm:px-3">
                        {navLinks.map((link) => (
                            <button
                                key={link.name}
                                onClick={() => {
                                    setIsOpen(false);
                                    link.action ? link.action() : window.location.hash = link.href;
                                }}
                                className="block w-full px-3 py-2 rounded-md text-base font-medium text-gray-300 hover:text-game-gold hover:bg-white/5 uppercase tracking-widest text-center focus:outline-none"
                            >
                                {link.name}
                            </button>
                        ))}
                        <div className="flex justify-center gap-4 py-4 border-t border-white/10 mt-2">
                            <button
                                onClick={() => changeLanguage('en')}
                                className={`text - sm font - bold px - 3 py - 1 rounded ${i18n.language === 'en' ? 'bg-game-crimson text-white' : 'text-gray-400'} `}
                            >
                                EN
                            </button>
                            <button
                                onClick={() => changeLanguage('id')}
                                className={`text - sm font - bold px - 3 py - 1 rounded ${i18n.language === 'id' ? 'bg-game-crimson text-white' : 'text-gray-400'} `}
                            >
                                ID
                            </button>
                        </div>
                    </div>
                </div>
            )}
        </nav>
    );
};

export default Navbar;
