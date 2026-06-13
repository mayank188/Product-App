import React from 'react'
import { motion } from 'framer-motion'
import { Truck, Search, Image as ImageIcon } from 'lucide-react'
import { useProduct } from '@/context/ProductContext'
import Card from '../shared/Card'
import Button from '../shared/Button'
import Input from '../shared/Input'
import Textarea from '../shared/Textarea'

const Step7ShippingSEO = ({ onNext, onBack }) => {
  const { productData, updateNestedField, completeStep } = useProduct()

  const handleContinue = () => {
    completeStep(7)
    onNext()
  }

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Shipping & SEO
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Configure shipping dimensions and search optimization
        </p>
      </div>

      {/* Shipping */}
      <Card className="p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Truck className="w-5 h-5 text-primary-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            Shipping Information
          </h3>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
          <Input
            label="Weight (kg)"
            type="number"
            placeholder="0.5"
            value={productData.shipping.weight}
            onChange={(e) => updateNestedField('shipping', 'weight', e.target.value)}
          />
          <Input
            label="Length (cm)"
            type="number"
            placeholder="20"
            value={productData.shipping.length}
            onChange={(e) => updateNestedField('shipping', 'length', e.target.value)}
          />
          <Input
            label="Width (cm)"
            type="number"
            placeholder="15"
            value={productData.shipping.width}
            onChange={(e) => updateNestedField('shipping', 'width', e.target.value)}
          />
          <Input
            label="Height (cm)"
            type="number"
            placeholder="10"
            value={productData.shipping.height}
            onChange={(e) => updateNestedField('shipping', 'height', e.target.value)}
          />
        </div>
      </Card>

      {/* SEO */}
      <Card className="p-6 mb-6">
        <div className="flex items-center gap-2 mb-4">
          <Search className="w-5 h-5 text-primary-500" />
          <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100">
            SEO Settings
          </h3>
        </div>
        <div className="space-y-6">
          <Input
            label="Meta Title"
            placeholder="Enter SEO title (max 60 characters)"
            hint={`${productData.seo.metaTitle?.length || 0}/60 characters`}
            value={productData.seo.metaTitle}
            onChange={(e) => updateNestedField('seo', 'metaTitle', e.target.value)}
          />
          <Textarea
            label="Meta Description"
            placeholder="Enter SEO description (max 160 characters)"
            rows={3}
            hint={`${productData.seo.metaDescription?.length || 0}/160 characters`}
            value={productData.seo.metaDescription}
            onChange={(e) => updateNestedField('seo', 'metaDescription', e.target.value)}
          />
          <Input
            label="Open Graph Image URL"
            placeholder="https://example.com/image.jpg"
            icon={ImageIcon}
            value={productData.seo.ogImage}
            onChange={(e) => updateNestedField('seo', 'ogImage', e.target.value)}
          />
        </div>

        {/* SEO Preview */}
        <div className="mt-6 p-4 bg-gray-50 dark:bg-dark-800 rounded-lg">
          <p className="text-xs text-gray-500 mb-2">Search Preview:</p>
          <h4 className="text-blue-600 dark:text-blue-400 text-lg font-medium">
            {productData.seo.metaTitle || productData.name || 'Product Title'}
          </h4>
          <p className="text-green-700 dark:text-green-500 text-sm">
            yourstore.com/products/{productData.slug || 'product-slug'}
          </p>
          <p className="text-gray-600 dark:text-gray-400 text-sm mt-1">
            {productData.seo.metaDescription || 'Product description will appear here...'}
          </p>
        </div>
      </Card>

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>Back</Button>
        <Button onClick={handleContinue}>Continue to Review</Button>
      </div>
    </motion.div>
  )
}

export default Step7ShippingSEO