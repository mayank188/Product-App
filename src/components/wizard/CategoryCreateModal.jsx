import React, { useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { motion } from 'framer-motion'
import { Plus } from 'lucide-react'
import Modal from '../shared/Modal'
import { z } from 'zod'

const categoryCreateSchema = z.object({
  name: z.string().min(1, 'Category name is required').max(80, 'Category name is too long'),
  parentId: z.string().optional().default(''),
  description: z.string().max(200, 'Description is too long').optional().or(z.literal('')),
})

const CategoryCreateModal = ({
  isOpen,
  onClose,
  categories = [],
  onCreate,
}) => {
  const [parentId, setParentId] = useState('')

  const {
    register,
    handleSubmit,
    formState: { errors },
    reset,
  } = useForm({
    resolver: zodResolver(categoryCreateSchema),
    defaultValues: {
      name: '',
      parentId: '',
      description: '',
    },
  })

  const parentOptions = useMemo(() => {
    return categories.map((c) => ({ value: String(c.id), label: c.path }))
  }, [categories])

  const close = () => {
    reset()
    setParentId('')
    onClose?.()
  }

  const submit = async (data) => {
    const payload = {
      name: data.name.trim(),
      parentId: data.parentId || '',
      description: (data.description || '').trim(),
    }
    await onCreate?.(payload)
    close()
  }

  return (
    <Modal
      isOpen={isOpen}
      onClose={close}
      title="Create New Category"
      size="md"
    >
      <motion.form
        onSubmit={handleSubmit(submit)}
        className="space-y-4"
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Category Name <span className="text-red-500">*</span>
          </label>
          <input
            className={`w-full px-4 py-2.5 bg-white dark:bg-dark-800 border rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 ${
              errors.name ? 'border-red-500 focus:ring-red-500' : 'border-gray-300 dark:border-dark-600'
            }`}
            {...register('name')}
            placeholder="e.g., Smart Watches"
          />
          {errors.name && <p className="mt-1 text-sm text-red-500">{errors.name.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Parent Category
          </label>
          <select
            className="w-full px-4 py-2.5 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500"
            {...register('parentId')}
          >
            <option value="">(No parent)</option>
            {parentOptions.map((opt) => (
              <option key={opt.value} value={opt.value}>
                {opt.label}
              </option>
            ))}
          </select>
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Description
          </label>
          <textarea
            rows={3}
            className="w-full px-4 py-2.5 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            {...register('description')}
            placeholder="Optional"
          />
          {errors.description && <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>}
        </div>

        <div className="flex items-center justify-end gap-3 pt-2">
          <button
            type="button"
            onClick={close}
            className="px-4 py-2.5 rounded-xl border border-gray-200 dark:border-dark-700 bg-white/60 dark:bg-dark-800/40 hover:bg-white dark:hover:bg-dark-800 transition-colors"
          >
            Cancel
          </button>
          <button
            type="submit"
            className="inline-flex items-center gap-2 px-5 py-2.5 rounded-xl bg-gradient-to-r from-primary-500 to-purple-600 text-white font-semibold hover:opacity-95 transition-opacity"
          >
            <Plus className="w-4 h-4" />
            Create
          </button>
        </div>
      </motion.form>
    </Modal>
  )
}

export default CategoryCreateModal

