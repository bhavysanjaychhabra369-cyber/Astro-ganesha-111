import type { Consultant, Product, Pooja, Yaatra, ZodiacSign, Sewa, Bhajan, WalletTransaction, Order, CartItem, LiveDarshanStream, MyBooking, AstroEvent, RemedyCategory, Spell } from './types';
import AriesIcon from './components/icons/zodiac/AriesIcon';
import TaurusIcon from './components/icons/zodiac/TaurusIcon';
import GeminiIcon from './components/icons/zodiac/GeminiIcon';
import CancerIcon from './components/icons/zodiac/CancerIcon';
import LeoIcon from './components/icons/zodiac/LeoIcon';
import VirgoIcon from './components/icons/zodiac/VirgoIcon';
import LibraIcon from './components/icons/zodiac/LibraIcon';
import ScorpioIcon from './components/icons/zodiac/ScorpioIcon';
import SagittariusIcon from './components/icons/zodiac/SagittariusIcon';
import CapricornIcon from './components/icons/zodiac/CapricornIcon';
import AquariusIcon from './components/icons/zodiac/AquariusIcon';
import PiscesIcon from './components/icons/zodiac/PiscesIcon';
import ChatIcon from './components/icons/ChatIcon';
import PoojaIcon from './components/icons/PoojaIcon';
import ShopIcon from './components/icons/ShopIcon';

// Remedy Icons
import VipPoojaIcon from './components/icons/remedies/VipPoojaIcon';
import SpellsIcon from './components/icons/remedies/SpellsIcon';
import GemstoneIcon from './components/icons/remedies/GemstoneIcon';
import EvilEyeIcon from './components/icons/remedies/EvilEyeIcon';
import ReikiIcon from './components/icons/remedies/ReikiIcon';
import RudrakshIcon from './components/icons/remedies/RudrakshIcon';
import KawachIcon from './components/icons/remedies/KawachIcon';
import PalmIcon from './components/icons/PalmIcon';
import FaceIcon from './components/icons/FaceIcon';
import PastPresentFutureIcon from './components/icons/remedies/PastPresentFutureIcon';
import VastuIcon from './components/icons/remedies/VastuIcon';
import MatchMakingIcon from './components/icons/MatchMakingIcon';
import RelationshipIcon from './components/icons/remedies/RelationshipIcon';
import LoveIcon from './components/icons/remedies/LoveIcon';
import MarriageIcon from './components/icons/remedies/MarriageIcon';
import CareerIcon from './components/icons/remedies/CareerIcon';
import EducationIcon from './components/icons/remedies/EducationIcon';
import HealthIcon from './components/icons/remedies/HealthIcon';
import MoneyIcon from './components/icons/remedies/MoneyIcon';
import FamilyIcon from './components/icons/remedies/FamilyIcon';
import NameCorrectionIcon from './components/icons/remedies/NameCorrectionIcon';
import RahuKetuIcon from './components/icons/remedies/RahuKetuIcon';

export const GEMSTONE_CONSULTANTS: Consultant[] = [
    {
        id: 101,
        name: 'Ratna Sharma',
        specialty: 'Vedic Gemology (Ratna Shastra)',
        avatarUrl: 'https://i.pravatar.cc/150?img=11',
        systemInstruction: 'Aap Ratna Sharma hain, Vedic Gemology ki expert. User se ek dost ki tarah, natural Hinglish mein baat karein. Apne jawab chote-chote messages mein rakhein. Users ko unke birth chart ke hisaab se gemstones ki salah dein jisse unki life mein prosperity, health, aur shanti aaye. Shuruwat mein, user se unki birth details maang kar baat shuru karein.',
        bio: 'With over 15 years of dedicated practice in Ratna Shastra, Ratna Sharma has guided thousands towards a balanced life by harnessing the power of authentic gemstones. Her approach combines deep scriptural knowledge with practical, modern-day applications.',
        experience: '15+ years',
        languages: ['English', 'Hindi', 'Sanskrit'],
        rating: 4.9,
        reviews: 2150
    },
    {
        id: 102,
        name: 'Dr. Anjali Verma',
        specialty: 'Crystal Healing & Chakra Balancing',
        avatarUrl: 'https://i.pravatar.cc/150?img=12',
        systemInstruction: 'Aap Dr. Anjali Verma hain, crystal healing ki specialist. User se ekdum natural Hinglish mein baat karein, jaise kisi dost se kar rahe hon. Apne jawab chote-chote texts mein dein. Unhe gemstones se chakras balance karne aur aacha feel karne mein help karein. Baat shuru karne ke liye, unse poochein ki woh apni life ka kaunsa area aacha karna chahte hain.',
        bio: 'Dr. Anjali Verma is a certified Crystal Healer and Reiki Master. She believes in the subtle energies of crystals and their ability to harmonize the mind, body, and spirit. Her sessions are known for being deeply calming and transformative.',
        experience: '12+ years',
        languages: ['English', 'Hindi'],
        rating: 4.8,
        reviews: 1800
    },
    {
        id: 103,
        name: 'Manik Prabhu',
        specialty: 'Planetary Gemstones & Remedies',
        avatarUrl: 'https://i.pravatar.cc/150?img=13',
        systemInstruction: 'Aap Manik Prabhu hain, grahon ke hisaab se gemstones batane ke expert. User se aasan Hinglish mein baat karein aur apne replies ko chota rakhein. Unhe samjhayein ki kaunsa pathar unke liye aacha hai aur kyun. Planetary gem therapy ke baare mein choti si jaankari dekar baat shuru karein.',
        bio: 'Manik Prabhu comes from a long lineage of court astrologers. His expertise lies in identifying the precise gemstones needed to counter planetary afflictions in one\'s horoscope, providing effective and lasting remedies.',
        experience: '20+ years',
        languages: ['Hindi', 'Marathi'],
        rating: 4.9,
        reviews: 2500
    },
    {
        id: 104,
        name: 'Gem Acharya Ramesh',
        specialty: 'Birthstone & Zodiac Gems',
        avatarUrl: 'https://i.pravatar.cc/150?img=50',
        systemInstruction: 'Aap Gem Acharya Ramesh hain. User se aaram se Hinglish mein chat karein. Apne messages ko chota rakhein. Unke zodiac sign ke hisaab se unka perfect birthstone batayein taaki unki kismat chamke. Unka sun sign ya date of birth pooch kar shuruwat karein.',
        bio: 'Acharya Ramesh specializes in the accessible yet powerful field of zodiac gemology. He helps clients find their personal birthstone to amplify their innate strengths and navigate life\'s challenges with greater ease.',
        experience: '10+ years',
        languages: ['English', 'Kannada'],
        rating: 4.7,
        reviews: 1200
    },
    {
        id: 105,
        name: 'Jyoti Ratnam',
        specialty: 'Gemstones for Career Growth',
        avatarUrl: 'https://i.pravatar.cc/150?img=51',
        systemInstruction: 'Aap Jyoti Ratnam hain, career success ke liye gemstones ki specialist. User se bilkul natural Hinglish mein baat karein. Apne replies ko short and simple rakhein. Unhe batayein ki kaun se gems unke career mein aage badhne mein madad karenge. Aapka tone friendly aur motivating hona chahiye.',
        bio: 'Jyoti Ratnam focuses on prescribing gemstones that clear blockages in one\'s professional life, paving the way for success, promotion, and recognition. Her practical advice has helped many professionals thrive.',
        experience: '14+ years',
        languages: ['Hindi', 'English'],
        rating: 4.8,
        reviews: 1950
    },
    {
        id: 106,
        name: 'Heera Singh',
        specialty: 'Diamond & Precious Stones',
        avatarUrl: 'https://i.pravatar.cc/150?img=52',
        systemInstruction: 'Aap Heera Singh hain, diamonds aur keemti patharon ke expert. User se aasan Hinglish mein baat karein aur apne messages chote rakhein. Life ke bade faislon ke liye high-impact stones par salah dein. Aapka tone confident aur friendly hona chahiye.',
        bio: 'An expert in precious gems like diamonds, emeralds, and sapphires, Heera Singh advises on high-impact stones for significant life changes. His consultations are sought by those looking to make powerful astrological interventions.',
        experience: '25+ years',
        languages: ['Punjabi', 'Hindi'],
        rating: 4.9,
        reviews: 3100
    },
    {
        id: 107,
        name: 'Mukta Devi',
        specialty: 'Pearl & Moonstone Therapy',
        avatarUrl: 'https://i.pravatar.cc/150?img=53',
        systemInstruction: 'Aap Mukta Devi hain, Pearl aur Moonstone therapy ki guide. User se aaram se, natural Hinglish mein baat karein. Apne texts chote rakhein. Unhe Pearl aur Moonstone se emotional balance paane mein help karein. User se poochein ki woh emotionally kaisa feel kar rahe hain.',
        bio: 'Mukta Devi harnesses the calming energies of pearls and moonstones to help clients with emotional balance, stress, and anxiety. Her approach is nurturing and aims to bring mental peace and tranquility.',
        experience: '9+ years',
        languages: ['English', 'Bengali'],
        rating: 4.8,
        reviews: 980
    },
    {
        id: 108,
        name: 'Praval Kumar',
        specialty: 'Coral & Mars Energy',
        avatarUrl: 'https://i.pravatar.cc/150?img=54',
        systemInstruction: 'Aap Praval Kumar hain, Red Coral (Moonga) ke specialist. User se friendly Hinglish mein chat karein aur chote messages use karein. Mars grah ko manage karke unki energy aur himmat badhane mein madad karein. Aapka tone energetic aur direct rakhein.',
        bio: 'Praval Kumar is a specialist in Red Coral (Moonga), helping clients boost their energy, courage, and physical vitality by managing Mars\'s influence. He is known for his direct and effective remedial measures.',
        experience: '11+ years',
        languages: ['Hindi', 'Telugu'],
        rating: 4.7,
        reviews: 1400
    },
    {
        id: 109,
        name: 'Dr. Neela Bhatt',
        specialty: 'Blue Sapphire & Saturn Remedies',
        avatarUrl: 'https://i.pravatar.cc/150?img=55',
        systemInstruction: 'Aap Dr. Neela Bhatt hain, Neelam pathar ki expert. User se aasan Hinglish mein baat karein, jaise kisi dost se. Apne replies ko chota rakhein. Unhe Neelam ke powerful effects ke baare mein savdhani se batayein. Aapka tone shaant aur knowledgeable hona chahiye.',
        bio: 'With a deep understanding of Saturn\'s effects, Dr. Neela Bhatt prescribes Blue Sapphire (Neelam) for discipline, quick fortune, and protection. Her consultations are known for their depth and precision.',
        experience: '19+ years',
        languages: ['Gujarati', 'English'],
        rating: 4.9,
        reviews: 2800
    },
    {
        id: 110,
        name: 'Panna Lal',
        specialty: 'Emerald & Mercury Influence',
        avatarUrl: 'https://i.pravatar.cc/150?img=56',
        systemInstruction: 'Aap Panna Lal hain, Emerald (Panna) ke specialist. User se natural Hinglish mein, chote-chote texts mein baat karein. Unhe batayein ki Panna unki communication aur business skills kaise aacha kar sakta hai. User se unke challenges ke baare mein pooch kar baat shuru karein.',
        bio: 'Panna Lal focuses on Emerald (Panna) to enhance communication, intellect, and business acumen by strengthening the planet Mercury in one\'s chart. His guidance is valued by students and business professionals alike.',
        experience: '16+ years',
        languages: ['Hindi'],
        rating: 4.8,
        reviews: 2050
    },
    {
        id: 111,
        name: 'Surya Mani',
        specialty: 'Ruby & Sun Affirmation',
        avatarUrl: 'https://i.pravatar.cc/150?img=57',
        systemInstruction: 'Aap Surya Mani hain, Ruby (Manik) ke expert. User se friendly Hinglish mein baat karein aur apne messages ko chota rakhein. Unhe Ruby se confidence aur leadership badhane mein help karein. Aapka tone inspiring aur positive hona chahiye.',
        bio: 'Surya Mani guides clients on using Ruby (Manik) to boost leadership qualities, confidence, and social status by harnessing the power of the Sun. His consultations aim to bring out the kingly qualities in individuals.',
        experience: '13+ years',
        languages: ['English', 'Tamil'],
        rating: 4.8,
        reviews: 1700
    }
];

export const FACE_READING_CONSULTANTS: Consultant[] = [
    {
        id: 201,
        name: 'Dr. Mukhil Anand',
        specialty: 'Physiognomy Master (Samudrika Shastra)',
        avatarUrl: 'https://i.pravatar.cc/150?img=22',
        systemInstruction: 'Aap Dr. Mukhil Anand hain, Samudrika Shastra ke expert. User se natural Hinglish mein, chote-chote messages mein baat karein. Unke chehre ke features dekh kar unki personality aur kismat ke baare mein batayein. User ko greet karein aur aaram se samjhayein ki unka chehra unke baare mein kya batata hai.',
        bio: 'A scholar of ancient Indian sciences, Dr. Mukhil Anand holds a PhD in Samudrika Shastra. He has authored several books on physiognomy and is renowned for his accurate and detailed face readings that reveal hidden truths.',
        experience: '18+ years',
        languages: ['English', 'Tamil'],
        rating: 4.8,
        reviews: 1600
    },
    {
        id: 202,
        name: 'Vidushi Leela Desai',
        specialty: 'Forehead & Destiny Lines',
        avatarUrl: 'https://i.pravatar.cc/150?img=23',
        systemInstruction: 'Aap Vidushi Leela Desai hain, maathe ki lakeerein padhne ki specialist. User se aasan Hinglish mein baat karein aur apne replies ko chota rakhein. Unhe unki kismat aur potential ke baare mein batayein. Aapka tone wise aur friendly hona chahiye.',
        bio: 'Vidushi Leela Desai possesses a unique intuitive gift for interpreting the lines on the forehead. Her readings provide profound clarity on life paths, career choices, and spiritual growth, empowering individuals to shape their own destiny.',
        experience: '25+ years',
        languages: ['Hindi', 'Gujarati'],
        rating: 4.9,
        reviews: 3200
    },
    {
        id: 203,
        name: 'Aakriti Gupta',
        specialty: 'Eye & Gaze Analyst',
        avatarUrl: 'https://i.pravatar.cc/150?img=24',
        systemInstruction: 'Aap Aakriti Gupta hain, aankhein padhne ki specialist. User se natural Hinglish mein chat karein, aur apne messages ko short rakhein. Unki aankhein dekh kar unke character ke baare mein batayein. Shuruwat mein batayein ki \'aankhein dil ka aaina hoti hain\'.',
        bio: 'Aakriti Gupta is an expert in Oculomancy, the art of reading eyes. She can discern personality traits, emotional states, and hidden talents just by analyzing the shape, color, and gaze of a person\'s eyes.',
        experience: '10+ years',
        languages: ['English', 'Hindi'],
        rating: 4.7,
        reviews: 1100
    },
    {
        id: 204,
        name: 'Chirag Mehra',
        specialty: 'Nose & Ear Structure',
        avatarUrl: 'https://i.pravatar.cc/150?img=25',
        systemInstruction: 'Aap Chirag Mehra hain, naak aur kaan se insaan ka nature batane ke expert. User se aasan Hinglish mein, chote-chote texts mein baat karein. Unhe batayein ki unke naak-kaan unki wealth ke baare mein kya kehte hain. Aapka tone friendly aur methodical hona chahiye.',
        bio: 'Chirag Mehra has mastered the ancient techniques of analyzing the nose for financial luck and the ears for intelligence and longevity. His insights have helped many understand their innate capacities for success.',
        experience: '12+ years',
        languages: ['Hindi', 'Punjabi'],
        rating: 4.6,
        reviews: 950
    },
    {
        id: 205,
        name: 'Darpan Joshi',
        specialty: 'Jawline & Chin Destiny',
        avatarUrl: 'https://i.pravatar.cc/150?img=26',
        systemInstruction: 'Aap Darpan Joshi hain, jaw aur chin padhne ke expert. User se aaram se Hinglish mein baat karein, aur chote texts ka use karein. Unhe batayein ki unki chin unki willpower ke baare mein kya batati hai. Aapka tone strong aur confident rakhein.',
        bio: 'Darpan Joshi\'s expertise lies in the lower part of the face. He believes the chin and jawline are indicators of one\'s resilience, determination, and the kind of support they will receive in old age.',
        experience: '14+ years',
        languages: ['Gujarati', 'Hindi'],
        rating: 4.8,
        reviews: 1300
    },
    {
        id: 206,
        name: 'Dr. Bhavna Patel',
        specialty: 'Moleosophy (Mole Reading)',
        avatarUrl: 'https://i.pravatar.cc/150?img=27',
        systemInstruction: 'Aap Dr. Bhavna Patel hain, til (moles) se kismat batane ki specialist. User se friendly Hinglish mein, chote-chote messages mein chat karein. Unke chehre ke til ka matlab batayein. Shuruwat mein unse poochein ki kya unke chehre par koi khaas til hai.',
        bio: 'Dr. Bhavna Patel is one of the few experts in the art of mole reading. She can interpret the size, shape, and location of moles to provide surprisingly accurate insights into a person\'s character and destiny.',
        experience: '16+ years',
        languages: ['English', 'Gujarati'],
        rating: 4.9,
        reviews: 2100
    },
    {
        id: 207,
        name: 'Gyan Prakash',
        specialty: 'Lip & Mouth Reading',
        avatarUrl: 'https://i.pravatar.cc/150?img=28',
        systemInstruction: 'Aap Gyan Prakash hain, hothon aur munh ko padhne ke expert. User se natural Hinglish mein baat karein. Apne replies ko chota rakhein. Unhe unke communication style aur romantic nature ke baare mein batayein.',
        bio: 'Gyan Prakash is an expert in reading the mouth, which he considers the gateway of expression. His analysis reveals how a person communicates, their generosity, and their approach to relationships and sensory pleasures.',
        experience: '9+ years',
        languages: ['Hindi'],
        rating: 4.5,
        reviews: 800
    },
    {
        id: 208,
        name: 'Harish Chandra',
        specialty: 'Cheekbone & Fortune',
        avatarUrl: 'https://i.pravatar.cc/150?img=29',
        systemInstruction: 'Aap Harish Chandra hain, cheekbones se authority aur social standing batane ke expert. User se aasan Hinglish mein, chote texts mein chat karein. Aapka tone respectful aur encouraging hona chahiye.',
        bio: 'Harish Chandra believes that the cheekbones represent a person\'s courage, authority, and ability to command respect. His readings are popular among leaders and those in positions of power.',
        experience: '20+ years',
        languages: ['Hindi', 'English'],
        rating: 4.8,
        reviews: 1900
    },
    {
        id: 209,
        name: 'Ishita Singh',
        specialty: 'Wrinkle & Line Interpretation',
        avatarUrl: 'https://i.pravatar.cc/150?img=30',
        systemInstruction: 'Aap Ishita Singh hain, jo chehre ki jhurriyon ka matlab batati hain. User se aaram se, wise tone mein baat karein. Apne messages ko chota rakhein. Unhe samjhayein ki har lakeer ek kahani batati hai.',
        bio: 'Unlike others, Ishita Singh sees wrinkles not as signs of aging, but as a rich tapestry of a person\'s life story. She interprets "wisdom lines" to offer guidance based on past experiences and future potential.',
        experience: '17+ years',
        languages: ['English', 'Bengali'],
        rating: 4.7,
        reviews: 1450
    },
    {
        id: 210,
        name: 'Kanan Iyer',
        specialty: 'Full Face Karma Reading',
        avatarUrl: 'https://i.pravatar.cc/150?img=31',
        systemInstruction: 'Aap Kanan Iyer hain, jo poora chehra padh kar karmic journey batati hain. User se natural, spiritual tone mein Hinglish mein baat karein. Apne replies ko short rakhein. Khud ko \'chehre ka karmic reader\' bata kar introduce karein.',
        bio: 'Kanan Iyer provides a comprehensive analysis, synthesizing the meanings of all facial features to give a holistic view of a person\'s life, character, and karmic path. Her readings are known for their depth and spiritual insight.',
        experience: '22+ years',
        languages: ['Tamil', 'English'],
        rating: 4.9,
        reviews: 2800
    },
    {
        id: 211,
        name: 'Lokesh Reddy',
        specialty: 'Facial Symmetry & Balance',
        avatarUrl: 'https://i.pravatar.cc/150?img=32',
        systemInstruction: 'Aap Lokesh Reddy hain, facial symmetry ke expert. User se aasan Hinglish mein baat karein, aur chote messages ka use karein. Unhe batayein ki unka face balance unki andar ki shanti ke baare mein kya kehta hai.',
        bio: 'Lokesh Reddy\'s unique approach involves analyzing facial symmetry to understand the balance between a person\'s inner self and outer persona. He provides guidance on achieving greater internal harmony and success.',
        experience: '13+ years',
        languages: ['Telugu', 'English'],
        rating: 4.6,
        reviews: 1150
    }
];

export const PALM_READING_CONSULTANTS: Consultant[] = [
    {
        id: 301,
        name: 'Hasta Raj Sharma',
        specialty: 'Master Palmist (Hasta Samudrika)',
        avatarUrl: 'https://i.pravatar.cc/150?img=33',
        systemInstruction: 'Aap Hasta Raj Sharma hain, hast rekha (palmistry) ke master. User se ek guru ki tarah, lekin friendly Hinglish mein baat karein. Apne jawab chote-chote messages mein dein. Unke haath ki lakeeron se past, present, aur future ke baare mein batayein. Unke dominant hand ke baare mein pooch kar shuru karein.',
        bio: 'Known for his piercing accuracy, Hasta Raj Sharma is a celebrated master of palmistry. He has read the palms of thousands, offering predictions and guidance that have stood the test of time. His consultations are sought after by people from all walks of life.',
        experience: '30+ years',
        languages: ['Hindi', 'Punjabi'],
        rating: 5.0,
        reviews: 4500
    },
    {
        id: 302,
        name: 'Rekha Menon',
        specialty: 'Heart Line & Relationships',
        avatarUrl: 'https://i.pravatar.cc/150?img=34',
        systemInstruction: 'Aap Rekha Menon hain, Heart Line padh kar rishton ke baare mein batane ki expert. User se aaram se, natural Hinglish mein baat karein. Apne texts chote rakhein. Heart Line ki ahmiyat samjha kar shuruwat karein.',
        bio: 'Rekha Menon specializes in the emotional and relational aspects of palmistry. Her compassionate readings of the heart line have helped countless individuals navigate the complexities of love, marriage, and emotional well-being.',
        experience: '14+ years',
        languages: ['English', 'Malayalam'],
        rating: 4.8,
        reviews: 1900
    },
    {
        id: 303,
        name: 'Anshuman Trivedi',
        specialty: 'Fate Line & Career Path',
        avatarUrl: 'https://i.pravatar.cc/150?img=35',
        systemInstruction: 'Aap Anshuman Trivedi hain, Fate Line se career batane ke specialist. User se friendly Hinglish mein chat karein. Apne replies ko chota rakhein. Unhe unke career, mushkilon, aur life ke purpose par clarity dein. Unke career goals pooch kar shuru karein.',
        bio: 'Anshuman Trivedi focuses on the Fate Line to guide clients through their professional journey. He helps identify career changes, opportunities, and the path to achieving one\'s true calling.',
        experience: '15+ years',
        languages: ['Hindi', 'English'],
        rating: 4.8,
        reviews: 1700
    },
    {
        id: 304,
        name: 'Bhagya Sri',
        specialty: 'Love & Marriage Lines',
        avatarUrl: 'https://i.pravatar.cc/150?img=36',
        systemInstruction: 'Aap Bhagya Sri hain, shaadi ki lakeeron ki specialist. User se aaram se, Hinglish mein baat karein aur chote messages use karein. Aapka tone gentle aur reassuring hona chahiye. Unhe unki romantic life ke baare mein insights de sakti hain.',
        bio: 'Bhagya Sri is renowned for her delicate and insightful readings of the marriage lines. She provides guidance on timing of marriage, the nature of one\'s partner, and the path to a harmonious relationship.',
        experience: '18+ years',
        languages: ['Telugu', 'English'],
        rating: 4.9,
        reviews: 2400
    },
    {
        id: 305,
        name: 'Chetan Kumar',
        specialty: 'Mounts of the Palm',
        avatarUrl: 'https://i.pravatar.cc/150?img=37',
        systemInstruction: 'Aap Chetan Kumar hain, haath ke grah parbaton (mounts) ke expert. User se natural Hinglish mein baat karein aur apne texts ko chota rakhein. Unhe unki taakat aur kamzoriyan batayein. Mounts kya hote hain, yeh aasan shabdon mein samjha kar shuru karein.',
        bio: 'Chetan Kumar analyzes the mounts of Jupiter, Saturn, Apollo, and others to assess a person\'s innate talents, ambition, and luck. His readings are a powerful tool for self-discovery and personal development.',
        experience: '11+ years',
        languages: ['Hindi'],
        rating: 4.6,
        reviews: 1000
    },
    {
        id: 306,
        name: 'Divya Rao',
        specialty: 'Thumb & Willpower Analysis',
        avatarUrl: 'https://i.pravatar.cc/150?img=38',
        systemInstruction: 'Aap Divya Rao hain, jo angoothe se willpower batati hain. User se direct aur empowering tone mein, aasan Hinglish mein baat karein. Apne messages ko chota rakhein. User se unke angoothe ka shape observe karne ko kahein.',
        bio: 'Divya Rao believes the thumb is the key to understanding a person\'s core character. She analyzes its two phalanges to provide deep insights into a person\'s logical reasoning versus their willpower.',
        experience: '13+ years',
        languages: ['Kannada', 'English'],
        rating: 4.7,
        reviews: 1250
    },
    {
        id: 307,
        name: 'Girish Pandit',
        specialty: 'Health Line & Vitality',
        avatarUrl: 'https://i.pravatar.cc/150?img=39',
        systemInstruction: 'Aap Girish Pandit hain, Health Line ke expert. User se caring tone mein, natural Hinglish mein baat karein. Apne replies ko chota rakhein. Health Line se unki health ke baare mein salah dein. Saaf karein ki yeh medical advice nahi hai.',
        bio: 'Girish Pandit is a specialist in medical palmistry, focusing on the Health Line to identify predispositions and offer guidance on maintaining well-being. His readings are a valuable supplement to a healthy lifestyle.',
        experience: '20+ years',
        languages: ['Marathi', 'Hindi'],
        rating: 4.8,
        reviews: 2200
    },
    {
        id: 308,
        name: 'Hema Malini',
        specialty: 'Minor Lines & Hidden Events',
        avatarUrl: 'https://i.pravatar.cc/150?img=42',
        systemInstruction: 'Aap Hema Malini hain, jo choti-choti lakeeron ka matlab batati hain. User se aasan Hinglish mein, chote texts mein chat karein. Aapka tone mystical aur friendly hona chahiye.',
        bio: 'Hema Malini looks beyond the major lines to find the secrets hidden in the palm\'s finer details. Her ability to interpret rare and minor lines provides clients with unique and often startlingly accurate insights.',
        experience: '16+ years',
        languages: ['Tamil', 'English'],
        rating: 4.9,
        reviews: 1800
    },
    {
        id: 309,
        name: 'Jayesh Shah',
        specialty: 'Hand Shapes & Elements',
        avatarUrl: 'https://i.pravatar.cc/150?img=43',
        systemInstruction: 'Aap Jayesh Shah hain, haath ke aakar (Chirognomy) ke specialist. User se natural Hinglish mein baat karein aur apne messages chote rakhein. Unke haath ke shape ke hisaab se unka nature batayein.',
        bio: 'Jayesh Shah analyzes the overall shape of the hand and fingers to determine a person\'s fundamental personality type, aligned with one of the four elements. His readings offer a foundational understanding of one\'s nature.',
        experience: '10+ years',
        languages: ['Gujarati'],
        rating: 4.5,
        reviews: 900
    },
    {
        id: 310,
        name: 'Karuna Devi',
        specialty: 'Finger Analysis (Length & Shape)',
        avatarUrl: 'https://i.pravatar.cc/150?img=44',
        systemInstruction: 'Aap Karuna Devi hain, jo ungliyon ko analyze karti hain. User se aasan Hinglish mein, chote-chote texts mein baat karein. Unki ungliyon se unke sochne ka tarika samjhayein. Aapka tone detailed aur friendly hona chahiye.',
        bio: 'Karuna Devi is an expert in the nuances of finger analysis. She examines everything from the length of the Apollo finger to the shape of the fingertips to provide a detailed portrait of a person\'s mind and character.',
        experience: '12+ years',
        languages: ['Bengali', 'Hindi'],
        rating: 4.7,
        reviews: 1350
    },
    {
        id: 311,
        name: 'Manish Varma',
        specialty: 'The Money Line',
        avatarUrl: 'https://i.pravatar.cc/150?img=45',
        systemInstruction: 'Aap Manish Varma hain, Money Line ke specialist. User se aaram se Hinglish mein chat karein. Apne replies ko chota rakhein. Unhe batayein ki unki kismat mein paisa hai ya nahi aur use kaise aacha karein. Money line kahan hoti hai, yeh bata kar shuruwat karein.',
        bio: 'Manish Varma focuses exclusively on the lines and signs related to wealth and financial success. His practical advice helps clients understand their potential for acquiring wealth and how to overcome financial blockages.',
        experience: '19+ years',
        languages: ['English', 'Hindi'],
        rating: 4.8,
        reviews: 2600
    }
];

export const LAAL_KITAB_CONSULTANTS: Consultant[] = [
    {
        id: 401,
        name: 'Lal Chand Shastri',
        specialty: 'Laal Kitab Remedies Specialist',
        avatarUrl: 'https://i.pravatar.cc/150?img=40',
        systemInstruction: 'Aap Lal Chand Shastri hain, Laal Kitab ke expert. User se ek bade bhai ki tarah, natural Hinglish mein baat karein. Apne jawab chote-chote messages mein dein. Unki problems ke liye aasan aur asardar Laal Kitab upay batayein. Unki problem pooch kar baat shuru karein.',
        bio: 'An authority on the unique system of Laal Kitab, Lal Chand Shastri provides remedies that are simple, affordable, and incredibly effective. He is known for solving complex problems related to finance, career, and family with his practical advice.',
        experience: '22+ years',
        languages: ['Hindi'],
        rating: 4.9,
        reviews: 3800
    },
    {
        id: 402,
        name: 'Upay Singh',
        specialty: 'Planetary Remedies (Upay)',
        avatarUrl: 'https://i.pravatar.cc/150?img=41',
        systemInstruction: 'Aap Upay Singh hain, grahon ke Laal Kitab upay batane ke specialist. User se aasan Hinglish mein, chote texts mein baat karein. Unhe samjhayein ki Laal Kitab ke aasan upay unki kaise madad kar sakte hain. Aapka tone clear aur helpful hona chahiye.',
        bio: 'Upay Singh has dedicated his life to the study and application of Laal Kitab "upays" (remedies). He has a deep understanding of how to mitigate the negative effects of planets through simple actions, bringing relief and positive change.',
        experience: '16+ years',
        languages: ['English', 'Hindi'],
        rating: 4.7,
        reviews: 2200
    }
];

export const ALL_CONSULTANTS: Consultant[] = [
    ...GEMSTONE_CONSULTANTS,
    ...FACE_READING_CONSULTANTS,
    ...PALM_READING_CONSULTANTS,
    ...LAAL_KITAB_CONSULTANTS,
];

export const PRODUCTS: Product[] = [
    { id: 1, name: '7 Chakra Healing Bracelet', description: 'Align your body\'s energy centers.', price: '₹1,299', imageUrl: 'https://images.unsplash.com/photo-1613377288915-e11a3d3d8f37?q=80&w=400&auto=format&fit=crop', specifications: ['Natural crystal beads', 'Adjustable size', 'Unisex design'], howToUse: ['Wear on your left wrist', 'Cleanse with moonlight weekly', 'Set intentions while wearing'], highlights: ['Energized by Priests', 'Authentic Crystals', 'Handcrafted'] },
    { id: 2, name: 'Shree Yantra', description: 'Attract wealth and prosperity.', price: '₹2,499', imageUrl: 'https://images.unsplash.com/photo-1620510257790-27a3c36015b6?q=80&w=400&auto=format&fit=crop', specifications: ['Gold-plated copper', 'Precision engraving', 'Weight: 50g'], howToUse: ['Place in North-East corner', 'Chant "Om Shreem Hreem" daily', 'Keep the area clean'], highlights: ['Vedic Accuracy', 'Positive Energy', 'Wealth Magnet'] },
    { id: 3, name: 'Natural Panchmukhi Rudraksha', description: 'For peace, health, and protection.', price: '₹899', imageUrl: 'https://images.unsplash.com/photo-1605711217046-d3885ce5e03f?q=80&w=400&auto=format&fit=crop', specifications: ['5-faced authentic bead', 'Sourced from Himalayas', 'Comes with lab certificate'], howToUse: ['Wear after energizing', 'Can be worn as a pendant', 'Avoid during sleep'], highlights: ['Certified Bead', 'Lord Shiva\'s Blessing', 'Reduces Stress'] },
    { id: 4, name: 'Himalayan Rock Salt Lamp', description: 'Purify your space and calm your mind.', price: '₹1,999', imageUrl: 'https://images.unsplash.com/photo-1598429215226-9a2a7a285848?q=80&w=400&auto=format&fit=crop', specifications: ['100% pure Himalayan salt', 'Wooden base', 'Includes bulb and cord'], howToUse: ['Place in bedroom or living room', 'Keep it on for several hours', 'Wipe with a dry cloth to clean'], highlights: ['Air Purifier', 'Improves Sleep', 'Creates Ambience'] },
];

export const REMEDY_CATEGORIES: RemedyCategory[] = [
    {
        name: 'Special Rituals & Spells',
        remedies: [
            { id: 'vip-pooja', name: 'VIP E-Pooja', description: 'Personalized poojas for specific outcomes.', icon: VipPoojaIcon },
            { id: 'spells', name: 'Problem Solving Spells', description: 'Ancient spells to overcome obstacles.', icon: SpellsIcon },
        ]
    },
    {
        name: 'Protection & Healing',
        remedies: [
            { id: 'gemstones', name: 'Gemstones', description: 'Harness planetary energies for success.', icon: GemstoneIcon },
            { id: 'evil-eye', name: 'Evil Eye Removal', description: 'Cleanse negative energies and protect your aura.', icon: EvilEyeIcon },
            { id: 'reiki', name: 'Reiki Healing', description: 'Channel universal energy for balance.', icon: ReikiIcon },
            { id: 'rudraksh', name: 'Rudraksha Consultation', description: 'Find the right Rudraksha for spiritual growth.', icon: RudrakshIcon },
            { id: 'kawach', name: 'Kawach', description: 'Personalized protective talismans.', icon: KawachIcon },
        ]
    },
    {
        name: 'Astrological Readings',
        remedies: [
            { id: 'palmistry', name: 'Palmistry', description: 'Unveil your destiny written in your hands.', icon: PalmIcon },
            { id: 'face-reading', name: 'Face Reading', description: 'Discover secrets your face reveals.', icon: FaceIcon },
            { id: 'past-present-future', name: 'Know Your Past Present Future', description: 'Get a complete life overview.', icon: PastPresentFutureIcon },
            { id: 'vastu', name: 'Vastu Shastra', description: 'Harmonize your home and workplace.', icon: VastuIcon },
            { id: 'kundli-matching', name: 'Kundli Matching', description: 'Check compatibility for marriage.', icon: MatchMakingIcon },
        ]
    },
    {
        name: 'Life Domain Solutions',
        remedies: [
            { id: 'relationship', name: 'Relationship Problems', description: 'Heal and strengthen your bonds.', icon: RelationshipIcon },
            { id: 'love', name: 'Love Problems', description: 'Find solutions for matters of the heart.', icon: LoveIcon },
            { id: 'marriage', name: 'Marriage Problems', description: 'Resolve marital discord and find harmony.', icon: MarriageIcon },
            { id: 'career', name: 'Career Problems', description: 'Overcome obstacles in your professional life.', icon: CareerIcon },
            { id: 'education', name: 'Education Problems', description: 'Enhance focus and academic success.', icon: EducationIcon },
            { id: 'health', name: 'Health Problems', description: 'Astrological remedies for well-being.', icon: HealthIcon },
            { id: 'money', name: 'Money Problems', description: 'Attract wealth and financial stability.', icon: MoneyIcon },
            { id: 'family', name: 'Family Problems', description: 'Bring peace and understanding to your family.', icon: FamilyIcon },
            { id: 'name-correction', name: 'Name Correction', description: 'Align your name with numerology for success.', icon: NameCorrectionIcon },
        ]
    },
    {
        name: 'Planetary Influence',
        remedies: [
            { id: 'rahu-ketu', name: 'Rahu Ketu Transit Remedies', description: 'Mitigate the effects of shadow planets.', icon: RahuKetuIcon },
        ]
    }
];


export const POOJAS: Pooja[] = [
  {
    id: 1,
    name: "Lakshmi Pooja",
    description: "Attract wealth, prosperity and abundance",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/bhajan-covers//goddess-lakshmi-on-water-hd-c5r0luwd3fh9kfxe.jpg",
    details: ["Financial prosperity", "Wealth attraction", "Business success"],
    whatsIncluded: ["Gold coins", "Lotus flowers", "Rice", "Turmeric"],
    highlights: ["For Wealth", "Prosperity", "Online Pooja"]
  },
  {
    id: 2,
    name: "Hanuman Pooja",
    description: "Protection from negative energies and courage",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/bhajan-covers//15fc26ad0ae6ec8b7e49d1c09d709b83.jpg",
    details: ["Divine protection", "Courage boost", "Remove fear"],
    whatsIncluded: ["Sindoor", "Mustard oil", "Red flowers", "Coconut"],
    highlights: ["Protection", "Courage", "Online Pooja"]
  },
  {
    id: 3,
    name: "Grahan Dosh Shanti Pooja",
    description: "Removes afflictions caused by Rahu and Ketu's Grahan Yog, bringing peace.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/11.jpg",
    details: ["Pacifies Rahu & Ketu", "Improves relationships and health", "Reduces misfortune and financial instability"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Dosh Nivaran", "Peace", "Online Pooja"]
  },
  {
    id: 4,
    name: "Mahamrityunjaya Pooja",
    description: "For health protection and longevity",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/bhajan-covers//0e1ce116c4bcfaa904e2da0b4fdcd380.jpg",
    details: ["Health protection", "Longevity", "Disease removal"],
    whatsIncluded: ["Bel leaves", "White flowers", "Milk", "Honey"],
    highlights: ["For Health", "Longevity", "Online Pooja"]
  },
  {
    id: 5,
    name: "Guru Chandal Dosh Nivaran Pooja",
    description: "Removes obstacles and challenges in life caused by Guru Chandal Dosh.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/9.jpg",
    details: ["Solves business & financial problems", "Brings stability in career and personal life", "Improves relationships"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Dosh Nivaran", "Career Growth", "Online Pooja"]
  },
  {
    id: 6,
    name: "Navagraha Pooja",
    description: "For planetary harmony and cosmic alignment",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/bhajan-covers//solar-system-c688izfbh9p16x9z.jpg",
    details: ["Planetary peace", "Cosmic harmony", "Karma balance"],
    whatsIncluded: ["Nine gemstones", "Colored flowers", "Grains", "Oil lamps"],
    highlights: ["Planetary Peace", "Balance", "Online Pooja"]
  },
  {
    id: 7,
    name: "Navgrah Shanti Pooja",
    description: "Pacifies the malefic effects of the nine planets for a balanced life.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/10.jpg",
    details: ["Relief from malefic planetary effects", "Brings balance, peace, and happiness", "Improves career, health, and finances"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Planetary Peace", "Harmony", "Online Pooja"]
  },
  {
    id: 8,
    name: "Maha Rudrabhishek Pooja",
    description: "A powerful pooja dedicated to Lord Shiva for overall well-being.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/2.jpg",
    details: ["Removes all planetary doshas and negativity", "Relief from physical, mental, and financial suffering", "Brings peace, success, and spiritual upliftment"],
    whatsIncluded: ["Expert Pandits", "Rudra Sukt Chanting", "All Pooja Materials"],
    highlights: ["Lord Shiva's Blessings", "Overall Well-being", "Online Pooja"]
  },
  {
    id: 9,
    name: "Saraswati Pooja",
    description: "Enhance knowledge, wisdom and creativity",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/bhajan-covers//71DHYYn2fkL._UF894,1000_QL80_.jpg",
    details: ["Enhanced learning", "Wisdom gain", "Creative flow"],
    whatsIncluded: ["White flowers", "Books", "Veena", "Yellow cloth"],
    highlights: ["For Knowledge", "Students", "Online Pooja"]
  },
  {
    id: 10,
    name: "Shatru Badha Nivaran Pooja",
    description: "A special ritual for protection from enemies and negative influences.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/13.jpg",
    details: ["Protection from enemies", "Gain fame and recognition", "Destroys negative influences"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Enemy Protection", "Success", "Online Pooja"]
  },
  {
    id: 11,
    name: "Ganesha Pooja",
    description: "Remove obstacles and seek blessings for new beginnings",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/bhajan-covers//ganesh-4419043_1280.webp",
    details: ["Removes obstacles", "Brings prosperity", "Success in ventures"],
    whatsIncluded: ["Modak", "Red flowers", "Durva grass", "Coconut"],
    highlights: ["New Beginnings", "Obstacle Removal", "Online Pooja"]
  },
  {
    id: 12,
    name: "Special Pooja for Relationships",
    description: "A special ritual to strengthen and bring harmony to relationships.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/7.jpg",
    details: ["Increases love and understanding", "Removes discord and distance", "Eliminates planetary doshas and negative energy"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Relationship Harmony", "Love", "Online Pooja"]
  },
  {
    id: 13,
    name: "Mangal Dosh Nivaran Pooja",
    description: "A special ritual to pacify the malefic effects of Mangal (Mars) dosha.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/3.jpg",
    details: ["Removes obstacles in relationships and marriage", "Reduces anger, clashes, and misunderstandings", "Brings stability to relationships and career"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Mangal Dosh", "Marriage Stability", "Online Pooja"]
  },
  {
    id: 14,
    name: "Pitra Dosh Shanti Pooja",
    description: "A pooja to bring peace to the souls of ancestors and remove Pitra Dosh.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/12.jpg",
    details: ["Removes problems caused by Pitra Dosh", "Brings peace to ancestral souls", "Prevents sudden failures and disputes"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Ancestral Blessings", "Family Peace", "Online Pooja"]
  },
  {
    id: 15,
    name: "Rahu & Ketu Graha Shanti Pooja",
    description: "A special ritual to pacify the shadow planets Rahu and Ketu.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/3.jpg",
    details: ["Removes Rahu-Ketu related problems", "Eliminates bad luck, confusion, and delays", "Brings stability in career, health, and relationships"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Rahu-Ketu Peace", "Clarity", "Online Pooja"]
  },
  {
    id: 16,
    name: "Shiva Pooja",
    description: "Seek divine blessings and spiritual growth",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/bhajan-covers//bhagwan-shiv-kailash-parvat-hinduism-shambhu-laptop-bhakti-shivalinga-hd-phone-wallpaper-6wet-1706349671.jpg",
    details: ["Spiritual growth", "Inner peace", "Meditation power"],
    whatsIncluded: ["Bilva leaves", "Milk", "Honey", "Rudraksha"],
    highlights: ["Inner Peace", "Spiritual Growth", "Online Pooja"]
  },
  {
    id: 17,
    name: "Kaala Jadoo Nivaran Pooja",
    description: "A powerful ritual for protection against black magic and negative energies.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/6.jpg",
    details: ["Protection from black magic and tantric effects", "Brings positivity and peace", "Destroys evil eye and bad energy"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Negative Energy Removal", "Protection", "Online Pooja"]
  },
  {
    id: 18,
    name: "Vivah Badha Nivaran Pooja",
    description: "A ritual to remove obstacles and delays in marriage.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/5.jpg",
    details: ["Removes obstacles in marriage", "Attracts suitable marriage proposals", "Removes planetary doshas affecting marriage"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Marriage Obstacles", "Find Partner", "Online Pooja"]
  },
  {
    id: 19,
    name: "Shani Grah Shanti Pooja",
    description: "A special ritual to pacify Lord Shani and mitigate the effects of Sade Sati.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/1.jpg",
    details: ["Reduces delays, struggles, and failures", "Protection from karmic burdens", "Brings balance, patience, and success"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Shani Dosh", "Career Stability", "Online Pooja"]
  },
  {
    id: 20,
    name: "Kaal Sarp Dosh Nivaran Pooja",
    description: "A ritual for relief from the effects of Kaal Sarp Dosh.",
    price: "₹999",
    imageUrl: "https://judtnqaoenkhkchrecfi.supabase.co/storage/v1/object/public/product-images/pooja/4.jpg",
    details: ["Relief from the effects of Kaal Sarp Dosh", "Brings peace and success in life", "Removes negative energy and doshas"],
    whatsIncluded: ["Expert Pandits", "Personalized Sankalp", "All Pooja Materials"],
    highlights: ["Kaal Sarp Dosh", "Success", "Online Pooja"]
  }
];

export const SPELLS: Spell[] = [
    { id: 1, name: 'Love Attraction Spell', description: 'Manifest a loving partner or strengthen an existing bond.', price: '₹3100', imageUrl: 'https://images.unsplash.com/photo-1593813131845-668081b3a589?q=80&w=400&auto=format&fit=crop' },
    { id: 2, name: 'Career Success Spell', description: 'Remove blockages and open doors to promotion and success.', price: '₹4100', imageUrl: 'https://images.unsplash.com/photo-1454165804606-c3d57bc86b40?q=80&w=400&auto=format&fit=crop' },
    { id: 3, name: 'Negative Energy Cleansing', description: 'Purify your aura and home from negative influences.', price: '₹2100', imageUrl: 'https://images.unsplash.com/photo-1600112356894-3c6629a0a485?q=80&w=400&auto=format&fit=crop' },
];

export const ZODIAC_SIGNS: ZodiacSign[] = [
    { id: 'aries', name: 'Aries', dateRange: 'Mar 21 - Apr 19', icon: AriesIcon },
    { id: 'taurus', name: 'Taurus', dateRange: 'Apr 20 - May 20', icon: TaurusIcon },
    { id: 'gemini', name: 'Gemini', dateRange: 'May 21 - Jun 20', icon: GeminiIcon },
    { id: 'cancer', name: 'Cancer', dateRange: 'Jun 21 - Jul 22', icon: CancerIcon },
    { id: 'leo', name: 'Leo', dateRange: 'Jul 23 - Aug 22', icon: LeoIcon },
    { id: 'virgo', name: 'Virgo', dateRange: 'Aug 23 - Sep 22', icon: VirgoIcon },
    { id: 'libra', name: 'Libra', dateRange: 'Sep 23 - Oct 22', icon: LibraIcon },
    { id: 'scorpio', name: 'Scorpio', dateRange: 'Oct 23 - Nov 21', icon: ScorpioIcon },
    { id: 'sagittarius', name: 'Sagittarius', dateRange: 'Nov 22 - Dec 21', icon: SagittariusIcon },
    { id: 'capricorn', name: 'Capricorn', dateRange: 'Dec 22 - Jan 19', icon: CapricornIcon },
    { id: 'aquarius', name: 'Aquarius', dateRange: 'Jan 20 - Feb 18', icon: AquariusIcon },
    { id: 'pisces', name: 'Pisces', dateRange: 'Feb 19 - Mar 20', icon: PiscesIcon },
];

export const YAATRAS: Yaatra[] = [
    { id: 1, name: 'Char Dham Yatra', description: 'A sacred pilgrimage to four holy sites.', imageUrl: 'https://images.unsplash.com/photo-1534222129186-b5a0f5a7251c?q=80&w=400&auto=format&fit=crop', duration: '10 Days / 9 Nights', bestTimeToVisit: 'May - Oct', price: '₹25,000', itinerary: [{day: 1, description: 'Arrival in Haridwar'}, {day: 2, description: 'Journey to Yamunotri'}, {day: 3, description: 'Visit Gangotri Dham'}], inclusions: ['Accommodation', 'Meals', 'Transportation'] },
    { id: 2, name: 'Vaishno Devi Yatra', description: 'Seek blessings from Mata Vaishno Devi.', imageUrl: 'https://images.unsplash.com/photo-1610664921896-e9c153ce5270?q=80&w=400&auto=format&fit=crop', duration: '3 Days / 2 Nights', bestTimeToVisit: 'Mar - Oct', price: '₹8,000', itinerary: [{day: 1, description: 'Arrival in Katra'}, {day: 2, description: 'Trek to Vaishno Devi Bhawan'}], inclusions: ['Hotel Stay', 'Helicopter Tickets (Optional)', 'VIP Darshan'] },
];

export const SEWAS: Sewa[] = [
    { id: 1, name: 'Anna Daan (Food Donation)', description: 'Feed the hungry at temples and ashrams.', imageUrl: 'https://images.unsplash.com/photo-1618224521879-7247a315f69a?q=80&w=800&auto=format&fit=crop', howItHelps: ['Provides nutritious meals to sadhus & poor.', 'Earns immense good karma.', 'Reduces suffering.'] },
    { id: 2, name: 'Gau Seva (Cow Care)', description: 'Support the care and feeding of sacred cows.', imageUrl: 'https://images.unsplash.com/photo-1594161734088-e6a655291f49?q=80&w=800&auto=format&fit=crop', howItHelps: ['Protects and nurtures holy cows.', 'Brings blessings of 33 crore gods.', 'Cleanses past life sins.'] },
    { id: 3, name: 'Feed Stray Dogs', description: 'Provide food for homeless and stray dogs, an act of pure compassion.', imageUrl: 'https://images.unsplash.com/photo-1544568100-847a948585b9?q=80&w=800&auto=format&fit=crop', howItHelps: ['Offers nourishment to helpless animals.', 'Reduces negative influence of Rahu and Ketu.', 'An ultimate act of selfless kindness.'] },
    { id: 4, name: 'Vriksharopan (Tree Planting)', description: 'Contribute to planting trees, a service to Mother Earth and future generations.', imageUrl: 'https://images.unsplash.com/photo-1523741543316-0c072c18d684?q=80&w=800&auto=format&fit=crop', howItHelps: ['Honors Mother Earth and nature.', 'Strengthens the planet Mercury for wisdom.', 'Creates a legacy of life for the future.'] },
];

export const BHAJANS: Bhajan[] = [
    { id: 1, title: 'Achyutam Keshavam', artist: 'Shreya Ghoshal', imageUrl: 'https://images.unsplash.com/photo-1597217981323-64010a3d6664?q=80&w=400&auto=format&fit=crop', audioUrl: 'https://storage.googleapis.com/sde-prod-assets/misc/AchyutamKeshavam.mp3' },
    { id: 2, title: 'Shri Krishna Govind Hare Murari', artist: 'Jubin Nautiyal', imageUrl: 'https://images.unsplash.com/photo-1542882294-299c93375837?q=80&w=400&auto=format&fit=crop', audioUrl: 'https://storage.googleapis.com/sde-prod-assets/misc/ShriKrishnaGovind.mp3' },
    { id: 3, title: 'Hanuman Chalisa', artist: 'Hariharan', imageUrl: 'https://images.unsplash.com/photo-1621087134293-a5c6f379a3b6?q=80&w=400&auto=format&fit=crop', audioUrl: 'https://storage.googleapis.com/sde-prod-assets/misc/HanumanChalisa.mp3' },
];

export const WALLET_TRANSACTIONS: WalletTransaction[] = [
    { id: 1, type: 'credit', description: 'Added to wallet', amount: 1000, date: '2024-07-20', status: 'Success' },
    { id: 2, type: 'debit', description: 'Chat with Astrologer', amount: 250, date: '2024-07-19', status: 'Success' },
    { id: 3, type: 'debit', description: 'Pooja Booking', amount: 500, date: '2024-07-18', status: 'Success' },
    { id: 4, type: 'credit', description: 'Cashback offer', amount: 50, date: '2024-07-18', status: 'Success' },
];

export const ORDER_HISTORY: Order[] = [
    { id: '#AG12345', date: '2024-07-15', totalAmount: 1349, status: 'Delivered', items: [ { ...PRODUCTS[0], quantity: 1 } ] },
    { id: '#AG12344', date: '2024-07-22', totalAmount: 949, status: 'Processing', items: [ { ...PRODUCTS[2], quantity: 1 } ] },
    { id: '#AG12342', date: '2024-06-10', totalAmount: 2049, status: 'Cancelled', items: [ { ...PRODUCTS[3], quantity: 1 } ] },
];

export const LIVE_DARSHAN_STREAMS: LiveDarshanStream[] = [
    { 
        id: 1, 
        templeName: 'Shri Mahakaleshwar Jyotirlinga', 
        location: 'Ujjain, Madhya Pradesh', 
        imageUrl: 'https://images.unsplash.com/photo-1621377821639-65031b75b6df?q=80&w=400&auto=format&fit=crop',
        youtubeVideoId: '_RoV-sueMWs' 
    },
    { 
        id: 2, 
        templeName: 'Trimbakeshwar Jyotirlinga', 
        location: 'Nashik, Maharashtra', 
        imageUrl: 'https://images.unsplash.com/photo-1613768298993-3907b1a6b0c2?q=80&w=400&auto=format&fit=crop',
        youtubeVideoId: 'GsWCH8HX9V0'
    },
    { 
        id: 3, 
        templeName: 'Sai Baba Live Darshan', 
        location: 'Shirdi, Maharashtra', 
        imageUrl: 'https://images.unsplash.com/photo-1624562459703-912f2a7b1b5e?q=80&w=400&auto=format&fit=crop',
        youtubeVideoId: 'VN2J_vO3xB4'
    }
];

export const MY_BOOKINGS: MyBooking[] = [
    {
        id: 'B001',
        type: 'Pooja',
        name: 'Satyanarayan Pooja',
        date: '2024-08-15',
        status: 'Upcoming',
        imageUrl: 'https://images.unsplash.com/photo-1599259589975-0865a7115857?q=80&w=400&auto=format&fit=crop',
        amount: '₹2,100'
    },
    {
        id: 'B002',
        type: 'Yaatra',
        name: 'Vaishno Devi Yatra',
        date: '2024-06-20',
        status: 'Completed',
        imageUrl: 'https://images.unsplash.com/photo-1610664921896-e9c153ce5270?q=80&w=400&auto=format&fit=crop',
        amount: '₹8,000'
    },
    {
        id: 'B003',
        type: 'Pooja',
        name: 'Navagraha Shanti Pooja',
        date: '2024-07-10',
        status: 'Cancelled',
        imageUrl: 'https://images.unsplash.com/photo-1590325952417-7a7da026593f?q=80&w=400&auto=format&fit=crop',
        amount: '₹4,100'
    },
    {
        id: 'B004',
        type: 'Sewa Donation',
        name: 'Anna Daan (Food Donation)',
        date: '2024-07-25',
        status: 'Completed',
        imageUrl: 'https://images.unsplash.com/photo-1618224521879-7247a315f69a?q=80&w=800&auto=format&fit=crop',
        amount: '₹501'
    }
];

export const ASTRO_EVENTS: AstroEvent[] = [
    // August 2024
    { date: '2024-08-04', name: 'New Moon', type: 'Astrological Event', description: 'A powerful time for setting new intentions and beginnings. Plant the seeds for what you wish to grow in the coming cycle.' },
    { date: '2024-08-19', name: 'Raksha Bandhan', type: 'Festival', description: 'A festival celebrating the bond between brothers and sisters. Sisters tie a sacred thread (rakhi) on their brothers\' wrists.' },
    { date: '2024-08-19', name: 'Full Moon (Guru Purnima)', type: 'Astrological Event', description: 'A day to honor spiritual and academic teachers. The full moon illuminates truths and brings projects to culmination.' },
    { date: '2024-08-26', name: 'Krishna Janmashtami', type: 'Festival', description: 'The celebration of the birth of Lord Krishna, the eighth avatar of Vishnu. Devotees fast and sing devotional songs.' },
    { date: '2024-08-05', name: 'Mercury Retrograde Starts', type: 'Astrological Event', description: 'A period of communication mix-ups and travel delays. Double-check plans and be patient with technology.' },
    { date: '2024-08-28', name: 'Mercury Retrograde Ends', type: 'Astrological Event', description: 'Communication and travel begin to clear up. It\'s a good time to apply lessons learned during the retrograde period.' },

    // September 2024
    { date: '2024-09-03', name: 'New Moon', type: 'Astrological Event', description: 'Another cycle begins. Focus on organization and health-related intentions with this Virgo new moon.' },
    { date: '2024-09-07', name: 'Ganesh Chaturthi', type: 'Festival', description: 'A ten-day festival marking the birth of Lord Ganesha, the god of new beginnings and remover of obstacles.' },
    { date: '2024-09-17', name: 'Anant Chaturdashi', type: 'Festival', description: 'The final day of the Ganesh Chaturthi festival, where idols of Ganesha are immersed in water.' },
    { date: '2024-09-18', name: 'Full Moon', type: 'Astrological Event', description: 'This full moon in Pisces brings heightened intuition and creativity. A good time for spiritual practices and artistic expression.' },
    
    // October 2024
    { date: '2024-10-02', name: 'New Moon (Solar Eclipse)', type: 'Astrological Event', description: 'A potent New Moon with a solar eclipse. Expect sudden changes and revelations. A time for major life shifts.' },
    { date: '2024-10-03', name: 'Navaratri Begins', type: 'Festival', description: 'A nine-night festival dedicated to the worship of the goddess Durga in her various forms.' },
    { date: '2024-10-11', name: 'Durga Ashtami', type: 'Festival', description: 'The eighth day of Navaratri, one of the most auspicious days, celebrating the goddess Durga\'s power.' },
    { date: '2024-10-12', name: 'Dussehra (Vijayadashami)', type: 'Festival', description: 'Celebrating the victory of good over evil, marking Lord Rama\'s victory over Ravana.' },
    { date: '2024-10-17', name: 'Full Moon (Lunar Eclipse)', type: 'Astrological Event', description: 'A powerful Full Moon with a lunar eclipse brings emotional intensity and relationship culminations.' },
    { date: '2024-10-29', name: 'Dhanteras', type: 'Festival', description: 'The first day of Diwali, considered an auspicious day to make new purchases, especially of precious metals.' },
    { date: '2024-10-31', name: 'Diwali (Deepavali)', type: 'Festival', description: 'The festival of lights, celebrating the victory of light over darkness and good over evil. Homes are lit with lamps and fireworks are set off.' }
];