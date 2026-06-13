import { useEffect } from 'react'
import { useProduct } from '@/context/ProductContext'

/**
 * Hook to warn users about unsaved changes before leaving the page
 */
export const useUnsavedChanges = () => {
  const { hasUnsavedChanges } = useProduct()

  useEffect(() => {
    const handleBeforeUnload = (e) => {
      if (hasUnsavedChanges) {
        e.preventDefault()
        e.returnValue = ''
        return ''
      }
    }

    window.addEventListener('beforeunload', handleBeforeUnload)

    return () => {
      window.removeEventListener('beforeunload', handleBeforeUnload)
    }
  }, [hasUnsavedChanges])

  return hasUnsavedChanges
}