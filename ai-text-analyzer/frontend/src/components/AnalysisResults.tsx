/**
 * Analysis Results Component
 * 
 * Displays AI analysis results with visualizations
 */

import React from 'react'
import { motion } from 'framer-motion'
import { 
  Heart, 
  Frown, 
  Meh, 
  BookOpen, 
  BarChart3, 
  Clock,
  Target,
  TrendingUp
} from 'lucide-react'
import { AnalysisResult } from '../App'

interface AnalysisResultsProps {
  result: AnalysisResult
}

const AnalysisResults: React.FC<AnalysisResultsProps> = ({ result }) => {
  const getSentimentIcon = (sentiment: string) => {
    switch (sentiment) {
      case 'positive':
        return <Heart className="w-5 h-5 text-green-600" />
      case 'negative':
        return <Frown className="w-5 h-5 text-red-600" />
      default:
        return <Meh className="w-5 h-5 text-yellow-600" />
    }
  }

  const getReadabilityColor = (score: number) => {
    if (score >= 80) return 'border-green-400/30 neon-glow-green'
    if (score >= 60) return 'border-blue-400/30 neon-glow'
    if (score >= 40) return 'border-yellow-400/30'
    return 'border-red-400/30 neon-glow-pink'
  }

  return (
    <div className="space-y-6">
      {/* Sentiment Analysis */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1],
              rotate: [0, 5, -5, 0]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            {getSentimentIcon(result.sentiment.label)}
          </motion.div>
          <h3 className="text-lg font-semibold text-white">Sentiment Analysis</h3>
          <div className="ml-auto text-xs text-white/60">
            AI Confidence: {(result.sentiment.confidence * 100).toFixed(1)}%
          </div>
        </div>

        <div className={`glass-card-inner rounded-xl border p-6 ${
          result.sentiment.label === 'positive' ? 'border-green-400/30 neon-glow-green' :
          result.sentiment.label === 'negative' ? 'border-red-400/30 neon-glow-pink' : 
          'border-yellow-400/30'
        }`}>
          <div className="flex items-center justify-between mb-4">
            <span className="font-medium capitalize text-white text-lg">
              {result.sentiment.label}
            </span>
            <motion.div 
              className="text-sm text-white/80 glass-card-inner px-3 py-1 rounded-full"
              animate={{ opacity: [0.7, 1, 0.7] }}
              transition={{ duration: 2, repeat: Infinity }}
            >
              {(result.sentiment.confidence * 100).toFixed(1)}% confident
            </motion.div>
          </div>
          
          {/* Sentiment Score Bar */}
          <div className="w-full bg-white/20 rounded-full h-3 mb-4 overflow-hidden">
            <motion.div
              className={`h-3 rounded-full transition-all duration-1000 ${
                result.sentiment.label === 'positive' ? 'bg-gradient-to-r from-green-400 to-emerald-500' :
                result.sentiment.label === 'negative' ? 'bg-gradient-to-r from-red-400 to-pink-500' : 
                'bg-gradient-to-r from-yellow-400 to-orange-500'
              }`}
              initial={{ width: 0 }}
              animate={{ width: `${result.sentiment.score * 100}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>

          {/* Detailed Scores */}
          <div className="grid grid-cols-3 gap-4 text-xs">
            {[
              { label: 'Positive', value: result.sentiment.details.positive_score, color: 'text-green-300' },
              { label: 'Neutral', value: result.sentiment.details.neutral_score, color: 'text-yellow-300' },
              { label: 'Negative', value: result.sentiment.details.negative_score, color: 'text-red-300' }
            ].map((item, index) => (
              <motion.div 
                key={index}
                className="text-center glass-card-inner p-3 rounded-lg"
                initial={{ opacity: 0, y: 10 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ delay: 0.5 + index * 0.1 }}
              >
                <div className={item.color}>{item.label}</div>
                <div className="font-medium text-white mt-1">
                  {(item.value * 100).toFixed(1)}%
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>

      {/* Topics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.1 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            animate={{ rotate: [0, 360] }}
            transition={{ duration: 4, repeat: Infinity, ease: "linear" }}
          >
            <Target className="w-6 h-6 text-purple-400" />
          </motion.div>
          <h3 className="text-lg font-semibold text-white">Topics Detected</h3>
        </div>

        {result.topics.length > 0 ? (
          <div className="flex flex-wrap gap-3">
            {result.topics.map((topic, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0.8 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.1 }}
                className="px-4 py-2 bg-gradient-to-r from-purple-400/20 to-pink-400/20 border border-purple-400/30 text-purple-200 rounded-full text-sm font-medium backdrop-blur-sm"
                whileHover={{ 
                  scale: 1.05,
                  boxShadow: '0 0 20px rgba(168, 85, 247, 0.4)'
                }}
              >
                {topic}
              </motion.span>
            ))}
          </div>
        ) : (
          <p className="text-white/60 text-sm">No specific topics detected</p>
        )}
      </motion.div>

      {/* Readability */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.2 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            animate={{ 
              rotateY: [0, 180, 360]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <BookOpen className="w-6 h-6 text-blue-400" />
          </motion.div>
          <h3 className="text-lg font-semibold text-white">Readability Analysis</h3>
        </div>

        <div className={`glass-card-inner rounded-xl p-6 border ${getReadabilityColor(result.readability.score)}`}>
          <div className="flex items-center justify-between mb-4">
            <span className="font-medium text-white text-lg">{result.readability.level}</span>
            <span className="text-sm text-white/80">{result.readability.score}/100</span>
          </div>
          
          <div className="w-full bg-white/20 rounded-full h-3 mb-4 overflow-hidden">
            <motion.div
              className="bg-gradient-to-r from-blue-400 to-cyan-500 h-3 rounded-full"
              initial={{ width: 0 }}
              animate={{ width: `${result.readability.score}%` }}
              transition={{ duration: 1.5, ease: "easeOut" }}
            />
          </div>

          <div className="grid grid-cols-2 gap-4 text-xs text-white/80">
            <div className="glass-card-inner p-3 rounded-lg">
              <div>Sentences: {result.readability.details.sentences}</div>
              <div>Words: {result.readability.details.words}</div>
            </div>
            <div className="glass-card-inner p-3 rounded-lg">
              <div>Avg sentence: {result.readability.details.avg_sentence_length} words</div>
              <div>Avg word: {result.readability.details.avg_word_length} chars</div>
            </div>
          </div>
        </div>
      </motion.div>

      {/* Statistics */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.3 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            animate={{ 
              scale: [1, 1.2, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <BarChart3 className="w-6 h-6 text-orange-400" />
          </motion.div>
          <h3 className="text-lg font-semibold text-white">Text Statistics</h3>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-3 gap-4">
          {[
            { label: 'Characters', value: result.statistics.characters, color: 'from-blue-400 to-cyan-400' },
            { label: 'Words', value: result.statistics.words, color: 'from-green-400 to-emerald-400' },
            { label: 'Sentences', value: result.statistics.sentences, color: 'from-purple-400 to-pink-400' },
            { label: 'Paragraphs', value: result.statistics.paragraphs, color: 'from-orange-400 to-red-400' },
            { label: 'Unique Words', value: result.statistics.unique_words, color: 'from-yellow-400 to-orange-400' },
            { label: 'Processing Time', value: `${(result.processing_time * 1000).toFixed(0)}ms`, color: 'from-indigo-400 to-purple-400' }
          ].map((stat, index) => (
            <motion.div 
              key={index}
              className="text-center glass-card-inner p-4 rounded-xl border border-white/20"
              initial={{ opacity: 0, scale: 0.8 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ delay: 0.5 + index * 0.1 }}
              whileHover={{ 
                scale: 1.05,
                boxShadow: '0 0 20px rgba(255, 255, 255, 0.1)'
              }}
            >
              <motion.div 
                className={`text-2xl font-bold bg-gradient-to-r ${stat.color} bg-clip-text text-transparent`}
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                }}
                transition={{ 
                  duration: 3,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                {stat.value}
              </motion.div>
              <div className="text-sm text-white/70 mt-1">{stat.label}</div>
            </motion.div>
          ))}
        </div>
      </motion.div>

      {/* Word Cloud */}
      {result.word_cloud.length > 0 && (
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.4 }}
          className="glass-card p-6"
        >
          <div className="flex items-center gap-3 mb-6">
            <motion.div
              animate={{ 
                rotate: [0, 10, -10, 0]
              }}
              transition={{ 
                duration: 4,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            >
              <TrendingUp className="w-6 h-6 text-indigo-400" />
            </motion.div>
            <h3 className="text-lg font-semibold text-white">Most Frequent Words</h3>
          </div>

          <div className="flex flex-wrap gap-3">
            {result.word_cloud.slice(0, 15).map((word, index) => (
              <motion.span
                key={index}
                initial={{ opacity: 0, scale: 0 }}
                animate={{ opacity: 1, scale: 1 }}
                transition={{ delay: index * 0.05 }}
                className="px-3 py-2 bg-gradient-to-r from-indigo-400/20 to-purple-400/20 border border-indigo-400/30 text-indigo-200 rounded-full font-medium backdrop-blur-sm"
                style={{
                  fontSize: `${Math.max(12, Math.min(16, word.size / 6))}px`
                }}
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: '0 0 15px rgba(99, 102, 241, 0.4)'
                }}
              >
                {word.word} ({word.frequency})
              </motion.span>
            ))}
          </div>
        </motion.div>
      )}

      {/* Summary */}
      <motion.div
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.5, delay: 0.5 }}
        className="glass-card p-6"
      >
        <div className="flex items-center gap-3 mb-6">
          <motion.div
            animate={{ 
              scale: [1, 1.1, 1]
            }}
            transition={{ 
              duration: 2,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <Clock className="w-6 h-6 text-green-400" />
          </motion.div>
          <h3 className="text-lg font-semibold text-white">AI Summary</h3>
        </div>

        <div className="glass-card-inner rounded-xl p-6 border border-green-400/30">
          <p className="text-green-200 leading-relaxed text-sm">{result.summary}</p>
        </div>

        <div className="mt-6 text-center">
          <motion.div 
            className="inline-flex items-center gap-3 glass-card-inner px-4 py-2 rounded-full border border-white/20"
            animate={{ 
              boxShadow: [
                '0 0 20px rgba(255, 255, 255, 0.1)',
                '0 0 30px rgba(255, 255, 255, 0.2)',
                '0 0 20px rgba(255, 255, 255, 0.1)'
              ]
            }}
            transition={{ 
              duration: 3,
              repeat: Infinity,
              ease: "easeInOut"
            }}
          >
            <motion.div 
              className="w-3 h-3 bg-green-400 rounded-full"
              animate={{ 
                scale: [1, 1.3, 1],
                opacity: [1, 0.7, 1]
              }}
              transition={{ 
                duration: 1.5,
                repeat: Infinity,
                ease: "easeInOut"
              }}
            />
            <span className="text-sm text-white/80">
              Overall AI Confidence: {(result.confidence * 100).toFixed(1)}%
            </span>
          </motion.div>
        </div>
      </motion.div>
    </div>
  )
}

export default AnalysisResults