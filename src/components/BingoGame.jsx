import React, { useState, useEffect, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card'
import { Button } from './ui/button'
import BingoCard from './BingoCard'
import NumberGrid from './NumberGrid'
import GameControls from './GameControls'
import { cn } from "../lib/utils.js";
import { numberAnnouncer } from '../lib/speech.js'; // Import the announcer

// Demo API Logic
const demoAPI = {
    generateBingoCard: () => {
        const generateColumn = (min, max) => {
            const numbers = new Set()
            while (numbers.size < 5) {
                numbers.add(Math.floor(Math.random() * (max - min + 1)) + min)
            }
            return Array.from(numbers).sort((a, b) => a - b)
        }

        const columns = [
            generateColumn(1, 15),   // B
            generateColumn(16, 30),  // I
            generateColumn(31, 45),  // N
            generateColumn(46, 60),  // G
            generateColumn(61, 75)   // O
        ]

        const numbers = []
        const marked = []

        for (let row = 0; row < 5; row++) {
            numbers[row] = []
            marked[row] = []
            for (let col = 0; col < 5; col++) {
                numbers[row][col] = columns[col][row]
                marked[row][col] = col === 2 && row === 2 // FREE space
            }
        }

        // Set FREE space
        numbers[2][2] = 'FREE'
        marked[2][2] = true

        return { numbers, marked }
    },

    checkBingo: (marked) => {
        // Check rows
        for (let row = 0; row < 5; row++) {
            if (marked[row].every(cell => cell)) return true
        }

        // Check columns
        for (let col = 0; col < 5; col++) {
            if (marked.every(row => row[col])) return true
        }

        // Check diagonals
        if (marked.every((row, index) => row[index])) return true
        if (marked.every((row, index) => row[4 - index])) return true

        return false
    }
}

const BingoGame = () => {
    const [gameState, setGameState] = useState({
        code: 'BINGO1',
        status: 'waiting',
        players: [
            { name: 'You', cards: [demoAPI.generateBingoCard()] },
            { name: 'Player 2', cards: [demoAPI.generateBingoCard()] },
            { name: 'Player 3', cards: [demoAPI.generateBingoCard()] }
        ],
        calledNumbers: [],
        currentNumber: null,
        maxPlayers: 4
    });

    const [player] = useState({ name: 'You', isHost: true });
    const [audioEnabled, setAudioEnabled] = useState(true);

    // Speak when number changes
    useEffect(() => {
        if (gameState.currentNumber && audioEnabled) {
            // Add slight delay for better UX
            const timer = setTimeout(() => {
                numberAnnouncer.speakNumber(gameState.currentNumber);
            }, 300);

            return () => clearTimeout(timer);
        }
    }, [gameState.currentNumber, audioEnabled]);

    const markNumber = (row, col) => {
        if (gameState.status !== 'playing') return;

        setGameState(prev => {
            const newState = { ...prev };
            const playerCard = newState.players[0].cards[0];

            if (playerCard.numbers[row][col] !== 'FREE') {
                playerCard.marked[row][col] = !playerCard.marked[row][col];

                // Check for bingo
                if (demoAPI.checkBingo(playerCard.marked)) {
                    setTimeout(() => {
                        if (audioEnabled) {
                            numberAnnouncer.speakBingo();
                        }
                        alert('🎉 BINGO! You won!');
                        newState.status = 'finished';
                    }, 500);
                }
            }

            return newState;
        });
    };

    const callNumber = () => {
        const availableNumbers = Array.from({ length: 75 }, (_, i) => i + 1)
            .filter(num => !gameState.calledNumbers.includes(num));

        if (availableNumbers.length === 0) return;

        const newNumber = availableNumbers[Math.floor(Math.random() * availableNumbers.length)];

        setGameState(prev => ({
            ...prev,
            calledNumbers: [...prev.calledNumbers, newNumber],
            currentNumber: newNumber
        }));
    };

    const startGame = () => {
        setGameState(prev => ({ ...prev, status: 'playing' }));
    };

    const claimBingo = () => {
        if (audioEnabled) {
            numberAnnouncer.speakBingo();
        }
        alert('🎉 BINGO! Claiming victory!');
        setGameState(prev => ({ ...prev, status: 'finished' }));
    };

    const toggleAudio = () => {
        setAudioEnabled(!audioEnabled);
        if (!audioEnabled) {
            numberAnnouncer.stop();
        }
    };

    // Auto-call numbers for demo
    useEffect(() => {
        if (gameState.status === 'playing' && gameState.calledNumbers.length < 10) {
            const interval = setInterval(() => {
                if (Math.random() > 0.7) {
                    callNumber();
                }
            }, 2000);
            return () => clearInterval(interval);
        }
    }, [gameState.status, gameState.calledNumbers.length]);

    // Cleanup on unmount
    useEffect(() => {
        return () => {
            numberAnnouncer.stop();
        };
    }, []);

    return (
        <div className="min-h-screen bg-gradient-to-br from-slate-900 via-purple-900 to-slate-900 p-4">
            <div className="container mx-auto max-w-7xl">
                {/* Header with Audio Controls */}
                <motion.header
                    initial={{ y: -50, opacity: 0 }}
                    animate={{ y: 0, opacity: 1 }}
                    className="text-center mb-8"
                >
                    <div className="flex justify-between items-center mb-4">
                        <Button
                            variant="outline"
                            size="sm"
                            onClick={toggleAudio}
                            className={cn(
                                "transition-all",
                                audioEnabled
                                    ? "bg-green-500/20 text-green-300 border-green-500/30"
                                    : "bg-red-500/20 text-red-300 border-red-500/30"
                            )}
                        >
                            {audioEnabled ? "🔊 Sound On" : "🔇 Sound Off"}
                        </Button>

                        <div className="text-sm text-gray-400">
                            {audioEnabled ? "Voice Ready" : "Voice Not Supported"}
                        </div>
                    </div>

                    <h1 className="text-5xl font-bold bg-gradient-to-r from-blue-400 via-purple-500 to-pink-400 bg-clip-text text-transparent mb-2">
                        BINGO BLAST
                    </h1>
                    <p className="text-gray-400">Real-time multiplayer bingo experience</p>
                </motion.header>

                {/* Current Number Display with Animation */}
                <AnimatePresence>
                    {gameState.currentNumber && (
                        <motion.div
                            initial={{ scale: 0, y: -100 }}
                            animate={{ scale: 1, y: 0 }}
                            exit={{ scale: 0, y: -100 }}
                            className="fixed top-4 left-1/2 transform -translate-x-1/2 z-40"
                        >
                            <div className="bg-gradient-to-r from-red-500 to-pink-600 text-white px-8 py-4 rounded-2xl shadow-2xl border-2 border-white/20">
                                <motion.div
                                    key={gameState.currentNumber}
                                    initial={{ scale: 0, rotate: -180 }}
                                    animate={{ scale: 1, rotate: 0 }}
                                    className="text-center"
                                >
                                    <div className="text-sm opacity-80 mb-1">CURRENT NUMBER</div>
                                    <div className="text-6xl font-bold tracking-wider">
                                        {gameState.currentNumber}
                                    </div>
                                    <motion.div
                                        animate={{
                                            scale: [1, 1.2, 1],
                                            opacity: [1, 0.7, 1]
                                        }}
                                        transition={{ duration: 2, repeat: Infinity }}
                                        className="text-sm mt-2 opacity-90"
                                    >
                                        {gameState.currentNumber <= 15 && "B Column"}
                                        {gameState.currentNumber > 15 && gameState.currentNumber <= 30 && "I Column"}
                                        {gameState.currentNumber > 30 && gameState.currentNumber <= 45 && "N Column"}
                                        {gameState.currentNumber > 45 && gameState.currentNumber <= 60 && "G Column"}
                                        {gameState.currentNumber > 60 && "O Column"}
                                    </motion.div>
                                </motion.div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* Rest of your existing JSX remains the same */}
                <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mt-20">
                    {/* Left Column - Game Controls */}
                    <div className="lg:col-span-1 space-y-6">
                        <GameControls
                            gameState={gameState}
                            onStartGame={startGame}
                            onCallNumber={callNumber}
                            onClaimBingo={claimBingo}
                            isHost={player.isHost}
                        />

                        <NumberGrid
                            calledNumbers={gameState.calledNumbers}
                            currentNumber={gameState.currentNumber}
                        />
                    </div>

                    {/* Right Column - Bingo Cards */}
                    <div className="lg:col-span-2">
                        <div className="grid grid-cols-1 xl:grid-cols-2 gap-6">
                            {gameState.players.map((player, index) => (
                                <motion.div
                                    key={player.name}
                                    initial={{ scale: 0, opacity: 0 }}
                                    animate={{ scale: 1, opacity: 1 }}
                                    transition={{ delay: index * 0.2 }}
                                >
                                    <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700 backdrop-blur-lg">
                                        <CardHeader className="pb-3">
                                            <CardTitle className="flex items-center gap-2 text-sm">
                                                <div className={cn(
                                                    "w-2 h-2 rounded-full",
                                                    index === 0 ? "bg-green-500 animate-pulse" : "bg-gray-500"
                                                )} />
                                                {player.name}
                                                {index === 0 && " (You)"}
                                            </CardTitle>
                                        </CardHeader>
                                        <CardContent>
                                            <BingoCard
                                                card={player.cards[0]}
                                                onMark={index === 0 ? markNumber : null}
                                                isInteractive={index === 0}
                                            />
                                        </CardContent>
                                    </Card>
                                </motion.div>
                            ))}
                        </div>
                    </div>
                </div>

                {/* Winner Banner */}
                <AnimatePresence>
                    {gameState.status === 'finished' && (
                        <motion.div
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            className="fixed inset-0 flex items-center justify-center bg-black/80 backdrop-blur-sm z-50"
                        >
                            <motion.div
                                animate={{
                                    scale: [1, 1.1, 1],
                                    rotate: [0, 5, -5, 0]
                                }}
                                transition={{ duration: 2, repeat: Infinity }}
                                className="text-center"
                            >
                                <div className="text-9xl mb-4">🎉</div>
                                <h2 className="text-6xl font-bold bg-gradient-to-r from-yellow-400 to-orange-500 bg-clip-text text-transparent mb-4">
                                    BINGO!
                                </h2>
                                <p className="text-2xl text-gray-300 mb-6">Congratulations! You won!</p>
                                <Button
                                    size="xl"
                                    onClick={() => window.location.reload()}
                                    className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700"
                                >
                                    Play Again
                                </Button>
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>
        </div>
    );
};

export default BingoGame;