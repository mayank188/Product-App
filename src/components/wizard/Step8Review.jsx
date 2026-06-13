import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { 
  Check, Save, Send, Package, Tag, DollarSign, 
  Truck, Search, Image as ImageIcon, Eye 
} from 'lucide-react'
import { useProduct } from '@/context/ProductContext'
import { useNavigate } from 'react-router-dom'
// CORRECT
import { formatCurrency } from '@/utils/helpers'
import { calculateTotalInventory } from '@/utils/variantGenerator'
import Card from '../shared/Card'
import Button from '../shared/Button'
import Badge from '../shared/Badge'
import ProductPreview from '../shared/ProductPreview'

const Step8Review = ({ onBack }) => {
  const navigate = useNavigate()
  const { productData, saveDraft, publishProduct, completeStep, resetProduct } = useProduct()

  const [showPreview, setShowPreview] = useState(false)
  const [publishing, setPublishing] = useState(false)

  const handleSaveDraft = () => {
    saveDraft()
    completeStep(8)
  }

  const handlePublish = async () => {
    setPublishing(true)
    try {
      await publishProduct()
      completeStep(8)
      resetProduct()
      // Refresh product list + keep flow like a real admin
      navigate('/products')
      alert('Product published successfully!')
    } catch (error) {
      console.error(error)
      alert('Failed to publish product')
    } finally {
      setPublishing(false)
    }
  }


  const totalInventory = productData.variants.length > 0
  ? calculateTotalInventory(productData.variants)
  : parseInt(productData.pricing.quantity) || 0

  if (showPreview) {
    return <ProductPreview product={productData} onClose={() => setShowPreview(false)} />
  }

  return (
    <motion.div initial={{ opacity: 0, x: 20 }} animate={{ opacity: 1, x: 0 }}>
      <div className="flex items-center justify-between mb-6">
        <div>
          <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
            Review & Publish
          </h2>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Review all details before publishing
          </p>
        </div>
        <Button variant="outline" icon={Eye} onClick={() => setShowPreview(true)}>
          Preview
        </Button>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6 mb-6">
        {/* Main Info */}
        <div className="lg:col-span-2 space-y-6">
          {/* Basic Info */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Package className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Basic Information</h3>
            </div>
            <div className="grid grid-cols-2 gap-4 text-sm">
              <div>
                <p className="text-gray-500">Name</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{productData.name || '—'}</p>
              </div>
              <div>
                <p className="text-gray-500">Slug</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{productData.slug || '—'}</p>
              </div>
              <div>
                <p className="text-gray-500">Brand</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{productData.brand || '—'}</p>
              </div>
              <div>
                <p className="text-gray-500">Category</p>
                <p className="font-medium text-gray-900 dark:text-gray-100">{productData.category || '—'}</p>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500">Type</p>
                <Badge variant="primary">{productData.productType}</Badge>
              </div>
              <div className="col-span-2">
                <p className="text-gray-500 mb-1">Tags</p>
                <div className="flex flex-wrap gap-1">
                  {productData.tags?.map((tag, i) => (
                    <Badge key={i} variant="gray">{tag}</Badge>
                  ))}
                </div>
              </div>
            </div>
          </Card>

          {/* Images */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <ImageIcon className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                Images ({productData.images.length})
              </h3>
            </div>
            <div className="grid grid-cols-4 gap-2">
              {productData.images.slice(0, 8).map((img) => (
                <div key={img.id} className="aspect-square rounded-lg overflow-hidden">
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </div>
              ))}
            </div>
          </Card>

          {/* Variants */}
          {productData.variants.length > 0 && (
            <Card className="p-6">
              <div className="flex items-center gap-2 mb-4">
                <Tag className="w-5 h-5 text-primary-500" />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">
                  Variants ({productData.variants.length})
                </h3>
              </div>
              <div className="space-y-2 max-h-60 overflow-y-auto">
                {productData.variants.map((variant) => (
                  <div key={variant.id} className="flex items-center justify-between p-2 bg-gray-50 dark:bg-dark-800 rounded-lg text-sm">
                    <span className="font-medium text-gray-900 dark:text-gray-100">{variant.name}</span>
                    <div className="flex items-center gap-4">
                      <span className="text-gray-500">{variant.sku}</span>
                      <span className="font-medium text-primary-600">{formatCurrency(variant.price || 0)}</span>
                      <span className="text-gray-500">Qty: {variant.quantity}</span>
                    </div>
                  </div>
                ))}
              </div>
            </Card>
          )}
        </div>

        {/* Sidebar Summary */}
        <div className="space-y-6">
          <Card className="p-6">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-4">Summary</h3>
            <div className="space-y-4">
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Total Variants</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  {productData.variants.length || 1}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Total Inventory</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">{totalInventory}</span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Images</span>
                <span className="font-semibold text-gray-900 dark:text-gray-100">
                  {productData.images.length}
                </span>
              </div>
              <div className="flex items-center justify-between">
                <span className="text-gray-500">Status</span>
                <Badge variant="warning">Draft</Badge>
              </div>
            </div>
          </Card>

          {/* SEO Status */}
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">SEO</h3>
            </div>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                {productData.seo.metaTitle ? <Check className="w-4 h-4 text-green-500" /> : <span className="w-4 h-4 rounded-full border border-gray-300" />}
                <span className="text-gray-600 dark:text-gray-400">Meta Title</span>
              </div>
              <div className="flex items-center gap-2">
                {productData.seo.metaDescription ? <Check className="w-4 h-4 text-green-500" /> : <span className="w-4 h-4 rounded-full border border-gray-300" />}
                <span className="text-gray-600 dark:text-gray-400">Meta Description</span>
              </div>
            </div>
          </Card>

          {/* Actions */}
          <div className="space-y-3">
            <Button variant="outline" icon={Save} onClick={handleSaveDraft} className="w-full">
              Save as Draft
            </Button>
            <Button icon={Send} onClick={handlePublish} loading={publishing} className="w-full">
              Publish Product
            </Button>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <div className="flex justify-start">
        <Button variant="outline" onClick={onBack}>Back</Button>
      </div>
    </motion.div>
  )
}

export default Step8Review