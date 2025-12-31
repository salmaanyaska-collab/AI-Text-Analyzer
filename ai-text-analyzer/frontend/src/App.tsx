/**
 * AI Text Analyzer - Main Application
 * 
 * Simple AI application that demonstrates:
 * 1. Real-time AI processing
 * 2. Data visualization
 * 3. User-friendly AI interfaces
 * 4. Modern React patterns
 */

import { useState } from 'react'
import { Toaster } from 'react-hot-toast'
import { motion } from 'framer-motion'

// Components
import TextInput from './components/TextInput'
import AnalysisResults from './components/AnalysisResults'
import Header from './components/Header'
import LoadingSpinner from './components/LoadingSpinner'
import ExampleTexts from './components/ExampleTexts'

// Types
export interface AnalysisResult {
  sentiment: {
    label: string
    score: number
    confidence: number
    details: {
      positive_score: number
      negative_score: number
      neutral_score: number
    }
  }
  topics: string[]
  readability: {
    score: number
    level: string
    details: {
      sentences: number
      words: number
      avg_sentence_length: number
      avg_word_length: number
    }
  }
  word_cloud: Array<{
    word: string
    frequency: number
    size: number
  }>
  summary: string
  statistics: {
    characters: number
    words: number
    sentences: number
    paragraphs: number
    unique_words: number
  }
  confidence: number
  processing_time: number
}

function App() {
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null)
  const [isAnalyzing, setIsAnalyzing] = useState(false)
  const [currentText, setCurrentText] = useState('')

  const handleAnalysis = (result: AnalysisResult) => {
    setAnalysisResult(result)
  }

  const handleAnalysisStart = () => {
    setIsAnalyzing(true)
    setAnalysisResult(null)
  }

  const handleAnalysisEnd = () => {
    setIsAnalyzing(false)
  }

  const handleTextChange = (text: string) => {
    setCurrentText(text)
    if (!text.trim()) {
      setAnalysisResult(null)
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-indigo-900 via-purple-900 to-pink-800 relative overflow-hidden">
      {/* Animated Background Elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute -top-40 -right-40 w-80 h-80 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob"></div>
        <div className="absolute -bottom-40 -left-40 w-80 h-80 bg-gradient-to-r from-pink-400 to-red-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-2000"></div>
        <div className="absolute top-40 left-40 w-80 h-80 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full mix-blend-multiply filter blur-xl opacity-70 animate-blob animation-delay-4000"></div>
      </div>

      {/* Glassmorphism overlay */}
      <div className="absolute inset-0 bg-white/5 backdrop-blur-3xl"></div>

      {/* Toast notifications */}
      <Toaster 
        position="top-right"
        toastOptions={{
          duration: 4000,
          style: {
            background: 'rgba(0, 0, 0, 0.8)',
            color: '#fff',
            backdropFilter: 'blur(10px)',
            border: '1px solid rgba(255, 255, 255, 0.1)',
          },
        }}
      />

      {/* Header */}
      <Header />

      {/* Main Content */}
      <main className="container mx-auto px-4 py-8 max-w-7xl relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Left Column - Input */}
          <div className="space-y-6">
            {/* Text Input */}
            <motion.div
              initial={{ opacity: 0, x: -20 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ duration: 0.5 }}
            >
              <TextInput
                onAnalysis={handleAnalysis}
                onAnalysisStart={handleAnalysisStart}
                onAnalysisEnd={handleAnalysisEnd}
                onTextChange={handleTextChange}
              />
            </motion.div>

            {/* Example Texts */}
            {!currentText && (
              <motion.div
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.5, delay: 0.2 }}
              >
                <ExampleTexts onSelectExample={setCurrentText} />
              </motion.div>
            )}
          </div>

          {/* Right Column - Results */}
          <div className="space-y-6">
            {isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.3 }}
              >
                <LoadingSpinner />
              </motion.div>
            )}

            {analysisResult && !isAnalyzing && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ duration: 0.5 }}
              >
                <AnalysisResults result={analysisResult} />
              </motion.div>
            )}

            {!analysisResult && !isAnalyzing && !currentText && (
              <motion.div
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                transition={{ duration: 0.5, delay: 0.4 }}
                className="glass-card p-8 text-center"
              >
                <motion.div 
                  className="text-6xl mb-4"
                  animate={{ 
                    scale: [1, 1.1, 1],
                    rotate: [0, 5, -5, 0]
                  }}
                  transition={{ 
                    duration: 3,
                    repeat: Infinity,
                    ease: "easeInOut"
                  }}
                >
                  🤖
                </motion.div>
                <h3 className="text-xl font-semibold text-white mb-2">
                  AI Text Analyzer Ready
                </h3>
                <p className="text-white/80 mb-6">
                  Enter some text or choose an example to see AI analysis in action!
                </p>
                
                {/* AI Concepts Showcase */}
                <div className="grid grid-cols-2 gap-4 text-sm">
                  <motion.div 
                    className="glass-card-inner p-4 border border-blue-400/30"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-blue-300 font-medium">Sentiment Analysis</div>
                    <div className="text-blue-200">Emotion Detection</div>
                  </motion.div>
                  <motion.div 
                    className="glass-card-inner p-4 border border-green-400/30"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-green-300 font-medium">Topic Extraction</div>
                    <div className="text-green-200">Content Classification</div>
                  </motion.div>
                  <motion.div 
                    className="glass-card-inner p-4 border border-purple-400/30"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-purple-300 font-medium">Text Summarization</div>
                    <div className="text-purple-200">Key Points</div>
                  </motion.div>
                  <motion.div 
                    className="glass-card-inner p-4 border border-orange-400/30"
                    whileHover={{ scale: 1.05, y: -5 }}
                    transition={{ duration: 0.2 }}
                  >
                    <div className="text-orange-300 font-medium">Readability</div>
                    <div className="text-orange-200">Complexity Analysis</div>
                  </motion.div>
                </div>
              </motion.div>
            )}
          </div>
        </div>

        {/* AI Explanation Section */}
        <motion.div
          initial={{ opacity: 0, y: 40 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6, delay: 0.6 }}
          className="mt-12 glass-card p-8"
        >
          <h2 className="text-3xl font-bold text-white mb-8 text-center bg-gradient-to-r from-blue-400 to-purple-400 bg-clip-text text-transparent">
            🧠 How This AI Works
          </h2>
          
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
            {[
              { emoji: "📝", title: "1. Text Input", desc: "AI receives and preprocesses your text, cleaning and tokenizing it for analysis", color: "from-blue-400 to-cyan-400" },
              { emoji: "🔍", title: "2. Feature Extraction", desc: "AI identifies patterns, keywords, and linguistic features in the text", color: "from-green-400 to-emerald-400" },
              { emoji: "🧠", title: "3. AI Processing", desc: "Multiple AI models analyze sentiment, topics, readability, and generate insights", color: "from-purple-400 to-pink-400" },
              { emoji: "📊", title: "4. Visual Results", desc: "AI insights are presented through charts, scores, and easy-to-understand visualizations", color: "from-orange-400 to-red-400" }
            ].map((step, index) => (
              <motion.div
                key={index}
                className="text-center"
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.8 + index * 0.1 }}
                whileHover={{ y: -10 }}
              >
                <motion.div 
                  className={`bg-gradient-to-r ${step.color} rounded-full w-20 h-20 flex items-center justify-center mx-auto mb-4 shadow-lg`}
                  whileHover={{ scale: 1.1, rotate: 5 }}
                  transition={{ duration: 0.2 }}
                >
                  <span className="text-3xl">{step.emoji}</span>
                </motion.div>
                <h3 className="font-semibold text-white mb-3 text-lg">{step.title}</h3>
                <p className="text-sm text-white/80 leading-relaxed">
                  {step.desc}
                </p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </main>
    </div>
  )
}

export default App