import React from 'react';
import type { CartItem } from '../types';
import TrashIcon from './icons/TrashIcon';

interface CartPageProps {
    cart: CartItem[];
    onUpdate: (productId: number, quantity: number) => void;
    onRemove: (productId: number) => void;
    onCheckout: () => void;
}

const CartPage: React.FC<CartPageProps> = ({ cart, onUpdate, onRemove, onCheckout }) => {
    
    const parsePrice = (price: string): number => {
        return parseFloat(price.replace('₹', '').replace(',', ''));
    };
    
    const subtotal = cart.reduce((total, item) => total + parsePrice(item.price) * item.quantity, 0);
    const shipping = 50; // Flat rate shipping
    const total = subtotal + shipping;
    
    return (
        <div className="animate-[fade-in_0.5s_ease-in-out]">
            <style>{`@keyframes fade-in { from { opacity: 0; } to { opacity: 1; } }`}</style>
            
            {cart.length === 0 ? (
                <div className="flex flex-col items-center justify-center h-96 text-center p-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-24 w-24 text-gray-300 mb-4" fill="none" viewBox="0 0 24 24" stroke="currentColor"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1} d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 2a2 2 0 11-4 0 2 2 0 014 0z" /></svg>
                    <h2 className="text-2xl font-bold text-celestial-navy">Your Cart is Empty</h2>
                    <p className="text-gray-500 mt-2">Looks like you haven't added any items yet.</p>
                </div>
            ) : (
                <div className="p-4 space-y-4 pb-48">
                    {cart.map(item => (
                        <div key={item.id} className="flex items-center bg-white p-3 rounded-xl shadow-soft gap-4">
                            <img src={item.imageUrl} alt={item.name} className="w-20 h-20 rounded-lg object-cover" />
                            <div className="flex-grow">
                                <h3 className="font-bold text-celestial-navy text-sm">{item.name}</h3>
                                <p className="text-lg font-bold text-saffron">{item.price}</p>
                            </div>
                            <div className="flex items-center gap-2">
                                <div className="flex items-center border border-gray-300 rounded-md">
                                    <button onClick={() => onUpdate(item.id, item.quantity - 1)} className="px-2 py-1 text-lg font-bold text-gray-500">-</button>
                                    <span className="px-2 font-semibold text-celestial-navy">{item.quantity}</span>
                                    <button onClick={() => onUpdate(item.id, item.quantity + 1)} className="px-2 py-1 text-lg font-bold text-gray-500">+</button>
                                </div>
                                <button onClick={() => onRemove(item.id)} className="p-2 text-gray-400 hover:text-red-500">
                                    <TrashIcon className="w-5 h-5"/>
                                </button>
                            </div>
                        </div>
                    ))}
                </div>
            )}
            
            {cart.length > 0 && (
                 <div className="fixed bottom-0 left-0 right-0 w-full max-w-md mx-auto p-4 bg-cosmic-latte/80 backdrop-blur-lg border-t border-gray-200/80 shadow-t-soft z-20 space-y-3">
                    <div className="p-4 bg-white/50 rounded-lg space-y-2 text-sm">
                        <div className="flex justify-between">
                            <span className="text-gray-600">Subtotal</span>
                            <span className="font-semibold text-celestial-navy">₹{subtotal.toFixed(2)}</span>
                        </div>
                        <div className="flex justify-between">
                            <span className="text-gray-600">Shipping</span>
                            <span className="font-semibold text-celestial-navy">₹{shipping.toFixed(2)}</span>
                        </div>
                         <div className="flex justify-between text-lg border-t border-gray-300/50 pt-2 mt-2">
                            <span className="font-bold text-celestial-navy">Total</span>
                            <span className="font-bold text-celestial-navy">₹{total.toFixed(2)}</span>
                        </div>
                    </div>
                    <button
                        onClick={onCheckout}
                        className="w-full flex justify-center py-3 px-4 border border-transparent rounded-lg shadow-sm text-lg font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-all duration-300 transform active:scale-95"
                    >
                        Proceed to Checkout
                    </button>
                </div>
            )}
        </div>
    );
};

export default CartPage;
