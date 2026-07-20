package com.bloodbank.mapper;

import com.bloodbank.dto.request.CreateDonationRequest;
import com.bloodbank.dto.response.DonationResponse;
import com.bloodbank.entity.Donation;
import com.bloodbank.entity.Donor;
import com.bloodbank.entity.Staff;
import com.bloodbank.enums.DonationStatus;
import org.springframework.stereotype.Component;

@Component
public class DonationMapper {

    public Donation toEntity(CreateDonationRequest request, Donor donor, Staff staff) {
        Donation donation = new Donation();
        donation.setDonor(donor);
        donation.setStaff(staff);
        donation.setBloodGroup(request.getBloodGroup());
        donation.setQuantityMl(request.getQuantityMl());
        donation.setDonationDate(request.getDonationDate());
        donation.setExpiryDate(request.getExpiryDate());
        donation.setStatus(DonationStatus.COMPLETED);
        donation.setRemarks(request.getRemarks());
        return donation;
    }

    public DonationResponse toResponse(Donation donation) {
        DonationResponse response = new DonationResponse();
        response.setId(donation.getId());
        
        if (donation.getDonor() != null) {
            response.setDonorId(donation.getDonor().getId());
            response.setDonorName(donation.getDonor().getFullName());
            response.setDonorCode(donation.getDonor().getDonorCode());
        }
        
        if (donation.getStaff() != null) {
            response.setStaffId(donation.getStaff().getId());
            response.setStaffName(donation.getStaff().getFullName());
            response.setStaffCode(donation.getStaff().getEmployeeCode());
        }
        
        response.setBloodGroup(donation.getBloodGroup());
        response.setQuantityMl(donation.getQuantityMl());
        response.setDonationDate(donation.getDonationDate());
        response.setExpiryDate(donation.getExpiryDate());
        response.setStatus(donation.getStatus());
        response.setRemarks(donation.getRemarks());
        response.setCreatedAt(donation.getCreatedAt());
        response.setUpdatedAt(donation.getUpdatedAt());
        return response;
    }
}
