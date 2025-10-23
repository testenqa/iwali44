// Mock data store for development
let store = {
  id: '1',
  app_name: 'Ishwar Ji Shop',
  store_name: 'Ishwar Ji General Store',
  store_address: '123 Main Street, Delhi, India',
  store_phone: '+91 98765 43210',
  store_email: 'info@ishwarjishop.com',
  gst_number: '07ABCDE1234F1Z5',
  business_type: 'Grocery Store',
  default_tax_rate: 5,
  store_hours: '9:00 AM - 9:00 PM',
  bank_name: 'State Bank of India',
  account_number: '1234567890',
  created_at: '2024-01-01T00:00:00Z',
  updated_at: '2024-01-15T10:30:00Z'
}

class Store {
  static async get() {
    // Simulate API delay
    await new Promise(resolve => setTimeout(resolve, 200))
    return store
  }

  static async update(data) {
    await new Promise(resolve => setTimeout(resolve, 200))
    
    store = {
      ...store,
      ...data,
      updated_at: new Date().toISOString()
    }
    
    return store
  }
}

export { Store }
