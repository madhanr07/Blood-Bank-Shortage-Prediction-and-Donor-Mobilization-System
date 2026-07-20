import api from './api';

const inventoryService = {
  // Get all inventory
  getAllInventory: async () => {
    const response = await api.get('/staff/inventory');
    return response.data;
  },

  // Get inventory by blood group
  getInventoryByBloodGroup: async (bloodGroup) => {
    const response = await api.get(`/staff/inventory/${bloodGroup}`);
    return response.data;
  },

  // Create or update inventory
  createOrUpdateInventory: async (data) => {
    const response = await api.post('/staff/inventory', data);
    return response.data;
  },

  // Update inventory
  updateInventory: async (id, data) => {
    const response = await api.put(`/staff/inventory/${id}`, data);
    return response.data;
  },

  // Delete inventory
  deleteInventory: async (id) => {
    const response = await api.delete(`/staff/inventory/${id}`);
    return response.data;
  },
};

export default inventoryService;
