// Mock data store for development
let inventories = [
  {
    id: '1',
    delivery_date: '2024-01-15',
    supplier_name: 'Fresh Foods Ltd',
    supplier_contact: '+91 98765 12345',
    invoice_number: 'INV-001',
    items_received: [
      { item_name: 'Basmati Rice', quantity_received: 100, cost_price: 100, total_cost: 10000 },
      { item_name: 'Cooking Oil', quantity_received: 50, cost_price: 120, total_cost: 6000 }
    ],
    total_items: 2,
    total_cost: 16000,
    status: 'completed',
    notes: 'Fresh delivery',
    created_at: '2024-01-15T08:00:00Z',
    updated_at: '2024-01-15T08:30:00Z'
  },
  {
    id: '2',
    delivery_date: '2024-01-14',
    supplier_name: 'Vegetable Mart',
    supplier_contact: '+91 87654 32109',
    invoice_number: 'INV-002',
    items_received: [
      { item_name: 'Tomatoes', quantity_received: 50, cost_price: 30, total_cost: 1500 },
      { item_name: 'Onions', quantity_received: 30, cost_price: 25, total_cost: 750 }
    ],
    total_items: 2,
    total_cost: 2250,
    status: 'processing',
    notes: 'Processing delivery',
    created_at: '2024-01-14T10:00:00Z',
    updated_at: '2024-01-14T10:00:00Z'
  }
]

class Inventory {
  static async list(sortBy = '-delivery_date', limit = 100) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))
    
    let sortedInventories = [...inventories]
    
    if (sortBy.startsWith('-')) {
      const field = sortBy.substring(1)
      sortedInventories.sort((a, b) => new Date(b[field]) - new Date(a[field]))
    } else {
      sortedInventories.sort((a, b) => new Date(a[sortBy]) - new Date(b[sortBy]))
    }
    
    return sortedInventories.slice(0, limit)
  }

  static async create(data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const newInventory = {
      id: Date.now().toString(),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    inventories.push(newInventory)
    return newInventory
  }

  static async update(id, data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const index = inventories.findIndex(i => i.id === id)
    if (index === -1) {
      throw new Error('Inventory not found')
    }
    
    inventories[index] = {
      ...inventories[index],
      ...data,
      updated_at: new Date().toISOString()
    }
    
    return inventories[index]
  }

  static async delete(id) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const index = inventories.findIndex(i => i.id === id)
    if (index === -1) {
      throw new Error('Inventory not found')
    }
    
    inventories.splice(index, 1)
    return { success: true }
  }

  static async filter(filters) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    return inventories.filter(inventory => {
      return Object.keys(filters).every(key => {
        return inventory[key] === filters[key]
      })
    })
  }
}

export { Inventory }
