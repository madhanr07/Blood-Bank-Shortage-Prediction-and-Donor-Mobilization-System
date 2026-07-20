import api from './api';

export const staffService = {
  // Get all staff
  getAllStaff: async () => {
    const response = await api.get('/admin/staff');
    return response.data;
  },

  // Get staff by ID
  getStaffById: async (id) => {
    const response = await api.get(`/admin/staff/${id}`);
    return response.data;
  },

  // Get staff by employee code
  getStaffByEmployeeCode: async (employeeCode) => {
    const response = await api.get(`/admin/staff/code/${employeeCode}`);
    return response.data;
  },

  // Create new staff
  createStaff: async (staffData) => {
    const response = await api.post('/admin/staff', staffData);
    return response.data;
  },

  // Update staff
  updateStaff: async (id, staffData) => {
    const response = await api.put(`/admin/staff/${id}`, staffData);
    return response.data;
  },

  // Delete staff (soft delete)
  deleteStaff: async (id) => {
    const response = await api.delete(`/admin/staff/${id}`);
    return response.data;
  },
};
