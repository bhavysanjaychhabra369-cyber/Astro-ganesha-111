import React, { useState } from 'react';
import type { OnboardingData } from '../../types';
import UserIcon from '../icons/UserIcon';
import PhoneIcon from '../icons/PhoneIcon';

interface Step2Props {
    data: OnboardingData;
    updateData: (data: Partial<OnboardingData>) => void;
    onNext: () => void;
}

const Step2Contact: React.FC<Step2Props> = ({ data, updateData, onNext }) => {
    const [otp, setOtp] = useState('');
    const [showOtp, setShowOtp] = useState(false);

    const isContactValid = data.name.trim().length > 1 && data.phone.trim().length >= 10;
    const isOtpValid = otp.length === 4;

    const handleSendOtp = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if (isContactValid) {
            setShowOtp(true);
        }
    };
    
    const handleNext = (e: React.MouseEvent<HTMLButtonElement>) => {
        e.preventDefault();
        if(isContactValid && isOtpValid) {
            onNext();
        }
    }

    return (
        <div className="w-full animate-[fade-in-up_0.6s_ease-out]">
            <div className="text-center mb-8">
                <h2 className="text-2xl font-bold text-celestial-navy">Tell us about yourself</h2>
                <p className="text-celestial-navy/80">Let's start with the basics.</p>
            </div>
            
            <form className="space-y-4">
                <InputWithIcon
                    icon={<UserIcon className="w-5 h-5 text-gray-400" />}
                    name="name"
                    value={data.name}
                    onChange={(e) => updateData({ name: e.target.value })}
                    placeholder="Your Full Name"
                    disabled={showOtp}
                />
                <InputWithIcon
                    icon={<PhoneIcon className="w-5 h-5 text-gray-400" />}
                    name="phone"
                    type="tel"
                    value={data.phone}
                    onChange={(e) => updateData({ phone: e.target.value })}
                    placeholder="10-digit Phone Number"
                    disabled={showOtp}
                />
                
                {showOtp && (
                    <div className="animate-[fade-in-up_0.4s]">
                        <label className="block text-sm font-bold text-celestial-navy mb-1 text-center">Enter OTP</label>
                        <input
                            type="number"
                            value={otp}
                            onChange={(e) => setOtp(e.target.value)}
                            placeholder="_ _ _ _"
                            maxLength={4}
                            className="w-full text-center tracking-[1.5em] text-2xl font-bold px-4 py-3 bg-white/80 border-2 border-transparent rounded-lg shadow-soft placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-celestial-navy focus:border-celestial-navy transition text-celestial-navy"
                        />
                         <p className="text-xs text-center mt-2 text-celestial-navy/70">A 4-digit code has been sent to your number.</p>
                    </div>
                )}
                
                {!showOtp ? (
                    <button onClick={handleSendOtp} disabled={!isContactValid} className="w-full mt-6 py-3.5 px-4 rounded-xl shadow-lg text-lg font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-celestial-navy/50 disabled:cursor-not-allowed transition-all duration-300">
                        Send OTP
                    </button>
                ) : (
                    <button onClick={handleNext} disabled={!isOtpValid} className="w-full mt-6 py-3.5 px-4 rounded-xl shadow-lg text-lg font-bold text-white bg-celestial-navy hover:opacity-90 disabled:bg-celestial-navy/50 disabled:cursor-not-allowed transition-all duration-300">
                        Verify & Continue
                    </button>
                )}
            </form>
        </div>
    );
};

const InputWithIcon: React.FC<{
    icon: React.ReactNode;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    type?: string;
    disabled?: boolean;
}> = ({ icon, name, value, onChange, placeholder, type = 'text', disabled = false }) => (
    <div className="relative">
        <div className="absolute left-4 top-1/2 -translate-y-1/2 pointer-events-none">{icon}</div>
        <input
            type={type}
            name={name}
            value={value}
            onChange={onChange}
            required
            placeholder={placeholder}
            disabled={disabled}
            className="w-full pl-12 pr-4 py-3.5 bg-white/80 border-2 border-transparent rounded-lg shadow-soft placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-celestial-navy focus:border-celestial-navy transition disabled:bg-gray-200/50 text-celestial-navy"
        />
    </div>
);

export default Step2Contact;