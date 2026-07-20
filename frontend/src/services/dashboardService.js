import api from './api';

export const dashboardService = {
  // Get dashboard statistics
  getStatistics: async () => {
    try {
      // Get all staff
      const staffResponse = await api.get('/admin/staff');
      const staffCount = staffResponse.data.data?.length || 0;

      // Get all donors
      const donorsResponse = await api.get('/staff/donors');
      const allDonors = donorsResponse.data.data || [];
      const totalDonors = allDonors.length;
      const verifiedDonors = allDonors.filter(d => d.verificationStatus === 'APPROVED').length;
      const pendingDonors = allDonors.filter(d => d.verificationStatus === 'PENDING').length;

      // Get all donations
      const donationsResponse = await api.get('/staff/donations');
      const totalDonations = donationsResponse.data.data?.length || 0;

      return {
        totalStaff: staffCount,
        totalDonors,
        verifiedDonors,
        pendingDonors,
        totalDonations,
      };
    } catch (error) {
      console.error('Error fetching dashboard statistics:', error);
      throw error;
    }
  },
};
