
import React, { useState } from 'react';
import { LIVE_DARSHAN_STREAMS } from '../constants';
import type { LiveDarshanStream } from '../types';

const LiveDarshanPage: React.FC = () => {
    // FIX: Check if LIVE_DARSHAN_STREAMS is not empty before accessing the first element.
    const [selectedStream, setSelectedStream] = useState<LiveDarshanStream | null>(
        LIVE_DARSHAN_STREAMS.length > 0 ? LIVE_DARSHAN_STREAMS[0] : null
    );

    if (!LIVE_DARSHAN_STREAMS || LIVE_DARSHAN_STREAMS.length === 0 || !selectedStream) {
        return <div className="p-4 text-center">No live streams are available at the moment.</div>;
    }

    const videoSrc = `https://www.youtube.com/embed/${selectedStream.youtubeVideoId}?autoplay=1&mute=1&controls=1&modestbranding=1&rel=0`;

    return (
        <div className="animate-[fade-in_0.5s_ease-in-out]">
             {/* Keyframes for animations */}
            <style>{`
                @keyframes fade-in {
                    from { opacity: 0; transform: translateY(10px); }
                    to { opacity: 1; transform: translateY(0); }
                }
            `}</style>

            {/* Main Video Player */}
            <div className="relative aspect-video w-full bg-black shadow-lg">
                <iframe
                    key={selectedStream.id} // Important for forcing re-render of the iframe when stream changes
                    className="absolute top-0 left-0 w-full h-full"
                    src={videoSrc}
                    title="YouTube video player"
                    frameBorder="0"
                    allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                    allowFullScreen
                ></iframe>
            </div>

            {/* Stream Details & List */}
            <div className="p-4 space-y-4">
                {/* Current Stream Info */}
                <div className="pb-3 border-b border-gold-light/30">
                     <h2 className="text-xl font-bold text-celestial-navy">{selectedStream.templeName}</h2>
                     <p className="text-sm text-gray-500">{selectedStream.location}</p>
                </div>
                
                {/* Other Streams List */}
                <div>
                     <h3 className="text-lg font-bold text-celestial-navy mb-3">Other Live Darshans</h3>
                     <div className="space-y-3">
                        {LIVE_DARSHAN_STREAMS.map(stream => (
                            <div
                                key={stream.id}
                                onClick={() => setSelectedStream(stream)}
                                className={`flex items-center p-3 rounded-xl shadow-soft gap-4 cursor-pointer transition-all duration-300 ${
                                    selectedStream.id === stream.id 
                                    ? 'bg-gold-light/40 ring-2 ring-saffron' 
                                    : 'bg-white hover:bg-gold-light/20'
                                }`}
                            >
                                <img src={stream.imageUrl} alt={stream.templeName} className="w-20 h-16 rounded-lg object-cover shadow-md"/>
                                <div className="flex-grow">
                                    <h4 className="font-bold text-celestial-navy">{stream.templeName}</h4>
                                    <p className="text-xs text-gray-500">{stream.location}</p>
                                </div>
                                {selectedStream.id === stream.id && (
                                    <div className="w-3 h-3 bg-green-500 rounded-full ring-2 ring-white flex-shrink-0 animate-pulse"></div>
                                )}
                            </div>
                        ))}
                     </div>
                </div>
            </div>
        </div>
    );
};

export default LiveDarshanPage;
