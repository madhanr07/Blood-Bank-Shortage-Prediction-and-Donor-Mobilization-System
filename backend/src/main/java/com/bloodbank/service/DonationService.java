package com.bloodbank.service;

import com.bloodbank.dto.request.CreateDonationRequest;
import com.bloodbank.dto.response.DonationResponse;

import java.util.List;

public interface DonationService {

    DonationResponse recordDonation(CreateDonationRequest request);

    DonationResponse getDonationById(Long id);

    List<DonationResponse> getDonationsByDonorId(Long donorId);

    List<DonationResponse> getDonationsByStaffId(Long staffId);

    List<DonationResponse> getAllDonations();

    void deleteDonation(Long id);
}
