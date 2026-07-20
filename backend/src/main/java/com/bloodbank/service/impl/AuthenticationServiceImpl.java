package com.bloodbank.service.impl;

import com.bloodbank.config.JwtConfig;
import com.bloodbank.dto.request.LoginRequest;
import com.bloodbank.dto.response.LoginResponse;
import com.bloodbank.entity.Donor;
import com.bloodbank.entity.Staff;
import com.bloodbank.entity.User;
import com.bloodbank.enums.AccountStatus;
import com.bloodbank.enums.VerificationStatus;
import com.bloodbank.exception.ResourceNotFoundException;
import com.bloodbank.repository.DonorRepository;
import com.bloodbank.repository.StaffRepository;
import com.bloodbank.repository.UserRepository;
import com.bloodbank.service.AuditLogService;
import com.bloodbank.service.AuthenticationService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;

import java.time.LocalDateTime;

@Service
@RequiredArgsConstructor
public class AuthenticationServiceImpl implements AuthenticationService {

    private final UserRepository userRepository;
    private final StaffRepository staffRepository;
    private final DonorRepository donorRepository;
    private final PasswordEncoder passwordEncoder;
    private final JwtConfig jwtConfig;
    private final AuditLogService auditLogService;

    @Override
    public LoginResponse login(LoginRequest request) {
        User user = userRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), user.getPassword())) {
            auditLogService.logAudit(user.getId(), "Auth", "LOGIN_FAILED", 
                    "Login failed for user: " + user.getUsername(), "SYSTEM");
            throw new RuntimeException("Invalid credentials");
        }

        if (!user.getIsActive()) {
            throw new RuntimeException("Account is inactive");
        }

        if (user.getAccountStatus() != AccountStatus.ACTIVE) {
            throw new RuntimeException("Account is not active. Status: " + user.getAccountStatus());
        }

        user.setLastLogin(LocalDateTime.now());
        userRepository.save(user);

        String token = jwtConfig.generateToken(user.getEmail(), user.getRole().getRoleName().name());

        Staff staff = staffRepository.findByUserId(user.getId()).orElse(null);
        String userType = staff != null ? "STAFF" : "ADMIN";

        auditLogService.logAudit(user.getId(), "Auth", "LOGIN_SUCCESS", 
                "Login successful for user: " + user.getUsername(), "SYSTEM");

        return LoginResponse.builder()
                .token(token)
                .username(user.getUsername())
                .email(user.getEmail())
                .role(user.getRole().getRoleName())
                .userId(user.getId())
                .userType(userType)
                .build();
    }

    @Override
    public LoginResponse donorLogin(LoginRequest request) {
        Donor donor = donorRepository.findByEmail(request.getEmail())
                .orElseThrow(() -> new ResourceNotFoundException("Invalid credentials"));

        if (!passwordEncoder.matches(request.getPassword(), donor.getPassword())) {
            auditLogService.logAudit(null, "Auth", "LOGIN_FAILED", 
                    "Login failed for donor: " + donor.getEmail(), "SYSTEM");
            throw new RuntimeException("Invalid credentials");
        }

        if (!donor.getIsActive()) {
            throw new RuntimeException("Account is inactive");
        }

        if (!donor.getAccountActive()) {
            throw new RuntimeException("Account is not active. Please wait for verification");
        }

        if (donor.getVerificationStatus() != VerificationStatus.APPROVED) {
            throw new RuntimeException("Account is not verified. Status: " + donor.getVerificationStatus());
        }

        String token = jwtConfig.generateToken(donor.getEmail(), "DONOR");

        auditLogService.logAudit(null, "Auth", "LOGIN_SUCCESS", 
                "Login successful for donor: " + donor.getDonorCode(), "SYSTEM");

        return LoginResponse.builder()
                .token(token)
                .username(donor.getFullName())
                .email(donor.getEmail())
                .role(null)
                .userId(donor.getId())
                .userType("DONOR")
                .build();
    }
}
