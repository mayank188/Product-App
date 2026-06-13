import React, { useEffect, useState } from 'react'
import { motion } from 'framer-motion'
import { zodResolver } from '@hookform/resolvers/zod'
import { useForm } from 'react-hook-form'
import { z } from 'zod'
import { Hash } from 'lucide-react'
import Modal from '../shared/Modal'
import Input from '../shared/Input'
import Button from '../shared/Button'

const slugSchema = z.object({
  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase and URL-friendly'),
})

const Step1UrlEditModal = ({ isOpen, onClose, initialSlug = '', onSave }) => {
  const {
    register,
    handleSubmit,
    reset,
    formState: { errors, isSubmitting },
  } = useForm({
    resolver: zodResolver(slugSchema),
    defaultValues: { slug: initialSlug },
  })

  useEffect(() => {
    if (isOpen) reset({ slug: initialSlug })
  }, [isOpen, initialSlug, reset])

  const submit = async (values) => {
    onSave(values.slug)
    onClose()
  }

  return (
    <Modal isOpen={isOpen} onClose={onClose} title="Edit product URL">
      <form onSubmit={handleSubmit(submit)} className="space-y-5">
        <Input
          label="URL Slug"
          required
          icon={Hash}
          placeholder="apple-watch-ultra-3"
          error={errors.slug?.message}
          {...register('slug')}
        />

        <div className="text-xs text-gray-500 dark:text-gray-400">
          Preview: <span className="font-medium text-gray-700 dark:text-gray-200">https://yourstore.com/products/{'${slug}'}</span>
        </div>

        <div className="flex justify-end gap-3">
          <Button type="button" variant="outline" onClick={onClose}>
            Cancel
          </Button>
          <Button type="submit" disabled={isSubmitting}>
            Save URL
          </Button>
        </div>

        <motion.div initial={{ opacity: 0 }} animate={{ opacity: 1 }} className="text-xs text-gray-500 dark:text-gray-400">
          Slugs are validated automatically. You can revert back anytime by editing the Product Name.
        </motion.div>
      </form>
    </Modal>
  )
}

export default Step1UrlEditModal

