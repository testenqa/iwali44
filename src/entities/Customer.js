// Mock data store for development
let customers = [
  {
    id: '1',
    name: 'Rajesh Kumar',
    name_hi: 'राजेश कुमार',
    phone: '+91 98765 43210',
    email: 'rajesh@example.com',
    address: '123 Main Street, Delhi',
    balance: 0,
    total_purchases: 1500,
    last_purchase_date: '2024-01-15T10:30:00Z',
    created_at: '2024-01-01T00:00:00Z',
    updated_at: '2024-01-15T10:30:00Z',
    is_blocked: false,
    remarks: 'Regular customer',
    future_order_date: null,
    future_order_time: null,
    future_order_items: null
  },
  {
    id: '2',
    name: 'Priya Sharma',
    name_hi: 'प्रिया शर्मा',
    phone: '+91 87654 32109',
    email: 'priya@example.com',
    address: '456 Park Avenue, Mumbai',
    balance: -250,
    total_purchases: 3200,
    last_purchase_date: '2024-01-14T15:45:00Z',
    created_at: '2024-01-02T00:00:00Z',
    updated_at: '2024-01-14T15:45:00Z',
    is_blocked: false,
    remarks: 'Has pending payment',
    future_order_date: '2024-01-20',
    future_order_time: '14:00',
    future_order_items: 'Rice, Dal, Oil'
  }
]

class Customer {
  static async list(sortBy = '-name', limit = 100) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))
    
    let sortedCustomers = [...customers]
    
    if (sortBy.startsWith('-')) {
      const field = sortBy.substring(1)
      sortedCustomers.sort((a, b) => (b[field] || '').localeCompare(a[field] || ''))
    } else {
      sortedCustomers.sort((a, b) => (a[sortBy] || '').localeCompare(b[sortBy] || ''))
    }
    
    return sortedCustomers.slice(0, limit)
  }

  static async create(data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const newCustomer = {
      id: Date.now().toString(),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    customers.push(newCustomer)
    return newCustomer
  }

  static async update(id, data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const index = customers.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error('Customer not found')
    }
    
    customers[index] = {
      ...customers[index],
      ...data,
      updated_at: new Date().toISOString()
    }
    
    return customers[index]
  }

  static async delete(id) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const index = customers.findIndex(c => c.id === id)
    if (index === -1) {
      throw new Error('Customer not found')
    }
    
    customers.splice(index, 1)
    return { success: true }
  }

  static async filter(filters) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    return customers.filter(customer => {
      return Object.keys(filters).every(key => {
        return customer[key] === filters[key]
      })
    })
  }

  static async bulkCreate(customerList) {
    await new Promise(resolve => setTimeout(resolve, 500))
    
    const newCustomers = customerList.map(customer => ({
      id: Date.now().toString() + Math.random().toString(36).substr(2, 9),
      ...customer,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }))
    
    customers.push(...newCustomers)
    return newCustomers
  }
}

export { Customer }
