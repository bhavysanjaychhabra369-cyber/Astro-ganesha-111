
import React from 'react';
import type { View, Consultant } from '../types';
import { ALL_CONSULTANTS } from '../constants';
import HoroscopeIcon from './icons/HoroscopeIcon';
import MatchMakingIcon from './icons/MatchMakingIcon';
import PhoneIcon from './icons/PhoneIcon';
import YaatraIcon from './icons/YaatraIcon';
import ChatIcon from './icons/ChatIcon';
import KundliIcon from './icons/KundliIcon';

interface HomeProps {
    setView: (view: View) => void;
    onSelectConsultant: (consultant: Consultant) => void;
}

const QuickActionCard: React.FC<{ title: string; icon: React.ReactNode; onClick?: () => void }> = ({ title, icon, onClick }) => (
    <div onClick={onClick} className="flex flex-col items-center justify-center bg-white rounded-2xl p-3 cursor-pointer shadow-soft hover:shadow-lg transition-all duration-300 ease-in-out transform hover:-translate-y-1">
        <div className="bg-saffron text-black p-3 rounded-full mb-2">{icon}</div>
        <p className="text-xs font-semibold text-celestial-navy text-center">{title}</p>
    </div>
);

const ServiceGridCard: React.FC<{ title: string; imageUrl: string; onClick: () => void }> = ({ title, imageUrl, onClick }) => (
    <div
        onClick={onClick}
        className="relative rounded-xl overflow-hidden shadow-soft cursor-pointer group aspect-square"
    >
        <img src={imageUrl} alt={title} className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-110" />
        <div className="absolute inset-0 bg-gradient-to-t from-black/70 to-transparent"></div>
        <h4 className="absolute bottom-3 left-3 text-white font-bold text-md tracking-wide">{title}</h4>
    </div>
);


const Home: React.FC<HomeProps> = ({ setView, onSelectConsultant }) => {
    return (
        <div className="space-y-8 p-4">
            {/* Quick Actions */}
            <div className="grid grid-cols-4 gap-2">
                <QuickActionCard title="Daily Horoscope" icon={<HoroscopeIcon className="w-8 h-8" />} onClick={() => setView('horoscope')} />
                <QuickActionCard title="Call Astrologer" icon={<PhoneIcon className="w-8 h-8" />} onClick={() => setView('consultants')} />
                <QuickActionCard title="Free Kundli" icon={<KundliIcon className="w-8 h-8" />} onClick={() => setView('kundliForm')} />
                <QuickActionCard title="Match Making" icon={<MatchMakingIcon className="w-8 h-8" />} onClick={() => setView('matchMakingForm')} />
            </div>

             {/* Chat with Astrologer Banner */}
            <div onClick={() => setView('consultants')} className="bg-gradient-to-br from-celestial-navy to-indigo-900 text-white rounded-2xl p-5 flex items-center justify-between shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
                <div>
                    <p className="text-sm text-gold-light font-medium">Talk to an AI Expert</p>
                    <h3 className="text-xl font-bold mt-1">Chat with 100+ Astrologers</h3>
                    <button className="mt-3 bg-saffron text-celestial-navy font-bold py-1 px-4 rounded-full text-sm hover:opacity-90 transition-opacity">
                        Start Chat
                    </button>
                </div>
                <div className="opacity-30">
                     <ChatIcon className="h-20 w-20" />
                </div>
            </div>

            {/* Astrologers Carousel */}
            <div>
                <h3 className="text-xl font-bold text-celestial-navy mb-4">Talk to Our Experts</h3>
                <div className="flex space-x-4 overflow-x-auto pb-4 -mb-4">
                    {ALL_CONSULTANTS.map((consultant) => (
                        <div 
                            key={consultant.id}
                            onClick={() => onSelectConsultant(consultant)}
                            className="flex-shrink-0 w-32 flex flex-col items-center text-center bg-white rounded-xl shadow-soft p-3 cursor-pointer group transition-all duration-300 hover:shadow-lg hover:-translate-y-1"
                        >
                            <img src={consultant.avatarUrl} alt={consultant.name} className="w-20 h-20 rounded-full border-4 border-gold-light/50 group-hover:border-saffron transition-colors" />
                            <h4 className="text-sm font-bold text-celestial-navy mt-2 leading-tight">{consultant.name}</h4>
                            <p className="text-xs text-gray-500 mt-1 flex-grow">{consultant.specialty}</p>
                        </div>
                    ))}
                </div>
            </div>
            
            {/* Book a Yaatra Banner */}
            <div onClick={() => setView('yaatra')} className="bg-gradient-to-br from-gold-light to-saffron text-celestial-navy rounded-2xl p-5 flex items-center justify-between shadow-lg cursor-pointer hover:shadow-xl transition-shadow">
                <div>
                    <p className="text-sm text-celestial-navy/80 font-medium">Embark on a Journey</p>
                    <h3 className="text-xl font-bold mt-1">Book a Spiritual Yaatra</h3>
                    <button className="mt-3 bg-celestial-navy text-white font-bold py-1 px-4 rounded-full text-sm hover:opacity-90 transition-opacity">
                        Explore Journeys
                    </button>
                </div>
                <div className="opacity-20 text-celestial-navy">
                     <YaatraIcon className="h-20 w-20" />
                </div>
            </div>


            {/* Explore Our Services */}
            <div>
                <h3 className="text-xl font-bold text-celestial-navy mb-4">Explore Our Services</h3>
                 <div className="grid grid-cols-2 gap-4">
                    <ServiceGridCard 
                        title="Chat with Astrologers" 
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/Screenshot%202025-10-03%20at%208.37.34%20PM.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvU2NyZWVuc2hvdCAyMDI1LTEwLTAzIGF0IDguMzcuMzQgUE0ucG5nIiwiaWF0IjoxNzU5NTA0MDY5LCJleHAiOjE3OTEwNDAwNjl9.7iIjKwa75zWxdUEGVf8jiI0QRNBHNBBV5RO-PJYRa3E"
                        onClick={() => setView('consultants')} 
                    />
                    <ServiceGridCard 
                        title="Book a Pooja" 
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/Screenshot%202025-10-03%20at%208.31.58%20PM.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvU2NyZWVuc2hvdCAyMDI1LTEwLTAzIGF0IDguMzEuNTggUE0ucG5nIiwiaWF0IjoxNzU5NTAzNzY0LCJleHAiOjE3OTEwMzk3NjR9.oum8wo-yXvYSNU11p9QwMPntI6veFlBQGwf09n-0APU" 
                        onClick={() => setView('pooja')} 
                    />
                    <ServiceGridCard 
                        title="Live Darshan" 
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/ChatGPT%20Image%20Oct%203,%202025,%2012_06_44%20AM.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvQ2hhdEdQVCBJbWFnZSBPY3QgMywgMjAyNSwgMTJfMDZfNDQgQU0ucG5nIiwiaWF0IjoxNzU5NDMwMjI3LCJleHAiOjE3OTA5NjYyMjd9.uOlLmfPBqr5Se0f9chef0EVibFYerNshCZgJLfkf-iI"
                        onClick={() => setView('liveDarshan')} 
                    />
                    <ServiceGridCard 
                        title="Yaatra Booking" 
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/ChatGPT%20Image%20Oct%202,%202025,%2009_36_51%20PM.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvQ2hhdEdQVCBJbWFnZSBPY3QgMiwgMjAyNSwgMDlfMzZfNTEgUE0ucG5nIiwiaWF0IjoxNzU5NDMwMTM3LCJleHAiOjE3OTA5NjYxMzd9.9f-gSwY1CFq3iGglgp71aCI4Wgqmt5cidCQc4YdvhMg"
                        onClick={() => setView('yaatra')} 
                    />
                     <ServiceGridCard
                        title="Meditation"
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/MEDITATION.jpg?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvTUVESVRBVElPTi5qcGciLCJpYXQiOjE3NTk0MTkxMTQsImV4cCI6MTc5MDk1NTExNH0.xMJGnww68Tpc8ozAhklui_3ub3S9S3Yca7hqMIv-cFA"
                        onClick={() => setView('meditation')}
                    />
                    <ServiceGridCard
                        title="Sewa"
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/1.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvMS5wbmciLCJpYXQiOjE3NTk1MDU0OTAsImV4cCI6MTc5MTA0MTQ5MH0.C2ClP5JcrG0ezq0HnGKweg9dyYl1KRsyAzbDOGqF2uI"
                        onClick={() => setView('sewa')}
                    />
                    <ServiceGridCard
                        title="Bhajan Player"
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/ChatGPT%20Image%20Oct%203,%202025,%2009_01_08%20PM.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvQ2hhdEdQVCBJbWFnZSBPY3QgMywgMjAyNSwgMDlfMDFfMDggUE0ucG5nIiwiaWF0IjoxNzU5NTA1NTY4LCJleHAiOjE3OTEwNDE1Njh9.ngKMUratKEC2BfR1k5b_JSntbDpwkOXyQvstdTn4bXk"
                        onClick={() => setView('bhajan')}
                    />
                    <ServiceGridCard
                        title="AstroGanesha Store"
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/Screenshot%202025-10-03%20at%208.39.03%20PM.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvU2NyZWVuc2hvdCAyMDI1LTEwLTAzIGF0IDguMzkuMDMgUE0ucG5nIiwiaWF0IjoxNzU5NTA0MjE0LCJleHAiOjE3OTEwNDAyMTR9.EtKLCzYMjZZgM7rMnz8qIZMXS2Ft9wYlQ-c-6-aaDqY"
                        onClick={() => setView('shop')}
                    />
                    <ServiceGridCard
                        title="Free Kundli"
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/ChatGPT%20Image%20Oct%203,%202025,%2008_54_05%20PM.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvQ2hhdEdQVCBJbWFnZSBPY3QgMywgMjAyNSwgMDhfNTRfMDUgUE0ucG5nIiwiaWF0IjoxNzU5NTA1MjkyLCJleHAiOjE3OTEwNDEyOTJ9.uZBQVaFZiK8lVghhhXKfvWGW7c-pQ2dsxt_TNNBhDFQ"
                        onClick={() => setView('kundliForm')}
                    />
                    <ServiceGridCard
                        title="Astro Remedy"
                        imageUrl="https://dwccgtpzoazelsbqojex.supabase.co/storage/v1/object/sign/Logo%20Astro%20ganesha/3.png?token=eyJraWQiOiJzdG9yYWdlLXVybC1zaWduaW5nLWtleV82MGFmMzZlMy0xZGYyLTQzY2YtOTc3YS00NjU2M2Q3Nzc5ZWIiLCJhbGciOiJIUzI1NiJ9.eyJ1cmwiOiJMb2dvIEFzdHJvIGdhbmVzaGEvMy5wbmciLCJpYXQiOjE3NTk1MDUzNzIsImV4cCI6MTc5MTA0MTM3Mn0.l5BAD_cH3IGMJABggNOzk8gkvjaX-ntkn3bbPN2MaB4"
                        onClick={() => setView('remedies')}
                    />
                </div>
            </div>

        </div>
    );
};

export default Home;