/**
 * Loading Spinner Component - Beautiful AI Processing Animation
 */

import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Zap, Target, BarChart3, Sparkles } from 'lucide-react'

const LoadingSpinner: React.FC = () => {
  const steps = [
    { icon: Brain, label: 'Processing Text', delay: 0, color: 'from-blue-400 to-cyan-400' },
    { icon: Target, label: 'Analyzing Sentiment', delay: 0.5, color: 'from-green-400 to-emerald-400' },
    { icon: BarChart3, label: 'Extracting Topics', delay: 1, color: 'from-purple-400 to-pink-400' },
    { icon: Zap, label: 'Generating Insights', delay: 1.5, color: 'from-orange-400 to-red-400' }
  ]

  return (
    <div className="glass-card p-8">
      <div className="text-center mb-8">
        <div className="relative mb-6">
          <motion.div
            animate={{ rotate: 360 }}
            transition={{ duration: 3, repeat: Infinity, ease: "linear" }}
            className="inline-block"
          >
            <div className="w-16 h-16 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center neon-glow">
              <Brain className="w-8 h-8 text-white" />
            </div>
          </motion.div>
          
          {/* Floating particles */}
          {[...Array(6)].map((_, i) => (
            <motion.div
              key={i}
              className="absolute w-2 h-2 bg-gradient-to-r from-yellow-400 to-orange-500 rounded-full"
              animate={{
                x: [0, Math.cos(i * 60 * Math.PI / 180) * 40],
                y: [0, Math.sin(i * 60 * Math.PI / 180) * 40],
                scale: [0, 1, 0],
                opacity: [0, 1, 0]
              }}
              transition={{
                duration: 2,
                repeat: Infinity,
                delay: i * 0.2,
                ease: "easeInOut"
              }}
              style={{
                left: '50%',
                top: '50%',
                transform: 'translate(-50%, -50%)'
              }}
            />
          ))}
        </div>
        
        <motion.h3 
          className="text-xl font-semibold text-white mb-2"
          animate={{ opacity: [0.7, 1, 0.7] }}
          transition={{ duration: 2, repeat: Infinity }}
        >
          AI Analysis in Progress
        </motion.h3>
        <p className="text-white/70">Our AI models are processing your text...</p>
      </div>

      <div className="space-y-4">
        {steps.map((step, index) => (
          <motion.div
            key={index}
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ delay: step.delay, duration: 0.5 }}
            className="flex items-center gap-4 glass-card-inner p-4 rounded-xl border border-white/20"
          >
            <motion.div
              className={`p-3 rounded-xl bg-gradient-to-r ${step.color}`}
              animate={{ 
                scale: [1, 1.2, 1],
                boxShadow: [
                  '0 0 20px rgba(59, 130, 246, 0.3)',
                  '0 0 30px rgba(59, 130, 246, 0.6)',
                  '0 0 20px rgba(59, 130, 246, 0.3)'
                ]
              }}
              transition={{ 
                duration: 2, 
                repeat: Infinity, 
                delay: step.delay,
                ease: "easeInOut"
              }}
            >
              <step.icon className="w-5 h-5 text-white" />
            </motion.div>
            
            <div className="flex-1">
              <span className="text-white font-medium">{step.label}</span>
              <div className="w-full bg-white/20 rounded-full h-1.5 mt-2 overflow-hidden">
                <motion.div
                  className={`h-1.5 rounded-full bg-gradient-to-r ${step.color}`}
                  initial={{ width: 0 }}
                  animate={{ width: "100%" }}
                  transition={{ 
                    delay: step.delay + 0.5, 
                    duration: 1.5,
                    ease: "easeOut"
                  }}
                />
              </div>
            </div>
            
            <motion.div
              animate={{ rotate: 360 }}
              transition={{ duration: 1, repeat: Infinity, ease: "linear" }}
              className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full"
            />
          </motion.div>
        ))}
      </div>

      <motion.div 
        className="mt-8 glass-card-inner rounded-xl p-6 border border-blue-400/30"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 2 }}
      >
        <div className="text-sm text-blue-200">
          <div className="flex items-center gap-2 mb-3">
            <motion.div
              animate={{ rotate: [0, 360] }}
              transition={{ duration: 2, repeat: Infinity, ease: "linear" }}
            >
              <Sparkles className="w-4 h-4 text-yellow-400" />
            </motion.div>
            <strong className="text-white">What's happening behind the scenes:</strong>
          </div>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-2 text-blue-100">
            {[
              '🔤 Tokenizing and preprocessing your text',
              '🧠 Running sentiment analysis models',
              '🎯 Extracting topics and keywords',
              '📊 Calculating readability metrics',
              '☁️ Building word frequency maps',
              '📝 Generating AI summary'
            ].map((item, index) => (
              <motion.div
                key={index}
                initial={{ opacity: 0, x: -10 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 2.5 + index * 0.1 }}
                className="flex items-center gap-2"
              >
                <div className="w-1 h-1 bg-blue-400 rounded-full" />
                <span>{item}</span>
              </motion.div>
            ))}
          </div>
        </div>
      </motion.div>
    </div>
  )
}

export default LoadingSpinner