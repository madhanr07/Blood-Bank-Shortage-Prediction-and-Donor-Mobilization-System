package com.bloodbank.dto.response;

import com.bloodbank.enums.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDate;
import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class DonorResponse {
    private Long id;
    private String donorCode;
    private String fullName;
    private Gender gender;
    private LocalDate dateOfBirth;
    private BloodGroup bloodGroup;
    private String phone;
    private String email;
    private String address;
    private String city;
    private Double weight;
    private LocalDate lastDonationDate;
    private AvailabilityStatus availabilityStatus;
    private EligibilityStatus eligibilityStatus;
    private VerificationStatus verificationStatus;
    private RegistrationType registrationType;
    private Boolean accountActive;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
