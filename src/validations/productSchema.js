import { z } from 'zod'

// Step 1: Basic Information Schema
export const basicInfoSchema = z.object({
  name: z.string().min(3, 'Product name must be at least 3 characters').max(150, 'Product name must be under 150 characters'),

  slug: z
    .string()
    .min(3, 'Slug must be at least 3 characters')
    .regex(/^[a-z0-9]+(?:-[a-z0-9]+)*$/, 'Slug must be lowercase and URL-friendly'),

  shortDescription: z
    .string()
    .min(10, 'Short description must be at least 10 characters')
    .max(200, 'Short description must be 200 characters or less'),

  fullDescription: z
    .string()
    .min(10, 'Full description must be at least 10 characters')
    .max(5000, 'Full description is too long'),

  brand: z.string().min(2, 'Brand is required'),
  category: z.string().min(1, 'Category is required'),
  tags: z.array(z.string()).optional(),

  status: z.enum(['draft', 'active', 'archived']).default('draft'),
  visibility: z.enum(['public', 'private', 'hidden']).default('public'),
})

// Step 2: Product Type Schema
export const productTypeSchema = z.object({
  productType: z.enum(['simple', 'variable', 'digital'], {
    required_error: 'Please select a product type',
  }),
})

// Step 4: Attribute Schema
export const attributeSchema = z.object({
  name: z.string().min(1, 'Attribute name is required'),
  values: z.array(z.string()).min(1, 'At least one value is required'),
})

// Step 6: Pricing Schema
export const pricingSchema = z.object({
  sku: z.string().min(1, 'SKU is required'),
  barcode: z.string().optional(),
  price: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Price must be a positive number',
  }),
  salePrice: z.string().optional().refine((val) => {
    if (!val) return true
    return !isNaN(parseFloat(val)) && parseFloat(val) > 0
  }, {
    message: 'Sale price must be a positive number',
  }),
  costPrice: z.string().optional(),
  quantity: z.string().refine((val) => !isNaN(parseInt(val)) && parseInt(val) >= 0, {
    message: 'Quantity must be a non-negative number',
  }),
  lowStockThreshold: z.string().optional(),
  weight: z.string().optional(),
})

// Variant Schema
export const variantSchema = z.object({
  sku: z.string().min(1, 'SKU is required'),
  barcode: z.string().optional(),
  price: z.string().refine((val) => !isNaN(parseFloat(val)) && parseFloat(val) > 0, {
    message: 'Price must be a positive number',
  }),
  salePrice: z.string().optional(),
  costPrice: z.string().optional(),
  quantity: z.string().refine((val) => !isNaN(parseInt(val)) && parseInt(val) >= 0, {
    message: 'Quantity must be a non-negative number',
  }),
  lowStockThreshold: z.string().optional(),
  weight: z.string().optional(),
})

// Step 7: Shipping Schema
export const shippingSchema = z.object({
  weight: z.string().optional(),
  length: z.string().optional(),
  width: z.string().optional(),
  height: z.string().optional(),
})

// SEO Schema
export const seoSchema = z.object({
  metaTitle: z.string().max(60, 'Meta title should be under 60 characters').optional(),
  metaDescription: z.string().max(160, 'Meta description should be under 160 characters').optional(),
  ogImage: z.string().optional(),
})

// Complete Product Schema
export const completeProductSchema = basicInfoSchema
  .merge(productTypeSchema)
  .extend({
    images: z.array(z.any()).optional(),
    attributes: z.array(attributeSchema).optional(),
    variants: z.array(variantSchema).optional(),
    pricing: pricingSchema.optional(),
    shipping: shippingSchema.optional(),
    seo: seoSchema.optional(),
  })