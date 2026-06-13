import React, { useRef, useState } from 'react'
import { Image as ImageIcon, Tag as TagIcon, Eye, Pencil, Camera, Upload } from 'lucide-react'
import { useProduct } from '@/context/ProductContext'

const ProductUrlPreview = ({ slug, onEdit }) => {
  const url = slug ? `https://yourstore.com/products/${slug}` : 'https://yourstore.com/products/…'

  return (
    <div className="space-y-2">
      <div className="flex items-center justify-between gap-3">
        <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">Product URL</div>
        <button
          type="button"
          onClick={onEdit}
          className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-dark-700 bg-white/60 dark:bg-dark-800/40 hover:bg-white dark:hover:bg-dark-800 transition-colors"
        >
          <Pencil className="w-4 h-4 text-gray-600 dark:text-gray-300" />
          <span className="text-xs font-medium text-gray-700 dark:text-gray-200">Edit URL</span>
        </button>
      </div>
      <div className="text-sm text-gray-900 dark:text-gray-100 break-all bg-white/70 dark:bg-dark-800/40 border border-gray-200/80 dark:border-dark-700/60 rounded-xl px-3 py-2">
        {url}
      </div>
    </div>
  )
}

const statusMeta = {
  draft: {
    label: 'Draft',
    pill: 'bg-gray-100 text-gray-700 dark:bg-dark-800/70 dark:text-gray-200 border-gray-200 dark:border-dark-700',
  },
  active: {
    label: 'Active',
    pill: 'bg-primary-100/80 text-primary-900 dark:bg-primary-900/30 dark:text-primary-200 border-primary-200/80 dark:border-primary-900/40',
  },
  archived: {
    label: 'Archived',
    pill: 'bg-gray-50 text-gray-600 dark:bg-dark-900/30 dark:text-gray-300 border-gray-200 dark:border-dark-700',
  },
}

const visibilityMeta = {
  public: {
    label: 'Public',
    pill: 'bg-emerald-100/80 text-emerald-900 dark:bg-emerald-900/30 dark:text-emerald-200 border-emerald-200/80 dark:border-emerald-900/40',
    icon: Eye,
  },
  private: {
    label: 'Private',
    pill: 'bg-amber-100/80 text-amber-900 dark:bg-amber-900/30 dark:text-amber-200 border-amber-200/80 dark:border-amber-900/40',
    icon: Camera,
  },
  hidden: {
    label: 'Hidden',
    pill: 'bg-slate-100/80 text-slate-900 dark:bg-slate-900/30 dark:text-slate-200 border-slate-200/80 dark:border-slate-900/40',
    icon: ImageIcon,
  },
}

const Step1BasicInfoPreviewCard = ({ productData, slug, onEditUrl }) => {
  const { productData: ctxData, updateProduct } = useProduct()

  const {
    name,
    category,
    brand,
    tags = [],
    status = 'draft',
    visibility = 'public',
    thumbnailUrl: thumbnailUrlFromProps,
  } = productData

  const thumbnailUrl = ctxData?.thumbnailUrl || thumbnailUrlFromProps

  const statusInfo = statusMeta[status] || statusMeta.draft
  const visInfo = visibilityMeta[visibility] || visibilityMeta.public
  const VisIcon = visInfo.icon || Eye

  const [isDragging, setIsDragging] = useState(false)
  const fileInputRef = useRef(null)

  const openPicker = () => fileInputRef.current?.click()

  const handleFiles = (files) => {
    const file = files?.[0]
    if (!file) return

    if (!file.type?.startsWith('image/')) return

    const url = URL.createObjectURL(file)
    updateProduct({ thumbnailUrl: url })
  }

  const onDrop = (e) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files || [])
    handleFiles(files)
  }

  return (
    <div className="h-full">
      <div className="rounded-3xl border border-gray-200/70 dark:border-dark-700/70 bg-white/70 dark:bg-dark-900/40 backdrop-blur-xl shadow-lg p-4 md:p-6">
        <div className="flex items-center justify-between mb-4">
          <div className="space-y-0.5">
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400">Live Preview</div>
            <div className="text-lg font-bold text-gray-900 dark:text-gray-100">Product Card</div>
          </div>
          <div className="flex items-center gap-2">
            <span className={`text-xs font-semibold px-3 py-1 rounded-full border ${statusInfo.pill}`}>{statusInfo.label}</span>
          </div>
        </div>

        <div className="flex gap-4">
          {/* Cover Image Upload Area (replaces placeholder) */}
          <div
            className={`w-20 h-20 rounded-2xl overflow-hidden border flex items-center justify-center relative cursor-pointer transition-colors
              ${isDragging ? 'border-primary-400 bg-primary-50/60 dark:bg-primary-900/20' : 'border-gray-200/70 dark:border-dark-700/60'}
            `}
            role="button"
            tabIndex={0}
            onClick={openPicker}
            onKeyDown={(e) => {
              if (e.key === 'Enter' || e.key === ' ') openPicker()
            }}
            onDragEnter={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragOver={(e) => {
              e.preventDefault()
              setIsDragging(true)
            }}
            onDragLeave={(e) => {
              e.preventDefault()
              setIsDragging(false)
            }}
            onDrop={onDrop}
            title="Add Cover Image"
          >
            <input
              ref={fileInputRef}
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => handleFiles(e.target.files)}
            />

            {thumbnailUrl ? (
              <img src={thumbnailUrl} alt="" className="w-full h-full object-cover" />
            ) : (
              <div className="flex flex-col items-center justify-center px-2 text-center">
                <Upload className="w-5 h-5 text-gray-400 dark:text-gray-500 mb-1" />
                <div className="text-[10px] font-medium text-gray-500 dark:text-gray-400">Add Cover Image</div>
              </div>
            )}

            {/* Hover edit icon */}
            <div className="absolute top-1 right-1 opacity-0 group-hover:opacity-100 transition-opacity">
              <div className="w-7 h-7 rounded-full bg-black/50 backdrop-blur flex items-center justify-center">
                <Camera className="w-4 h-4 text-white" />
              </div>
            </div>
          </div>

          <div className="flex-1 min-w-0">
            <div className="text-sm text-gray-500 dark:text-gray-400">{category || 'Category'}</div>
            <div className="font-semibold text-gray-900 dark:text-gray-100 text-base truncate">{name || 'Product name'}</div>
            <div className="text-sm text-gray-600 dark:text-gray-300 truncate">{brand || 'Brand'}</div>

            <div className="mt-3 flex items-center gap-2">
              <span className={`text-xs font-medium px-3 py-1 rounded-full border ${visInfo.pill} inline-flex items-center gap-2`}>
                <VisIcon className="w-3.5 h-3.5" />
                {visInfo.label}
              </span>
            </div>
          </div>
        </div>

        <div className="mt-5">
          <div className="flex items-center justify-between mb-2">
            <div className="text-xs font-semibold text-gray-500 dark:text-gray-400 flex items-center gap-2">
              <TagIcon className="w-4 h-4" />
              Tags
            </div>
            <div className="text-xs text-gray-500 dark:text-gray-400">{tags.length} total</div>
          </div>

          <div className="flex flex-wrap gap-2">
            {tags.slice(0, 6).map((t) => (
              <span
                key={t}
                className="text-xs font-medium px-3 py-1 rounded-full bg-primary-100/90 dark:bg-primary-900/30 text-primary-900 dark:text-primary-200 border border-primary-200/50 dark:border-primary-900/30"
              >
                {t}
              </span>
            ))}
            {tags.length === 0 && <div className="text-sm text-gray-500 dark:text-gray-400">No tags yet</div>}
          </div>
        </div>

        <div className="mt-6">
          <ProductUrlPreview slug={slug} onEdit={onEditUrl} />
        </div>

        <div className="mt-6 text-xs text-gray-500 dark:text-gray-400">URL slug updates automatically from product name. You can override it anytime.</div>
      </div>
    </div>
  )
}

export default Step1BasicInfoPreviewCard

