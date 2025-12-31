/**
 * Header Component - Beautiful Glassmorphism Design
 */

import React from 'react'
import { motion } from 'framer-motion'
import { Brain, Github, ExternalLink, Sparkles } from 'lucide-react'

const Header: React.FC = () => {
  return (
    <header className="glass-card mx-4 mt-4 relative z-20">
      <div className="container mx-auto px-6 py-4">
        <div className="flex items-center justify-between">
          {/* Logo and Title */}
          <motion.div
            initial={{ opacity: 0, x: -20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5 }}
            className="flex items-center gap-4"
          >
            <div className="relative">
              <motion.div
                animate={{ 
                  rotate: 360,
                  scale: [1, 1.1, 1]
                }}
                transition={{ 
                  rotate: { duration: 8, repeat: Infinity, ease: "linear" },
                  scale: { duration: 2, repeat: Infinity, ease: "easeInOut" }
                }}
                className="w-12 h-12 bg-gradient-to-r from-blue-400 to-purple-500 rounded-full flex items-center justify-center neon-glow"
              >
                <Brain className="w-6 h-6 text-white" />
              </motion.div>
              <motion.div
                animate={{ 
                  rotate: -360,
                  scale: [1, 1.2, 1]
                }}
                transition={{ 
                  rotate: { duration: 6, repeat: Infinity, ease: "linear" },
                  scale: { duration: 3, repeat: Infinity, ease: "easeInOut" }
                }}
                className="absolute inset-0 flex items-center justify-center"
              >
                <Sparkles className="w-8 h-8 text-yellow-300 opacity-80" />
              </motion.div>
            </div>
            <div>
              <motion.h1 
                className="text-2xl font-bold gradient-text"
                animate={{ 
                  backgroundPosition: ['0% 50%', '100% 50%', '0% 50%']
                }}
                transition={{ 
                  duration: 5,
                  repeat: Infinity,
                  ease: "linear"
                }}
              >
                AI Text Analyzer
              </motion.h1>
              <p className="text-sm text-white/80">
                ✨ Beautiful AI • 🚀 Simple & Powerful • 💎 Portfolio Ready
              </p>
            </div>
          </motion.div>

          {/* Navigation */}
          <motion.div
            initial={{ opacity: 0, x: 20 }}
            animate={{ opacity: 1, x: 0 }}
            transition={{ duration: 0.5, delay: 0.2 }}
            className="flex items-center gap-6"
          >
            {/* AI Status */}
            <motion.div 
              className="flex items-center gap-3 glass-card-inner px-4 py-2 border border-green-400/30"
              animate={{ 
                boxShadow: [
                  '0 0 20px rgba(34, 197, 94, 0.3)',
                  '0 0 30px rgba(34, 197, 94, 0.6)',
                  '0 0 20px rgba(34, 197, 94, 0.3)'
                ]
              }}
              transition={{ 
                duration: 2,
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
              <span className="text-sm text-green-300 font-medium">AI Models Ready</span>
            </motion.div>

            {/* Action Buttons */}
            <div className="flex items-center gap-2">
              <motion.button 
                className="p-3 glass-card-inner text-white/80 hover:text-white border border-white/20 hover:border-blue-400/50 rounded-xl"
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: '0 0 20px rgba(59, 130, 246, 0.5)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <Github className="w-5 h-5" />
              </motion.button>
              <motion.button 
                className="p-3 glass-card-inner text-white/80 hover:text-white border border-white/20 hover:border-purple-400/50 rounded-xl"
                whileHover={{ 
                  scale: 1.1,
                  boxShadow: '0 0 20px rgba(168, 85, 247, 0.5)'
                }}
                whileTap={{ scale: 0.95 }}
              >
                <ExternalLink className="w-5 h-5" />
              </motion.button>
            </div>
          </motion.div>
        </div>
      </div>
    </header>
  )
}

export default Header