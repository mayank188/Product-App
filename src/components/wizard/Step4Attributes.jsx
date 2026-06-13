import React, { useState } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Plus, X, Edit2, Trash2, Tag, Check } from 'lucide-react'
import { useProduct } from '@/context/ProductContext'
import { mockAttributes } from '@/services/mockData'
import Card from '../shared/Card'
import Button from '../shared/Button'
import Input from '../shared/Input'
import EmptyState from '../shared/EmptyState'

const Step4Attributes = ({ onNext, onBack }) => {
  const { productData, addAttribute, updateAttribute, deleteAttribute, completeStep } = useProduct()
  const [showAddForm, setShowAddForm] = useState(false)
  const [attributeName, setAttributeName] = useState('')
  const [valueInputs, setValueInputs] = useState({})
  const [editingId, setEditingId] = useState(null)

  const handleAddAttribute = () => {
    if (attributeName.trim()) {
      addAttribute({ name: attributeName.trim(), values: [] })
      setAttributeName('')
      setShowAddForm(false)
    }
  }

  const handleAddValue = (attributeId) => {
    const value = valueInputs[attributeId]?.trim()
    if (value) {
      const attribute = productData.attributes.find(a => a.id === attributeId)
      if (attribute && !attribute.values.includes(value)) {
        updateAttribute(attributeId, {
          values: [...attribute.values, value]
        })
        setValueInputs({ ...valueInputs, [attributeId]: '' })
      }
    }
  }

  const handleRemoveValue = (attributeId, value) => {
    const attribute = productData.attributes.find(a => a.id === attributeId)
    if (attribute) {
      updateAttribute(attributeId, {
        values: attribute.values.filter(v => v !== value)
      })
    }
  }

  const handleQuickAdd = (preset) => {
    addAttribute({ name: preset.name, values: preset.values })
  }

  const handleContinue = () => {
    completeStep(4)
    onNext()
  }

  // For simple/digital products, skip attributes
  if (productData.productType !== 'variable') {
    return (
      <motion.div
        initial={{ opacity: 0, x: 20 }}
        animate={{ opacity: 1, x: 0 }}
      >
        <Card className="p-12 text-center mb-6">
          <div className="w-16 h-16 bg-blue-100 dark:bg-blue-900/30 rounded-full flex items-center justify-center mx-auto mb-4">
            <Tag className="w-8 h-8 text-blue-500" />
          </div>
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">
            Attributes Not Required
          </h3>
          <p className="text-gray-500 dark:text-gray-400 max-w-md mx-auto">
            {productData.productType === 'simple' 
              ? 'Simple products don\'t need attributes. You can proceed to pricing.'
              : 'Digital products don\'t require attributes. Continue to set up pricing.'}
          </p>
        </Card>
        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack}>Back</Button>
          <Button onClick={handleContinue}>Continue</Button>
        </div>
      </motion.div>
    )
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Attributes Builder
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Define product attributes like color, size, material, etc.
        </p>
      </div>

      {/* Quick Add Presets */}
      <Card className="p-4 mb-6">
        <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">
          Quick Add Common Attributes:
        </p>
        <div className="flex flex-wrap gap-2">
          {mockAttributes.map((preset) => (
            <button
              key={preset.id}
              onClick={() => handleQuickAdd(preset)}
              className="px-3 py-1.5 bg-gray-100 dark:bg-dark-700 hover:bg-primary-100 dark:hover:bg-primary-900/30 text-gray-700 dark:text-gray-300 rounded-lg text-sm transition-colors"
            >
              + {preset.name}
            </button>
          ))}
        </div>
      </Card>

      {/* Attributes List */}
      <div className="space-y-4 mb-6">
        <AnimatePresence>
          {productData.attributes.map((attribute) => (
            <motion.div
              key={attribute.id}
              layout
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -20 }}
            >
              <Card className="p-5">
                <div className="flex items-center justify-between mb-4">
                  {editingId === attribute.id ? (
                    <input
                      type="text"
                      value={attribute.name}
                      onChange={(e) => updateAttribute(attribute.id, { name: e.target.value })}
                      onBlur={() => setEditingId(null)}
                      autoFocus
                      className="text-lg font-semibold bg-transparent border-b-2 border-primary-500 focus:outline-none dark:text-gray-100"
                    />
                  ) : (
                    <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 flex items-center gap-2">
                      <Tag className="w-5 h-5 text-primary-500" />
                      {attribute.name}
                    </h3>
                  )}

                  <div className="flex items-center gap-2">
                    <button
                      onClick={() => setEditingId(attribute.id)}
                      className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg transition-colors"
                    >
                      <Edit2 className="w-4 h-4 text-gray-500" />
                    </button>
                    <button
                      onClick={() => deleteAttribute(attribute.id)}
                      className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg transition-colors"
                    >
                      <Trash2 className="w-4 h-4 text-red-500" />
                    </button>
                  </div>
                </div>

                {/* Values */}
                <div className="flex flex-wrap gap-2 mb-3">
                  {attribute.values.map((value, index) => (
                    <motion.span
                      key={index}
                      initial={{ scale: 0 }}
                      animate={{ scale: 1 }}
                      className="inline-flex items-center gap-1 px-3 py-1.5 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded-lg text-sm font-medium"
                    >
                      {value}
                      <button
                        onClick={() => handleRemoveValue(attribute.id, value)}
                        className="hover:text-primary-900 dark:hover:text-primary-200"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </motion.span>
                  ))}
                </div>

                {/* Add Value */}
                <div className="flex gap-2">
                  <input
                    type="text"
                    value={valueInputs[attribute.id] || ''}
                    onChange={(e) => setValueInputs({ ...valueInputs, [attribute.id]: e.target.value })}
                    onKeyPress={(e) => e.key === 'Enter' && handleAddValue(attribute.id)}
                    placeholder="Add a value..."
                    className="flex-1 px-3 py-2 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg text-sm focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100"
                  />
                  <button
                    onClick={() => handleAddValue(attribute.id)}
                    className="px-3 py-2 bg-primary-500 text-white rounded-lg hover:bg-primary-600 transition-colors"
                  >
                    <Plus className="w-4 h-4" />
                  </button>
                </div>
              </Card>
            </motion.div>
          ))}
        </AnimatePresence>

        {/* Add New Attribute Form */}
        {showAddForm ? (
          <Card className="p-5">
            <div className="flex gap-2">
              <Input
                placeholder="Attribute name (e.g., Color, Size)"
                value={attributeName}
                onChange={(e) => setAttributeName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && handleAddAttribute()}
                autoFocus
              />
              <Button onClick={handleAddAttribute} icon={Check}>
                Add
              </Button>
              <Button variant="outline" onClick={() => setShowAddForm(false)}>
                Cancel
              </Button>
            </div>
          </Card>
        ) : (
          <button
            onClick={() => setShowAddForm(true)}
            className="w-full p-4 border-2 border-dashed border-gray-300 dark:border-dark-600 rounded-xl text-gray-500 dark:text-gray-400 hover:border-primary-400 hover:text-primary-500 transition-colors flex items-center justify-center gap-2"
          >
            <Plus className="w-5 h-5" />
            Add New Attribute
          </button>
        )}
      </div>

      {productData.attributes.length === 0 && !showAddForm && (
        <Card className="mb-6">
          <EmptyState
            icon={Tag}
            title="No attributes yet"
            description="Add attributes to create product variations"
          />
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>Back</Button>
        <Button onClick={handleContinue}>Continue to Variants</Button>
      </div>
    </motion.div>
  )
}

export default Step4Attributes