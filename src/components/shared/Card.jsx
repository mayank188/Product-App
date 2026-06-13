import React from 'react'
import { motion } from 'framer-motion'

const Card = ({
  children,
  className = '',
  hover = false,
  glass = false,
  ...props
}) => {
  return (
    <motion.div
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.3 }}
      className={`
        rounded-2xl border border-gray-200 dark:border-dark-700
        ${glass 
          ? 'bg-white/70 dark:bg-dark-900/70 backdrop-blur-lg' 
          : 'bg-white dark:bg-dark-900'
        }
        ${hover ? 'card-hover' : ''}
        shadow-sm
        ${className}
      `}
      {...props}
    >
      {children}
    </motion.div>
  )
}

export default Card