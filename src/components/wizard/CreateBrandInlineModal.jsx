import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Modal from '../shared/Modal'
import Input from '../shared/Input'
import Button from '../shared/Button'
import { Plus } from 'lucide-react'

const schema = z.object({
  name: z.string().min(1, 'Brand name is required').max(80),
  description: z.string().max(300).optional().or(z.literal('')),
  website: z.string().url('Enter a valid website').optional().or(z.literal('')),
})

const CreateBrandInlineModal = ({ isOpen, onClose, onSave, initialName = '' }) => {
  const [submitting, setSubmitting] = useState(false)

  const {
    register,
    handleSubmit,
    reset,
    formState: { errors },
  } = useForm({
    resolver: zodResolver(schema),
    defaultValues: {
      name: initialName,
      description: '',
      website: '',
    },
  })

  useEffect(() => {
    if (!isOpen) return
    reset({
      name: initialName,
      description: '',
      website: '',
    })
    setSubmitting(false)
  }, [isOpen, initialName, reset])

  const submit = async (values) => {
    setSubmitting(true)
    await onSave?.({
      name: values.name.trim(),
      description: (values.description || '').trim(),
      website: (values.website || '').trim(),
    })
    setSubmitting(false)
    onClose?.()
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

        <Input
          label="Description (optional)"
          placeholder="Optional description"
          error={errors.description?.message}
          {...register('description')}
        />

        <div className="flex items-center justify-end gap-3 pt-2 border-t border-gray-100 dark:border-dark-700/40">
          <Button type="button" variant="outline" onClick={onClose} disabled={submitting}>
            Cancel
          </Button>
          <Button type="submit" loading={submitting} icon={Plus}>
            Save
          </Button>
        </div>
      </form>
    </Modal>
  )
}

export default CreateBrandInlineModal

