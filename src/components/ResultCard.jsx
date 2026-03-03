import React from 'react'
import { motion } from 'framer-motion'

export default function ResultCard({ result }) {
  const { score, title, message, story } = result

  return (
    <motion.div initial={{ opacity: 0, y: 10 }} animate={{ opacity: 1, y: 0 }} className="mt-6 bg-white/60 backdrop-blur-md p-6 rounded-2xl">
      <div className="flex items-center justify-between">
        <div>
          <h2 className="text-2xl font-bold text-pink-600">Compatibility</h2>
          <p className="text-4xl font-extrabold text-red-500">{score}%</p>
          <p className="text-sm text-gray-600">{title}</p>
        </div>
        <div className="w-24 h-24 rounded-full bg-pink-100 flex items-center justify-center text-pink-600 font-bold text-xl">❤</div>
      </div>

      <div className="mt-4">
        <p className="text-gray-700">{message}</p>
        <div className="mt-3 text-sm text-gray-600">{story}</div>
      </div>
    </motion.div>
  )
}
