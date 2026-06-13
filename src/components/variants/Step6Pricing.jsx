import React, { useState, useMemo } from 'react'
import { motion } from 'framer-motion'
import { Search, Zap, DollarSign, Package, Filter } from 'lucide-react'
import { useProduct } from '@/context/ProductContext'
import { filterVariants, filterVariantsByStock } from '@/utils/variantGenerator'
import { getStockStatus } from '@/utils/helpers'
import Card from '../shared/Card'
import Button from '../shared/Button'
import Input from '../shared/Input'
import Modal from '../shared/Modal'
import Badge from '../shared/Badge'

const Step6Pricing = ({ onNext, onBack }) => {
  const {
    productData,
    updateVariant,
    bulkUpdateVariants,
    updateNestedField,
    completeStep,
  } = useProduct()
  const [searchQuery, setSearchQuery] = useState('')
  const [stockFilter, setStockFilter] = useState('')
  const [showBulkModal, setShowBulkModal] = useState(false)
  const [bulkField, setBulkField] = useState('price')
  const [bulkValue, setBulkValue] = useState('')

  const isVariable = productData.productType === 'variable'

  const filteredVariants = useMemo(() => {
    let result = filterVariants(productData.variants, searchQuery)
    if (stockFilter) {
      result = filterVariantsByStock(result, stockFilter)
    }
    return result
  }, [productData.variants, searchQuery, stockFilter])

  const handleBulkApply = () => {
    bulkUpdateVariants(bulkField, bulkValue)
    setShowBulkModal(false)
    setBulkValue('')
  }

  const handleContinue = () => {
    completeStep(6)
    onNext()
  }

  // Simple/Digital Product Pricing
  if (!isVariable) {
    return (
      <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
        <div className="mb-6">
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Pricing & Inventory
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Set the price and inventory for your product
          </p>
        </div>

        <Card className="p-6 space-y-6 mb-6">
          <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
            <Input
              label="SKU"
              placeholder="PROD-001"
              required
              value={productData.pricing.sku}
              onChange={(e) => updateNestedField('pricing', 'sku', e.target.value)}
            />
            <Input
              label="Barcode"
              placeholder="123456789"
              value={productData.pricing.barcode}
              onChange={(e) => updateNestedField('pricing', 'barcode', e.target.value)}
            />
            <Input
              label="Price"
              type="number"
              placeholder="99.99"
              icon={DollarSign}
              required
              value={productData.pricing.price}
              onChange={(e) => updateNestedField('pricing', 'price', e.target.value)}
            />
            <Input
              label="Sale Price"
              type="number"
              placeholder="79.99"
              icon={DollarSign}
              value={productData.pricing.salePrice}
              onChange={(e) => updateNestedField('pricing', 'salePrice', e.target.value)}
            />
            <Input
              label="Cost Price"
              type="number"
              placeholder="50.00"
              icon={DollarSign}
              value={productData.pricing.costPrice}
              onChange={(e) => updateNestedField('pricing', 'costPrice', e.target.value)}
            />
            <Input
              label="Quantity"
              type="number"
              placeholder="100"
              value={productData.pricing.quantity}
              onChange={(e) => updateNestedField('pricing', 'quantity', e.target.value)}
            />
            <Input
              label="Low Stock Threshold"
              type="number"
              placeholder="5"
              value={productData.pricing.lowStockThreshold}
              onChange={(e) => updateNestedField('pricing', 'lowStockThreshold', e.target.value)}
            />
            <Input
              label="Weight (kg)"
              type="number"
              placeholder="0.5"
              value={productData.pricing.weight}
              onChange={(e) => updateNestedField('pricing', 'weight', e.target.value)}
            />
          </div>
        </Card>

        <div className="flex justify-between">
          <Button variant="outline" onClick={onBack}>Back</Button>
          <Button onClick={handleContinue}>Continue</Button>
        </div>
      </motion.div>
    )
  }

  // Variable Product Pricing Table
  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Pricing & Inventory
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Set pricing and inventory for each variant
        </p>
      </div>

      {/* Toolbar */}
      <Card className="p-4 mb-4">
        <div className="flex items-center justify-between flex-wrap gap-4">
          <div className="relative flex-1 min-w-[200px]">
            <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search variants..."
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100"
            />
          </div>

          <select
            value={stockFilter}
            onChange={(e) => setStockFilter(e.target.value)}
            className="px-4 py-2 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg dark:text-gray-100"
          >
            <option value="">All Stock</option>
            <option value="inStock">In Stock</option>
            <option value="lowStock">Low Stock</option>
            <option value="outOfStock">Out of Stock</option>
          </select>

          <Button icon={Zap} onClick={() => setShowBulkModal(true)}>
            Bulk Update
          </Button>
        </div>
      </Card>

      {/* Pricing Table */}
      <Card className="overflow-hidden mb-6">
        <div className="overflow-x-auto">
          <table className="w-full">
            <thead className="bg-gray-50 dark:bg-dark-800 border-b border-gray-200 dark:border-dark-700">
              <tr>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300">Variant</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300">SKU</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300">Price</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300">Sale</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300">Cost</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300">Qty</th>
                <th className="px-3 py-3 text-left text-xs font-semibold text-gray-700 dark:text-gray-300">Status</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-gray-200 dark:divide-dark-700">
              {filteredVariants.map((variant) => {
                const stockStatus = getStockStatus(variant.quantity, variant.lowStockThreshold)
                return (
                  <tr key={variant.id} className="hover:bg-gray-50 dark:hover:bg-dark-800/50">
                    <td className="px-3 py-2 text-sm font-medium text-gray-900 dark:text-gray-100 whitespace-nowrap">
                      {variant.name}
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="text"
                        value={variant.sku}
                        onChange={(e) => updateVariant(variant.id, { sku: e.target.value })}
                        className="w-24 px-2 py-1 text-sm bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded dark:text-gray-100"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={variant.price}
                        onChange={(e) => updateVariant(variant.id, { price: e.target.value })}
                        placeholder="0.00"
                        className="w-20 px-2 py-1 text-sm bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded dark:text-gray-100"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={variant.salePrice}
                        onChange={(e) => updateVariant(variant.id, { salePrice: e.target.value })}
                        placeholder="0.00"
                        className="w-20 px-2 py-1 text-sm bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded dark:text-gray-100"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={variant.costPrice}
                        onChange={(e) => updateVariant(variant.id, { costPrice: e.target.value })}
                        placeholder="0.00"
                        className="w-20 px-2 py-1 text-sm bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded dark:text-gray-100"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <input
                        type="number"
                        value={variant.quantity}
                        onChange={(e) => updateVariant(variant.id, { quantity: e.target.value })}
                        className="w-16 px-2 py-1 text-sm bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded dark:text-gray-100"
                      />
                    </td>
                    <td className="px-3 py-2">
                      <Badge variant={stockStatus.color === 'green' ? 'success' : stockStatus.color === 'yellow' ? 'warning' : 'danger'}>
                        {stockStatus.label}
                      </Badge>
                    </td>
                  </tr>
                )
              })}
            </tbody>
          </table>
        </div>
      </Card>

      {/* Bulk Update Modal */}
      <Modal isOpen={showBulkModal} onClose={() => setShowBulkModal(false)} title="Bulk Update Variants">
        <div className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-2">
              Field to Update
            </label>
            <select
              value={bulkField}
              onChange={(e) => setBulkField(e.target.value)}
              className="w-full px-4 py-2.5 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg dark:text-gray-100"
            >
              <option value="price">Price</option>
              <option value="salePrice">Sale Price</option>
              <option value="costPrice">Cost Price</option>
              <option value="quantity">Quantity</option>
              <option value="lowStockThreshold">Low Stock Threshold</option>
              <option value="weight">Weight</option>
            </select>
          </div>
          <Input
            label="Value"
            type="number"
            value={bulkValue}
            onChange={(e) => setBulkValue(e.target.value)}
            placeholder="Enter value to apply to all variants"
          />
          <div className="flex justify-end gap-2 pt-4">
            <Button variant="outline" onClick={() => setShowBulkModal(false)}>Cancel</Button>
            <Button onClick={handleBulkApply}>Apply to All</Button>
          </div>
        </div>
      </Modal>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>Back</Button>
        <Button onClick={handleContinue}>Continue to Shipping & SEO</Button>
      </div>
    </motion.div>
  )
}

export default Step6Pricing