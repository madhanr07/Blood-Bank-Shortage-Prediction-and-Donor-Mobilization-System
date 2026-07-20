package com.bloodbank.service.impl;

import com.bloodbank.dto.request.CreateDonationRequest;
import com.bloodbank.dto.response.DonationResponse;
import com.bloodbank.entity.Donation;
import com.bloodbank.entity.Donor;
import com.bloodbank.entity.Staff;
import com.bloodbank.entity.User;
import com.bloodbank.exception.ResourceNotFoundException;
import com.bloodbank.mapper.DonationMapper;
import com.bloodbank.repository.DonationRepository;
import com.bloodbank.repository.DonorRepository;
import com.bloodbank.repository.StaffRepository;
import com.bloodbank.repository.UserRepository;
import com.bloodbank.service.AuditLogService;
import com.bloodbank.service.DonationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.core.Authentication;
import org.springframework.security.core.context.SecurityContextHolder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonationServiceImpl implements DonationService {

    private final DonationRepository donationRepository;
    private final DonorRepository donorRepository;
    private final StaffRepository staffRepository;
    private final UserRepository userRepository;
    private final DonationMapper donationMapper;
    private final AuditLogService auditLogService;

    @Override
    @Transactional
    public DonationResponse recordDonation(CreateDonationRequest request) {
        Donor donor = donorRepository.findById(request.getDonorId())
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with id: " + request.getDonorId()));

        // Get authenticated user from SecurityContextHolder
        Authentication authentication = SecurityContextHolder.getContext().getAuthentication();
        String email = authentication.getName();
        
        User user = userRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("User not found with email: " + email));
        
        Staff staff = staffRepository.findByUserId(user.getId())
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found for user: " + email));

        Donation donation = donationMapper.toEntity(request, donor, staff);
        donation = donationRepository.save(donation);

        donor.setLastDonationDate(request.getDonationDate());
        donorRepository.save(donor);

        auditLogService.logAudit(user.getId(), "Donation", "CREATE", 
                "Donation recorded for donor: " + donor.getDonorCode(), "SYSTEM");

        return donationMapper.toResponse(donation);
    }

    @Override
    public DonationResponse getDonationById(Long id) {
        Donation donation = donationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donation not found with id: " + id));
        return donationMapper.toResponse(donation);
    }

    @Override
    public List<DonationResponse> getDonationsByDonorId(Long donorId) {
        return donationRepository.findByDonorId(donorId).stream()
                .map(donationMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<DonationResponse> getDonationsByStaffId(Long staffId) {
        return donationRepository.findByStaffId(staffId).stream()
                .map(donationMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<DonationResponse> getAllDonations() {
        return donationRepository.findAll().stream()
                .map(donationMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public void deleteDonation(Long id) {
        Donation donation = donationRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donation not found with id: " + id));

        donationRepository.delete(donation);

        auditLogService.logAudit(null, "Donation", "DELETE", 
                "Donation deleted: " + id, "SYSTEM");
    }
}
