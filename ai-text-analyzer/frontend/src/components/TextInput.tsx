/**
 * Text Input Component
 * 
 * Handles text input and triggers AI analysis
 */

import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { Send, FileText, Zap } from 'lucide-react'
import toast from 'react-hot-toast'
import { AnalysisResult } from '../App'

interface TextInputProps {
  onAnalysis: (result: AnalysisResult) => void
  onAnalysisStart: () => void
  onAnalysisEnd: () => void
  onTextChange: (text: string) => void
}

const TextInput: React.FC<TextInputProps> = ({
  onAnalysis,
  onAnalysisStart,
  onAnalysisEnd,
  onTextChange
}) => {
  const [text, setText] = useState('')
  const [isAnalyzing, setIsAnalyzing] = useState(false)

  const handleTextChange = (value: string) => {
    setText(value)
    onTextChange(value)
  }

  const analyzeText = async () => {
    if (!text.trim()) {
      toast.error('Please enter some text to analyze')
      return
    }

    if (text.length > 10000) {
      toast.error('Text is too long (max 10,000 characters)')
      return
    }

    setIsAnalyzing(true)
    onAnalysisStart()

    try {
      const response = await fetch('http://localhost:8001/analyze', {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify({
          text: text,
          language: 'en'
        })
      })

      if (!response.ok) {
        throw new Error(`Analysis failed: ${response.statusText}`)
      }

      const result = await response.json()
      onAnalysis(result)
      toast.success('Analysis complete!')

    } catch (error) {
      console.error('Analysis error:', error)
      toast.error('Analysis failed. Make sure the backend is running on port 8001.')
    } finally {
      setIsAnalyzing(false)
      onAnalysisEnd()
    }
  }

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter' && e.ctrlKey) {
      analyzeText()
    }
  }

  const wordCount = text.trim().split(/\s+/).filter(word => word.length > 0).length
  const charCount = text.length

  return (
    <div className="glass-card p-6">
      <div className="flex items-center gap-3 mb-6">
        <motion.div 
          className="bg-gradient-to-r from-blue-400 to-purple-500 rounded-full p-3 neon-glow"
          animate={{ 
            boxShadow: [
              '0 0 20px rgba(59, 130, 246, 0.5)',
              '0 0 30px rgba(168, 85, 247, 0.6)',
              '0 0 20px rgba(59, 130, 246, 0.5)'
            ]
          }}
          transition={{ 
            duration: 3,
            repeat: Infinity,
            ease: "easeInOut"
          }}
        >
          <FileText className="w-6 h-6 text-white" />
        </motion.div>
        <div className="flex-1">
          <h2 className="text-xl font-semibold text-white">Text Analysis</h2>
          <div className="flex items-center gap-2 text-sm text-white/70">
            <Zap className="w-4 h-4" />
            <span>Powered by Advanced AI</span>
          </div>
        </div>
      </div>

      <div className="space-y-6">
        {/* Text Area */}
        <div className="relative">
          <textarea
            value={text}
            onChange={(e) => handleTextChange(e.target.value)}
            onKeyPress={handleKeyPress}
            placeholder="Enter your text here for AI analysis...

Try pasting:
• A product review
• A news article  
• A social media post
• Any text you want to understand better

Press Ctrl+Enter to analyze"
            className="w-full h-64 p-6 glass-card-inner border border-white/20 rounded-xl resize-none focus:border-blue-400/50 focus:neon-glow transition-all text-white placeholder-white/50 text-sm leading-relaxed"
            disabled={isAnalyzing}
          />
          
          {/* Character limit indicator */}
          <motion.div 
            className="absolute bottom-3 right-3 text-xs text-white/60 glass-card-inner px-2 py-1 rounded-lg"
            animate={{ opacity: charCount > 8000 ? 1 : 0.6 }}
          >
            {charCount}/10,000
          </motion.div>
        </div>

        {/* Stats and Actions */}
        <div className="flex items-center justify-between">
          <div className="flex items-center gap-6 text-sm text-white/80">
            <motion.div 
              className="flex items-center gap-2"
              animate={{ scale: wordCount > 0 ? 1 : 0.9 }}
            >
              <div className="w-2 h-2 bg-blue-400 rounded-full" />
              <span>{wordCount} words</span>
            </motion.div>
            <motion.div 
              className="flex items-center gap-2"
              animate={{ scale: charCount > 0 ? 1 : 0.9 }}
            >
              <div className="w-2 h-2 bg-purple-400 rounded-full" />
              <span>{charCount} characters</span>
            </motion.div>
            {text && (
              <motion.div
                initial={{ opacity: 0, x: 20 }}
                animate={{ opacity: 1, x: 0 }}
                className="flex items-center gap-2 text-green-300"
              >
                <div className="w-2 h-2 bg-green-400 rounded-full animate-pulse" />
                <span>Ready for analysis</span>
              </motion.div>
            )}
          </div>

          <motion.button
            onClick={analyzeText}
            disabled={!text.trim() || isAnalyzing}
            className={`
              flex items-center gap-3 px-8 py-3 rounded-xl font-medium transition-all text-sm
              ${text.trim() && !isAnalyzing
                ? 'bg-gradient-to-r from-blue-500 to-purple-600 text-white neon-glow hover:from-blue-400 hover:to-purple-500 shadow-lg'
                : 'bg-white/10 text-white/40 cursor-not-allowed border border-white/20'
              }
            `}
            whileHover={text.trim() && !isAnalyzing ? { 
              scale: 1.05,
              boxShadow: '0 0 30px rgba(59, 130, 246, 0.6)'
            } : {}}
            whileTap={text.trim() && !isAnalyzing ? { scale: 0.95 } : {}}
          >
            {isAnalyzing ? (
              <>
                <motion.div 
                  className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
                  animate={{ rotate: 360 }}
                  transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
                />
                Analyzing...
              </>
            ) : (
              <>
                <Send className="w-5 h-5" />
                Analyze Text
              </>
            )}
          </motion.button>
        </div>

        {/* Quick Tips */}
        <motion.div 
          className="glass-card-inner p-6 border border-blue-400/30"
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.3 }}
        >
          <h3 className="font-medium text-blue-300 mb-4 flex items-center gap-2">
            <motion.span
              animate={{ rotate: [0, 10, -10, 0] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              💡
            </motion.span>
            AI Analysis Tips
          </h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-3 text-sm text-white/80">
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-blue-400 rounded-full" />
              <span>Longer texts (50+ words) give more accurate results</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-purple-400 rounded-full" />
              <span>Try different content types for varied insights</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-green-400 rounded-full" />
              <span>AI detects sentiment, topics, and readability</span>
            </div>
            <div className="flex items-center gap-2">
              <div className="w-1.5 h-1.5 bg-pink-400 rounded-full" />
              <span>Confidence scores show AI certainty levels</span>
            </div>
          </div>
        </motion.div>
      </div>
    </div>
  )
}

export default TextInput