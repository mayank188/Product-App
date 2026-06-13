import React, { useMemo } from 'react'
import { useParams } from 'react-router-dom'
import { motion } from 'framer-motion'
import {
  Eye,
  Image as ImageIcon,
  Tag,
  Package,
  Pencil,
  Trash2,
  Hash,
  Truck,
  Search,
} from 'lucide-react'
import { useProduct } from '@/context/ProductContext'
import Card from '@/components/shared/Card'
import Badge from '@/components/shared/Badge'
import Button from '@/components/shared/Button'
import { formatCurrency } from '@/utils/helpers'

const ProductDetails = () => {
  const { id } = useParams()
  const { catalogProducts, getProductById, deleteProduct } = useProduct()

  const product = useMemo(() => {
    if (getProductById) return getProductById(id)
    return (catalogProducts || []).find((p) => String(p.id) === String(id)) || null
  }, [catalogProducts, getProductById, id])

  if (!product) {
    return (
      <div>
        <Card className="p-8">
          <div className="text-gray-600">Product not found.</div>
        </Card>
      </div>
    )
  }

  const cover = product.coverImageUrl || product.thumbnailUrl || product.images?.[0]?.url

  const price =
    product.productType === 'variable'
      ? product.variants?.[0]?.price || 0
      : product.pricing?.price || 0

  const variants = product.variants || []

  return (
    <div className="space-y-6">
      <motion.div initial={{ opacity: 0, y: 12 }} animate={{ opacity: 1, y: 0 }}>
        <div className="flex items-start justify-between gap-4 flex-wrap">
          <div>
            <div className="flex items-center gap-2">
              <Badge variant="primary">{product.productType}</Badge>
              <Badge variant={product.status === 'published' ? 'success' : product.status === 'archived' ? 'warning' : 'gray'}>
                {product.status}
              </Badge>
            </div>
            <h1 className="text-3xl font-bold text-gray-900 dark:text-gray-100 mt-2">{product.name}</h1>
            <div className="text-sm text-gray-500 dark:text-gray-400 mt-1">
              {product.brand} · {product.category}
            </div>
          </div>

          <div className="text-right">
            <div className="text-2xl font-bold text-primary-600">{formatCurrency(price || 0)}</div>
            <div className="text-xs text-gray-500 dark:text-gray-400 mt-1">
              Updated: {product.updatedAt ? new Date(product.updatedAt).toLocaleString() : '—'}
            </div>
          </div>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <div className="lg:col-span-2 space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <ImageIcon className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Images</h3>
            </div>
            {cover ? (
              <div className="aspect-video rounded-xl overflow-hidden bg-gray-100 dark:bg-dark-800">
                <img src={cover} alt={product.name} className="w-full h-full object-cover" />
              </div>
            ) : (
              <div className="text-sm text-gray-500">No cover image.</div>
            )}

            {product.images?.length ? (
              <div className="grid grid-cols-4 gap-3 mt-4">
                {product.images.map((img) => (
                  <div key={img.id || img.url} className="aspect-square rounded-lg overflow-hidden border border-gray-200 dark:border-dark-700">
                    <img src={img.url} alt="" className="w-full h-full object-cover" />
                  </div>
                ))}
              </div>
            ) : null}
          </Card>

          <Card className="p-6">
            <div className="flex items-center justify-between gap-4 mb-4">
              <div className="flex items-center gap-2">
                <Package className="w-5 h-5 text-primary-500" />
                <h3 className="font-semibold text-gray-900 dark:text-gray-100">Product Details</h3>
              </div>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
              <div>
                <div className="text-gray-500">Name</div>
                <div className="font-medium text-gray-900 dark:text-gray-100">{product.name}</div>
              </div>
              <div>
                <div className="text-gray-500">Slug</div>
                <div className="font-medium text-gray-900 dark:text-gray-100">{product.slug}</div>
              </div>
              <div>
                <div className="text-gray-500">Brand</div>
                <div className="font-medium text-gray-900 dark:text-gray-100">{product.brand}</div>
              </div>
              <div>
                <div className="text-gray-500">Category</div>
                <div className="font-medium text-gray-900 dark:text-gray-100">{product.category}</div>
              </div>
              <div className="md:col-span-2">
                <div className="text-gray-500">Description</div>
                <div className="mt-1 text-gray-700 dark:text-gray-200">{product.description || product.fullDescription || product.shortDescription || '—'}</div>
              </div>
            </div>

            {product.tags?.length ? (
              <div className="mt-4 flex flex-wrap gap-2">
                {product.tags.map((t, idx) => (
                  <span key={idx} className="px-3 py-1 rounded-full bg-primary-100 dark:bg-primary-900/30 text-primary-700 dark:text-primary-200 border border-primary-200/50 dark:border-primary-900/30 text-xs font-medium">
                    {t}
                  </span>
                ))}
              </div>
            ) : null}
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Tag className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Variants</h3>
            </div>

            {variants.length ? (
              <div className="space-y-3">
                {variants.map((v) => (
                  <div key={v.id} className="p-4 rounded-xl bg-gray-50 dark:bg-dark-800 border border-gray-200 dark:border-dark-700">
                    <div className="flex items-center justify-between gap-4">
                      <div className="font-medium text-gray-900 dark:text-gray-100">{v.name}</div>
                      <div className="font-bold text-primary-600">{formatCurrency(v.price || 0)}</div>
                    </div>
                    <div className="mt-2 text-sm text-gray-600 dark:text-gray-300 flex items-center gap-2">
                      <Hash className="w-4 h-4" />
                      <span className="font-mono">SKU: {v.sku || '—'}</span>
                    </div>
                    <div className="mt-2 text-sm text-gray-600 dark:text-gray-300">
                      Inventory: <span className="font-medium">{v.quantity ?? 0}</span>
                    </div>
                    {v.attributes ? (
                      <div className="mt-2 flex flex-wrap gap-2">
                        {Object.entries(v.attributes).map(([k, val]) => (
                          <span key={k} className="text-xs px-2 py-1 rounded-lg bg-white/70 dark:bg-dark-900/30 border border-gray-200 dark:border-dark-700">
                            {k}: {val}
                          </span>
                        ))}
                      </div>
                    ) : null}
                  </div>
                ))}
              </div>
            ) : (
              <div className="text-sm text-gray-500">No variants.</div>
            )}
          </Card>
        </div>

        <div className="space-y-6">
          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Search className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Pricing</h3>
            </div>
            <div className="space-y-2 text-sm text-gray-700 dark:text-gray-200">
              <div>
                <span className="text-gray-500">SKU:</span> <span className="font-mono">{product.productType === 'variable' ? (variants[0]?.sku || '—') : product.pricing?.sku || '—'}</span>
              </div>
              <div>
                <span className="text-gray-500">Price:</span> <span className="font-medium">{formatCurrency(price || 0)}</span>
              </div>
              {product.productType !== 'variable' ? (
                <>
                  <div>
                    <span className="text-gray-500">Sale Price:</span> <span className="font-medium">{formatCurrency(product.pricing?.salePrice || 0)}</span>
                  </div>
                  <div>
                    <span className="text-gray-500">Cost Price:</span> <span className="font-medium">{formatCurrency(product.pricing?.costPrice || 0)}</span>
                  </div>
                </>
              ) : null}
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Truck className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">Shipping</h3>
            </div>
            <div className="text-sm text-gray-700 dark:text-gray-200 space-y-2">
              <div>
                <span className="text-gray-500">Weight:</span> {product.shipping?.weight || '—'}
              </div>
              <div className="grid grid-cols-2 gap-2">
                <div>Length: {product.shipping?.length || '—'}</div>
                <div>Width: {product.shipping?.width || '—'}</div>
                <div>Height: {product.shipping?.height || '—'}</div>
                <div />
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="flex items-center gap-2 mb-4">
              <Eye className="w-5 h-5 text-primary-500" />
              <h3 className="font-semibold text-gray-900 dark:text-gray-100">SEO</h3>
            </div>
            <div className="text-sm text-gray-700 dark:text-gray-200 space-y-2">
              <div>
                <span className="text-gray-500">Meta Title:</span> {product.seo?.metaTitle || '—'}
              </div>
              <div>
                <span className="text-gray-500">Meta Description:</span> {product.seo?.metaDescription || '—'}
              </div>
              <div>
                <span className="text-gray-500">OG Image:</span> {product.seo?.ogImage || '—'}
              </div>
            </div>
          </Card>

          <Card className="p-6">
            <div className="font-semibold text-gray-900 dark:text-gray-100 mb-3">Actions</div>
            <div className="space-y-2">
              <Button variant="danger" icon={Trash2} onClick={() => deleteProduct(product.id)}>
                Delete Product
              </Button>
            </div>
          </Card>
        </div>
      </div>
    </div>
  )
}

export default ProductDetails

