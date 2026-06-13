import React, { useState } from 'react'
import { motion } from 'framer-motion'
import { X, ShoppingCart, Heart, Star, Truck, Shield } from 'lucide-react'
import { formatCurrency } from '@/utils/helpers'
import Button from './Button'

const ProductPreview = ({ product, onClose }) => {
  const [selectedImage, setSelectedImage] = useState(0)
  const primaryImage = product.images[selectedImage] || product.images[0]

  const displayPrice = product.variants.length > 0
    ? product.variants[0].price
    : product.pricing.price

  return (
    <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }}>
      <div className="flex items-center justify-between mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Customer Preview
        </h2>
        <Button variant="outline" icon={X} onClick={onClose}>
          Close Preview
        </Button>
      </div>

      <div className="bg-white dark:bg-dark-900 rounded-2xl shadow-xl p-8">
        <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
          {/* Images */}
          <div>
            <div className="aspect-square rounded-2xl overflow-hidden bg-gray-100 dark:bg-dark-800 mb-4">
              {primaryImage ? (
                <img src={primaryImage.url} alt={product.name} className="w-full h-full object-cover" />
              ) : (
                <div className="w-full h-full flex items-center justify-center text-gray-400">
                  No Image
                </div>
              )}
            </div>
            <div className="grid grid-cols-5 gap-2">
              {product.images.map((img, i) => (
                <button
                  key={img.id}
                  onClick={() => setSelectedImage(i)}
                  className={`aspect-square rounded-lg overflow-hidden border-2 ${
                    selectedImage === i ? 'border-primary-500' : 'border-transparent'
                  }`}
                >
                  <img src={img.url} alt="" className="w-full h-full object-cover" />
                </button>
              ))}
            </div>
          </div>

          {/* Details */}
          <div>
            <p className="text-primary-600 font-medium mb-2">{product.brand}</p>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-4">
              {product.name}
            </h1>

            <div className="flex items-center gap-2 mb-4">
              {[...Array(5)].map((_, i) => (
                <Star key={i} className="w-5 h-5 fill-yellow-400 text-yellow-400" />
              ))}
              <span className="text-gray-500 text-sm">(128 reviews)</span>
            </div>

            <div className="text-3xl font-bold text-gray-900 dark:text-gray-100 mb-6">
              {formatCurrency(displayPrice || 0)}
            </div>

            <div className="prose dark:prose-invert mb-6">
              <p className="text-gray-600 dark:text-gray-400">{product.description}</p>
            </div>

            {/* Variants */}
            {product.attributes.map((attr) => (
              <div key={attr.id} className="mb-4">
                <p className="font-medium text-gray-900 dark:text-gray-100 mb-2">{attr.name}</p>
                <div className="flex flex-wrap gap-2">
                  {attr.values.map((value) => (
                    <button
                      key={value}
                      className="px-4 py-2 border-2 border-gray-300 dark:border-dark-600 rounded-lg hover:border-primary-500 dark:text-gray-200"
                    >
                      {value}
                    </button>
                  ))}
                </div>
              </div>
            ))}

            <div className="flex gap-3 mt-6">
              <Button icon={ShoppingCart} className="flex-1">Add to Cart</Button>
              <Button variant="outline" icon={Heart}>Wishlist</Button>
            </div>

            <div className="grid grid-cols-2 gap-4 mt-6 pt-6 border-t border-gray-200 dark:border-dark-700">
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Truck className="w-5 h-5 text-primary-500" />
                Free Shipping
              </div>
              <div className="flex items-center gap-2 text-sm text-gray-600 dark:text-gray-400">
                <Shield className="w-5 h-5 text-primary-500" />
                Secure Payment
              </div>
            </div>
          </div>
        </div>
      </div>
    </motion.div>
  )
}

export default ProductPreview