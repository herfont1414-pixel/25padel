
import React from 'react';
import { PlusCircleIcon } from './Icon.tsx';

interface HeaderProps {
    onOpenModal: () => void;
}

const Header: React.FC<HeaderProps> = ({ onOpenModal }) => {
    return (
        <header className="bg-slate-900/70 backdrop-blur-sm sticky top-0 z-10 shadow-lg shadow-slate-950/10">
            <div className="container mx-auto px-4 py-4 flex justify-between items-center">
                <div className="flex items-center space-x-3">
                    <span className="text-3xl">🎾</span>
                    <h1 className="text-2xl font-bold text-white tracking-wider">
                        Padel<span className="text-emerald-400">Connect</span>
                    </h1>
                </div>
                <button
                    onClick={onOpenModal}
                    className="flex items-center space-x-2 bg-emerald-500 hover:bg-emerald-600 text-white font-semibold py-2 px-4 rounded-lg transition-transform transform hover:scale-105"
                >
                    <PlusCircleIcon className="w-5 h-5" />
                    <span>Crear Partido</span>
                </button>
            </div>
        </header>
    );
};

export default Header;