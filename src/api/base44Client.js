// Mock Base44 API client for development
export const base44 = {
  auth: {
    updateMe: async (data) => {
      console.log('Updating user data:', data);
      return { success: true };
    }
  },
  entities: {
    Customer: {
      bulkCreate: async (customers) => {
        console.log('Bulk creating customers:', customers);
        return customers;
      }
    }
  }
};
