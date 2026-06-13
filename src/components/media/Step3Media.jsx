import React, { useState, useRef } from 'react'
import { motion, AnimatePresence } from 'framer-motion'
import { Upload, X, Image as ImageIcon, Star, Loader2, GripVertical } from 'lucide-react'
import { useProduct } from '@/context/ProductContext'
import { useImageUpload } from '@/hooks/useImageUpload'
import { formatFileSize } from '@/utils/helpers'
import Card from '../shared/Card'
import Button from '../shared/Button'
import EmptyState from '../shared/EmptyState'

const Step3Media = ({ onNext, onBack }) => {
  const { productData, addImage, deleteImage, reorderImages, completeStep } = useProduct()
  const { uploading, progress, uploadImage } = useImageUpload()
  const [isDragging, setIsDragging] = useState(false)
  const [draggedIndex, setDraggedIndex] = useState(null)
  const fileInputRef = useRef(null)

  const handleDragOver = (e) => {
    e.preventDefault()
    setIsDragging(true)
  }

  const handleDragLeave = (e) => {
    e.preventDefault()
    setIsDragging(false)
  }

  const handleDrop = async (e) => {
    e.preventDefault()
    setIsDragging(false)
    const files = Array.from(e.dataTransfer.files)
    await handleFiles(files)
  }

  const handleFileSelect = async (e) => {
    const files = Array.from(e.target.files)
    await handleFiles(files)
  }

  const handleFiles = async (files) => {
    for (const file of files) {
      try {
        const uploadedImage = await uploadImage(file)
        addImage({
          ...uploadedImage,
          isPrimary: productData.images.length === 0,
        })
      } catch (error) {
        console.error('Upload failed:', error)
      }
    }
  }

  const setPrimaryImage = (id) => {
    const updatedImages = productData.images.map(img => ({
      ...img,
      isPrimary: img.id === id,
    }))
    reorderImages(updatedImages)
  }

  // Drag to reorder
  const handleImageDragStart = (index) => {
    setDraggedIndex(index)
  }

  const handleImageDragOver = (e, index) => {
    e.preventDefault()
    if (draggedIndex === null || draggedIndex === index) return

    const newImages = [...productData.images]
    const draggedImage = newImages[draggedIndex]
    newImages.splice(draggedIndex, 1)
    newImages.splice(index, 0, draggedImage)
    reorderImages(newImages)
    setDraggedIndex(index)
  }

  const handleImageDragEnd = () => {
    setDraggedIndex(null)
  }

  const handleContinue = () => {
    completeStep(3)
    onNext()
  }

  return (
    <motion.div
      initial={{ opacity: 0, x: 20 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: -20 }}
    >
      <div className="mb-6">
        <h2 className="text-2xl font-bold text-gray-900 dark:text-gray-100">
          Media Management
        </h2>
        <p className="text-gray-500 dark:text-gray-400 mt-1">
          Upload and manage your product images
        </p>
      </div>

      {/* Upload Zone */}
      <Card className="p-6 mb-6">
        <div
          onDragOver={handleDragOver}
          onDragLeave={handleDragLeave}
          onDrop={handleDrop}
          onClick={() => fileInputRef.current?.click()}
          className={`
            border-2 border-dashed rounded-xl p-12 text-center cursor-pointer
            transition-all duration-300
            ${isDragging 
              ? 'border-primary-500 bg-primary-50 dark:bg-primary-900/20' 
              : 'border-gray-300 dark:border-dark-600 hover:border-primary-400'
            }
          `}
        >
          <input
            ref={fileInputRef}
            type="file"
            multiple
            accept="image/*"
            onChange={handleFileSelect}
            className="hidden"
          />

          <motion.div
            animate={{ y: isDragging ? -10 : 0 }}
            className="flex flex-col items-center"
          >
            <div className="w-16 h-16 bg-gradient-to-br from-primary-500 to-purple-600 rounded-full flex items-center justify-center mb-4">
              <Upload className="w-8 h-8 text-white" />
            </div>
            <h3 className="text-lg font-semibold text-gray-900 dark:text-gray-100 mb-1">
              {isDragging ? 'Drop images here' : 'Drag & drop images here'}
            </h3>
            <p className="text-gray-500 dark:text-gray-400 mb-4">
              or click to browse from your computer
            </p>
            <p className="text-xs text-gray-400">
              Supports: JPG, PNG, WebP (Max 5MB each)
            </p>
          </motion.div>
        </div>

        {/* Upload Progress */}
        {uploading && (
          <div className="mt-4">
            <div className="flex items-center justify-between mb-2">
              <span className="text-sm text-gray-600 dark:text-gray-400">Uploading...</span>
              <span className="text-sm font-medium text-primary-600">{progress}%</span>
            </div>
            <div className="w-full bg-gray-200 dark:bg-dark-700 rounded-full h-2">
              <motion.div
                animate={{ width: `${progress}%` }}
                className="bg-gradient-to-r from-primary-500 to-purple-600 h-2 rounded-full"
              />
            </div>
          </div>
        )}
      </Card>

      {/* Image Grid */}
      {productData.images.length > 0 ? (
        <Card className="p-6 mb-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="font-semibold text-gray-900 dark:text-gray-100">
              Uploaded Images ({productData.images.length})
            </h3>
            <p className="text-sm text-gray-500">Drag to reorder</p>
          </div>

          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 gap-4">
            <AnimatePresence>
              {productData.images.map((image, index) => (
                <motion.div
                  key={image.id}
                  layout
                  initial={{ opacity: 0, scale: 0.8 }}
                  animate={{ opacity: 1, scale: 1 }}
                  exit={{ opacity: 0, scale: 0.8 }}
                  draggable
                  onDragStart={() => handleImageDragStart(index)}
                  onDragOver={(e) => handleImageDragOver(e, index)}
                  onDragEnd={handleImageDragEnd}
                  className="relative group aspect-square rounded-xl overflow-hidden border-2 border-gray-200 dark:border-dark-700 cursor-move"
                >
                  <img
                    src={image.url}
                    alt={image.name}
                    className="w-full h-full object-cover"
                  />

                  {/* Overlay */}
                  <div className="absolute inset-0 bg-black/50 opacity-0 group-hover:opacity-100 transition-opacity flex items-center justify-center gap-2">
                    {/* Set Primary */}
                    <button
                      onClick={() => setPrimaryImage(image.id)}
                      className="p-2 bg-white/20 hover:bg-white/30 rounded-lg backdrop-blur-sm"
                      title="Set as primary"
                    >
                      <Star className={`w-4 h-4 ${image.isPrimary ? 'text-yellow-400 fill-yellow-400' : 'text-white'}`} />
                    </button>

                    {/* Delete */}
                    <button
                      onClick={() => deleteImage(image.id)}
                      className="p-2 bg-red-500/80 hover:bg-red-500 rounded-lg backdrop-blur-sm"
                      title="Delete"
                    >
                      <X className="w-4 h-4 text-white" />
                    </button>
                  </div>

                  {/* Primary Badge */}
                  {image.isPrimary && (
                    <div className="absolute top-2 left-2 px-2 py-1 bg-yellow-400 text-yellow-900 text-xs font-semibold rounded-full flex items-center gap-1">
                      <Star className="w-3 h-3 fill-yellow-900" />
                      Primary
                    </div>
                  )}

                  {/* Drag Handle */}
                  <div className="absolute top-2 right-2 opacity-0 group-hover:opacity-100">
                    <GripVertical className="w-4 h-4 text-white" />
                  </div>
                </motion.div>
              ))}
            </AnimatePresence>
          </div>
        </Card>
      ) : (
        <Card className="mb-6">
          <EmptyState
            icon={ImageIcon}
            title="No images uploaded"
            description="Upload product images to showcase your product"
          />
        </Card>
      )}

      {/* Navigation */}
      <div className="flex justify-between">
        <Button variant="outline" onClick={onBack}>
          Back
        </Button>
        <Button onClick={handleContinue}>
          Continue
        </Button>
      </div>
    </motion.div>
  )
}

export default Step3Media