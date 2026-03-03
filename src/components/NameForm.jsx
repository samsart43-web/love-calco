import React, { useState } from 'react'
import { motion } from 'framer-motion'

export default function NameForm({ onCalculate }) {
  const [nameA, setNameA] = useState('')
  const [nameB, setNameB] = useState('')

  function submit(e) {
    e.preventDefault()
    if (!nameA || !nameB) return
    onCalculate(nameA, nameB)
  }

  return (
    <form onSubmit={submit} className="space-y-4">
      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        <input value={nameA} onChange={e=>setNameA(e.target.value)} placeholder="Your name" className="input" />
        <input value={nameB} onChange={e=>setNameB(e.target.value)} placeholder="Crush name" className="input" />
      </div>
      <div className="flex items-center justify-center">
        <motion.button
          whileTap={{ scale: 0.95 }}
          whileHover={{ scale: 1.02 }}
          className="bg-gradient-to-r from-pink-500 to-red-500 text-white px-6 py-3 rounded-2xl shadow-lg font-semibold"
        >
          Calculate ❤️
        </motion.button>
      </div>
    </form>
  )
}
