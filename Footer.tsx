
import React from 'react';

const Footer: React.FC = () => {
    return (
        <footer className="bg-slate-950/50 py-4 mt-12">
            <div className="container mx-auto px-4 text-center text-gray-500">
                <p>&copy; {new Date().getFullYear()} PadelConnect. Todos los derechos reservados.</p>
            </div>
        </footer>
    );
};

export default Footer;
