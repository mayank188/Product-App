// Mock data for development/demo purposes

export const mockCategories = [
  { id: 1, name: 'Electronics', slug: 'electronics' },
  { id: 2, name: 'Clothing', slug: 'clothing' },
  { id: 3, name: 'Home & Garden', slug: 'home-garden' },
  { id: 4, name: 'Sports & Outdoors', slug: 'sports-outdoors' },
  { id: 5, name: 'Books', slug: 'books' },
  { id: 6, name: 'Toys & Games', slug: 'toys-games' },
]

export const mockBrands = [
  { id: 1, name: 'Apple', slug: 'apple' },
  { id: 2, name: 'Samsung', slug: 'samsung' },
  { id: 3, name: 'Nike', slug: 'nike' },
  { id: 4, name: 'Adidas', slug: 'adidas' },
  { id: 5, name: 'Sony', slug: 'sony' },
  { id: 6, name: 'LG', slug: 'lg' },
]

export const mockProducts = [
  {
    id: 1,
    name: 'Premium Wireless Headphones',
    slug: 'premium-wireless-headphones',
    description: 'High-quality wireless headphones with noise cancellation',
    brand: 'Sony',
    category: 'Electronics',
    productType: 'variable',
    status: 'published',
    images: [
      { id: 1, url: 'https://images.unsplash.com/photo-1505740420928-5e560c06d30e?w=500', isPrimary: true },
    ],
    variants: [
      {
        id: 1,
        name: 'Black / Standard',
        sku: 'WH-001-BLK-STD',
        price: '299.99',
        quantity: 50,
        attributes: { Color: 'Black', Size: 'Standard' },
      },
      {
        id: 2,
        name: 'White / Standard',
        sku: 'WH-001-WHT-STD',
        price: '299.99',
        quantity: 30,
        attributes: { Color: 'White', Size: 'Standard' },
      },
    ],
    createdAt: '2024-01-15T10:00:00Z',
  },
  {
    id: 2,
    name: 'Smart Watch Pro',
    slug: 'smart-watch-pro',
    description: 'Advanced smartwatch with health tracking features',
    brand: 'Apple',
    category: 'Electronics',
    productType: 'variable',
    status: 'published',
    images: [
      { id: 1, url: 'https://images.unsplash.com/photo-1546868871-7041f2a55e12?w=500', isPrimary: true },
    ],
    variants: [
      {
        id: 1,
        name: 'Silver / 42mm',
        sku: 'SW-002-SLV-42',
        price: '399.99',
        quantity: 25,
        attributes: { Color: 'Silver', Size: '42mm' },
      },
    ],
    createdAt: '2024-01-20T14:30:00Z',
  },
]

export const mockAttributes = [
  {
    id: 1,
    name: 'Color',
    values: ['Black', 'White', 'Blue', 'Red', 'Green'],
  },
  {
    id: 2,
    name: 'Size',
    values: ['XS', 'S', 'M', 'L', 'XL', 'XXL'],
  },
  {
    id: 3,
    name: 'Material',
    values: ['Cotton', 'Polyester', 'Wool', 'Silk', 'Leather'],
  },
  {
    id: 4,
    name: 'Storage',
    values: ['64GB', '128GB', '256GB', '512GB', '1TB'],
  },
  {
    id: 5,
    name: 'RAM',
    values: ['4GB', '8GB', '16GB', '32GB', '64GB'],
  },
]

// Mock API delay
export const delay = (ms = 1000) => new Promise(resolve => setTimeout(resolve, ms))

// Mock API functions
export const mockAPI = {
  getProducts: async () => {
    await delay()
    return { data: mockProducts }
  },
  
  getProduct: async (id) => {
    await delay()
    const product = mockProducts.find(p => p.id === parseInt(id))
    return { data: product }
  },
  
  createProduct: async (data) => {
    await delay()
    const newProduct = {
      ...data,
      id: mockProducts.length + 1,
      createdAt: new Date().toISOString(),
    }
    mockProducts.push(newProduct)
    return { data: newProduct }
  },
  
  updateProduct: async (id, data) => {
    await delay()
    const index = mockProducts.findIndex(p => p.id === parseInt(id))
    if (index !== -1) {
      mockProducts[index] = { ...mockProducts[index], ...data }
      return { data: mockProducts[index] }
    }
    throw new Error('Product not found')
  },
  
  deleteProduct: async (id) => {
    await delay()
    const index = mockProducts.findIndex(p => p.id === parseInt(id))
    if (index !== -1) {
      mockProducts.splice(index, 1)
      return { success: true }
    }
    throw new Error('Product not found')
  },
  
  getCategories: async () => {
    await delay(500)
    return { data: mockCategories }
  },
  
  getBrands: async () => {
    await delay(500)
    return { data: mockBrands }
  },
  
  uploadImage: async (file) => {
    await delay(1500)
    // Simulate image upload
    return {
      data: {
        id: Date.now(),
        url: URL.createObjectURL(file),
        name: file.name,
        size: file.size,
      }
    }
  },
}