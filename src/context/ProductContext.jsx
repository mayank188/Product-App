import React, { createContext, useContext, useState, useEffect, useCallback, useMemo } from 'react'

const ProductContext = createContext()

const PRODUCT_DRAFT_KEY = 'productDraft'
const PRODUCT_CATALOG_KEY = 'productCatalog'

const safeJsonParse = (raw, fallback) => {
  try {
    if (!raw) return fallback
    return JSON.parse(raw)
  } catch {
    return fallback
  }
}

const loadCatalog = () => {
  return safeJsonParse(localStorage.getItem(PRODUCT_CATALOG_KEY), [])
}

const saveCatalog = (catalog) => {
  localStorage.setItem(PRODUCT_CATALOG_KEY, JSON.stringify(catalog))
}

const normalizeStatus = (status) => {
  if (status === 'active') return 'published'
  return status
}

const buildProductFromDraft = (draft, overrides = {}) => {
  const now = new Date().toISOString()
  const isNew = !draft.id

  const base = {
    ...draft,
    ...overrides,
  }

  return {
    id: base.id ?? `prod-${Date.now()}-${Math.random().toString(16).slice(2)}`,
    name: base.name ?? '',
    slug: base.slug ?? '',
    description: base.description ?? '',
    shortDescription: base.shortDescription ?? '',
    brand: base.brand ?? '',
    category: base.category ?? '',
    tags: base.tags ?? [],
    productType: base.productType ?? 'simple',

    coverImageUrl: base.coverImageUrl ?? base.thumbnailUrl ?? '',
    images: Array.isArray(base.images) ? base.images : [],

    attributes: Array.isArray(base.attributes) ? base.attributes : [],
    variants: Array.isArray(base.variants) ? base.variants : [],
    pricing: base.pricing ?? {
      sku: '',
      barcode: '',
      price: '',
      salePrice: '',
      costPrice: '',
      quantity: '',
      lowStockThreshold: '',
      weight: '',
    },

    shipping: base.shipping ?? {
      weight: '',
      length: '',
      width: '',
      height: '',
    },

    seo: base.seo ?? {
      metaTitle: '',
      metaDescription: '',
      ogImage: '',
    },

    status: normalizeStatus(base.status ?? 'draft'),
    visibility: base.visibility ?? 'public',

    createdAt: isNew ? now : base.createdAt ?? now,
    updatedAt: now,
    publishedAt: base.publishedAt ?? (base.status === 'published' ? now : base.publishedAt ?? null),
  }
}


export function useProduct() {
  const context = useContext(ProductContext)
  if (!context) {
    throw new Error('useProduct must be used within ProductProvider')
  }
  return context
}



const INITIAL_STATE = {
  id: null,
  name: '',
  slug: '',
  description: '',
  shortDescription: '',
  brand: '',
  category: '',
  tags: [],
  productType: 'simple',
  coverImageUrl: '',
  images: [],
  attributes: [],
  variants: [],
  pricing: {
    sku: '',
    barcode: '',
    price: '',
    salePrice: '',
    costPrice: '',
    quantity: '',
    lowStockThreshold: '',
    weight: '',
  },
  shipping: {
    weight: '',
    length: '',
    width: '',
    height: '',
  },
  seo: {
    metaTitle: '',
    metaDescription: '',
    ogImage: '',
  },
  status: 'draft',
  createdAt: null,
  updatedAt: null,
  publishedAt: null,
  visibility: 'public',
  currentStep: 1,
  completedSteps: [],
}

export const ProductProvider = ({ children }) => {
  const [productData, setProductData] = useState(() => {
    try {
      const saved = localStorage.getItem('productDraft')
      if (!saved) {
        return {
          ...INITIAL_STATE,
          shortDescription: '',
          fullDescription: '',
          visibility: 'public',
          thumbnailUrl: '',
        }
      }

      const parsed = JSON.parse(saved)

      return {
        ...INITIAL_STATE,
        ...parsed,
        shortDescription: parsed.shortDescription ?? parsed.description ?? '',
        fullDescription: parsed.fullDescription ?? parsed.description ?? '',
        status: parsed.status ?? 'draft',
        visibility: parsed.visibility ?? 'public',
        thumbnailUrl: parsed.thumbnailUrl ?? '',
      }
    } catch {
      return {
        ...INITIAL_STATE,
        shortDescription: '',
        fullDescription: '',
        visibility: 'public',
        thumbnailUrl: '',
      }
    }
  })

  const [hasUnsavedChanges, setHasUnsavedChanges] = useState(false)
  const [lastSaved, setLastSaved] = useState(null)

  const [catalogProducts, setCatalogProducts] = useState(() => {
    try {
      return loadCatalog()
    } catch {
      return []
    }
  })



  // Listen for addVariant events from Step5
  useEffect(() => {
    const handleAddVariantEvent = (e) => {
      addVariant(e.detail)
    }
    window.addEventListener('addVariant', handleAddVariantEvent)
    return () => window.removeEventListener('addVariant', handleAddVariantEvent)
  }, [])

  // Auto-save every 30 seconds
  useEffect(() => {
    if (!hasUnsavedChanges) return
    const autoSaveTimer = setTimeout(() => {
      saveDraft()
    }, 30000)
    return () => clearTimeout(autoSaveTimer)
  }, [productData, hasUnsavedChanges])

  const saveDraft = useCallback(() => {
    try {
      localStorage.setItem('productDraft', JSON.stringify(productData))
      setHasUnsavedChanges(false)
      setLastSaved(new Date())
    } catch (err) {
      console.error('Failed to save draft:', err)
    }
  }, [productData])

  const updateProduct = useCallback((updates) => {
    setProductData(prev => ({ ...prev, ...updates }))
    setHasUnsavedChanges(true)
  }, [])

  const updateField = useCallback((field, value) => {
    setProductData(prev => ({ ...prev, [field]: value }))
    setHasUnsavedChanges(true)
  }, [])

  const updateNestedField = useCallback((parent, field, value) => {
    setProductData(prev => ({
      ...prev,
      [parent]: { ...prev[parent], [field]: value }
    }))
    setHasUnsavedChanges(true)
  }, [])

  const addAttribute = useCallback((attribute) => {
    setProductData(prev => ({
      ...prev,
      attributes: [...prev.attributes, { ...attribute, id: Date.now() }]
    }))
    setHasUnsavedChanges(true)
  }, [])

  const updateAttribute = useCallback((id, updates) => {
    setProductData(prev => ({
      ...prev,
      attributes: prev.attributes.map(attr =>
        attr.id === id ? { ...attr, ...updates } : attr
      )
    }))
    setHasUnsavedChanges(true)
  }, [])

  const deleteAttribute = useCallback((id) => {
    setProductData(prev => ({
      ...prev,
      attributes: prev.attributes.filter(attr => attr.id !== id)
    }))
    setHasUnsavedChanges(true)
  }, [])

  // Add single variant manually
  const addVariant = useCallback((variant) => {
    setProductData(prev => ({
      ...prev,
      variants: [...prev.variants, variant]
    }))
    setHasUnsavedChanges(true)
  }, [])

  const updateVariant = useCallback((id, updates) => {
    setProductData(prev => ({
      ...prev,
      variants: prev.variants.map(variant =>
        variant.id === id ? { ...variant, ...updates } : variant
      )
    }))
    setHasUnsavedChanges(true)
  }, [])

  const deleteVariant = useCallback((id) => {
    setProductData(prev => ({
      ...prev,
      variants: prev.variants.filter(variant => variant.id !== id)
    }))
    setHasUnsavedChanges(true)
  }, [])

  const bulkUpdateVariants = useCallback((field, value) => {
    setProductData(prev => ({
      ...prev,
      variants: prev.variants.map(variant => ({
        ...variant,
        [field]: value
      }))
    }))
    setHasUnsavedChanges(true)
  }, [])

  const addImage = useCallback((image) => {
    setProductData(prev => ({
      ...prev,
      images: [...prev.images, { ...image, id: Date.now() }]
    }))
    setHasUnsavedChanges(true)
  }, [])

  const deleteImage = useCallback((id) => {
    setProductData(prev => ({
      ...prev,
      images: prev.images.filter(img => img.id !== id)
    }))
    setHasUnsavedChanges(true)
  }, [])

  const reorderImages = useCallback((newOrder) => {
    setProductData(prev => ({ ...prev, images: newOrder }))
    setHasUnsavedChanges(true)
  }, [])

  const setCurrentStep = useCallback((step) => {
    setProductData(prev => ({ ...prev, currentStep: step }))
  }, [])

  const completeStep = useCallback((step) => {
    setProductData(prev => ({
      ...prev,
      completedSteps: [...new Set([...prev.completedSteps, step])]
    }))
  }, [])

  const getCompletionPercentage = useCallback(() => {
    const totalSteps = 8
    return Math.round((productData.completedSteps.length / totalSteps) * 100)
  }, [productData.completedSteps])

  const resetProduct = useCallback(() => {
    setProductData(INITIAL_STATE)
    localStorage.removeItem('productDraft')
    setHasUnsavedChanges(false)
    setLastSaved(null)
  }, [])

  const persistToCatalog = useCallback((product) => {
    const next = (() => {
      const existingIndex = catalogProducts.findIndex((p) => p.id === product.id)
      if (existingIndex >= 0) {
        const copy = [...catalogProducts]
        copy[existingIndex] = product
        return copy
      }
      return [product, ...catalogProducts]
    })()

    saveCatalog(next)
    setCatalogProducts(next)
    return product
  }, [catalogProducts])

  const createProduct = useCallback((overrides = {}) => {
    const product = buildProductFromDraft(productData, {
      ...overrides,
      status: normalizeStatus(overrides.status ?? 'draft'),
    })
    return persistToCatalog(product)
  }, [productData, persistToCatalog])

  const updateProductById = useCallback((id, updates) => {
    const existing = catalogProducts.find((p) => p.id === id)
    if (!existing) return null

    const draftLike = {
      ...existing,
      ...updates,
    }

    const normalized = buildProductFromDraft(draftLike, {})
    normalized.id = id

    return persistToCatalog(normalized)
  }, [catalogProducts, persistToCatalog])

  const deleteProduct = useCallback((id) => {
    const next = catalogProducts.filter((p) => p.id !== id)
    saveCatalog(next)
    setCatalogProducts(next)
    return true
  }, [catalogProducts])

  const getProductById = useCallback((id) => {
    return catalogProducts.find((p) => p.id === id) ?? null
  }, [catalogProducts])

  const publishProduct = useCallback(async () => {
    const status = 'published'

    // If product already exists in catalog, keep same id.
    const productId = productData.id ?? null

    const product = buildProductFromDraft(productData, {
      id: productId ?? undefined,
      status,
      publishedAt: new Date().toISOString(),
    })

    persistToCatalog(product)

    localStorage.removeItem(PRODUCT_DRAFT_KEY)
    setHasUnsavedChanges(false)
    return product
  }, [productData, persistToCatalog])

  const archiveProduct = useCallback(async (id) => {
    const existing = catalogProducts.find((p) => p.id === id)
    if (!existing) return null
    const product = buildProductFromDraft(existing, {
      status: 'archived',
    })
    return persistToCatalog(product)
  }, [catalogProducts, persistToCatalog])

  const value = {
    productData,
    catalogProducts,
    hasUnsavedChanges,
    lastSaved,

    // Wizard draft setters
    updateProductDraft: updateProduct,
    updateField,
    updateNestedField,
    addAttribute,
    updateAttribute,
    deleteAttribute,
    addVariant,
    updateVariant,
    deleteVariant,
    bulkUpdateVariants,
    addImage,
    deleteImage,
    reorderImages,
    setCurrentStep,
    completeStep,
    getCompletionPercentage,
    saveDraft,
    resetProduct,

    // Catalog CRUD
    createProduct,
    updateProduct: updateProductById,
    deleteProduct,
    getProductById,
    publishProduct,
    archiveProduct,
  }



  return (
    <ProductContext.Provider value={value}>
      {children}
    </ProductContext.Provider>
  )
}