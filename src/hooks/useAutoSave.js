import { useEffect, useRef } from 'react'
import { useProduct } from '@/context/ProductContext'

/**
 * Hook to automatically save drafts
 * @param {number} interval - Auto-save interval in milliseconds (default: 30000)
 */
export const useAutoSave = (interval = 30000) => {
  const { productData, hasUnsavedChanges, saveDraft } = useProduct()
  const timeoutRef = useRef(null)

  useEffect(() => {
    if (!hasUnsavedChanges) return

    // Clear existing timeout
    if (timeoutRef.current) {
      clearTimeout(timeoutRef.current)
    }

    // Set new timeout
    timeoutRef.current = setTimeout(() => {
      saveDraft()
    }, interval)

    // Cleanup
    return () => {
      if (timeoutRef.current) {
        clearTimeout(timeoutRef.current)
      }
    }
  }, [productData, hasUnsavedChanges, saveDraft, interval])
}