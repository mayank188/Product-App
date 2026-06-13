import React, { useState, useMemo } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Search, Trash2, Package, Plus, Edit2, Check, X, Tag } from 'lucide-react'
import { useProduct } from '@/context/ProductContext'
import { filterVariants } from '@/utils/variantGenerator'
import Card from '../shared/Card'
import Button from '../shared/Button'
import EmptyState from '../shared/EmptyState'
import Modal from '../shared/Modal'

// Single Variant Row Component
const VariantRow = ({ variant, attributeNames, onDelete, onUpdate, isSelected, onSelect }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editData, setEditData] = useState({ ...variant })

  const handleSave = () => {
    onUpdate(variant.id, editData)
    setIsEditing(false)
  }

  const handleCancel = () => {
    setEditData({ ...variant })
    setIsEditing(false)
  }

  return (
    <motion.tr
      key={variant.id}
      initial={{ opacity: 0, y: 10 }}
      animate={{ opacity: 1, y: 0 }}
      exit={{ opacity: 0, y: -10 }}
      className="hover:bg-gray-50 dark:hover:bg-dark-800/50 border-b border-gray-100 dark:border-dark-700"
    >
      {/* Checkbox */}
      <td className="px-4 py-3">
        <input
          type="checkbox"
          checked={isSelected}
          onChange={() => onSelect(variant.id)}
          className="rounded border-gray-300 text-primary-500"
        />
      </td>

      {/* Variant Name */}
      <td className="px-4 py-3">
        {isEditing ? (
          <input
            type="text"
            value={editData.name}
            onChange={(e) => setEditData({ ...editData, name: e.target.value })}
            className="w-full px-2 py-1 text-sm bg-white dark:bg-dark-700 border border-primary-400 rounded dark:text-gray-100 focus:outline-none"
          />
        ) : (
          <span className="text-sm font-medium text-gray-900 dark:text-gray-100">{variant.name}</span>
        )}
      </td>

      {/* Attribute Values */}
      {attributeNames.map((name) => (
        <td key={name} className="px-4 py-3">
          <span className="px-2 py-1 bg-primary-50 dark:bg-primary-900/20 text-primary-700 dark:text-primary-400 rounded text-xs font-medium">
            {variant.attributes[name] || '—'}
          </span>
        </td>
      ))}

      {/* SKU */}
      <td className="px-4 py-3">
        {isEditing ? (
          <input
            type="text"
            value={editData.sku}
            onChange={(e) => setEditData({ ...editData, sku: e.target.value })}
            className="w-24 px-2 py-1 text-sm bg-white dark:bg-dark-700 border border-primary-400 rounded dark:text-gray-100 focus:outline-none font-mono"
          />
        ) : (
          <span className="text-sm text-gray-600 dark:text-gray-400 font-mono">{variant.sku || '—'}</span>
        )}
      </td>

      {/* Status Toggle */}
      <td className="px-4 py-3">
        <button
          onClick={() => onUpdate(variant.id, { enabled: !variant.enabled })}
          className={`px-2 py-1 rounded-full text-xs font-medium transition-colors ${
            variant.enabled
              ? 'bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400'
              : 'bg-gray-100 dark:bg-dark-700 text-gray-500 dark:text-gray-400'
          }`}
        >
          {variant.enabled ? 'Active' : 'Disabled'}
        </button>
      </td>

      {/* Actions */}
      <td className="px-4 py-3 text-right">
        <div className="flex items-center justify-end gap-1">
          {isEditing ? (
            <>
              <button
                onClick={handleSave}
                className="p-1.5 bg-green-100 dark:bg-green-900/30 hover:bg-green-200 rounded transition-colors"
              >
                <Check className="w-4 h-4 text-green-600" />
              </button>
              <button
                onClick={handleCancel}
                className="p-1.5 bg-gray-100 dark:bg-dark-700 hover:bg-gray-200 rounded transition-colors"
              >
                <X className="w-4 h-4 text-gray-500" />
              </button>
            </>
          ) : (
            <>
              <button
                onClick={() => setIsEditing(true)}
                className="p-1.5 hover:bg-blue-100 dark:hover:bg-blue-900/30 rounded transition-colors"
              >
                <Edit2 className="w-4 h-4 text-blue-500" />
              </button>
              <button
                onClick={() => onDelete(variant.id)}
                className="p-1.5 hover:bg-red-100 dark:hover:bg-red-900/30 rounded transition-colors"
              >
                <Trash2 className="w-4 h-4 text-red-500" />
              </button>
            </>
          )}
        </div>
      </td>
    </motion.tr>
  )
}

// Add Variant Modal
const AddVariantModal = ({ isOpen, onClose, attributes, onAdd }) => {
  const [formData, setFormData] = useState({
    name: '',
    sku: '',
    attributes: {},
    enabled: true,
  })

  const handleAttributeChange = (attrName, value) => {
    const newAttrs = { ...formData.attributes, [attrName]: value }

    const name = Object.values(newAttrs).filter(Boolean).join(' / ')
    const sku = Object.values(newAttrs)
      .filter(Boolean)
      .map((v) => v.substring(0, 3).toUpperCase())
      .join('-')

    setFormData({
      ...formData,
      attributes: newAttrs,
      name: name || formData.name,
      sku: sku || formData.sku,
    })
  }

  const handleSubmit = () => {
    if (!formData.name.trim()) {
      alert('Please enter a variant name')
      return
    }

    onAdd({
      ...formData,
      id: `variant-${Date.now()}`,
      price: '',
      salePrice: '',
      costPrice: '',
      quantity: 0,
      lowStockThreshold: 5,
      weight: '',
      image: null,
      barcode: '',
      createdAt: new Date().toISOString(),
    })

    setFormData({ name: '', sku: '', attributes: {}, enabled: true })
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Add New Variant" size="md">
      <div className="space-y-4">
        {attributes.length > 0 && (
          <div className="space-y-3">
            <p className="text-sm font-medium text-gray-700 dark:text-gray-300">Select Attribute Values</p>
            {attributes.map((attr) => (
              <div key={attr.id}>
                <label className="block text-xs text-gray-500 mb-1">{attr.name}</label>
                <div className="flex flex-wrap gap-2">
                  {attr.values.map((value) => (
                    <button
                      key={value}
                      type="button"
                      onClick={() => handleAttributeChange(attr.name, value)}
                      className={`px-3 py-1.5 rounded-lg text-sm font-medium transition-colors ${
                        formData.attributes[attr.name] === value
                          ? 'bg-primary-500 text-white'
                          : 'bg-gray-100 dark:bg-dark-700 text-gray-700 dark:text-gray-300 hover:bg-primary-100'
                      }`}
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            ))}
          </div>
        )}

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Variant Name <span className="text-red-500">*</span>
          </label>
          <input
            type="text"
            value={formData.name}
            onChange={(e) => setFormData({ ...formData, name: e.target.value })}
            placeholder="e.g., Black / Large"
            className="w-full px-4 py-2.5 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100"
          />
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">SKU</label>
          <input
            type="text"
            value={formData.sku}
            onChange={(e) => setFormData({ ...formData, sku: e.target.value })}
            placeholder="e.g., BLK-LRG-001"
            className="w-full px-4 py-2.5 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100 font-mono"
          />
        </div>

        <div className="flex justify-end gap-3 pt-2 border-t border-gray-200 dark:border-dark-700">
          <Button variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button onClick={handleSubmit} icon={Plus}>
            Add Variant
          </Button>
        </div>
      </div>
    </Modal>
  )
}

const Step5Variants = ({ onNext, onBack }) => {
  const { productData, deleteVariant, updateVariant, completeStep } = useProduct()

  const [searchQuery, setSearchQuery] = useState('')
  const [selectedVariants, setSelectedVariants] = useState([])
  const [showAddModal, setShowAddModal] = useState(false)

  const filteredVariants = useMemo(() => filterVariants(productData.variants, searchQuery), [productData.variants, searchQuery])

  const toggleSelect = (id) => {
    setSelectedVariants((prev) => (prev.includes(id) ? prev.filter((v) => v !== id) : [...prev, id]))
  }

  const toggleSelectAll = () => {
    if (selectedVariants.length === filteredVariants.length) {
      setSelectedVariants([])
    } else {
      setSelectedVariants(filteredVariants.map((v) => v.id))
    }
  }

  const handleBulkDelete = () => {
    if (window.confirm(`Delete ${selectedVariants.length} selected variants?`)) {
      selectedVariants.forEach((id) => deleteVariant(id))
      setSelectedVariants([])
    }
  }

  const handleContinue = () => {
    completeStep(5)
    onNext()
  }

  if (productData.productType !== 'variable') {
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        <Card className="p-12 text-center mb-6">
          <Package className="w-16 h-16 text-gray-400 mx-auto mb-4" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">No Variants Needed</h3>
          <p className="text-gray-500 dark:text-gray-400">This product type doesn't use variants. Continue to pricing.</p>
        </Card>
        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack}>
            Back
          </Button>
          <Button onClick={handleContinue}>Continue</Button>
        </div>
      </motion.div>
    )
  }

  const attributeNames = productData.attributes.map((a) => a.name)
  const MAX_RENDER_VARIANTS = 2000

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Variants</h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">Manage your product variants manually</p>
        </div>
        <Button icon={Plus} onClick={() => setShowAddModal(true)}>
          Add Variant
        </Button>
      </div>

      {productData.attributes.length > 0 && (
        <Card className="p-4 mb-6">
          <p className="text-sm font-medium text-gray-700 dark:text-gray-300 mb-3">Defined Attributes:</p>
          <div className="flex flex-wrap gap-3">
            {productData.attributes.map((attr) => (
              <div key={attr.id} className="flex items-center gap-2">
                <Tag className="w-4 h-4 text-primary-500" />
                <span className="text-sm font-medium text-gray-800 dark:text-gray-200">{attr.name}:</span>
                <div className="flex gap-1">
                  {attr.values.map((val) => (
                    <span
                      key={val}
                      className="px-2 py-0.5 bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-400 rounded text-xs"
                    >
                      {val}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </Card>
      )}

      {productData.variants.length > 0 && (
        <Card className="p-4 mb-4">
          <div className="flex items-center justify-between flex-wrap gap-4">
            <div className="relative flex-1 min-w-[200px]">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                placeholder="Search variants by name or SKU..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100 text-sm"
              />
            </div>

            {selectedVariants.length > 0 && (
              <Button variant="danger" size="sm" icon={Trash2} onClick={handleBulkDelete}>
                Delete ({selectedVariants.length})
              </Button>
            )}

            <span className="text-sm text-gray-500 dark:text-gray-400">
              {filteredVariants.length} variant{filteredVariants.length !== 1 ? 's' : ''}
            </span>
          </div>
        </Card>
      )}

      {/* Variants Table */}
      {productData.variants.length > 0 ? (
        productData.variants.length > MAX_RENDER_VARIANTS ? (
          <Card className="p-6 mb-6">
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-2">Too many variants to display</h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              You currently have {productData.variants.length} variants. Rendering them all can freeze the browser. Reduce attribute values or disable some variants, then come back.
            </p>
            <div className="flex justify-end">
              <Button onClick={() => {}} variant="outline">
                Understood
              </Button>
            </div>
          </Card>
        ) : (
          <>
            <Card className="overflow-hidden mb-6">
              <div className="overflow-x-auto">
                <table className="w-full">
                  <thead className="bg-gray-50 dark:bg-dark-800 border-b border-gray-200 dark:border-dark-700">
                    <tr>
                      <th className="px-4 py-3 text-left w-10">
                        <input
                          type="checkbox"
                          checked={selectedVariants.length === filteredVariants.length && filteredVariants.length > 0}
                          onChange={toggleSelectAll}
                          className="rounded border-gray-300"
                        />
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Variant Name
                      </th>
                      {attributeNames.map((name) => (
                        <th
                          key={name}
                          className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider"
                        >
                          {name}
                        </th>
                      ))}
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        SKU
                      </th>
                      <th className="px-4 py-3 text-left text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Status
                      </th>
                      <th className="px-4 py-3 text-right text-xs font-semibold text-gray-600 dark:text-gray-400 uppercase tracking-wider">
                        Actions
                      </th>
                    </tr>
                  </thead>

                  <tbody>
                    <AnimatePresence>
                      {filteredVariants.length > 0 ? (
                        filteredVariants.map((variant) => (
                          <VariantRow
                            key={variant.id}
                            variant={variant}
                            attributeNames={attributeNames}
                            onDelete={deleteVariant}
                            onUpdate={updateVariant}
                            isSelected={selectedVariants.includes(variant.id)}
                            onSelect={toggleSelect}
                          />
                        ))
                      ) : (
                        <tr>
                          <td colSpan={4 + attributeNames.length} className="text-center py-8 text-gray-500 dark:text-gray-400">
                            No variants match your search
                          </td>
                        </tr>
                      )}
                    </AnimatePresence>
                  </tbody>
                </table>
              </div>

              <div className="px-4 py-3 border-t border-gray-200 dark:border-dark-700 bg-gray-50 dark:bg-dark-800 flex items-center justify-between">
                <span className="text-sm text-gray-500 dark:text-gray-400">Total: {productData.variants.length} variants</span>
                <Button size="sm" variant="outline" icon={Plus} onClick={() => setShowAddModal(true)}>
                  Add Variant
                </Button>
              </div>
            </Card>
          </>
        )
      ) : (
        <Card className="mb-6">
          <EmptyState
            icon={Package}
            title="No variants yet"
            description="Add variants manually using the 'Add Variant' button above"
            action={
              <Button icon={Plus} onClick={() => setShowAddModal(true)}>
                Add First Variant
              </Button>
            }
          />
        </Card>
      )}

      <AddVariantModal
        isOpen={showAddModal}
        onClose={() => setShowAddModal(false)}
        attributes={productData.attributes}
        onAdd={(variantData) => {
          const event = new CustomEvent('addVariant', { detail: variantData })
          window.dispatchEvent(event)
          setShowAddModal(false)
        }}
      />

      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleContinue}>Continue to Pricing</Button>
      </div>
    </motion.div>
  )
}

export default Step5Variants

