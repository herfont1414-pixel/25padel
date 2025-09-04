
import React from 'react';
import { Match } from '../types.ts';
import { CalendarIcon, LocationMarkerIcon, UsersIcon, WhatsAppIcon } from './Icon.tsx';

interface MatchCardProps {
    match: Match;
    onJoin: () => void;
}

const MatchCard: React.FC<MatchCardProps> = ({ match, onJoin }) => {
    const spotsAvailable = match.playersNeeded - match.players.length;
    const isFull = spotsAvailable <= 0;

    const formattedDate = match.date.toLocaleDateString('es-ES', {
        weekday: 'long',
        year: 'numeric',
        month: 'long',
        day: 'numeric',
    });
    const formattedTime = match.date.toLocaleTimeString('es-ES', {
        hour: '2-digit',
        minute: '2-digit',
    });

    const whatsappMessage = encodeURIComponent(`¡Hola ${match.organizer.name}! Estoy interesado/a en unirme a vuestro partido de pádel en ${match.location} el ${formattedDate}.`);
    const whatsappLink = `https://wa.me/${match.organizerPhone}?text=${whatsappMessage}`;

    return (
        <div className="bg-slate-800 rounded-lg shadow-lg overflow-hidden flex flex-col transition-transform transform hover:-translate-y-1 hover:shadow-emerald-500/20">
            <div className="p-6 flex-grow">
                <div className="flex justify-between items-start mb-4">
                    <h2 className="text-xl font-bold text-emerald-400">{match.location}</h2>
                    <div className={`text-xs font-bold py-1 px-3 rounded-full ${isFull ? 'bg-red-500 text-white' : 'bg-emerald-500 text-white'}`}>
                        {isFull ? 'Completo' : `Faltan ${spotsAvailable}`}
                    </div>
                </div>

                <div className="space-y-3 text-gray-300">
                    <div className="flex items-center space-x-2">
                        <CalendarIcon className="w-5 h-5 text-emerald-400" />
                        <span>{formattedDate} a las {formattedTime}</span>
                    </div>
                    <div className="flex items-center space-x-2">
                        <UsersIcon className="w-5 h-5 text-emerald-400" />
                        <span>Organizado por: <strong>{match.organizer.name}</strong></span>
                    </div>
                     <div className="flex items-start space-x-2">
                        <LocationMarkerIcon className="w-5 h-5 text-emerald-400 mt-1" />
                        <div>
                            <span className="font-semibold">Jugadores ({match.players.length}/{match.playersNeeded}):</span>
                            <ul className="list-disc list-inside ml-2 text-gray-400">
                               {match.players.map(p => <li key={p.id}>{p.name}</li>)}
                            </ul>
                        </div>
                    </div>
                </div>
            </div>
            
            <div className="bg-slate-800/50 p-4 grid grid-cols-2 gap-3">
                <button
                    onClick={onJoin}
                    disabled={isFull}
                    className="w-full flex justify-center items-center space-x-2 bg-emerald-500 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300 disabled:bg-gray-600 disabled:cursor-not-allowed hover:bg-emerald-600"
                >
                    <span>Unirse Online</span>
                </button>
                <a
                    href={whatsappLink}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="w-full flex justify-center items-center space-x-2 bg-green-500 hover:bg-green-600 text-white font-semibold py-2 px-4 rounded-md transition-colors duration-300"
                >
                    <WhatsAppIcon className="w-5 h-5" />
                    <span>WhatsApp</span>
                </a>
            </div>
        </div>
    );
};

export default MatchCard;