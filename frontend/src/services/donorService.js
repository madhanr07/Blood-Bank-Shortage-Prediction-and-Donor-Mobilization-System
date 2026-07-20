import api from './api';

const donorService = {
  // Get all donors
  getAllDonors: async () => {
    const response = await api.get('/staff/donors');
    return response.data;
  },

  // Get donor by ID
  getDonorById: async (id) => {
    const response = await api.get(`/staff/donors/${id}`);
    return response.data;
  },

  // Get pending donors
  getPendingDonors: async () => {
    const response = await api.get('/staff/donors/pending');
    return response.data;
  },

  // Get donors by blood group
  getDonorsByBloodGroup: async (bloodGroup) => {
    const response = await api.get(`/staff/donors/blood-group/${bloodGroup}`);
    return response.data;
  },

  // Update donor
  updateDonor: async (id, data) => {
    const response = await api.put(`/staff/donors/${id}`, data);
    return response.data;
  },

  // Verify donor (approve/reject)
  verifyDonor: async (id, data) => {
    const response = await api.patch(`/staff/donors/${id}/verify`, data);
    return response.data;
  },

  // Delete donor (soft delete)
  deleteDonor: async (id) => {
    const response = await api.delete(`/staff/donors/${id}`);
    return response.data;
  },
};

export default donorService;
