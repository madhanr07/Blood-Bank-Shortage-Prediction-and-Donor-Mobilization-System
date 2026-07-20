package com.bloodbank.service;

import com.bloodbank.dto.request.CreateDonorRequest;
import com.bloodbank.dto.request.UpdateDonorRequest;
import com.bloodbank.dto.request.VerifyDonorRequest;
import com.bloodbank.dto.response.DonorResponse;

import java.util.List;

public interface DonorService {

    DonorResponse registerDonor(CreateDonorRequest request);

    DonorResponse getDonorById(Long id);

    DonorResponse getDonorByDonorCode(String donorCode);

    DonorResponse getDonorByEmail(String email);

    List<DonorResponse> getAllDonors();

    List<DonorResponse> getDonorsByBloodGroup(String bloodGroup);

    List<DonorResponse> getPendingDonors();

    DonorResponse updateDonor(Long id, UpdateDonorRequest request);

    DonorResponse verifyDonor(Long id, VerifyDonorRequest request);

    void deleteDonor(Long id);
}
