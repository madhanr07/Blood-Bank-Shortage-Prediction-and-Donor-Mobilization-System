package com.bloodbank.mapper;

import com.bloodbank.dto.request.CreateStaffRequest;
import com.bloodbank.dto.request.UpdateStaffRequest;
import com.bloodbank.dto.response.StaffResponse;
import com.bloodbank.entity.Staff;
import com.bloodbank.entity.User;
import org.springframework.stereotype.Component;

@Component
public class StaffMapper {

    public Staff toEntity(CreateStaffRequest request, User user) {
        Staff staff = new Staff();
        staff.setEmployeeCode(request.getEmployeeCode());
        staff.setFullName(request.getFullName());
        staff.setPhone(request.getPhone());
        staff.setGender(request.getGender());
        staff.setDesignation(request.getDesignation());
        staff.setAddress(request.getAddress());
        staff.setJoiningDate(request.getJoiningDate());
        staff.setUser(user);
        staff.setIsActive(true);
        return staff;
    }

    public void updateEntityFromRequest(Staff staff, UpdateStaffRequest request) {
        if (request.getFullName() != null) {
            staff.setFullName(request.getFullName());
        }
        if (request.getPhone() != null) {
            staff.setPhone(request.getPhone());
        }
        if (request.getGender() != null) {
            staff.setGender(request.getGender());
        }
        if (request.getDesignation() != null) {
            staff.setDesignation(request.getDesignation());
        }
        if (request.getAddress() != null) {
            staff.setAddress(request.getAddress());
        }
    }

    public StaffResponse toResponse(Staff staff) {
        StaffResponse response = new StaffResponse();
        response.setId(staff.getId());
        response.setEmployeeCode(staff.getEmployeeCode());
        response.setFullName(staff.getFullName());
        response.setPhone(staff.getPhone());
        response.setGender(staff.getGender());
        response.setDesignation(staff.getDesignation());
        response.setAddress(staff.getAddress());
        response.setJoiningDate(staff.getJoiningDate());
        
        if (staff.getUser() != null) {
            response.setUserId(staff.getUser().getId());
            response.setUsername(staff.getUser().getUsername());
            response.setEmail(staff.getUser().getEmail());
            if (staff.getUser().getRole() != null) {
                response.setRole(staff.getUser().getRole().getRoleName());
            }
            response.setAccountStatus(staff.getUser().getAccountStatus());
            response.setLastLogin(staff.getUser().getLastLogin());
        }
        
        response.setIsActive(staff.getIsActive());
        response.setCreatedAt(staff.getCreatedAt());
        response.setUpdatedAt(staff.getUpdatedAt());
        return response;
    }
}
