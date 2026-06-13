/**
 * Generate all possible variant combinations from attributes
 * @param {Array} attributes - Array of attribute objects with values
 * @returns {Array} - Array of variant objects
 */
export const generateVariants = (attributes) => {
  if (!attributes || attributes.length === 0) {
    return []
  }

  // Filter attributes that have values
  const validAttributes = attributes.filter(attr => attr.values && attr.values.length > 0)

  if (validAttributes.length === 0) {
    return []
  }

  // Limit to prevent browser lockups
  const MAX_VARIANTS = 1000

  // Generate combinations lazily using backtracking and stop early.
  // This avoids creating the full cartesian-product array in memory.
  const result = []
  const startedAt = Date.now()

  const backtrack = (attrIndex, currentCombo) => {
    if (result.length >= MAX_VARIANTS) return
    if (attrIndex >= validAttributes.length) {
      const attributeMap = currentCombo.reduce((acc, item) => {
        acc[item.attributeName] = item.value
        return acc
      }, {})

      const variantName = currentCombo.map(item => item.value).join(' / ')
      const skuSuggestion = generateSKU(currentCombo)

      result.push({
        id: `variant-${Date.now()}-${result.length}`,
        name: variantName,
        attributes: attributeMap,
        sku: skuSuggestion,
        barcode: '',
        price: '',
        salePrice: '',
        costPrice: '',
        quantity: 0,
        lowStockThreshold: 5,
        weight: '',
        image: null,
        enabled: true,
        createdAt: new Date().toISOString(),
      })

      return
    }

    const attr = validAttributes[attrIndex]
    for (const value of attr.values) {
      if (result.length >= MAX_VARIANTS) break
      backtrack(attrIndex + 1, [
        ...currentCombo,
        {
          attributeName: attr.name,
          attributeId: attr.id,
          value,
        },
      ])
    }
  }

  backtrack(0, [])

  if (result.length >= MAX_VARIANTS) {
    const elapsedMs = Date.now() - startedAt
    alert(
      `Warning: variant generation stopped early at ${MAX_VARIANTS}. ` +
        `Rendering too many variants can freeze the browser. ` +
        `Generation time: ${elapsedMs}ms. Reduce attribute values to generate fewer.`
    )
  }

  return result
}


/**
 * Generate SKU from variant combination
 * @param {Array} combination - Variant attribute combination
 * @returns {string} - Generated SKU
 */
const generateSKU = (combination) => {
  const parts = combination.map(item => {
    // Take first 3 characters of value and uppercase
    return item.value.substring(0, 3).toUpperCase().replace(/\s/g, '')
  })
  
  return parts.join('-')
}

/**
 * Filter variants based on search query
 * @param {Array} variants - Array of variants
 * @param {string} query - Search query
 * @returns {Array} - Filtered variants
 */
export const filterVariants = (variants, query) => {
  if (!query) return variants

  const lowerQuery = query.toLowerCase()

  return variants.filter(variant => {
    // Search in variant name
    if (variant.name.toLowerCase().includes(lowerQuery)) return true
    
    // Search in SKU
    if (variant.sku && variant.sku.toLowerCase().includes(lowerQuery)) return true
    
    // Search in attribute values
    const attributeValues = Object.values(variant.attributes).join(' ').toLowerCase()
    if (attributeValues.includes(lowerQuery)) return true

    return false
  })
}

/**
 * Filter variants by attribute value
 * @param {Array} variants - Array of variants
 * @param {string} attributeName - Attribute name to filter by
 * @param {string} value - Attribute value to filter by
 * @returns {Array} - Filtered variants
 */
export const filterVariantsByAttribute = (variants, attributeName, value) => {
  if (!attributeName || !value) return variants

  return variants.filter(variant => 
    variant.attributes[attributeName] === value
  )
}

/**
 * Filter variants by stock status
 * @param {Array} variants - Array of variants
 * @param {string} status - Stock status (inStock, lowStock, outOfStock)
 * @returns {Array} - Filtered variants
 */
export const filterVariantsByStock = (variants, status) => {
  if (!status) return variants

  return variants.filter(variant => {
    const quantity = parseInt(variant.quantity) || 0
    const threshold = parseInt(variant.lowStockThreshold) || 5

    switch (status) {
      case 'inStock':
        return quantity > threshold
      case 'lowStock':
        return quantity > 0 && quantity <= threshold
      case 'outOfStock':
        return quantity === 0
      default:
        return true
    }
  })
}

/**
 * Calculate total inventory across all variants
 * @param {Array} variants - Array of variants
 * @returns {number} - Total inventory
 */
export const calculateTotalInventory = (variants) => {
  return variants.reduce((total, variant) => {
    return total + (parseInt(variant.quantity) || 0)
  }, 0)
}

/**
 * Get unique attribute values from variants
 * @param {Array} variants - Array of variants
 * @param {string} attributeName - Attribute name
 * @returns {Array} - Unique values
 */
export const getUniqueAttributeValues = (variants, attributeName) => {
  const values = variants
    .map(variant => variant.attributes[attributeName])
    .filter(Boolean)
  
  return [...new Set(values)]
}

/**
 * Validate variant data
 * @param {Object} variant - Variant object
 * @returns {Object} - Validation result
 */
export const validateVariant = (variant) => {
  const errors = {}

  if (!variant.sku || variant.sku.trim() === '') {
    errors.sku = 'SKU is required'
  }

  if (!variant.price || parseFloat(variant.price) <= 0) {
    errors.price = 'Valid price is required'
  }

  if (variant.salePrice && parseFloat(variant.salePrice) >= parseFloat(variant.price)) {
    errors.salePrice = 'Sale price must be less than regular price'
  }

  if (variant.quantity && parseInt(variant.quantity) < 0) {
    errors.quantity = 'Quantity cannot be negative'
  }

  return {
    isValid: Object.keys(errors).length === 0,
    errors
  }
}

/**
 * Export variants to CSV format
 * @param {Array} variants - Array of variants
 * @returns {string} - CSV string
 */
export const exportVariantsToCSV = (variants) => {
  if (!variants || variants.length === 0) return ''

  // Get all unique attribute names
  const attributeNames = [...new Set(
    variants.flatMap(v => Object.keys(v.attributes))
  )]

  // CSV Headers
  const headers = [
    'Variant Name',
    'SKU',
    'Barcode',
    'Price',
    'Sale Price',
    'Cost Price',
    'Quantity',
    'Low Stock Threshold',
    'Weight',
    ...attributeNames
  ]

  // CSV Rows
  const rows = variants.map(variant => [
    variant.name,
    variant.sku,
    variant.barcode,
    variant.price,
    variant.salePrice,
    variant.costPrice,
    variant.quantity,
    variant.lowStockThreshold,
    variant.weight,
    ...attributeNames.map(attr => variant.attributes[attr] || '')
  ])

  // Combine headers and rows
  const csvContent = [
    headers.join(','),
    ...rows.map(row => row.join(','))
  ].join('\n')

  return csvContent
}