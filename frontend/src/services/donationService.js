import api from './api';

const donationService = {
  // Record donation
  recordDonation: async (data) => {
    const response = await api.post('/staff/donations', data);
    return response.data;
  },

  // Get donation by ID
  getDonationById: async (id) => {
    const response = await api.get(`/staff/donations/${id}`);
    return response.data;
  },

  // Get all donations
  getAllDonations: async () => {
    const response = await api.get('/staff/donations');
    return response.data;
  },

  // Get donations by donor ID
  getDonationsByDonorId: async (donorId) => {
    const response = await api.get(`/staff/donations/donor/${donorId}`);
    return response.data;
  },

  // Delete donation
  deleteDonation: async (id) => {
    const response = await api.delete(`/staff/donations/${id}`);
    return response.data;
  },
};

export default donationService;
