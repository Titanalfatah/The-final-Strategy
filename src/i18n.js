import i18n from 'i18next';
import { initReactI18next } from 'react-i18next';

// Translations
const resources = {
    en: {
        translation: {
            nav: {
                home: "Home",
                story: "Story",
                features: "Features",
                play: "Play"
            },
            hero: {
                pill: "Strategy Redefined",
                title_top: "THE FINAL",
                title_bot: "STRATEGI",
                desc: "In a world consumed by chaos, only the sharpest minds survive.",
                desc_highlight: "Lead. Conquer. Ascend.",
                cta_button: "Coming Soon"
            },
            story: {
                title_prefix: "The Age of",
                title_suffix: "Ashes",
                p1: "The grand empires of old have crumbled. What remains is a scarred landscape of broken alliances and desperate factions. The \"Final Strategi\" is not just a war—it is the last gambit for survival.",
                p2: "Ancient technologies have resurfaced, and warlords rise from the dust to claim them. You must navigate a treacherous political landscape, manage dwindling resources, and outmaneuver opponents who stop at nothing.",
                quote: "Victory requires sacrifice.",
                lore_bg: "Lore"
            },
            features: {
                title: "Game Features",
                items: [
                    {
                        title: "Deep Tactics",
                        desc: "Every move matters. Terrain, morale, and supply lines dictate the flow of battle."
                    },
                    {
                        title: "Global Economy",
                        desc: "Manage a complex economy. Trade resources, embargo rivals, and fund your war machine."
                    },
                    {
                        title: "Political Intrigue",
                        desc: "Form alliances, betray friends, and manipulate the senate to gain the upper hand."
                    },
                    {
                        title: "Custom Armies",
                        desc: "Design your units from the ground up. Choose weapons, armor, and specialized training."
                    }
                ]
            },
            units: {
                title: "Factions & Units",
                subtitle: "Choose your allegiance.",
                list: [
                    { name: "Baldric Ironward", role: "Grand Paladin", faction: "Imperium" },
                    { name: "Elowen Aureliane", role: "High Elf Ranger", faction: "Syndicate" },
                    { name: "Alaric von Ravens", role: "Night Commander", faction: "Mechanicus" }
                ],
                stats: { atk: "ATK", def: "DEF", spd: "SPD" }
            },
            cta: {
                title: "The Battlefield Awaits",
                desc: "Join the waitlist to receive exclusive updates, early access to the beta, and a legendary starter unit.",
                button: "Enlist Now"
            },
            footer: {
                tagline: "Forged in fire. Bound by honor.",
                privacy: "Privacy Policy",
                terms: "Terms of Service",
                brand: "The Final Strategi",
                rights: "All rights reserved."
            }
        }
    },
    id: {
        translation: {
            nav: {
                home: "Beranda",
                story: "Cerita",
                features: "Fitur",
                play: "Main"
            },
            hero: {
                pill: "Strategi Didefinisikan Ulang",
                title_top: "THE FINAL",
                title_bot: "STRATEGI",
                desc: "Di dunia yang dilanda kekacauan, hanya pikiran paling tajam yang bertahan.",
                desc_highlight: "Pimpin. Taklukkan. Bangkit.",
                cta_button: "Segera Hadir"
            },
            story: {
                title_prefix: "Zaman",
                title_suffix: "Abu",
                p1: "Kekaisaran agung masa lalu telah runtuh. Yang tersisa hanyalah lanskap penuh luka dari aliansi yang hancur dan faksi-faksi yang putus asa. \"Final Strategi\" bukan sekadar perang—ini adalah pertaruhan terakhir untuk bertahan hidup.",
                p2: "Teknologi kuno telah muncul kembali, dan para panglima perang bangkit dari debu untuk mengklaimnya. Anda harus menavigasi lanskap politik yang berbahaya, mengelola sumber daya yang menipis, dan mengungguli lawan yang tidak akan berhenti.",
                quote: "Kemenangan menuntut pengorbanan.",
                lore_bg: "Hikayat"
            },
            features: {
                title: "Fitur Permainan",
                items: [
                    {
                        title: "Taktik Mendalam",
                        desc: "Setiap langkah berarti. Medan, moral, dan jalur suplai menentukan jalannya pertempuran."
                    },
                    {
                        title: "Ekonomi Global",
                        desc: "Kelola ekonomi yang kompleks. Perdagangkan sumber daya, embargo saingan, dan danai mesin perang Anda."
                    },
                    {
                        title: "Intrik Politik",
                        desc: "Bentuk aliansi, khianati teman, dan manipulasi senat untuk mendapatkan keuntungan.",
                    },
                    {
                        title: "Pasukan Kustom",
                        desc: "Rancang unit Anda dari dasar. Pilih senjata, baju besi, dan pelatihan khusus."
                    }
                ]
            },
            units: {
                title: "Faksi & Unit",
                subtitle: "Pilih kesetiaan Anda.",
                list: [
                    { name: "Baldric Ironward", role: "Paladin Agung", faction: "Imperium" },
                    { name: "Elowen Aureliane", role: "Pemanah Elit", faction: "Sindikat" },
                    { name: "Alaric von Ravens", role: "Komandan Malam", faction: "Mekanikus" }
                ],
                stats: { atk: "SRG", def: "PRT", spd: "KCP" }
            },
            cta: {
                title: "Medan Perang Menanti",
                desc: "Bergabunglah dengan daftar tunggu untuk mendapatkan pembaruan eksklusif, akses awal beta, dan unit pemula legendaris.",
                button: "Daftar Sekarang"
            },
            footer: {
                tagline: "Ditempa dalam api. Terikat oleh kehormatan.",
                privacy: "Kebijakan Privasi",
                terms: "Syarat Layanan",
                brand: "The Final Strategi",
                rights: "Hak cipta dilindungi."
            }
        }
    }
};

i18n
    .use(initReactI18next)
    .init({
        resources,
        lng: "en", // default language
        fallbackLng: "en",
        interpolation: {
            escapeValue: false // react already safes from xss
        }
    });

export default i18n;
