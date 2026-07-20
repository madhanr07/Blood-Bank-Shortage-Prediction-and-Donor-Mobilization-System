package com.bloodbank.service.impl;

import com.bloodbank.dto.request.CreateStaffRequest;
import com.bloodbank.dto.request.UpdateStaffRequest;
import com.bloodbank.dto.response.StaffResponse;
import com.bloodbank.entity.Role;
import com.bloodbank.entity.Staff;
import com.bloodbank.entity.User;
import com.bloodbank.enums.AccountStatus;
import com.bloodbank.enums.RoleType;
import com.bloodbank.exception.ResourceNotFoundException;
import com.bloodbank.mapper.StaffMapper;
import com.bloodbank.repository.RoleRepository;
import com.bloodbank.repository.StaffRepository;
import com.bloodbank.repository.UserRepository;
import com.bloodbank.service.AuditLogService;
import com.bloodbank.service.StaffService;
import lombok.RequiredArgsConstructor;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class StaffServiceImpl implements StaffService {

    private final StaffRepository staffRepository;
    private final UserRepository userRepository;
    private final RoleRepository roleRepository;
    private final StaffMapper staffMapper;
    private final PasswordEncoder passwordEncoder;
    private final AuditLogService auditLogService;

    @Override
    @Transactional
    public StaffResponse createStaff(CreateStaffRequest request) {
        if (userRepository.existsByEmail(request.getEmail())) {
            throw new RuntimeException("Email already exists");
        }
        if (userRepository.existsByUsername(request.getUsername())) {
            throw new RuntimeException("Username already exists");
        }
        if (staffRepository.existsByEmployeeCode(request.getEmployeeCode())) {
            throw new RuntimeException("Employee code already exists");
        }

        Role role = roleRepository.findByRoleName(request.getDesignation().toLowerCase().contains("admin") ? RoleType.ADMIN : RoleType.STAFF)
                .orElseThrow(() -> new ResourceNotFoundException("Role not found"));

        User user = new User();
        user.setUsername(request.getUsername());
        user.setEmail(request.getEmail());
        user.setPassword(passwordEncoder.encode(request.getPassword()));
        user.setRole(role);
        user.setAccountStatus(AccountStatus.ACTIVE);
        user.setIsActive(true);

        user = userRepository.save(user);

        Staff staff = staffMapper.toEntity(request, user);
        staff = staffRepository.save(staff);

        auditLogService.logAudit(user.getId(), "Staff", "CREATE", 
                "Staff created: " + staff.getEmployeeCode(), "SYSTEM");

        return staffMapper.toResponse(staff);
    }

    @Override
    public StaffResponse getStaffById(Long id) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found with id: " + id));
        return staffMapper.toResponse(staff);
    }

    @Override
    public StaffResponse getStaffByEmployeeCode(String employeeCode) {
        Staff staff = staffRepository.findByEmployeeCode(employeeCode)
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found with employee code: " + employeeCode));
        return staffMapper.toResponse(staff);
    }

    @Override
    public List<StaffResponse> getAllStaff() {
        return staffRepository.findAll().stream()
                .map(staffMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public StaffResponse updateStaff(Long id, UpdateStaffRequest request) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found with id: " + id));

        staffMapper.updateEntityFromRequest(staff, request);
        staff = staffRepository.save(staff);

        auditLogService.logAudit(staff.getUser().getId(), "Staff", "UPDATE", 
                "Staff updated: " + staff.getEmployeeCode(), "SYSTEM");

        return staffMapper.toResponse(staff);
    }

    @Override
    @Transactional
    public void deleteStaff(Long id) {
        Staff staff = staffRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Staff not found with id: " + id));

        staff.setIsActive(false);
        staff.getUser().setIsActive(false);
        staffRepository.save(staff);

        auditLogService.logAudit(staff.getUser().getId(), "Staff", "DELETE", 
                "Staff soft deleted: " + staff.getEmployeeCode(), "SYSTEM");
    }
}
