import React, { useState, useMemo } from 'react';
import { ASTRO_EVENTS } from '../constants';
import type { AstroEvent } from '../types';
import ChevronLeftIcon from './icons/ChevronLeftIcon';
import ChevronRightIcon from './icons/ChevronRightIcon';

// Helper to format date as YYYY-MM-DD string, ignoring timezone.
const toYYYYMMDD = (date: Date): string => {
    const y = date.getFullYear();
    const m = String(date.getMonth() + 1).padStart(2, '0');
    const d = String(date.getDate()).padStart(2, '0');
    return `${y}-${m}-${d}`;
};

const AstroCalendarPage: React.FC = () => {
    const [currentDate, setCurrentDate] = useState(new Date());
    const [selectedDate, setSelectedDate] = useState<Date | null>(new Date());

    const firstDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth(), 1);
    const lastDayOfMonth = new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 0);
    const daysInMonth = lastDayOfMonth.getDate();
    const startDayOfWeek = firstDayOfMonth.getDay();

    const eventsByDate = useMemo(() => {
        const map = new Map<string, AstroEvent[]>();
        for (const event of ASTRO_EVENTS) {
            const dateKey = event.date;
            if (!map.has(dateKey)) {
                map.set(dateKey, []);
            }
            map.get(dateKey)?.push(event);
        }
        return map;
    }, []);

    const calendarDays = [];
    // Days from previous month
    for (let i = 0; i < startDayOfWeek; i++) {
        const date = new Date(firstDayOfMonth);
        date.setDate(date.getDate() - (startDayOfWeek - i));
        calendarDays.push({ date, isCurrentMonth: false });
    }
    // Days of current month
    for (let i = 1; i <= daysInMonth; i++) {
        const date = new Date(currentDate.getFullYear(), currentDate.getMonth(), i);
        calendarDays.push({ date, isCurrentMonth: true });
    }
    // Days from next month
    const remainingCells = 42 - calendarDays.length; // 6 rows * 7 days
    for (let i = 1; i <= remainingCells; i++) {
        const date = new Date(lastDayOfMonth);
        date.setDate(date.getDate() + i);
        calendarDays.push({ date, isCurrentMonth: false });
    }
    
    const today = new Date();
    today.setHours(0, 0, 0, 0);

    const handlePrevMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() - 1, 1));
    };

    const handleNextMonth = () => {
        setCurrentDate(new Date(currentDate.getFullYear(), currentDate.getMonth() + 1, 1));
    };
    
    const selectedDayEvents = selectedDate ? eventsByDate.get(toYYYYMMDD(selectedDate)) : [];

    return (
        <div className="p-4 animate-[fade-in_0.5s_ease-in-out] space-y-4">
            <div className="p-4 bg-white rounded-xl shadow-soft">
                {/* Header */}
                <div className="flex justify-between items-center mb-4">
                    <button onClick={handlePrevMonth} className="p-2 rounded-full hover:bg-gold-light/20"><ChevronLeftIcon className="w-6 h-6 text-celestial-navy" /></button>
                    <h2 className="text-lg font-bold text-celestial-navy">
                        {currentDate.toLocaleString('default', { month: 'long' })} {currentDate.getFullYear()}
                    </h2>
                    <button onClick={handleNextMonth} className="p-2 rounded-full hover:bg-gold-light/20"><ChevronRightIcon className="w-6 h-6 text-celestial-navy" /></button>
                </div>

                {/* Calendar Grid */}
                <div className="grid grid-cols-7 gap-1 text-center text-sm">
                    {['S', 'M', 'T', 'W', 'T', 'F', 'S'].map(day => (
                        <div key={day} className="font-bold text-gray-500 pb-2">{day}</div>
                    ))}
                    {calendarDays.map(({ date, isCurrentMonth }, index) => {
                        const dateString = toYYYYMMDD(date);
                        const isToday = date.getTime() === today.getTime();
                        const isSelected = selectedDate && date.getTime() === selectedDate.getTime();
                        const dayEvents = eventsByDate.get(dateString) || [];
                        
                        return (
                            <button
                                key={index}
                                onClick={() => setSelectedDate(date)}
                                className={`relative w-10 h-10 rounded-full transition-colors flex items-center justify-center
                                    ${isCurrentMonth ? 'text-celestial-navy' : 'text-gray-300'}
                                    ${isToday ? 'font-bold bg-saffron text-white' : ''}
                                    ${isSelected ? 'ring-2 ring-celestial-navy' : ''}
                                    ${!isToday && !isSelected ? 'hover:bg-gold-light/20' : ''}
                                `}
                            >
                                <span>{date.getDate()}</span>
                                {dayEvents.length > 0 && isCurrentMonth && (
                                    <div className="absolute bottom-1.5 flex gap-0.5">
                                        {dayEvents.find(e => e.type === 'Festival') && <div className="w-1.5 h-1.5 bg-saffron rounded-full"></div>}
                                        {dayEvents.find(e => e.type === 'Astrological Event') && <div className="w-1.5 h-1.5 bg-celestial-navy rounded-full"></div>}
                                    </div>
                                )}
                            </button>
                        );
                    })}
                </div>
            </div>

            {/* Event Details */}
            <div className="p-4 bg-white rounded-xl shadow-soft min-h-[150px]">
                 <h3 className="font-bold text-lg text-celestial-navy mb-3 border-b-2 border-gold-light/50 pb-2">
                     {selectedDate ? selectedDate.toLocaleDateString('en-US', { weekday: 'long', month: 'long', day: 'numeric' }) : 'Select a day'}
                 </h3>
                 {selectedDate && (
                    selectedDayEvents && selectedDayEvents.length > 0 ? (
                        <div className="space-y-3">
                            {selectedDayEvents.map(event => (
                                <div key={event.name}>
                                    <div className="flex items-center">
                                        <div className={`w-2.5 h-2.5 rounded-full mr-2 ${event.type === 'Festival' ? 'bg-saffron' : 'bg-celestial-navy'}`}></div>
                                        <p className="font-bold text-celestial-navy">{event.name}</p>
                                    </div>
                                    <p className="text-sm text-gray-600 ml-4 pl-0.5">{event.description}</p>
                                </div>
                            ))}
                        </div>
                    ) : (
                        <p className="text-sm text-gray-500 text-center pt-8">No significant events on this day.</p>
                    )
                 )}
            </div>

        </div>
    );
};

export default AstroCalendarPage;
