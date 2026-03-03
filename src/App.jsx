import React, { useState } from 'react'
import NameForm from './components/NameForm'
import ResultCard from './components/ResultCard'
import { calculateCompatibility, generatePrediction } from './utils/algorithm'

export default function App() {
  const [result, setResult] = useState(null)

  function handleCalculate(a, b) {
    const score = calculateCompatibility(a, b)
    const prediction = generatePrediction(score, a, b)
    setResult({ score, ...prediction })
  }

  return (
    <div className="min-h-screen bg-gradient-to-b from-pink-50 to-pink-200 flex items-center justify-center p-6">
      <div className="w-full max-w-3xl glass p-6 rounded-2xl shadow-xl">
        <h1 className="text-3xl font-extrabold text-pink-700 text-center mb-4">LoveSync — Smart Love Calculator</h1>
        <NameForm onCalculate={handleCalculate} />
        {result && <ResultCard result={result} />}
      </div>
    </div>
  )
}
