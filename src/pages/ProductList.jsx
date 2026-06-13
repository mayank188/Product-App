import React, { useMemo, useState } from 'react'
import { motion } from 'framer-motion'
import { useNavigate } from 'react-router-dom'
import { Plus, Search, Edit2, Trash2, Eye } from 'lucide-react'
import { formatCurrency } from '@/utils/helpers'
import Card from '@/components/shared/Card'
import Button from '@/components/shared/Button'
import Badge from '@/components/shared/Badge'
import EmptyState from '@/components/shared/EmptyState'
import Modal from '@/components/shared/Modal'
import { useProduct } from '@/context/ProductContext'


const ProductList = () => {
  const navigate = useNavigate()
  const { catalogProducts, deleteProduct } = useProduct()

  const [query, setQuery] = useState('')
  const [deleteTarget, setDeleteTarget] = useState(null)

  const products = useMemo(() => {
    const q = (query || '').trim().toLowerCase()
    if (!q) return catalogProducts

    const includes = (value) => (value || '').toString().toLowerCase().includes(q)

    return catalogProducts.filter((p) => {
      if (includes(p.name)) return true
      if (includes(p.brand)) return true
      if (includes(p.category)) return true

      // SKU search: variant SKUs and/or pricing SKU
      if (includes(p.pricing?.sku)) return true
      const variantSkuHit = (p.variants || []).some((v) => includes(v.sku))
      if (variantSkuHit) return true

      return false
    })
  }, [catalogProducts, query])


  const handleConfirmDelete = () => {
    if (!deleteTarget?.id) return
    deleteProduct(deleteTarget.id)
    setDeleteTarget(null)
  }

  return (
    <div>
      <Modal
        isOpen={!!deleteTarget}
        onClose={() => setDeleteTarget(null)}
        title="Delete Product"
        size="sm"
      >
        <div className="space-y-4">
          <p className="text-sm text-gray-600 dark:text-gray-300">
            This action will permanently delete <span className="font-semibold">{deleteTarget?.name}</span>.
          </p>
          <div className="flex justify-end gap-2">
            <Button variant="outline" onClick={() => setDeleteTarget(null)}>
              Cancel
            </Button>
            <Button variant="danger" onClick={handleConfirmDelete}>
              Delete
            </Button>
          </div>
        </div>
      </Modal>

      {/* Header */}
      <div className="flex items-center justify-between mb-8">

        <div>
          <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100">
            Products
          </h1>
          <p className="text-gray-500 dark:text-gray-400 mt-1">
            Manage your product catalog
          </p>
        </div>
        <Button icon={Plus} onClick={() => navigate('/products/create')}>
          Create Product
        </Button>
      </div>

      {/* Search */}
      <Card className="p-4 mb-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={query}
            onChange={(e) => setQuery(e.target.value)}
            placeholder="Search products (name, brand, category, SKU)..."
            className="w-full pl-10 pr-4 py-2 bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-600 rounded-lg focus:outline-none focus:ring-2 focus:ring-primary-500 dark:text-gray-100"
          />

        </div>
      </Card>

      {/* Products Grid */}
      {products.length > 0 ? (

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {products.map((product, index) => (
            <motion.div
              key={product.id}
              initial={{ opacity: 0, y: 20 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.1 }}
            >
              <Card className="overflow-hidden" hover>
                <div className="aspect-video bg-gray-100 dark:bg-dark-800">
                  {(product.coverImageUrl || product.thumbnailUrl) ? (
                    <img
                      src={product.coverImageUrl || product.thumbnailUrl}
                      alt={product.name}
                      className="w-full h-full object-cover"
                    />
                  ) : (
                    product.images?.[0] && (
                      <img
                        src={product.images[0].url}
                        alt={product.name}
                        className="w-full h-full object-cover"
                      />
                    )
                  )}
                </div>
                <div className="p-4">
                  <div className="flex items-center justify-between mb-2">
                    <Badge variant="primary">{product.productType}</Badge>
                    <Badge variant={product.status === 'published' ? 'success' : product.status === 'archived' ? 'warning' : 'gray'}>
                      {product.status}
                    </Badge>
                  </div>
                  <h3 className="font-semibold text-gray-900 dark:text-gray-100 mb-1">
                    {product.name}
                  </h3>
                  <p className="text-sm text-gray-500 mb-1">{product.brand}</p>
                  <p className="text-xs text-gray-400 mb-3">{product.category}</p>
                  <div className="flex items-center justify-between">
                    <span className="font-bold text-primary-600">
                      {formatCurrency(
                        product.productType === 'variable'
                          ? product.variants?.[0]?.price || 0
                          : product.pricing?.price || 0
                      )}
                    </span>
                    <div className="flex gap-1">
                      <button
                        className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg"
                        onClick={() => navigate(`/products/${product.id}`)}
                        title="View"
                      >
                        <Eye className="w-4 h-4 text-gray-500" />
                      </button>
                      <button
                        className="p-2 hover:bg-gray-100 dark:hover:bg-dark-700 rounded-lg"
                        onClick={() => navigate(`/products/edit/${product.id}`)}
                        title="Edit"
                      >
                        <Edit2 className="w-4 h-4 text-gray-500" />
                      </button>
                      <button
                        className="p-2 hover:bg-red-100 dark:hover:bg-red-900/30 rounded-lg"
                        onClick={() => setDeleteTarget(product)}
                        title="Delete"
                      >
                        <Trash2 className="w-4 h-4 text-red-500" />
                      </button>
                    </div>
                  </div>
                </div>

              </Card>
            </motion.div>
          ))}
        </div>
      ) : (
        <Card>
          <EmptyState
            icon={Plus}
            title="No products yet"
            description="Create your first product to get started"
            action={
              <Button icon={Plus} onClick={() => navigate('/products/create')}>
                Create Product
              </Button>
            }
          />
        </Card>
      )}
    </div>
  )
}

export default ProductList