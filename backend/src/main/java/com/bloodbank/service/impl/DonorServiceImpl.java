package com.bloodbank.service.impl;

import com.bloodbank.dto.request.CreateDonorRequest;
import com.bloodbank.dto.request.UpdateDonorRequest;
import com.bloodbank.dto.request.VerifyDonorRequest;
import com.bloodbank.dto.response.DonorResponse;
import com.bloodbank.entity.Donor;
import com.bloodbank.enums.BloodGroup;
import com.bloodbank.enums.VerificationStatus;
import com.bloodbank.exception.ResourceNotFoundException;
import com.bloodbank.mapper.DonorMapper;
import com.bloodbank.repository.DonorRepository;
import com.bloodbank.service.AuditLogService;
import com.bloodbank.service.DonorService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class DonorServiceImpl implements DonorService {

    private final DonorRepository donorRepository;
    private final DonorMapper donorMapper;
    private final PasswordEncoder passwordEncoder;
    private final AuditLogService auditLogService;

    @Override
    @Transactional
    public DonorResponse registerDonor(CreateDonorRequest request) {
        if (donorRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already registered");
        }

        Donor donor = donorMapper.toEntity(request);
        
        if (request.getRegistrationType().name().equals("SELF") && request.getPassword() != null) {
            donor.setPassword(passwordEncoder.encode(request.getPassword()));
        }

        donor = donorRepository.save(donor);

        auditLogService.logAudit(null, "Donor", "REGISTER", 
                "Donor registered: " + donor.getDonorCode(), "SYSTEM");

        return donorMapper.toResponse(donor);
    }

    @Override
    public DonorResponse getDonorById(Long id) {
        Donor donor = donorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with id: " + id));
        return donorMapper.toResponse(donor);
    }

    @Override
    public DonorResponse getDonorByDonorCode(String donorCode) {
        Donor donor = donorRepository.findByDonorCode(donorCode)
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with donor code: " + donorCode));
        return donorMapper.toResponse(donor);
    }

    @Override
    public DonorResponse getDonorByEmail(String email) {
        Donor donor = donorRepository.findByEmail(email)
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with email: " + email));
        return donorMapper.toResponse(donor);
    }

    @Override
    public List<DonorResponse> getAllDonors() {
        return donorRepository.findAll().stream()
                .map(donorMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<DonorResponse> getDonorsByBloodGroup(String bloodGroup) {
        BloodGroup bg = BloodGroup.valueOf(bloodGroup.toUpperCase());
        return donorRepository.findByBloodGroupAndIsActiveTrue(bg).stream()
                .map(donorMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    public List<DonorResponse> getPendingDonors() {
        return donorRepository.findByVerificationStatusAndIsActiveTrue(VerificationStatus.PENDING).stream()
                .map(donorMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public DonorResponse updateDonor(Long id, UpdateDonorRequest request) {
        Donor donor = donorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with id: " + id));

        donorMapper.updateEntityFromRequest(donor, request);
        donor = donorRepository.save(donor);

        auditLogService.logAudit(null, "Donor", "UPDATE", 
                "Donor updated: " + donor.getDonorCode(), "SYSTEM");

        return donorMapper.toResponse(donor);
    }

    @Override
    @Transactional
    public DonorResponse verifyDonor(Long id, VerifyDonorRequest request) {
        Donor donor = donorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with id: " + id));

        donor.setVerificationStatus(request.getVerificationStatus());
        
        if (request.getVerificationStatus() == VerificationStatus.APPROVED) {
            donor.setAccountActive(true);
        }

        donor = donorRepository.save(donor);

        auditLogService.logAudit(null, "Donor", "VERIFY", 
                "Donor verified: " + donor.getDonorCode() + " - Status: " + request.getVerificationStatus(), "SYSTEM");

        return donorMapper.toResponse(donor);
    }

    @Override
    @Transactional
    public void deleteDonor(Long id) {
        Donor donor = donorRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Donor not found with id: " + id));

        donor.setIsActive(false);
        donorRepository.save(donor);

        auditLogService.logAudit(null, "Donor", "DELETE", 
                "Donor soft deleted: " + donor.getDonorCode(), "SYSTEM");
    }
}
