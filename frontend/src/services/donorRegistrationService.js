import axios from 'axios';

const API_BASE_URL = import.meta.env.VITE_API_URL || 'http://localhost:8080/api/v1';

const donorRegistrationService = {
  // Public donor registration (no auth required)
  registerDonor: async (data) => {
    const response = await axios.post(`${API_BASE_URL}/public/register`, data);
    return response.data;
  },
};

export default donorRegistrationService;
