import React from 'react'
import { motion } from 'framer-motion'
import { Button } from './ui/button'
import { Card, CardContent } from './ui/card'
import { Play, Users, Trophy, Volume2 } from 'lucide-react'
import {cn} from "../lib/utils.js";

const GameControls = ({
                          gameState,
                          onStartGame,
                          onCallNumber,
                          onClaimBingo,
                          isHost
                      }) => {
    return (
        <motion.div
            initial={{ y: 50, opacity: 0 }}
            animate={{ y: 0, opacity: 1 }}
            transition={{ delay: 0.8 }}
            className="space-y-4"
        >
            {/* Game Info */}
            <Card className="bg-gradient-to-br from-purple-600/20 to-pink-600/20 border-purple-500/30 backdrop-blur-lg">
                <CardContent className="p-4">
                    <div className="flex items-center justify-between">
                        <div className="flex items-center gap-3">
                            <div className="flex items-center gap-2">
                                <Users className="w-4 h-4" />
                                <span className="text-sm">
                  {gameState.players.length} / {gameState.maxPlayers} Players
                </span>
                            </div>
                            <div className={cn(
                                "px-2 py-1 rounded-full text-xs font-semibold",
                                gameState.status === 'waiting' && "bg-yellow-500/20 text-yellow-300",
                                gameState.status === 'playing' && "bg-green-500/20 text-green-300",
                                gameState.status === 'finished' && "bg-red-500/20 text-red-300"
                            )}>
                                {gameState.status?.toUpperCase()}
                            </div>
                        </div>
                        <div className="text-sm text-gray-400">
                            Room: <span className="text-white font-mono">{gameState.code}</span>
                        </div>
                    </div>
                </CardContent>
            </Card>

            {/* Action Buttons */}
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                {isHost && gameState.status === 'waiting' && (
                    <Button
                        onClick={onStartGame}
                        size="lg"
                        className="bg-gradient-to-r from-green-500 to-emerald-600 hover:from-green-600 hover:to-emerald-700 text-white shadow-lg shadow-green-500/25"
                    >
                        <Play className="w-4 h-4 mr-2" />
                        Start Game
                    </Button>
                )}

                {isHost && gameState.status === 'playing' && (
                    <Button
                        onClick={onCallNumber}
                        size="lg"
                        className="bg-gradient-to-r from-blue-500 to-purple-600 hover:from-blue-600 hover:to-purple-700 text-white shadow-lg shadow-blue-500/25"
                    >
                        <Volume2 className="w-4 h-4 mr-2" />
                        Call Number
                    </Button>
                )}

                <Button
                    onClick={onClaimBingo}
                    size="lg"
                    disabled={gameState.status !== 'playing'}
                    className="bg-gradient-to-r from-yellow-500 to-orange-600 hover:from-yellow-600 hover:to-orange-700 text-white shadow-lg shadow-yellow-500/25 disabled:opacity-50"
                >
                    <Trophy className="w-4 h-4 mr-2" />
                    Claim BINGO!
                </Button>
            </div>
        </motion.div>
    )
}

export default GameControls