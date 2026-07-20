package com.bloodbank.dto.response;

import com.bloodbank.enums.BloodGroup;
import com.bloodbank.enums.DonationStatus;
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
public class DonationResponse {
    private Long id;
    private Long donorId;
    private String donorName;
    private String donorCode;
    private Long staffId;
    private String staffName;
    private String staffCode;
    private BloodGroup bloodGroup;
    private Integer quantityMl;
    private LocalDate donationDate;
    private LocalDate expiryDate;
    private DonationStatus status;
    private String remarks;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
