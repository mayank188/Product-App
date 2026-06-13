import React from 'react'
import { motion } from 'framer-motion'
import { Package, Layers, Download, Check } from 'lucide-react'
import { useProduct } from '@/context/ProductContext'
import Card from '../shared/Card'
import Button from '../shared/Button'

const productTypes = [
  {
    id: 'simple',
    name: 'Simple Product',
    description: 'A single product with no variations',
    icon: Package,
    features: ['Single SKU', 'One price', 'Simple inventory', 'Quick setup'],
    color: 'from-blue-500 to-cyan-600',
  },
  {
    id: 'variable',
    name: 'Variable Product',
    description: 'Product with multiple variations (size, color, etc.)',
    icon: Layers,
    features: ['Multiple variants', 'Different prices', 'Variant inventory', 'Auto-combinations'],
    color: 'from-purple-500 to-pink-600',
  },
  {
    id: 'digital',
    name: 'Digital Product',
    description: 'Downloadable products (software, ebooks, etc.)',
    icon: Download,
    features: ['Instant delivery', 'No shipping', 'Download links', 'License keys'],
    color: 'from-green-500 to-emerald-600',
  },
]

const Step2ProductType = ({ onNext, onBack }) => {
  const { productData, updateField, completeStep } = useProduct()

  const handleSelect = (type) => {
    updateField('productType', type)
  }

  const handleContinue = () => {
    completeStep(2)
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Product Type
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Choose the type of product you want to create
        </p>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-3 gap-6 mb-8">
        {productTypes.map((type) => {
          const Icon = type.icon
          const isSelected = productData.productType === type.id

          return (
            <motion.div
              key={type.id}
              whileHover={{ y: -5 }}
              whileTap={{ scale: 0.98 }}
            >
              <Card
                onClick={() => handleSelect(type.id)}
                className={`
                  p-6 cursor-pointer relative overflow-hidden transition-all duration-300
                  ${isSelected 
                    ? 'ring-2 ring-primary-500 shadow-xl' 
                    : 'hover:shadow-lg'
                  }
                `}
              >
                {/* Selected Indicator */}
                {isSelected && (
                  <motion.div
                    initial={{ scale: 0 }}
                    animate={{ scale: 1 }}
                    className="absolute top-4 right-4 w-6 h-6 bg-primary-500 rounded-full flex items-center justify-center"
                  >
                    <Check className="w-4 h-4 text-white" />
                  </motion.div>
                )}

                {/* Icon */}
                <div className={`w-14 h-14 rounded-xl bg-gradient-to-br ${type.color} flex items-center justify-center mb-4`}>
                  <Icon className="w-7 h-7 text-white" />
                </div>

                {/* Title & Description */}
                <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
                  {type.name}
                </h3>
                <p className="text-sm text-gray-500 dark:text-gray-400 mb-4">
                  {type.description}
                </p>

                {/* Features */}
                <ul className="space-y-2">
                  {type.features.map((feature, index) => (
                    <li key={index} className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-300">
                      <Check className="w-4 h-4 text-green-500" />
                      {feature}
                    </li>
                  ))}
                </ul>
              </Card>
            </motion.div>
          )
        })}
      </div>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleContinue}>
          Continue
        </Button>
      </div>
    </motion.div>
  )
}

export default Step2ProductType