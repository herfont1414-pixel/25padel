
import { useState } from 'react';
import { Match, Player } from '../types.ts';

const initialMatches: Match[] = [
    {
        id: 'match-1',
        location: 'Punto de Oro',
        date: new Date(new Date().getTime() + 2 * 60 * 60 * 1000), // 2 hours from now
        organizer: { id: 'player-1', name: 'Carlos' },
        organizerPhone: '34611223344',
        players: [
            { id: 'player-1', name: 'Carlos' },
            { id: 'player-2', name: 'Ana' }
        ],
        playersNeeded: 4,
    },
    {
        id: 'match-2',
        location: 'Alto Padel',
        date: new Date(new Date().getTime() + 24 * 60 * 60 * 1000), // Tomorrow
        organizer: { id: 'player-3', name: 'Sofia' },
        organizerPhone: '34655667788',
        players: [
            { id: 'player-3', name: 'Sofia' }
        ],
        playersNeeded: 4,
    },
     {
        id: 'match-3',
        location: 'Baldi Stadium',
        date: new Date(new Date().getTime() + 2 * 24 * 60 * 60 * 1000), // In two days
        organizer: { id: 'player-4', name: 'Javier' },
        organizerPhone: '34699887766',
        players: [
            { id: 'player-4', name: 'Javier' },
            { id: 'player-5', name: 'Lucia' },
            { id: 'player-6', name: 'Marcos' }
        ],
        playersNeeded: 4,
    }
];

const useMatches = () => {
    const [matches, setMatches] = useState<Match[]>(initialMatches);

    const addMatch = (match: Match) => {
        setMatches((prevMatches) => [match, ...prevMatches]);
    };

    const joinMatch = (matchId: string, playerName: string) => {
        setMatches((prevMatches) =>
            prevMatches.map((match) => {
                if (match.id === matchId && match.players.length < match.playersNeeded) {
                    const newPlayer: Player = { id: `player-${Date.now()}`, name: playerName };
                    return { ...match, players: [...match.players, newPlayer] };
                }
                return match;
            })
        );
    };

    return { matches, addMatch, joinMatch };
};

export default useMatches;