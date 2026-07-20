package com.bloodbank.service;

import com.bloodbank.dto.request.CreateStaffRequest;
import com.bloodbank.dto.request.UpdateStaffRequest;
import com.bloodbank.dto.response.StaffResponse;

import java.util.List;

public interface StaffService {

    StaffResponse createStaff(CreateStaffRequest request);

    StaffResponse getStaffById(Long id);

    StaffResponse getStaffByEmployeeCode(String employeeCode);

    List<StaffResponse> getAllStaff();

    StaffResponse updateStaff(Long id, UpdateStaffRequest request);

    void deleteStaff(Long id);
}
