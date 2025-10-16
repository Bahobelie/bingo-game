import React from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Card, CardContent, CardHeader, CardTitle } from './ui/card.jsx'
import {cn} from "../lib/utils.js";

const NumberGrid = ({ calledNumbers, currentNumber }) => {
    const allNumbers = Array.from({ length: 75 }, (_, i) => i + 1)

    const getNumberColor = (number) => {
        if (number === currentNumber) return 'from-red-500 to-pink-600 scale-110'
        if (calledNumbers.includes(number)) return 'from-green-500 to-emerald-600'
        return 'from-gray-600 to-gray-700'
    }

    return (
        <Card className="bg-gradient-to-br from-slate-800/50 to-slate-900/50 border-slate-700 backdrop-blur-lg">
            <CardHeader>
                <CardTitle className="flex items-center gap-2 text-white">
                    <div className="w-2 h-2 bg-green-500 rounded-full animate-pulse" />
                    Called Numbers
                </CardTitle>
            </CardHeader>
            <CardContent>
                {/* Current Number */}
                <AnimatePresence mode="wait">
                    {currentNumber && (
                        <motion.div
                            key={currentNumber}
                            initial={{ scale: 0, rotate: -180 }}
                            animate={{ scale: 1, rotate: 0 }}
                            exit={{ scale: 0, rotate: 180 }}
                            className="text-center mb-6"
                        >
                            <div className="text-sm text-gray-400 mb-2">Current Number</div>
                            <motion.div
                                className="w-20 h-20 mx-auto bg-gradient-to-br from-red-500 to-pink-600 rounded-2xl flex items-center justify-center text-white text-2xl font-bold shadow-lg shadow-red-500/25"
                                animate={{
                                    scale: [1, 1.1, 1],
                                    rotate: [0, 5, -5, 0]
                                }}
                                transition={{
                                    duration: 2,
                                    repeat: Infinity,
                                    repeatType: "reverse"
                                }}
                            >
                                {currentNumber}
                            </motion.div>
                        </motion.div>
                    )}
                </AnimatePresence>

                {/* All Numbers Grid */}
                <div className="grid grid-cols-10 gap-2 max-h-60 overflow-y-auto">
                    {allNumbers.map((number) => (
                        <motion.div
                            key={number}
                            initial={{ scale: 0 }}
                            animate={{ scale: 1 }}
                            transition={{ delay: number * 0.01 }}
                            className={cn(
                                "w-8 h-8 rounded-lg flex items-center justify-center text-xs font-semibold text-white transition-all duration-300 bg-gradient-to-br",
                                getNumberColor(number),
                                calledNumbers.includes(number) && "shadow-lg shadow-green-500/25"
                            )}
                        >
                            {number}
                        </motion.div>
                    ))}
                </div>
            </CardContent>
        </Card>
    )
}

export default NumberGrid