import React from 'react';
import type { CartItem, ShippingDetails } from '../types';

interface OrderConfirmationProps {
    shippingDetails: ShippingDetails;
    cart: CartItem[];
    onGoShop: () => void;
}

const OrderConfirmation: React.FC<OrderConfirmationProps> = ({ shippingDetails, cart, onGoShop }) => {
    
    const parsePrice = (price: string): number => {
        return parseFloat(price.replace('₹', '').replace(',', ''));
    };
    
    const subtotal = cart.reduce((total, item) => total + parsePrice(item.price) * item.quantity, 0);
    const shipping = 50;
    const total = subtotal + shipping;

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out]">
            <style>{`@keyframes fade-in { from { opacity: 0; transform: translateY(10px); } to { opacity: 1; transform: translateY(0); } }`}</style>
            
            <div className="p-6 bg-white rounded-xl shadow-soft max-w-md mx-auto mt-4 text-center">
                <div className="w-16 h-16 bg-green-100 rounded-full flex items-center justify-center mx-auto mb-4">
                    <svg xmlns="http://www.w3.org/2000/svg" className="h-10 w-10 text-green-600" fill="none" viewBox="0 0 24 24" stroke="currentColor">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M5 13l4 4L19 7" />
                    </svg>
                </div>
                <h2 className="text-2xl font-bold text-celestial-navy mb-2">Thank You For Your Order!</h2>
                <p className="text-gray-600">
                    Your order has been placed successfully, <span className="font-semibold text-celestial-navy">{shippingDetails.name}</span>.
                </p>
                
                <div className="mt-6 p-4 bg-cosmic-latte border border-gray-200 rounded-lg text-left text-sm space-y-3">
                    <div>
                        <h3 className="font-bold text-celestial-navy text-base mb-2">Order Summary:</h3>
                        {cart.map(item => (
                             <div key={item.id} className="flex justify-between items-center text-xs py-1">
                                <span>{item.name} x {item.quantity}</span>
                                <span className="font-medium">₹{(parsePrice(item.price) * item.quantity).toFixed(2)}</span>
                            </div>
                        ))}
                        <div className="flex justify-between items-center text-xs py-1">
                            <span>Shipping</span>
                            <span className="font-medium">₹{shipping.toFixed(2)}</span>
                        </div>
                         <div className="flex justify-between items-center text-base font-bold text-celestial-navy border-t pt-2 mt-1">
                            <span>Total</span>
                            <span>₹{total.toFixed(2)}</span>
                        </div>
                    </div>
                     <div>
                        <h3 className="font-bold text-celestial-navy text-base mb-1 pt-2 border-t">Shipping To:</h3>
                        <address className="not-italic text-gray-600">
                            {shippingDetails.address}, <br/>
                            {shippingDetails.city}, {shippingDetails.state} - {shippingDetails.postalCode}<br/>
                            Ph: {shippingDetails.phone}
                        </address>
                    </div>
                </div>

                <p className="text-gray-600 mt-4 text-center text-sm leading-relaxed">
                    You will receive a confirmation email shortly. Your items are being prepared with positive intentions.
                </p>
                
                <button
                    onClick={onGoShop}
                    className="mt-6 w-full flex justify-center py-3 px-4 border border-transparent rounded-md shadow-sm text-sm font-bold text-white bg-celestial-navy hover:opacity-90 focus:outline-none focus:ring-2 focus:ring-offset-2 focus:ring-celestial-navy transition-colors"
                >
                    Continue Shopping
                </button>
            </div>
        </div>
    );
};

export default OrderConfirmation;
