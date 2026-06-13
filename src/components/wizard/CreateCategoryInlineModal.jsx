import React, { useEffect, useState } from 'react'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { zodResolver } from '@hookform/resolvers/zod'
import Modal from '../shared/Modal'
import Input from '../shared/Input'
import Button from '../shared/Button'
import { Plus } from 'lucide-react'

const schema = z.object({
  name: z.string().min(1, 'Category name is required').max(80),
  description: z.string().max(300).optional().or(z.literal('')),
})

const CreateCategoryInlineModal = ({
  isOpen,
  onClose,
  onSave,
  initialName = '',
}) => {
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
    },
  })

  useEffect(() => {
    if (!isOpen) return
    reset({
      name: initialName,
      description: '',
    })
    setSubmitting(false)
  }, [isOpen, initialName, reset])

  const submit = async (values) => {
    setSubmitting(true)
    await onSave?.({
      name: values.name.trim(),
      description: (values.description || '').trim(),
    })
    setSubmitting(false)
    onClose?.()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Create New Category" size="md">
      <form onSubmit={handleSubmit(submit)} className="space-y-4">
        <Input
          label="Category Name"
          required
          placeholder="e.g., Smart Watches"
          error={errors.name?.message}
          {...register('name')}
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

export default CreateCategoryInlineModal

