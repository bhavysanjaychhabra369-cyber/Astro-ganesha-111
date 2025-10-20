
import React from 'react';
import type { AstroChartData } from '../types';

interface AstroChartProps {
    data: AstroChartData;
    title: string;
}

const AstroChart: React.FC<AstroChartProps> = ({ data, title }) => {
    
    const gridPositions: { [key: string]: string } = {
        'Aries': 'col-start-1 row-start-1',
        'Taurus': 'col-start-2 row-start-1',
        'Gemini': 'col-start-3 row-start-1',
        'Cancer': 'col-start-4 row-start-1',
        'Pisces': 'col-start-1 row-start-2',
        'Leo': 'col-start-4 row-start-2',
        'Aquarius': 'col-start-1 row-start-3',
        'Virgo': 'col-start-4 row-start-3',
        'Capricorn': 'col-start-1 row-start-4',
        'Sagittarius': 'col-start-2 row-start-4',
        'Scorpio': 'col-start-3 row-start-4',
        'Libra': 'col-start-4 row-start-4',
    };

    const planetShortNames: { [key: string]: string } = {
        'Sun': 'Su', 'Moon': 'Mo', 'Mars': 'Ma', 'Mercury': 'Me', 'Jupiter': 'Ju',
        'Venus': 'Ve', 'Saturn': 'Sa', 'Rahu': 'Ra', 'Ketu': 'Ke', 'Ascendant': 'As'
    };

    const getPlanetShortName = (planet: string) => planetShortNames[planet] || planet.slice(0, 2);

    return (
        <div className="w-full max-w-xs mx-auto">
            <div className="relative grid grid-cols-4 grid-rows-4 w-full aspect-square border-2 border-celestial-navy">
                {/* Center empty space with Title */}
                <div className="col-start-2 col-span-2 row-start-2 row-span-2 border-2 border-celestial-navy flex items-center justify-center p-1">
                    <span className="font-bold text-celestial-navy text-sm text-center leading-tight">{title}</span>
                </div>

                {/* Diagonal lines */}
                <svg className="absolute top-0 left-0 w-full h-full" viewBox="0 0 100 100" preserveAspectRatio="none">
                    <line x1="0" y1="0" x2="100" y2="100" stroke="#192A51" strokeWidth="1" />
                    <line x1="100" y1="0" x2="0" y2="100" stroke="#192A51" strokeWidth="1" />
                </svg>

                {/* Zodiac Sign Houses */}
                {data.signs.map(signData => (
                    <div key={signData.signName} className={`${gridPositions[signData.signName]} border border-celestial-navy/80 p-1 flex flex-wrap gap-x-1 items-start`}>
                        {signData.planets.map(planet => (
                            <span 
                                key={planet} 
                                className={`text-xs font-bold ${planet === 'Ascendant' ? 'text-red-600' : 'text-celestial-navy'}`}
                            >
                                {getPlanetShortName(planet)}
                            </span>
                        ))}
                    </div>
                ))}
            </div>
        </div>
    );
};

export default AstroChart;
