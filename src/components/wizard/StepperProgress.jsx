import React from 'react'
import { motion } from 'framer-motion'
import { Check } from 'lucide-react'

const steps = [
  { id: 1, name: 'Basic Info', shortName: 'Info' },
  { id: 2, name: 'Product Type', shortName: 'Type' },
  { id: 3, name: 'Media', shortName: 'Media' },
  { id: 4, name: 'Attributes', shortName: 'Attr' },
  { id: 5, name: 'Variants', shortName: 'Var' },
  { id: 6, name: 'Pricing', shortName: 'Price' },
  { id: 7, name: 'Shipping & SEO', shortName: 'SEO' },
  { id: 8, name: 'Review', shortName: 'Review' },
]

const StepperProgress = ({ currentStep, completedSteps, onStepClick }) => {
  return (
    <div className="w-full py-6">
      <div className="flex items-center justify-between">
        {steps.map((step, index) => {
          const isCompleted = completedSteps.includes(step.id)
          const isCurrent = currentStep === step.id
          const isClickable = isCompleted || step.id <= Math.max(...completedSteps, currentStep)

          return (
            <React.Fragment key={step.id}>
              {/* Step Circle */}
              <div className="flex flex-col items-center relative">
                <motion.button
                  whileHover={isClickable ? { scale: 1.1 } : {}}
                  whileTap={isClickable ? { scale: 0.95 } : {}}
                  onClick={() => isClickable && onStepClick(step.id)}
                  disabled={!isClickable}
                  className={`
                    w-10 h-10 rounded-full flex items-center justify-center font-semibold
                    transition-all duration-300 relative z-10
                    ${isCompleted 
                      ? 'bg-gradient-to-br from-green-500 to-emerald-600 text-white' 
                      : isCurrent 
                        ? 'bg-gradient-to-br from-primary-500 to-purple-600 text-white ring-4 ring-primary-100 dark:ring-primary-900/30' 
                        : 'bg-gray-200 dark:bg-dark-700 text-gray-500'
                    }
                    ${isClickable ? 'cursor-pointer' : 'cursor-not-allowed'}
                  `}
                >
                  {isCompleted ? (
                    <Check className="w-5 h-5" />
                  ) : (
                    step.id
                  )}
                </motion.button>

                {/* Step Name */}
                <span className={`
                  mt-2 text-xs font-medium hidden md:block whitespace-nowrap
                  ${isCurrent 
                    ? 'text-primary-600 dark:text-primary-400' 
                    : 'text-gray-500 dark:text-gray-400'
                  }
                `}>
                  {step.name}
                </span>
                <span className={`
                  mt-2 text-xs font-medium md:hidden
                  ${isCurrent 
                    ? 'text-primary-600 dark:text-primary-400' 
                    : 'text-gray-500 dark:text-gray-400'
                  }
                `}>
                  {step.shortName}
                </span>
              </div>

              {/* Connector Line */}
              {index < steps.length - 1 && (
                <div className="flex-1 h-0.5 mx-2 relative">
                  <div className="absolute inset-0 bg-gray-200 dark:bg-dark-700" />
                  <motion.div
                    initial={{ width: 0 }}
                    animate={{ 
                      width: completedSteps.includes(step.id) ? '100%' : '0%' 
                    }}
                    transition={{ duration: 0.5 }}
                    className="absolute inset-0 bg-gradient-to-r from-green-500 to-emerald-600"
                  />
                </div>
              )}
            </React.Fragment>
          )
        })}
      </div>
    </div>
  )
}

export default StepperProgress