import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { Plus, Upload } from 'lucide-react'
import Modal from '../shared/Modal'
import Input from '../shared/Input'
import Button from '../shared/Button'

const createBrandSchema = z.object({
  name: z.string().min(1, 'Brand name is required').max(80, 'Brand name is too long'),
  description: z.string().max(300, 'Description is too long').optional().or(z.literal('')),
  website: z.string().url('Please enter a valid website URL').optional().or(z.literal('')),
  logoFileName: z.string().optional(),
})

const CreateBrandModal = ({
  isOpen,
  onClose,
  onSave,
  initialName = '',
}) => {
  const [logoName, setLogoName] = useState('')

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(createBrandSchema),
    defaultValues: {
      name: initialName,
      description: '',
      website: '',
      logoFileName: '',
    },
  })

  useEffect(() => {
    if (!isOpen) return
    setLogoName('')
    reset({
      name: initialName,
      description: '',
      website: '',
      logoFileName: '',
    })
  }, [isOpen, initialName, reset])

  const submit = async (values) => {
    const payload = {
      name: values.name.trim(),
      description: (values.description || '').trim(),
      website: (values.website || '').trim(),
      logoFileName: logoName || undefined,
    }
    await onSave?.(payload)
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Brand" size="md">
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <Input
          label="Brand Name"
          required
          placeholder="e.g., My Luxury Brand"
          error={errors.name?.message}
          {...register('name')}
        />

        <Input
          label="Brand Website"
          placeholder="https://example.com"
          error={errors.website?.message}
          {...register('website')}
        />

        <div>
          <div className="block text-sm font-medium text-gray-700 dark:text-gray-300 mb-1.5">
            Brand Logo
          </div>
          <label
            className="block w-full px-4 py-3 rounded-xl border border-gray-200 dark:border-dark-700 bg-white/60 dark:bg-dark-800/40 hover:bg-white dark:hover:bg-dark-800 transition-colors cursor-pointer"
          >
            <div className="flex items-center gap-2">
              <Upload className="w-4 h-4 text-gray-600 dark:text-gray-300" />
              <span className="text-sm text-gray-700 dark:text-gray-200">
                {logoName ? `Selected: ${logoName}` : 'Upload logo (optional)'}
              </span>
            </div>
            <input
              type="file"
              accept="image/*"
              className="hidden"
              onChange={(e) => {
                const file = e.target.files?.[0]
                setLogoName(file?.name || '')
              }}
            />
          </label>
          <div className="mt-1 text-xs text-gray-500 dark:text-gray-400">Logo file is only used for naming in this mock UI.</div>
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
          <Button variant="outline" type="button" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" loading={isSubmitting}>
            <Plus className="w-4 h-4" />
            Save
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default CreateBrandModal

