import React, { useState } from 'react';
import SearchIcon from './icons/SearchIcon';
import ChevronDownIcon from './icons/ChevronDownIcon';
import EmailIcon from './icons/EmailIcon';
import PhoneIcon from './icons/PhoneIcon';

const faqs = [
    {
        category: 'General',
        questions: [
            { q: 'What is Astro Ganesha?', a: 'Astro Ganesha is your personal AI-powered guide to Vedic astrology. We offer a range of services including personalized AI astrologer chats, pooja bookings, an astro shop for spiritual products, and much more.' },
            { q: 'Is my personal information safe?', a: 'Absolutely. We prioritize your privacy and use advanced security measures to protect all your personal and birth details. Your data is confidential and is never shared with third parties.' },
        ]
    },
    {
        category: 'Pooja Bookings',
        questions: [
            { q: 'How does an online pooja work?', a: 'When you book a pooja, our expert priests perform the ritual on your behalf according to Vedic traditions. You can join the "Sankalp" (oath) live via video call to personalize the pooja for you and your family.' },
            { q: 'Will I receive prasad?', a: 'Yes, for most poojas, a portion of the prasad and other blessed items like yantras or threads are carefully packaged and mailed to your address after the ceremony is complete.' },
        ]
    },
    {
        category: 'Astro Shop Orders',
        questions: [
            { q: 'Are the products authentic and energized?', a: 'Yes, we guarantee the authenticity of all our products. Items like gemstones, yantras, and rudrakshas are energized by our priests through specific rituals to ensure they are effective.' },
            { q: 'What is the shipping time?', a: 'Typically, orders are dispatched within 2-3 business days. Delivery times may vary from 5-10 business days depending on your location. You will receive a tracking link once your order is shipped.' },
        ]
    },
    {
        category: 'Chat with Astrologers',
        questions: [
            { q: 'Are the astrologers real people?', a: 'Our astrologers are advanced AI models trained on vast amounts of astrological knowledge. They are designed to provide instant, accurate, and insightful guidance 24/7, based on the principles of various astrological systems.' },
            { q: 'How do I start a chat?', a: 'Simply navigate to the "Chat with Astrologers" section from the home page or sidebar, choose an expert based on their specialty, and you can start your conversation immediately.' },
        ]
    }
];

const FAQItem: React.FC<{ q: string; a: string; isOpen: boolean; onClick: () => void; }> = ({ q, a, isOpen, onClick }) => {
    return (
        <div className="border-b border-gold-light/20 last:border-b-0">
            <button
                onClick={onClick}
                className="w-full flex justify-between items-center text-left py-4 px-1"
            >
                <span className="font-bold text-celestial-navy">{q}</span>
                <ChevronDownIcon className={`w-5 h-5 text-saffron flex-shrink-0 transform transition-transform duration-300 ${isOpen ? 'rotate-180' : ''}`} />
            </button>
            <div
                className={`overflow-hidden transition-all duration-300 ease-in-out ${isOpen ? 'max-h-96' : 'max-h-0'}`}
            >
                <p className="pb-4 px-1 text-gray-600 text-sm leading-relaxed">{a}</p>
            </div>
        </div>
    );
};


const HelpSupportPage: React.FC = () => {
    const [openIndex, setOpenIndex] = useState<{ cat: number; q: number } | null>(null);

    const handleToggle = (catIndex: number, qIndex: number) => {
        if (openIndex?.cat === catIndex && openIndex?.q === qIndex) {
            setOpenIndex(null);
        } else {
            setOpenIndex({ cat: catIndex, q: qIndex });
        }
    };

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out] space-y-6">
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            <div className="text-center">
                 <h2 className="text-3xl font-bold text-celestial-navy tracking-tight">How can we help?</h2>
                 <p className="text-gray-500 mt-1">Find answers to your questions below.</p>
            </div>

            {/* Search Bar */}
            <div className="relative">
                <input
                    type="text"
                    placeholder="Search for answers..."
                    className="w-full pl-12 pr-4 py-3 bg-white border border-gray-300 rounded-full shadow-soft placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron transition text-celestial-navy"
                />
                <div className="absolute left-4 top-1/2 -translate-y-1/2">
                    <SearchIcon className="w-6 h-6 text-gray-400" />
                </div>
            </div>

            {/* FAQs */}
            <div className="space-y-6">
                {faqs.map((category, catIndex) => (
                    <div key={category.category}>
                        <h3 className="text-xl font-bold text-celestial-navy mb-2">{category.category}</h3>
                        <div className="bg-white rounded-xl shadow-soft p-2">
                            {category.questions.map((item, qIndex) => (
                                <FAQItem
                                    key={qIndex}
                                    q={item.q}
                                    a={item.a}
                                    isOpen={openIndex?.cat === catIndex && openIndex?.q === qIndex}
                                    onClick={() => handleToggle(catIndex, qIndex)}
                                />
                            ))}
                        </div>
                    </div>
                ))}
            </div>

            {/* Contact Us */}
            <div className="text-center pt-4">
                <h3 className="text-xl font-bold text-celestial-navy">Still need help?</h3>
                <p className="text-gray-500 mt-1">Our support team is here for you.</p>
                <div className="grid grid-cols-2 gap-4 mt-4">
                    <div className="bg-white p-4 rounded-xl shadow-soft flex flex-col items-center justify-center text-center hover:shadow-lg transition-shadow cursor-pointer">
                        <EmailIcon className="w-10 h-10 text-saffron mb-2"/>
                        <p className="font-bold text-celestial-navy">Email Us</p>
                        <p className="text-xs text-gray-500">support@astroganesha.com</p>
                    </div>
                    <div className="bg-white p-4 rounded-xl shadow-soft flex flex-col items-center justify-center text-center hover:shadow-lg transition-shadow cursor-pointer">
                        <PhoneIcon className="w-10 h-10 text-saffron mb-2"/>
                        <p className="font-bold text-celestial-navy">Call Us</p>
                        <p className="text-xs text-gray-500">+91 123-456-7890</p>
                    </div>
                </div>
            </div>

        </div>
    );
};

export default HelpSupportPage;