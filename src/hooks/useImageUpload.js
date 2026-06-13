import { useState } from 'react'
import { mockAPI } from '@/services/mockData'

/**
 * Hook for handling image uploads
 */
export const useImageUpload = () => {
  const [uploading, setUploading] = useState(false)
  const [progress, setProgress] = useState(0)
  const [error, setError] = useState(null)

  const uploadImage = async (file) => {
    setUploading(true)
    setProgress(0)
    setError(null)

    try {
      // Validate file
      if (!file.type.startsWith('image/')) {
        throw new Error('File must be an image')
      }

      if (file.size > 5 * 1024 * 1024) {
        throw new Error('File size must be less than 5MB')
      }

      // Simulate upload progress
      const progressInterval = setInterval(() => {
        setProgress(prev => {
          if (prev >= 90) {
            clearInterval(progressInterval)
            return prev
          }
          return prev + 10
        })
      }, 100)

      // Upload image (using mock API)
      const response = await mockAPI.uploadImage(file)
      
      clearInterval(progressInterval)
      setProgress(100)
      setUploading(false)

      return response.data
    } catch (err) {
      setError(err.message)
      setUploading(false)
      throw err
    }
  }

  const uploadMultipleImages = async (files) => {
    const uploadPromises = Array.from(files).map(file => uploadImage(file))
    return Promise.all(uploadPromises)
  }

  return {
    uploading,
    progress,
    error,
    uploadImage,
    uploadMultipleImages,
  }
}