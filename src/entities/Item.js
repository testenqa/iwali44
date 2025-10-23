// Mock data store for development
let items = [
  {
    id: '1',
    name: 'Basmati Rice',
    image_url: '',
    description: 'Premium quality basmati rice',
    category: 'Groceries',
    unit: 'kg',
    rate: 120,
    stock_quantity: 50,
    min_stock_level: 10,
    is_available: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    name: 'Tomatoes',
    image_url: '',
    description: 'Fresh red tomatoes',
    category: 'Vegetables',
    unit: 'kg',
    rate: 40,
    stock_quantity: 25,
    min_stock_level: 5,
    is_available: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '3',
    name: 'Milk',
    image_url: '',
    description: 'Fresh cow milk',
    category: 'Dairy',
    unit: 'liter',
    rate: 60,
    stock_quantity: 3,
    min_stock_level: 5,
    is_available: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '4',
    name: 'Cooking Oil',
    image_url: '',
    description: 'Sunflower cooking oil',
    category: 'Groceries',
    unit: 'liter',
    rate: 150,
    stock_quantity: 2,
    min_stock_level: 5,
    is_available: true,
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-15T10:30:00Z'
  }
]

class Item {
  static async list(sortBy = '-name', limit = 100) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))
    
    let sortedItems = [...items]
    
    if (sortBy.startsWith('-')) {
      const field = sortBy.substring(1)
      sortedItems.sort((a, b) => (b[field] || '').localeCompare(a[field] || ''))
    } else {
      sortedItems.sort((a, b) => (a[sortBy] || '').localeCompare(b[sortBy] || ''))
    }
    
    return sortedItems.slice(0, limit)
  }

  static async create(data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const newItem = {
      id: Date.now().toString(),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    items.push(newItem)
    return newItem
  }

  static async update(id, data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const index = items.findIndex(i => i.id === id)
    if (index === -1) {
      throw new Error('Item not found')
    }
    
    items[index] = {
      ...items[index],
      ...data,
      updated_at: new Date().toISOString()
    }
    
    return items[index]
  }

  static async delete(id) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const index = items.findIndex(i => i.id === id)
    if (index === -1) {
      throw new Error('Item not found')
    }
    
    items.splice(index, 1)
    return { success: true }
  }

  static async filter(filters) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    return items.filter(item => {
      return Object.keys(filters).every(key => {
        return item[key] === filters[key]
      })
    })
  }
}

export { Item }
