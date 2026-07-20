import api from './api';

export const staffDashboardService = {
  // Get all donors
  getAllDonors: async () => {
    const response = await api.get('/staff/donors');
    return response.data;
  },

  // Get pending donors
  getPendingDonors: async () => {
    const response = await api.get('/staff/donors/pending');
    return response.data;
  },

  // Get all inventory
  getAllInventory: async () => {
    const response = await api.get('/staff/inventory');
    return response.data;
  },

  // Get all donations
  getAllDonations: async () => {
    const response = await api.get('/staff/donations');
    return response.data;
  },

  // Get dashboard statistics
  getDashboardStats: async () => {
    try {
      const [donorsResponse, pendingResponse, inventoryResponse, donationsResponse] = await Promise.all([
        api.get('/staff/donors'),
        api.get('/staff/donors/pending'),
        api.get('/staff/inventory'),
        api.get('/staff/donations'),
      ]);

      const donors = donorsResponse.data.data || [];
      const pendingDonors = pendingResponse.data.data || [];
      const inventory = inventoryResponse.data.data || [];
      const donations = donationsResponse.data.data || [];

      // Calculate statistics
      const totalDonors = donors.length;
      const verifiedDonors = donors.filter(d => d.verificationStatus === 'APPROVED').length;
      const pendingVerification = pendingDonors.length;
      
      // Today's donations
      const today = new Date().toISOString().split('T')[0];
      const todayDonations = donations.filter(d => d.donationDate === today).length;
      
      // Total available blood units
      const totalUnits = inventory.reduce((sum, item) => sum + (item.units || 0), 0);
      
      // Low stock blood groups (below 10 units)
      const lowStock = inventory.filter(item => (item.units || 0) < 10);

      return {
        totalDonors,
        verifiedDonors,
        pendingVerification,
        todayDonations,
        totalUnits,
        lowStock,
      };
    } catch (error) {
      console.error('Error fetching dashboard stats:', error);
      throw error;
    }
  },
};
