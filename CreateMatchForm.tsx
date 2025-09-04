import React, { useState } from 'react';
import { Match, Player } from '../types.ts';
import { XIcon } from './Icon.tsx';

interface CreateMatchFormProps {
    onClose: () => void;
    onCreate: (newMatch: Omit<Match, 'id' | 'players'>) => void;
}

const availableCourts = [
    'Punto de Oro',
    'Alto Padel',
    'Baldi Stadium'
];

const CreateMatchForm: React.FC<CreateMatchFormProps> = ({ onClose, onCreate }) => {
    const [organizerName, setOrganizerName] = useState('');
    const [organizerPhone, setOrganizerPhone] = useState('');
    const [location, setLocation] = useState(availableCourts[0]);
    const [dateTime, setDateTime] = useState('');

    const handleSubmit = (e: React.FormEvent) => {
        e.preventDefault();
        if (!organizerName || !organizerPhone || !location || !dateTime) {
            alert('Por favor, completa todos los campos.');
            return;
        }

        const organizer: Player = { id: '', name: organizerName };
        const newMatchData = {
            location,
            date: new Date(dateTime),
            organizer,
            organizerPhone,
            playersNeeded: 4,
        };
        onCreate(newMatchData);
    };

    const getMinDateTime = () => {
        const now = new Date();
        now.setMinutes(now.getMinutes() - now.getTimezoneOffset());
        return now.toISOString().slice(0, 16);
    };

    return (
        <div className="fixed inset-0 bg-black bg-opacity-70 flex items-center justify-center z-50 backdrop-blur-sm">
            <div className="bg-slate-800 rounded-lg shadow-2xl p-8 w-full max-w-md m-4 relative animate-fade-in-up">
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 text-gray-400 hover:text-white transition-colors"
                >
                    <XIcon className="w-6 h-6" />
                </button>

                <h2 className="text-2xl font-bold text-emerald-400 mb-6">Crear Nuevo Partido</h2>

                <form onSubmit={handleSubmit} className="space-y-4">
                    <div>
                        <label htmlFor="organizerName" className="block text-sm font-medium text-gray-300">Tu Nombre</label>
                        <input
                            type="text"
                            id="organizerName"
                            value={organizerName}
                            onChange={(e) => setOrganizerName(e.target.value)}
                            className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                            required
                        />
                    </div>
                     <div>
                        <label htmlFor="organizerPhone" className="block text-sm font-medium text-gray-300">Tu Teléfono (WhatsApp)</label>
                        <input
                            type="tel"
                            id="organizerPhone"
                            placeholder="Ej: 34612345678"
                            value={organizerPhone}
                            onChange={(e) => setOrganizerPhone(e.target.value)}
                            className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                            required
                        />
                    </div>
                    <div>
                        <label htmlFor="location" className="block text-sm font-medium text-gray-300">Ubicación</label>
                        <select
                            id="location"
                            value={location}
                            onChange={(e) => setLocation(e.target.value)}
                            className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                            required
                        >
                            <option value="" disabled>Selecciona una cancha</option>
                            {availableCourts.map(court => (
                                <option key={court} value={court}>{court}</option>
                            ))}
                        </select>
                    </div>
                    <div>
                        <label htmlFor="dateTime" className="block text-sm font-medium text-gray-300">Fecha y Hora</label>
                        <input
                            type="datetime-local"
                            id="dateTime"
                            value={dateTime}
                            onChange={(e) => setDateTime(e.target.value)}
                            min={getMinDateTime()}
                            className="mt-1 block w-full bg-slate-700 border-slate-600 rounded-md shadow-sm py-2 px-3 text-white focus:outline-none focus:ring-emerald-500 focus:border-emerald-500"
                            required
                        />
                    </div>

                    <div className="pt-4 flex justify-end">
                        <button
                            type="submit"
                            className="w-full bg-emerald-500 hover:bg-emerald-600 text-white font-bold py-2 px-4 rounded-lg transition-colors"
                        >
                            Crear Partido
                        </button>
                    </div>
                </form>
            </div>
        </div>
    );
};

export default CreateMatchForm;