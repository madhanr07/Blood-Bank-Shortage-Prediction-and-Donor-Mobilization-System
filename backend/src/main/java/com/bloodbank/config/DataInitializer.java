package com.bloodbank.config;

import com.bloodbank.entity.Role;
import com.bloodbank.entity.Staff;
import com.bloodbank.entity.User;
import com.bloodbank.enums.AccountStatus;
import com.bloodbank.enums.Gender;
import com.bloodbank.enums.RoleType;
import com.bloodbank.repository.RoleRepository;
import com.bloodbank.repository.StaffRepository;
import com.bloodbank.repository.UserRepository;
import lombok.RequiredArgsConstructor;
import lombok.extern.slf4j.Slf4j;
import org.springframework.boot.CommandLineRunner;
import org.springframework.security.crypto.password.PasswordEncoder;
import org.springframework.stereotype.Component;

import java.time.LocalDate;

@Component
@RequiredArgsConstructor
@Slf4j
public class DataInitializer implements CommandLineRunner {

    private final RoleRepository roleRepository;
    private final UserRepository userRepository;
    private final StaffRepository staffRepository;
    private final PasswordEncoder passwordEncoder;

    @Override
    public void run(String... args) {
        log.info("Initializing database data...");
        
        // Create roles if they don't exist
        if (roleRepository.count() == 0) {
            Role adminRole = new Role();
            adminRole.setRoleName(RoleType.ADMIN);
            adminRole.setDescription("Administrator role with full access");
            adminRole.setIsActive(true);
            roleRepository.save(adminRole);
            log.info("Created ADMIN role");

            Role staffRole = new Role();
            staffRole.setRoleName(RoleType.STAFF);
            staffRole.setDescription("Staff role for blood bank operations");
            staffRole.setIsActive(true);
            roleRepository.save(staffRole);
            log.info("Created STAFF role");
        }

        // Create admin user if it doesn't exist
        if (!userRepository.findByEmail("admin@bloodbank.com").isPresent()) {
            Role adminRole = roleRepository.findByRoleName(RoleType.ADMIN)
                    .orElseThrow(() -> new RuntimeException("ADMIN role not found"));

            User adminUser = new User();
            adminUser.setUsername("admin");
            adminUser.setEmail("admin@bloodbank.com");
            adminUser.setPassword(passwordEncoder.encode("admin123"));
            adminUser.setRole(adminRole);
            adminUser.setAccountStatus(AccountStatus.ACTIVE);
            adminUser.setIsActive(true);
            userRepository.save(adminUser);
            log.info("Created admin user");

            // Create admin staff
            Staff adminStaff = new Staff();
            adminStaff.setEmployeeCode("ADM001");
            adminStaff.setFullName("Admin User");
            adminStaff.setPhone("9876543210");
            adminStaff.setGender(Gender.MALE);
            adminStaff.setDesignation("Administrator");
            adminStaff.setAddress("Admin Office");
            adminStaff.setJoiningDate(LocalDate.of(2024, 1, 1));
            adminStaff.setUser(adminUser);
            adminStaff.setIsActive(true);
            staffRepository.save(adminStaff);
            log.info("Created admin staff");
        } else {
            // Update existing admin user password
            User adminUser = userRepository.findByEmail("admin@bloodbank.com").get();
            adminUser.setPassword(passwordEncoder.encode("admin123"));
            adminUser.setAccountStatus(AccountStatus.ACTIVE);
            adminUser.setIsActive(true);
            userRepository.save(adminUser);
            log.info("Updated admin user password");
        }

        log.info("Database initialization completed");
    }
}
