/**
 * Example Texts Component
 */

import React from 'react'
import { motion } from 'framer-motion'
import { FileText, Star, MessageSquare, Newspaper } from 'lucide-react'

interface ExampleTextsProps {
  onSelectExample: (text: string) => void
}

const ExampleTexts: React.FC<ExampleTextsProps> = ({ onSelectExample }) => {
  const examples = [
    {
      title: "Product Review",
      icon: Star,
      color: "bg-green-100 text-green-600",
      text: "I absolutely love this new smartphone! The camera quality is amazing and takes stunning photos even in low light. The battery life easily lasts all day, and the interface is so intuitive and user-friendly. The build quality feels premium and solid. I've been using it for two weeks now and I'm completely satisfied with my purchase. Highly recommend this to anyone looking for a reliable and feature-rich phone. The price point is also very reasonable for what you get. Five stars!"
    },
    {
      title: "News Article",
      icon: Newspaper,
      color: "bg-blue-100 text-blue-600",
      text: "Scientists at the University of Technology have made a breakthrough in renewable energy research. The new solar panel design increases efficiency by 40% compared to traditional panels. This innovation could significantly reduce the cost of solar energy and accelerate the transition to clean power. The research team spent three years developing the technology, which uses advanced materials to capture more sunlight. The findings were published in the Journal of Renewable Energy this week. Industry experts believe this could revolutionize the solar energy market."
    },
    {
      title: "Social Media Post",
      icon: MessageSquare,
      color: "bg-purple-100 text-purple-600",
      text: "Just had the worst customer service experience ever at that new restaurant downtown. Waited 45 minutes for our food, and when it finally arrived, it was cold and completely wrong order. The staff seemed uninterested and didn't even apologize. Such a disappointment because I was really looking forward to trying this place. Save your money and go somewhere else. Will definitely not be returning. #disappointed #badservice"
    },
    {
      title: "Technical Article",
      icon: FileText,
      color: "bg-orange-100 text-orange-600",
      text: "Machine learning algorithms have transformed the way we process and analyze data. Neural networks, particularly deep learning models, can identify complex patterns in large datasets that would be impossible for humans to detect manually. These systems learn from examples and improve their performance over time. Applications range from image recognition and natural language processing to predictive analytics and autonomous systems. The field continues to evolve rapidly with new architectures and techniques being developed regularly."
    }
  ]

  return (
    <div className="glass-card p-6">
      <h3 className="text-lg font-semibold text-white mb-2">Try Example Texts</h3>
      <p className="text-white/70 text-sm mb-6">
        Click any example below to see AI analysis in action ✨
      </p>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
        {examples.map((example, index) => (
          <motion.button
            key={index}
            onClick={() => onSelectExample(example.text)}
            className="text-left p-4 glass-card-inner border border-white/20 rounded-xl hover:border-blue-400/50 transition-all group"
            whileHover={{ 
              scale: 1.02,
              boxShadow: '0 0 30px rgba(59, 130, 246, 0.3)'
            }}
            whileTap={{ scale: 0.98 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
          >
            <div className="flex items-center gap-3 mb-3">
              <motion.div 
                className={`p-2 rounded-lg bg-gradient-to-r ${
                  example.color === 'bg-green-100 text-green-600' ? 'from-green-400/20 to-emerald-400/20 border border-green-400/30' :
                  example.color === 'bg-blue-100 text-blue-600' ? 'from-blue-400/20 to-cyan-400/20 border border-blue-400/30' :
                  example.color === 'bg-purple-100 text-purple-600' ? 'from-purple-400/20 to-pink-400/20 border border-purple-400/30' :
                  'from-orange-400/20 to-red-400/20 border border-orange-400/30'
                }`}
                whileHover={{ rotate: 5, scale: 1.1 }}
              >
                <example.icon className="w-4 h-4 text-white" />
              </motion.div>
              <span className="font-medium text-white group-hover:text-blue-300 transition-colors">
                {example.title}
              </span>
            </div>
            <p className="text-sm text-white/70 line-clamp-3 group-hover:text-white/90 transition-colors">
              {example.text.substring(0, 120)}...
            </p>
          </motion.button>
        ))}
      </div>

      <motion.div 
        className="mt-6 glass-card-inner rounded-xl p-4 border border-white/20"
        initial={{ opacity: 0, y: 20 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ delay: 0.5 }}
      >
        <h4 className="font-medium text-white mb-3 flex items-center gap-2">
          <motion.span
            animate={{ rotate: [0, 10, -10, 0] }}
            transition={{ duration: 2, repeat: Infinity }}
          >
            🔮
          </motion.span>
          What the AI will analyze:
        </h4>
        <div className="grid grid-cols-2 gap-3 text-sm text-white/80">
          {[
            { icon: '😊', text: 'Sentiment (positive/negative/neutral)' },
            { icon: '🎯', text: 'Topics and themes' },
            { icon: '📚', text: 'Readability level' },
            { icon: '📊', text: 'Key statistics' },
            { icon: '☁️', text: 'Most frequent words' },
            { icon: '📝', text: 'AI-generated summary' }
          ].map((item, index) => (
            <motion.div 
              key={index}
              className="flex items-center gap-2"
              initial={{ opacity: 0, x: -10 }}
              animate={{ opacity: 1, x: 0 }}
              transition={{ delay: 0.7 + index * 0.1 }}
            >
              <span>{item.icon}</span>
              <span>{item.text}</span>
            </motion.div>
          ))}
        </div>
      </motion.div>
    </div>
  )
}

export default ExampleTexts