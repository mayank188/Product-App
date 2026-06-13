import React, { useEffect, useMemo, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus } from 'lucide-react'
import Modal from '../shared/Modal'
import Input from '../shared/Input'
import Button from '../shared/Button'

const createCategorySchema = z.object({
  name: z.string().min(1, 'Category name is required').max(80, 'Category name is too long'),
  description: z.string().max(300, 'Description is too long').optional().or(z.literal('')),
  parentId: z.string().optional().default(''),
})

const CreateCategoryModal = ({
  isOpen,
  onClose,
  categories = [],
  onSave,
  defaultParentId = '',
}) => {
  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    reset,
  } = useForm({
    resolver: zodResolver(createCategorySchema),
    defaultValues: {
      name: '',
      description: '',
      parentId: defaultParentId,
    },
  })

  const parentOptions = useMemo(() => {
    // categories are expected as { id, pathLabel, parentId }
    return categories
      .slice()
      .sort((a, b) => (a.pathLabel || a.name).localeCompare(b.pathLabel || b.name))
      .map((c) => ({ value: String(c.id), label: c.pathLabel || c.name }))
  }, [categories])

  useEffect(() => {
    if (!isOpen) return
    reset({ name: '', description: '', parentId: defaultParentId })
  }, [isOpen, defaultParentId, reset])

  const submit = async (values) => {
    const payload = {
      name: values.name.trim(),
      description: (values.description || '').trim(),
      parentId: values.parentId || '',
    }
    await onSave?.(payload)
    onClose?.()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Category" size="md">
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <Input
          label="Category Name"
          required
          error={errors.name?.message}
          placeholder="e.g., Smart Watches"
          {...register('name')}
        />

        <Input
          label="Parent Category"
          error={errors.parentId?.message}
          placeholder="(optional)"
          required={false}
          // using a simple select via native element to keep it lightweight
          // eslint-disable-next-line react/jsx-no-undef
          {...register('parentId')}
        />

        <div className="w-full">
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
          {errors.parentId?.message && <p className="mt-1 text-sm text-red-500">{errors.parentId.message}</p>}
        </div>

        <div>
          <label className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">Description</label>
          <textarea
            rows={3}
            className="w-full px-4 py-2.5 bg-white dark:bg-dark-800 border border-gray-300 dark:border-dark-600 rounded-lg text-gray-900 dark:text-gray-100 focus:outline-none focus:ring-2 focus:ring-primary-500 resize-none"
            placeholder="Optional"
            {...register('description')}
          />
          {errors.description?.message && <p className="mt-1 text-sm text-red-500">{errors.description.message}</p>}
        </div>

        <div className="flex justify-end gap-3 pt-2">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting} loading={isSubmitting}>
            <Plus className="w-4 h-4" />
            Save
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default CreateCategoryModal

