import React, { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { X, Plus, Type, Image as ImageIcon, Eye, Truck, Pencil, Hash } from 'lucide-react'
import { useQuery } from '@tanstack/react-query'
import { basicInfoSchema } from '@/validations/productSchema'
import { useProduct } from '@/context/ProductContext'
import { mockAPI } from '@/services/mockData'


import { generateSlug } from '@/utils/helpers'
import Input from '../shared/Input'
import Textarea from '../shared/Textarea'
import Select from '../shared/Select'
import Card from '../shared/Card'
import Step1BasicInfoPreviewCard from './Step1BasicInfoPreviewCard'
import Step1UrlEditModal from './Step1UrlEditModal'
import ThumbnailUploader from './ThumbnailUploader'
import EditableTextChipInput from '../shared/EditableTextChipInput'
import ComboboxField from './ComboboxField'
import CreateBrandInlineModal from './CreateBrandInlineModal'
import CreateCategoryInlineModal from './CreateCategoryInlineModal'

import CategoryCreateModal from './CategoryCreateModal'








const Step1BasicInfo = ({ onNext }) => {
  const { productData, updateProductDraft, completeStep } = useProduct()


  const [tagInput, setTagInput] = useState('')
  const [tags, setTags] = useState(productData.tags || [])

  const [isUrlModalOpen, setIsUrlModalOpen] = useState(false)
  const [isCategoryCreateOpen, setIsCategoryCreateOpen] = useState(false)
  const [isBrandCreateOpen, setIsBrandCreateOpen] = useState(false)


  // Fetch categories and brands
  const { data: categories } = useQuery({
    queryKey: ['categories'],
    queryFn: () => mockAPI.getCategories(),
  })

  const { data: brands } = useQuery({
    queryKey: ['brands'],
    queryFn: () => mockAPI.getBrands(),
  })

  const {
    register,
    handleSubmit,
    watch,
    setValue,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(basicInfoSchema),
    defaultValues: {
      name: productData.name,
      slug: productData.slug,
      shortDescription: productData.shortDescription || '',
      fullDescription: productData.fullDescription || '',
      brand: productData.brand,
      category: productData.category,
      status: productData.status || 'draft',
      visibility: productData.visibility || 'public',
    },
  })

  const productName = watch('name')
  const slug = watch('slug')

  // Auto-generate slug from name (can be overridden in URL modal)
  useEffect(() => {
    if (!productName) return
    const auto = generateSlug(productName)
    setValue('slug', auto, { shouldValidate: true, shouldDirty: true })
  }, [productName, setValue])

  const addTag = () => {
    if (!tagInput.trim()) return
    const t = tagInput.trim()
    if (tags.includes(t)) return
    const next = [...tags, t]
    setTags(next)
    setTagInput('')
  }

  const removeTag = (tagToRemove) => {
    setTags(tags.filter((tag) => tag !== tagToRemove))
  }

  const handleTagKeyPress = (e) => {
    if (e.key === 'Enter') {
      e.preventDefault()
      addTag()
    }
  }

  const onSubmit = (data) => {
    updateProductDraft({

      ...data,
      tags,
      // keep compatibility with existing backend/steps
      description: data.fullDescription || data.shortDescription || '',
      images: productData.images || [],
    })
    completeStep(1)
    onNext()
  }

  const previewProductData = useMemo(() => {
    return {
      ...productData,
      name: watch('name') || productData.name,
      slug: slug,
      shortDescription: watch('shortDescription') || '',
      fullDescription: watch('fullDescription') || '',
      category: watch('category') || productData.category,
      brand: watch('brand') || productData.brand,
      tags: tags,
      status: watch('status') || productData.status || 'draft',
      visibility: watch('visibility') || productData.visibility || 'public',
      thumbnailUrl: productData.thumbnailUrl || (productData.images?.[0]?.url ?? ''),
    }
    // eslint-disable-next-line react-hooks/exhaustive-deps
  }, [productData, tags, slug])

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">Basic Information</h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">Essential details to create your product</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
        <form onSubmit={handleSubmit(onSubmit)} className="lg:col-span-2 space-y-6">
          <Card className="p-6 space-y-6">
            {/* Product Name */}
            <Input
              label="Product Name"
              placeholder="e.g., Apple Watch Ultra 3"
              icon={Type}
              required
              error={errors.name?.message}
              {...register('name')}
            />

            {/* URL Preview (no manual slug input) */}
            <div className="rounded-2xl border border-gray-200/70 dark:border-dark-700/70 bg-white/50 dark:bg-dark-900/20 p-4">
              <div className="flex items-center justify-between mb-2">
                <div>
                  <div className="text-sm font-semibold text-gray-900 dark:text-gray-100">Product URL</div>
                  <div className="text-xs text-gray-500 dark:text-gray-400">Generated automatically from your product name</div>
                </div>
                <button
                  type="button"
                  onClick={() => setIsUrlModalOpen(true)}
                  className="inline-flex items-center gap-2 px-3 py-1.5 rounded-lg border border-gray-200 dark:border-dark-700 bg-white/60 dark:bg-dark-800/40 hover:bg-white dark:hover:bg-dark-800 transition-colors"
                >
                  <Pencil className="w-4 h-4 text-gray-600 dark:text-gray-300" />
                  <span className="text-xs font-medium text-gray-800 dark:text-gray-200">Edit URL</span>
                </button>
              </div>

              <div className="text-sm text-gray-900 dark:text-gray-100 break-all bg-white/70 dark:bg-dark-800/40 border border-gray-200/80 dark:border-dark-700/60 rounded-xl px-3 py-2">
                {slug ? `https://yourstore.com/products/${slug}` : 'https://yourstore.com/products/…'}
              </div>

              {/* Hidden slug field for validation + submit */}
              <input type="hidden" {...register('slug')} />
              {errors.slug?.message && <p className="mt-2 text-sm text-red-500">{errors.slug.message}</p>}
            </div>

            {/* Short + Full Description */}
            <div className="grid grid-cols-1 gap-6">
              <div>
                <Textarea
                  label="Short Description (used in cards & search)"
                  rows={3}
                  placeholder="Short and compelling summary (max 200 characters)"
                  required
                  error={errors.shortDescription?.message}
                  hint={`${(watch('shortDescription') || '').length}/200 characters`}
                  {...register('shortDescription')}
                />
              </div>

              <div>
                <Textarea
                  label="Full Description (product details)"
                  rows={6}
                  placeholder="Write a detailed description... (rich text coming next)"
                  required
                  error={errors.fullDescription?.message}
                  hint="Rich text editor will replace this textarea in the next iteration."
                  {...register('fullDescription')}
                />
              </div>
            </div>

            {/* Brand & Category */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6 items-stretch">
              <ComboboxField
                label="Brand"
                required
                placeholder="Search or Select Brand"
                items={(brands?.data || []).map((b) => ({ ...b, value: b.name, label: b.name }))}
                value={watch('brand') || ''}
                onChange={(next) => setValue('brand', next, { shouldDirty: true, shouldValidate: true })}
                loading={false}
                emptyText="No brands found"
                error={errors.brand?.message}
                createLabel="+ Create New Brand"
                onCreateClick={() => setIsBrandCreateOpen(true)}
                getItemLabel={(it) => it.label}
                getItemValue={(it) => it.value}
              />

              <ComboboxField
                label="Category"
                required
                placeholder="Search or Select Category"
                items={(categories?.data || []).map((c) => ({ ...c, value: c.name, label: c.name }))}
                value={watch('category') || ''}
                onChange={(next) => setValue('category', next, { shouldDirty: true, shouldValidate: true })}
                loading={false}
                emptyText="No categories found"
                error={errors.category?.message}
                createLabel="+ Create New Category"
                onCreateClick={() => setIsCategoryCreateOpen(true)}
                getItemLabel={(it) => it.label}
                getItemValue={(it) => it.value}
              />
            </div>


            {/* Tags */}
            <EditableTextChipInput
              label="Tags"
              value={tags}
              onChange={setTags}
              placeholder="Add a tag and press Enter"
              suggestions={['watch', 'smartwatch', 'fitness', 'premium', 'wireless', 'waterproof']}
            />


            {/* Status & Visibility (draft/public default for now) */}
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              <Select
                label="Product Status"
                required
                options={[
                  { value: 'draft', label: 'Draft' },
                  { value: 'active', label: 'Active' },
                  { value: 'archived', label: 'Archived' },
                ]}
                error={errors.status?.message}
                {...register('status')}
              />
              <Select
                label="Product Visibility"
                required
                options={[
                  { value: 'public', label: 'Public' },
                  { value: 'private', label: 'Private' },
                  { value: 'hidden', label: 'Hidden' },
                ]}
                error={errors.visibility?.message}
                {...register('visibility')}
              />
            </div>

            {/* Navigation */}
            <div className="flex justify-end">
              <button
                type="submit"
                className="px-6 py-3 bg-gradient-to-r from-primary-500 to-purple-600 text-white rounded-lg font-medium shadow-lg shadow-primary-500/30 hover:shadow-xl transition-shadow"
              >
                Continue to Product Type
              </button>
            </div>
          </Card>
        </form>

        <div className="lg:col-span-1">
          <Step1BasicInfoPreviewCard
            productData={previewProductData}
            slug={slug}
            onEditUrl={() => setIsUrlModalOpen(true)}
          />
        </div>
      </div>

      <CreateBrandInlineModal
        isOpen={isBrandCreateOpen}
        onClose={() => setIsBrandCreateOpen(false)}
        onSave={(payload) => {
          setValue('brand', payload.name, { shouldDirty: true, shouldValidate: true })
          setIsBrandCreateOpen(false)
        }}
      />

      <CreateCategoryInlineModal
        isOpen={isCategoryCreateOpen}
        onClose={() => setIsCategoryCreateOpen(false)}
        onSave={(payload) => {
          // category schema in this wizard uses `category` as id or name depending on mock data.
          setValue('category', payload.name, { shouldDirty: true, shouldValidate: true })
          setIsCategoryCreateOpen(false)
        }}
      />

      <Step1UrlEditModal

        isOpen={isUrlModalOpen}
        onClose={() => setIsUrlModalOpen(false)}
        initialSlug={slug}
        onSave={(nextSlug) => {
          setValue('slug', nextSlug, { shouldValidate: true, shouldDirty: true })
        }}
      />
    </motion.div>
  )
}

export default Step1BasicInfo
