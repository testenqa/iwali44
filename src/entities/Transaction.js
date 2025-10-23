// Mock data store for development
let transactions = [
  {
    id: '1',
    customer_id: '1',
    customer_name: 'Rajesh Kumar',
    customer_phone: '+91 98765 43210',
    transaction_date: '2024-01-15T10:30:00Z',
    type: 'sale',
    items: [
      { item_name: 'Basmati Rice', quantity: 2, rate: 120, amount: 240 },
      { item_name: 'Cooking Oil', quantity: 1, rate: 150, amount: 150 }
    ],
    total_amount: 390,
    payment_amount: 390,
    payment_mode: 'Cash',
    discount: 0,
    notes: 'Regular purchase',
    created_at: '2024-01-15T10:30:00Z',
    updated_at: '2024-01-15T10:30:00Z'
  },
  {
    id: '2',
    customer_id: '2',
    customer_name: 'Priya Sharma',
    customer_phone: '+91 87654 32109',
    transaction_date: '2024-01-14T15:45:00Z',
    type: 'sale',
    items: [
      { item_name: 'Tomatoes', quantity: 3, rate: 40, amount: 120 },
      { item_name: 'Milk', quantity: 2, rate: 60, amount: 120 }
    ],
    total_amount: 240,
    payment_amount: 100,
    payment_mode: 'UPI',
    discount: 0,
    notes: 'Partial payment',
    created_at: '2024-01-14T15:45:00Z',
    updated_at: '2024-01-14T15:45:00Z'
  }
]

class Transaction {
  static async list(sortBy = '-created_at', limit = 100) {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 300))
    
    let sortedTransactions = [...transactions]
    
    if (sortBy.startsWith('-')) {
      const field = sortBy.substring(1)
      sortedTransactions.sort((a, b) => new Date(b[field]) - new Date(a[field]))
    } else {
      sortedTransactions.sort((a, b) => new Date(a[sortBy]) - new Date(b[sortBy]))
    }
    
    return sortedTransactions.slice(0, limit)
  }

  static async create(data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const newTransaction = {
      id: Date.now().toString(),
      ...data,
      created_at: new Date().toISOString(),
      updated_at: new Date().toISOString()
    }
    
    transactions.push(newTransaction)
    return newTransaction
  }

  static async update(id, data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const index = transactions.findIndex(t => t.id === id)
    if (index === -1) {
      throw new Error('Transaction not found')
    }
    
    transactions[index] = {
      ...transactions[index],
      ...data,
      updated_at: new Date().toISOString()
    }
    
    return transactions[index]
  }

  static async delete(id) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    const index = transactions.findIndex(t => t.id === id)
    if (index === -1) {
      throw new Error('Transaction not found')
    }
    
    transactions.splice(index, 1)
    return { success: true }
  }

  static async filter(filters) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    return transactions.filter(transaction => {
      return Object.keys(filters).every(key => {
        return transaction[key] === filters[key]
      })
    })
  }
}

export { Transaction }
