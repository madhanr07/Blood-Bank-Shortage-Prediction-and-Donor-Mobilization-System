package com.bloodbank.dto.response;

import com.bloodbank.enums.AccountStatus;
import com.bloodbank.enums.Gender;
import com.bloodbank.enums.RoleType;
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
public class StaffResponse {
    private Long id;
    private String employeeCode;
    private String fullName;
    private String phone;
    private Gender gender;
    private String designation;
    private String address;
    private LocalDate joiningDate;
    private Long userId;
    private String username;
    private String email;
    private RoleType role;
    private AccountStatus accountStatus;
    private LocalDateTime lastLogin;
    private Boolean isActive;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
