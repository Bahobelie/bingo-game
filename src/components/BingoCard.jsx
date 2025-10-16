import React from 'react'
import { motion } from 'framer-motion'
import { Card, CardContent } from './ui/card.jsx'
import { cn } from '../lib/utils.js'

const BingoCard = ({ card, onMark, isInteractive = true }) => {
    const handleCellClick = (row, col) => {
        if (isInteractive && onMark) {
            onMark(row, col)
        }
    }

    return (
        <motion.div
            initial={{ scale: 0, opacity: 0 }}
            animate={{ scale: 1, opacity: 1 }}
            transition={{ duration: 0.5 }}
            className="w-full max-w-md"
        >
            <Card className="bg-gradient-to-br from-blue-600/20 to-purple-600/20 border-blue-500/30 backdrop-blur-lg">
                <CardContent className="p-4">
                    {/* Header */}
                    <div className="grid grid-cols-5 gap-2 mb-3">
                        {['B', 'I', 'N', 'G', 'O'].map((letter, index) => (
                            <motion.div
                                key={letter}
                                initial={{ y: -20, opacity: 0 }}
                                animate={{ y: 0, opacity: 1 }}
                                transition={{ delay: index * 0.1 }}
                                className="bg-gradient-to-r from-blue-500 to-purple-600 text-white text-center py-2 rounded-lg font-bold text-lg shadow-lg"
                            >
                                {letter}
                            </motion.div>
                        ))}
                    </div>

                    {/* Numbers Grid */}
                    <div className="space-y-2">
                        {card.numbers.map((row, rowIndex) => (
                            <motion.div
                                key={rowIndex}
                                initial={{ x: -20, opacity: 0 }}
                                animate={{ x: 0, opacity: 1 }}
                                transition={{ delay: rowIndex * 0.1 + 0.5 }}
                                className="grid grid-cols-5 gap-2"
                            >
                                {row.map((number, colIndex) => (
                                    <motion.div
                                        key={`${rowIndex}-${colIndex}`}
                                        whileHover={isInteractive ? { scale: 1.05 } : {}}
                                        whileTap={isInteractive ? { scale: 0.95 } : {}}
                                        onClick={() => handleCellClick(rowIndex, colIndex)}
                                        className={cn(
                                            "aspect-square rounded-lg border-2 flex items-center justify-center font-semibold text-sm cursor-pointer transition-all duration-200 shadow-md",
                                            card.marked[rowIndex][colIndex]
                                                ? "bg-gradient-to-br from-green-500 to-emerald-600 border-green-400 text-white shadow-green-500/25 scale-105"
                                                : "bg-white/10 border-white/20 text-white hover:border-blue-400 hover:bg-blue-500/30",
                                            number === 'FREE' && "bg-gradient-to-br from-yellow-400 to-orange-500 border-yellow-400 text-black font-bold"
                                        )}
                                    >
                                        <motion.span
                                            key={card.marked[rowIndex][colIndex] ? 'marked' : 'unmarked'}
                                            initial={{ scale: 0 }}
                                            animate={{ scale: 1 }}
                                            className="text-center"
                                        >
                                            {number}
                                        </motion.span>
                                    </motion.div>
                                ))}
                            </motion.div>
                        ))}
                    </div>
                </CardContent>
            </Card>
        </motion.div>
    )
}

export default BingoCard