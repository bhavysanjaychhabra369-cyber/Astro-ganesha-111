import React, { useState } from 'react';
import type { CartItem, ShippingDetails } from '../types';

interface CheckoutFormProps {
    cart: CartItem[];
    onPlaceOrder: (details: ShippingDetails) => void;
}

const CheckoutForm: React.FC<CheckoutFormProps> = ({ cart, onPlaceOrder }) => {
    const [details, setDetails] = useState({
        name: '',
        address: '',
        city: '',
        state: '',
        postalCode: '',
        phone: '',
    });

    const handleChange = (e: React.ChangeEvent<HTMLInputElement>) => {
        setDetails({ ...details, [e.target.name]: e.target.value });
    };

    // FIX: Add a type guard to ensure `field` is a string before calling .trim(), as Object.values() can return `unknown[]`.
    const isFormValid = Object.values(details).every(field => typeof field === 'string' && field.trim() !== '');
    
    const parsePrice = (price: string): number => {
        return parseFloat(price.replace('₹', '').replace(',', ''));
    };
    
    const subtotal = cart.reduce((total, item) => total + parsePrice(item.price) * item.quantity, 0);
    const shipping = 50;
    const total = subtotal + shipping;

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (isFormValid) {
            onPlaceOrder(details);
        }
    };

    return (
        <div className="animate-[fade-in_0.5s_ease-in-out]">
            <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>

            <div className="p-4 space-y-4 pb-36">
                <div className="p-6 bg-white rounded-xl shadow-soft">
                    <h2 className="text-xl font-bold text-celestial-navy mb-4 border-b pb-2">Shipping Information</h2>
                    <form onSubmit={handleSubmit} className="space-y-4">
                        <InputField label="Full Name" name="name" value={details.name} onChange={handleChange} placeholder="Priya Sharma" />
                        <InputField label="Street Address" name="address" value={details.address} onChange={handleChange} placeholder="123, Celestial Heights" />
                        <div className="grid grid-cols-2 gap-4">
                            <InputField label="City" name="city" value={details.city} onChange={handleChange} placeholder="Mumbai" />
                            <InputField label="State" name="state" value={details.state} onChange={handleChange} placeholder="Maharashtra" />
                        </div>
                        <div className="grid grid-cols-2 gap-4">
                             <InputField label="Postal Code" name="postalCode" value={details.postalCode} onChange={handleChange} placeholder="400001" type="number" />
                             <InputField label="Phone Number" name="phone" value={details.phone} onChange={handleChange} placeholder="9876543210" type="tel" />
                        </div>
                    </form>
                </div>
            </div>
            
            <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-4 bg-cosmic-latte/80 backdrop-blur-lg border-t border-gray-200/80 shadow-t-soft z-20 space-y-3">
                 <div className="flex justify-between text-lg px-1">
                    <span className="font-bold text-celestial-navy">Total</span>
                    <span className="font-bold text-celestial-navy">₹{total.toFixed(2)}</span>
                </div>
                <button
                    onClick={handleSubmit}
                    disabled={!isFormValid}
                    className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy disabled:bg-gray-400 disabled:cursor-not-allowed transition-colors"
                >
                    Place Order
                </button>
            </div>
        </div>
    );
};

const InputField: React.FC<{
    label: string;
    name: string;
    value: string;
    onChange: (e: React.ChangeEvent<HTMLInputElement>) => void;
    placeholder: string;
    type?: string;
}> = ({ label, name, value, onChange, placeholder, type = 'text' }) => (
    <div>
        <label htmlFor={name} className="block text-sm font-bold text-celestial-navy mb-1">{label}</label>
        <input
            type={type}
            id={name}
            name={name}
            value={value}
            onChange={onChange}
            required
            placeholder={placeholder}
            className="mt-1 block w-full px-3 py-2 bg-cosmic-latte border border-gray-300 rounded-lg shadow-sm placeholder-gray-400 focus:outline-none focus:ring-2 focus:ring-saffron/80 focus:border-saffron sm:text-sm transition text-celestial-navy"
        />
    </div>
);

export default CheckoutForm;