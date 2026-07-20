package com.bloodbank.mapper;

import com.bloodbank.dto.request.CreateDonorRequest;
import com.bloodbank.dto.request.UpdateDonorRequest;
import com.bloodbank.dto.response.DonorResponse;
import com.bloodbank.entity.Donor;
import org.springframework.stereotype.Component;

@Component
public class DonorMapper {

    public Donor toEntity(CreateDonorRequest request) {
        Donor donor = new Donor();
        donor.setDonorCode(generateDonorCode());
        donor.setFullName(request.getFullName());
        donor.setGender(request.getGender());
        donor.setDateOfBirth(request.getDateOfBirth());
        donor.setBloodGroup(request.getBloodGroup());
        donor.setPhone(request.getPhone());
        donor.setEmail(request.getEmail());
        donor.setPassword(request.getPassword());
        donor.setAddress(request.getAddress());
        donor.setCity(request.getCity());
        donor.setWeight(request.getWeight());
        donor.setRegistrationType(request.getRegistrationType());
        donor.setAccountActive(false);
        donor.setIsActive(true);
        return donor;
    }

    public void updateEntityFromRequest(Donor donor, UpdateDonorRequest request) {
        if (request.getFullName() != null) {
            donor.setFullName(request.getFullName());
        }
        if (request.getPhone() != null) {
            donor.setPhone(request.getPhone());
        }
        if (request.getAddress() != null) {
            donor.setAddress(request.getAddress());
        }
        if (request.getCity() != null) {
            donor.setCity(request.getCity());
        }
        if (request.getWeight() != null) {
            donor.setWeight(request.getWeight());
        }
        if (request.getAvailabilityStatus() != null) {
            donor.setAvailabilityStatus(request.getAvailabilityStatus());
        }
    }

    public DonorResponse toResponse(Donor donor) {
        DonorResponse response = new DonorResponse();
        response.setId(donor.getId());
        response.setDonorCode(donor.getDonorCode());
        response.setFullName(donor.getFullName());
        response.setGender(donor.getGender());
        response.setDateOfBirth(donor.getDateOfBirth());
        response.setBloodGroup(donor.getBloodGroup());
        response.setPhone(donor.getPhone());
        response.setEmail(donor.getEmail());
        response.setAddress(donor.getAddress());
        response.setCity(donor.getCity());
        response.setWeight(donor.getWeight());
        response.setLastDonationDate(donor.getLastDonationDate());
        response.setAvailabilityStatus(donor.getAvailabilityStatus());
        response.setEligibilityStatus(donor.getEligibilityStatus());
        response.setVerificationStatus(donor.getVerificationStatus());
        response.setRegistrationType(donor.getRegistrationType());
        response.setAccountActive(donor.getAccountActive());
        response.setIsActive(donor.getIsActive());
        response.setCreatedAt(donor.getCreatedAt());
        response.setUpdatedAt(donor.getUpdatedAt());
        return response;
    }

    private String generateDonorCode() {
        return "DONOR-" + System.currentTimeMillis();
    }
}
