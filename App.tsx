import React, { useState, useEffect } from 'react';
import type { Consultant, View, Pooja, BookingDetails, ZodiacSign, MatchMakingInput, MoneyCalculatorInput, Product, CartItem, ShippingDetails, Yaatra, YaatraBookingDetails, Sewa, SewaDonationDetails, AstrologerApplication, KundliInput } from './types';
import Header from './components/Header';
import Sidebar from './components/Sidebar';
import Home from './components/Home';
import Chat from './components/Chat';
import PoojaPage from './components/PoojaPage';
import PoojaDetail from './components/PoojaDetail';
import AstroShop from './components/AstroShop';
import Remedies from './components/Remedies';
import BookingForm from './components/BookingForm';
import BookingConfirmation from './components/BookingConfirmation';
import Horoscope from './components/Horoscope';
import HoroscopeDetail from './components/HoroscopeDetail';
import MatchMakingForm from './components/MatchMakingForm';
import MatchMakingReport from './components/MatchMakingReport';
import MoneyCalculatorForm from './components/MoneyCalculatorForm';
import MoneyCalculatorReport from './components/MoneyCalculatorReport';
import ProductDetail from './components/ProductDetail';
import CartPage from './components/CartPage';
import CheckoutForm from './components/CheckoutForm';
import OrderConfirmation from './components/OrderConfirmation';
import YaatraPage from './components/YaatraPage';
import YaatraDetail from './components/YaatraDetail';
import YaatraBookingForm from './components/YaatraBookingForm';
import YaatraBookingConfirmation from './components/YaatraBookingConfirmation';
import SewaPage from './components/SewaPage';
import SewaDetail from './components/SewaDetail';
import SewaDonationForm from './components/SewaDonationForm';
import SewaConfirmation from './components/SewaConfirmation';
import MeditationPage from './components/MeditationPage';
import BhajanPage from './components/BhajanPage';
import GemstoneConsultationPage from './components/GemstoneConsultationPage';
import FaceReadingPage from './components/FaceReadingPage';
import PalmReadingPage from './components/PalmReadingPage';
import LaalKitabPage from './components/LaalKitabPage';
import ConsultantsPage from './components/ConsultantsPage';
import HelpSupportPage from './components/HelpSupportPage';
import MyWalletPage from './components/MyWalletPage';
import OrderHistoryPage from './components/OrderHistoryPage';
import AstrologerSignupPage from './components/AstrologerSignupPage';
import AstrologerSignupConfirmation from './components/AstrologerSignupConfirmation';
import MyBookingsPage from './components/MyBookingsPage';
import BottomNav from './components/BottomNav';
import AstrologerProfilePage from './components/AstrologerProfilePage';
import AstroCalendarPage from './components/AstroCalendarPage';
import LiveDarshanPage from './components/LiveDarshanPage';
import KundliForm from './components/KundliForm';
import KundliReport from './components/KundliReport';
import OnboardingWizard from './components/OnboardingWizard';
import MyFavoritesPage from './components/MyFavoritesPage';
import AdminPanel from './components/AdminPanel';
import CallScreen from './components/CallScreen';


const App: React.FC = () => {
    const [isOnboardingComplete, setIsOnboardingComplete] = useState(false);
    const [view, setView] = useState<View>('home');
    const [isSidebarOpen, setIsSidebarOpen] = useState(false);
    const [activeConsultant, setActiveConsultant] = useState<Consultant | null>(null);
    const [callConsultant, setCallConsultant] = useState<Consultant | null>(null);
    const [chatOrigin, setChatOrigin] = useState<View>('home');
    const [selectedPooja, setSelectedPooja] = useState<Pooja | null>(null);
    const [bookingDetails, setBookingDetails] = useState<BookingDetails | null>(null);
    const [selectedSign, setSelectedSign] = useState<ZodiacSign | null>(null);
    const [matchMakingInput, setMatchMakingInput] = useState<MatchMakingInput | null>(null);
    const [kundliInput, setKundliInput] = useState<KundliInput | null>(null);
    const [moneyCalculatorInput, setMoneyCalculatorInput] = useState<MoneyCalculatorInput | null>(null);
    const [selectedProduct, setSelectedProduct] = useState<Product | null>(null);
    const [cart, setCart] = useState<CartItem[]>([]);
    const [shippingDetails, setShippingDetails] = useState<ShippingDetails | null>(null);
    const [selectedYaatra, setSelectedYaatra] = useState<Yaatra | null>(null);
    const [yaatraBookingDetails, setYaatraBookingDetails] = useState<YaatraBookingDetails | null>(null);
    const [selectedSewa, setSelectedSewa] = useState<Sewa | null>(null);
    const [sewaDonationDetails, setSewaDonationDetails] = useState<SewaDonationDetails | null>(null);
    const [astrologerApplication, setAstrologerApplication] = useState<AstrologerApplication | null>(null);
    const [favoriteConsultants, setFavoriteConsultants] = useState<number[]>([]);

    useEffect(() => {
        try {
            const savedFavorites = localStorage.getItem('favoriteConsultants');
            if (savedFavorites) {
                setFavoriteConsultants(JSON.parse(savedFavorites));
            }
        } catch (error) {
            console.error('Failed to load favorites from localStorage', error);
        }
    }, []);

    const handleToggleFavorite = (consultantId: number) => {
        setFavoriteConsultants(prevFavorites => {
            const newFavorites = prevFavorites.includes(consultantId)
                ? prevFavorites.filter(id => id !== consultantId)
                : [...prevFavorites, consultantId];
            
            try {
                localStorage.setItem('favoriteConsultants', JSON.stringify(newFavorites));
            } catch (error) {
                console.error('Failed to save favorites to localStorage', error);
            }
            
            return newFavorites;
        });
    };

    // --- Navigation and State Handlers ---
    const handleSelectConsultant = (consultant: Consultant, fromView: View) => {
        setChatOrigin(fromView);
        setActiveConsultant(consultant);
        setView('astrologerProfile');
    };

    const handleStartChat = () => {
        if (activeConsultant) {
            setView('chat');
        }
    };

    const handleStartCall = (consultant: Consultant) => {
        if (!activeConsultant) {
            setChatOrigin('consultants');
        }
        setActiveConsultant(consultant);
        setCallConsultant(consultant);
        setView('call');
    };

    const handleEndCall = () => {
        // Always go back to the profile of the astrologer you were just calling
        if (callConsultant) {
            setActiveConsultant(callConsultant); // Ensure the profile page has the right consultant
            setView('astrologerProfile');
        } else {
            setView('consultants'); // Fallback
        }
        setCallConsultant(null); // Clear the call state
    };


    const handleSelectPooja = (pooja: Pooja) => {
        setSelectedPooja(pooja);
        setView('poojaDetail');
    };
    
    const handleSelectYaatra = (yaatra: Yaatra) => {
        setSelectedYaatra(yaatra);
        setView('yaatraDetail');
    };
    
    const handleSelectSewa = (sewa: Sewa) => {
        setSelectedSewa(sewa);
        setView('sewaDetail');
    };

    const handleProceedToBook = () => {
        setView('bookingForm');
    };
    
    const handleProceedToBookYaatra = () => {
        setView('yaatraBookingForm');
    };

    const handleProceedToDonate = () => {
        setView('sewaDonationForm');
    };

    const handleConfirmBooking = (details: BookingDetails) => {
        setBookingDetails(details);
        setView('bookingConfirmation');
    };
    
    const handleConfirmYaatraBooking = (details: YaatraBookingDetails) => {
        setYaatraBookingDetails(details);
        setView('yaatraBookingConfirmation');
    };
    
    const handleConfirmDonation = (details: SewaDonationDetails) => {
        setSewaDonationDetails(details);
        setView('sewaConfirmation');
    };

    const handleSelectProduct = (product: Product) => {
        setSelectedProduct(product);
        setView('productDetail');
    };
    
    const handleAddToCart = (product: Product) => {
        setCart(prevCart => {
            const existingItem = prevCart.find(item => item.id === product.id);
            if (existingItem) {
                return prevCart.map(item =>
                    item.id === product.id ? { ...item, quantity: item.quantity + 1 } : item
                );
            }
            return [...prevCart, { ...product, quantity: 1 }];
        });
        alert(`${product.name} added to cart!`);
    };

    const handleUpdateCart = (productId: number, quantity: number) => {
        if (quantity <= 0) {
            handleRemoveFromCart(productId);
        } else {
            setCart(prevCart =>
                prevCart.map(item =>
                    item.id === productId ? { ...item, quantity } : item
                )
            );
        }
    };

    const handleRemoveFromCart = (productId: number) => {
        setCart(prevCart => prevCart.filter(item => item.id !== productId));
    };

    const handleProceedToCheckout = () => {
        setView('checkout');
    };

    const handlePlaceOrder = (details: ShippingDetails) => {
        setShippingDetails(details);
        setView('orderConfirmation');
        setCart([]); // Clear cart after order
    };

    const handleAstrologerSignupSubmit = (details: AstrologerApplication) => {
        setAstrologerApplication(details);
        setView('astrologerSignupConfirmation');
    };

    const handleBack = () => {
        if (isSidebarOpen) {
            setIsSidebarOpen(false);
            return;
        }
        switch (view) {
            case 'chat':
                setView('astrologerProfile');
                break;
            case 'call':
                handleEndCall();
                break;
            case 'astrologerProfile':
                setView(chatOrigin);
                setActiveConsultant(null);
                break;
            case 'pooja':
            case 'shop':
            case 'remedies':
            case 'yaatra':
            case 'sewa':
            case 'horoscope':
            case 'matchMakingForm':
            case 'kundliForm':
            case 'moneyCalculatorForm':
            case 'meditation':
            case 'bhajan':
            case 'gemstoneConsultation':
            case 'faceReading':
            case 'palmReading':
            case 'laalKitab':
            case 'consultants':
            case 'helpSupport':
            case 'myWallet':
            case 'orderHistory':
            case 'astrologerSignup':
            case 'myBookings':
            case 'myFavorites':
            case 'astroCalendar':
            case 'liveDarshan':
            case 'admin':
                setView('home');
                break;
            case 'poojaDetail':
                setView('pooja');
                setSelectedPooja(null);
                break;
            case 'bookingForm':
                setView('poojaDetail');
                break;
             case 'yaatraDetail':
                setView('yaatra');
                setSelectedYaatra(null);
                break;
            case 'yaatraBookingForm':
                setView('yaatraDetail');
                break;
            case 'sewaDetail':
                setView('sewa');
                setSelectedSewa(null);
                break;
            case 'sewaDonationForm':
                setView('sewaDetail');
                break;
            case 'productDetail':
                setView('shop');
                setSelectedProduct(null);
                break;
            case 'cart':
                if (selectedProduct) setView('productDetail');
                else setView('shop');
                break;
            case 'checkout':
                setView('cart');
                break;
            case 'horoscopeDetail':
                setView('horoscope');
                setSelectedSign(null);
                break;
            case 'matchMakingReport':
                setView('matchMakingForm');
                setMatchMakingInput(null);
                break;
            case 'kundliReport':
                setView('kundliForm');
                setKundliInput(null);
                break;
            case 'moneyCalculatorResult':
                setView('moneyCalculatorForm');
                setMoneyCalculatorInput(null);
                break;
            case 'orderConfirmation':
            case 'bookingConfirmation':
            case 'yaatraBookingConfirmation':
            case 'sewaConfirmation':
            case 'astrologerSignupConfirmation':
                goHome();
                break;
            default:
                setView('home');
        }
    };
    
    const goHome = () => {
        setView('home');
        // Clear all temporary states
        setSelectedPooja(null);
        setBookingDetails(null);
        setActiveConsultant(null);
        setCallConsultant(null);
        setSelectedSign(null);
        setMatchMakingInput(null);
        setKundliInput(null);
        setMoneyCalculatorInput(null);
        setSelectedProduct(null);
        setSelectedYaatra(null);
        setYaatraBookingDetails(null);
        setSelectedSewa(null);
        setSewaDonationDetails(null);
        setAstrologerApplication(null);
        // Do not clear cart on go home, user might want to keep it
    };

    const resetShopFlow = () => {
        setView('shop');
        setSelectedProduct(null);
        setShippingDetails(null);
    };

    const changeView = (newView: View) => {
        setView(newView);
        setIsSidebarOpen(false);
    }

    const getHeaderTitle = () => {
        switch(view) {
            case 'home': return 'Astro Ganesha';
            case 'pooja': return 'Book a Pooja';
            case 'poojaDetail':
            case 'bookingForm':
            case 'bookingConfirmation':
                return selectedPooja?.name || 'Book a Pooja';
            case 'shop': return 'Astro Shop';
            case 'productDetail': return selectedProduct?.name || 'Product Details';
            case 'cart': return 'Your Cart';
            case 'checkout': return 'Checkout';
            case 'orderConfirmation': return 'Order Confirmed';
            case 'remedies': return 'Astro Remedies';
            case 'astrologerProfile': return activeConsultant?.name || 'Astrologer Profile';
            case 'chat': return activeConsultant?.name || 'Chat';
            case 'call': return `On Call with ${callConsultant?.name || ''}`;
            case 'consultants': return 'Chat with Astrologers';
            case 'yaatra': return 'Spiritual Journeys';
            case 'yaatraDetail': return selectedYaatra?.name || 'Yaatra Details';
            case 'yaatraBookingForm': return 'Book Your Yaatra';
            case 'yaatraBookingConfirmation': return 'Booking Confirmed';
            case 'sewa': return 'Selfless Service (Sewa)';
            case 'sewaDetail': return selectedSewa?.name || 'Sewa Details';
            case 'sewaDonationForm': return 'Make a Donation';
            case 'sewaConfirmation': return 'Donation Confirmed';
            case 'horoscope': return 'Daily Horoscope';
            case 'horoscopeDetail': return selectedSign?.name || 'Horoscope';
            case 'matchMakingForm': return 'Horoscope Matching';
            case 'matchMakingReport': return 'Compatibility Report';
            case 'kundliForm': return 'Free Kundli';
            case 'kundliReport': return 'Your Kundli Report';
            case 'moneyCalculatorForm': return 'Financial Calculator';
            case 'moneyCalculatorResult': return 'Your Financial Report';
            case 'meditation': return 'Meditation';
            case 'bhajan': return 'Listen to Bhajans';
            case 'gemstoneConsultation': return 'Gemstone Consultation';
            case 'faceReading': return 'Face Reading Experts';
            case 'palmReading': return 'Palm Reading Experts';
            case 'laalKitab': return 'Laal Kitab Remedies';
            case 'helpSupport': return 'Help & Support';
            case 'myWallet': return 'My Wallet';
            case 'orderHistory': return 'Order History';
            case 'myBookings': return 'My Bookings';
            case 'myFavorites': return 'My Favorites';
            case 'astrologerSignup': return 'Join as an Astrologer';
            case 'astrologerSignupConfirmation': return 'Application Received';
            case 'astroCalendar': return 'Astro Calendar';
            case 'liveDarshan': return 'Live Darshan';
            case 'admin': return 'Admin Panel';
            default: return 'Astro Ganesha';
        }
    };

    const renderContent = () => {
        switch (view) {
            // Existing Views
            case 'home': return <Home setView={setView} onSelectConsultant={(consultant) => handleSelectConsultant(consultant, 'home')} />;
            case 'pooja': return <PoojaPage onSelectPooja={handleSelectPooja} />;
            case 'poojaDetail': return selectedPooja && <PoojaDetail pooja={selectedPooja} onProceedToBook={handleProceedToBook} />;
            case 'bookingForm': return selectedPooja && <BookingForm pooja={selectedPooja} onConfirmBooking={handleConfirmBooking} />;
            case 'bookingConfirmation': return bookingDetails && <BookingConfirmation bookingDetails={bookingDetails} onGoHome={goHome} />;
            case 'remedies': return <Remedies setView={setView} />;
            case 'astrologerProfile': return activeConsultant && <AstrologerProfilePage consultant={activeConsultant} onStartChat={handleStartChat} onStartCall={() => handleStartCall(activeConsultant)} isFavorite={favoriteConsultants.includes(activeConsultant.id)} onToggleFavorite={() => handleToggleFavorite(activeConsultant.id)} />;
            case 'chat': return activeConsultant && <Chat consultant={activeConsultant} onBack={handleBack} />;
            case 'call': return callConsultant && <CallScreen consultant={callConsultant} onEndCall={handleEndCall} />;
            case 'horoscope': return <Horoscope onSelectSign={(sign) => { setSelectedSign(sign); setView('horoscopeDetail'); }} />;
            case 'horoscopeDetail': return selectedSign && <HoroscopeDetail sign={selectedSign} />;
            case 'matchMakingForm': return <MatchMakingForm onGenerate={(details) => { setMatchMakingInput(details); setView('matchMakingReport'); }} />;
            case 'matchMakingReport': return matchMakingInput && <MatchMakingReport input={matchMakingInput} />;
            case 'kundliForm': return <KundliForm onGenerate={(details) => { setKundliInput(details); setView('kundliReport'); }} />;
            case 'kundliReport': return kundliInput && <KundliReport input={kundliInput} />;
            case 'moneyCalculatorForm': return <MoneyCalculatorForm onGenerate={(details) => { setMoneyCalculatorInput(details); setView('moneyCalculatorResult'); }} />;
            case 'moneyCalculatorResult': return moneyCalculatorInput && <MoneyCalculatorReport input={moneyCalculatorInput} />;
            
            // E-commerce Views
            case 'shop': return <AstroShop onSelectProduct={handleSelectProduct} />;
            case 'productDetail': return selectedProduct && <ProductDetail product={selectedProduct} onAddToCart={handleAddToCart} />;
            case 'cart': return <CartPage cart={cart} onUpdate={handleUpdateCart} onRemove={handleRemoveFromCart} onCheckout={handleProceedToCheckout} />;
            case 'checkout': return <CheckoutForm cart={cart} onPlaceOrder={handlePlaceOrder} />;
            case 'orderConfirmation': return shippingDetails && <OrderConfirmation shippingDetails={shippingDetails} cart={cart} onGoShop={resetShopFlow} />;

            // Yaatra Views
            case 'yaatra': return <YaatraPage onSelectYaatra={handleSelectYaatra} />;
            case 'yaatraDetail': return selectedYaatra && <YaatraDetail yaatra={selectedYaatra} onProceedToBook={handleProceedToBookYaatra} />;
            case 'yaatraBookingForm': return selectedYaatra && <YaatraBookingForm yaatra={selectedYaatra} onConfirmBooking={handleConfirmYaatraBooking} />;
            case 'yaatraBookingConfirmation': return yaatraBookingDetails && <YaatraBookingConfirmation bookingDetails={yaatraBookingDetails} onGoHome={goHome} />;
            
            // Sewa Views
            case 'sewa': return <SewaPage onSelectSewa={handleSelectSewa} />;
            case 'sewaDetail': return selectedSewa && <SewaDetail sewa={selectedSewa} onProceedToDonate={handleProceedToDonate} />;
            case 'sewaDonationForm': return selectedSewa && <SewaDonationForm sewa={selectedSewa} onConfirmDonation={handleConfirmDonation} />;
            case 'sewaConfirmation': return sewaDonationDetails && <SewaConfirmation donationDetails={sewaDonationDetails} onGoHome={goHome} />;

            // Meditation View
            case 'meditation': return <MeditationPage />;

            // Bhajan View
            case 'bhajan': return <BhajanPage />;
            
            // Consultant Views
            case 'consultants': return <ConsultantsPage onSelectConsultant={(consultant) => handleSelectConsultant(consultant, 'consultants')} onStartCall={handleStartCall} favoriteConsultants={favoriteConsultants} onToggleFavorite={handleToggleFavorite} />;
            case 'gemstoneConsultation': return <GemstoneConsultationPage onSelectConsultant={(consultant) => handleSelectConsultant(consultant, 'gemstoneConsultation')} />;
            case 'faceReading': return <FaceReadingPage onSelectConsultant={(consultant) => handleSelectConsultant(consultant, 'faceReading')} />;
            case 'palmReading': return <PalmReadingPage onSelectConsultant={(consultant) => handleSelectConsultant(consultant, 'palmReading')} />;
            case 'laalKitab': return <LaalKitabPage onSelectConsultant={(consultant) => handleSelectConsultant(consultant, 'laalKitab')} />;
            
            // Help & Support View
            case 'helpSupport': return <HelpSupportPage />;

            // Account Views
            case 'myWallet': return <MyWalletPage />;
            case 'orderHistory': return <OrderHistoryPage />;
            case 'myBookings': return <MyBookingsPage />;
            case 'myFavorites': return <MyFavoritesPage onSelectConsultant={(consultant) => handleSelectConsultant(consultant, 'myFavorites')} favoriteConsultantIds={favoriteConsultants} onToggleFavorite={handleToggleFavorite} />;


            // Astrologer Signup Flow
            case 'astrologerSignup': return <AstrologerSignupPage onSubmit={handleAstrologerSignupSubmit} />;
            case 'astrologerSignupConfirmation': return astrologerApplication && <AstrologerSignupConfirmation application={astrologerApplication} onGoHome={goHome} />;

            // Astro Calendar
            case 'astroCalendar': return <AstroCalendarPage />;

            // Live Darshan
            case 'liveDarshan': return <LiveDarshanPage />;

            // Admin Panel - This case is now handled by the top-level conditional rendering
            // case 'admin': return <AdminPanel />;

            default: return <Home setView={setView} onSelectConsultant={(consultant) => handleSelectConsultant(consultant, 'home')} />;
        }
    };

    const showBottomNav = ['home', 'pooja', 'shop', 'remedies', 'consultants'].includes(view);
    const showCartIcon = ![
        'cart', 'checkout', 'orderConfirmation', 
        'bookingForm', 'bookingConfirmation', 
        'yaatraBookingForm', 'yaatraBookingConfirmation', 
        'sewaDonationForm', 'sewaConfirmation',
        'astrologerSignup', 'astrologerSignupConfirmation',
        'chat', 'call', 'meditation', 'bhajan', 'admin'
    ].includes(view);

    if (!isOnboardingComplete) {
        return <OnboardingWizard onComplete={() => setIsOnboardingComplete(true)} />;
    }

    if (view === 'admin') {
        return <AdminPanel onExitAdmin={() => setView('home')} />;
    }

    return (
        <div className="h-screen w-screen flex flex-col font-sans bg-cosmic-latte max-w-md mx-auto shadow-2xl overflow-hidden relative">
            <Sidebar 
                isOpen={isSidebarOpen} 
                onClose={() => setIsSidebarOpen(false)} 
                setView={changeView} 
                activeView={view} 
            />
            <Header 
                title={getHeaderTitle()} 
                showBackButton={view !== 'home'} 
                onBack={handleBack}
                showMenuButton={view === 'home'}
                onMenuClick={() => setIsSidebarOpen(true)}
                onCartClick={showCartIcon ? () => setView('cart') : undefined}
            />
            <main className="flex-grow overflow-y-auto pb-16">
                {renderContent()}
            </main>
            {showBottomNav && <BottomNav activeView={view} setView={changeView} />}
        </div>
    );
};

export default App;
