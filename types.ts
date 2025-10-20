import React from 'react';

export type View = 
    'home' | 'pooja' | 'poojaDetail' | 'shop' | 'remedies' | 'chat' | 'bookingForm' | 
    'bookingConfirmation' | 'yaatra' | 'yaatraDetail' | 'yaatraBookingForm' | 
    'yaatraBookingConfirmation' | 'horoscope' | 'horoscopeDetail' | 
    'matchMakingForm' | 'matchMakingReport' | 'moneyCalculatorForm' | 
    'moneyCalculatorResult' | 'productDetail' | 'cart' | 'checkout' | 'orderConfirmation' | 
    'sewa' | 'sewaDetail' | 'sewaDonationForm' | 'sewaConfirmation' | 'meditation' | 
    'bhajan' | 'gemstoneConsultation' | 'faceReading' | 'palmReading' | 'laalKitab' |
    'consultants' | 'astrologerProfile' | 'astroCalendar' | 'liveDarshan' |
    'kundliForm' | 'kundliReport' | 'call' |
    // Sidebar specific views
    'myWallet' | 'orderHistory' | 'myBookings' | 'myFavorites' |
    'helpSupport' | 'astrologerSignup' | 'astrologerSignupConfirmation' | 'signupAsAstrologer' |
    'liveDarshanDetail' | 'admin';


export interface Consultant {
    id: number;
    name: string;
    specialty: string;
    avatarUrl: string;
    systemInstruction: string;
    bio: string;
    experience: string;
    languages: string[];
    rating: number;
    reviews: number;
}

export interface ChatMessage {
    role: 'user' | 'model';
    text: string;
}

export interface Product {
    id: number;
    name:string;
    description: string;
    price: string;
    imageUrl: string;
    specifications: string[];
    howToUse: string[];
    highlights: string[];
}

export interface CartItem extends Product {
    quantity: number;
}

export interface ShippingDetails {
    name: string;
    address: string;
    city: string;
    state: string;
    postalCode: string;
    phone: string;
}

export interface AstroRemedy {
    id: string;
    name: string;
    description: string;
    icon: React.FC<{ className?: string }>;
}

export interface RemedyCategory {
    name: string;
    remedies: AstroRemedy[];
}


export interface Pooja {
    id: number;
    name: string;
    description: string;
    price: string;
    imageUrl: string;
    details: string[];
    whatsIncluded: string[];
    highlights: string[];
}

export interface BookingDetails {
    pooja: Pooja;
    name: string;
    date: string;
    time: string;
    gotra: string;
}

export interface Yaatra {
    id: number;
    name: string;
    description: string;
    imageUrl: string;
    duration: string;
    bestTimeToVisit: string;
    price: string;
    itinerary: { day: number; description: string }[];
    inclusions: string[];
}

export interface YaatraBookingDetails {
    yaatra: Yaatra;
    name: string;
    travelDate: string;
    numberOfTravelers: number;
    phone: string;
}

export interface Sewa {
    id: number;
    name: string;
    description: string;
    imageUrl: string;
    howItHelps: string[];
}

export interface SewaDonationDetails {
    sewa: Sewa;
    name: string;
    gotra: string;
    amount: number;
}


export interface ZodiacSign {
    id: string;
    name: string;
    dateRange: string;
    icon: React.FC<{ className?: string }>;
}

export type HoroscopePeriod = 'yesterday' | 'today' | 'tomorrow';

export interface Bhajan {
    id: number;
    title: string;
    artist: string;
    imageUrl: string;
    audioUrl: string;
}

export interface Spell {
    id: number;
    name: string;
    description: string;
    price: string;
    imageUrl: string;
}

export interface WalletTransaction {
    id: number;
    type: 'credit' | 'debit';
    description: string;
    amount: number;
    date: string;
    status: 'Success' | 'Pending' | 'Failed';
}

export interface Order {
    id: string;
    date: string;
    totalAmount: number;
    status: 'Delivered' | 'Processing' | 'Cancelled';
    items: CartItem[];
}

// --- Astrologer Signup Types ---
export interface AstrologerApplication {
    personal: {
        fullName: string;
        email: string;
        phone: string;
        profilePicture: File | null;
        bio: string;
    };
    professional: {
        specialty: string;
        experience: number;
        languages: string[];
        qualifications: string;
    };
    legal: {
        availability: string;
        idProof: File | null;
        agreedToTerms: boolean;
    };
}

export interface LiveDarshanStream {
    id: number;
    templeName: string;
    location: string;
    imageUrl: string;
    youtubeVideoId: string;
}

// Base input for Kundli and MatchMaking
export interface KundliInput {
    name: string;
    date: string;
    time: string;
    place: string;
}

// --- Match Making Feature Types ---

export interface MatchMakingInput {
    partner1: KundliInput;
    partner2: KundliInput;
}

export interface AshtakootaDetail {
    kootaName: string;
    obtainedScore: number;
    maxScore: number;
    description: string;
}

export interface MangalDoshaMatch {
    partner1Dosha: boolean;
    partner2Dosha: boolean;
    conclusion: string;
    isCancelled: boolean;
}

export interface MatchMakingReportData {
    gunaMilanScore: number;
    ashtakootaTable: AshtakootaDetail[];
    mangalDoshaAnalysis: MangalDoshaMatch;
    overallConclusion: string;
    strengths: string;
    weaknesses: string;
}

// --- Money Calculator Feature Types ---

export interface MoneyCalculatorInput {
    name: string;
    age: number;
    monthlyIncome: number;
    monthlyExpenses: number;
    currentSavings: number;
    financialGoal: string;
}

export interface MoneyCalculatorReportData {
    financialHealthScore: number;
    overallSummary: string;
    strengths: string[];
    weaknesses: string[];
    investmentAdvice: string;
    auspiciousPeriods: string;
}

export interface MyBooking {
    id: string;
    type: 'Pooja' | 'Yaatra' | 'Sewa Donation';
    name: string;
    date: string;
    status: 'Upcoming' | 'Completed' | 'Cancelled';
    imageUrl: string;
    amount: string;
}

export interface AstroEvent {
    date: string; // YYYY-MM-DD format
    name: string;
    type: 'Festival' | 'Astrological Event';
    description: string;
}

// --- Kundli Report Feature Types ---
export interface BasicDetails {
    lagna: string;
    lagnaLord: string;
    rashi: string;
    rashiLord: string;
    nakshatra: string;
    nakshatraLord: string;
    tithi: string;
    karana: string;
    yoga: string;
    varna: string;
    vashya: string;
    gana: string;
    yoni: string;
    nadi: string;
    sunSign: string;
    moonSign: string;
}

export interface PlanetaryPosition {
    planet: string;
    sign: string;
    house: number;
    degrees: string;
    nakshatra: string;
    nakshatraPada: number;
    state: string;
}

export interface AstroChartData {
    signs: {
        signName: string;
        planets: string[];
    }[];
}


export interface Dosha {
    name: string;
    isPresent: boolean;
    description: string;
    remedy: string;
}

export interface Yoga {
    name: string;
    description: string;
}

export interface LifePrediction {
    category: 'Personality' | 'Career' | 'Finance' | 'Health' | 'Marriage';
    prediction: string;
}

export interface DashaPeriod {
    planet: string;
    startDate: string;
    endDate: string;
}

export interface RemedyRecommendation {
    type: 'Gemstone' | 'Mantra' | 'Charity' | 'Puja';
    recommendation: string;
    details: string;
}

export interface KundliReportData {
    basicDetails: BasicDetails;
    planetaryPositions: PlanetaryPosition[];
    lagnaChart: AstroChartData;
    navamsaChart: AstroChartData;
    doshas: Dosha[];
    yogas: Yoga[];
    predictions: LifePrediction[];
    majorDashaPeriods: DashaPeriod[];
    remedies: RemedyRecommendation[];
}

export interface OnboardingData {
    name: string;
    phone: string;
    dob: string;
    tob: string;
    pob: string;
}