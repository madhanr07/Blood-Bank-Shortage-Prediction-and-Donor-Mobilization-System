package com.bloodbank.repository;

import com.bloodbank.entity.Staff;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface StaffRepository extends JpaRepository<Staff, Long> {

    Optional<Staff> findByEmployeeCode(String employeeCode);

    boolean existsByEmployeeCode(String employeeCode);

    Optional<Staff> findByUserId(Long userId);

    Optional<Staff> findByEmployeeCodeAndIsActiveTrue(String employeeCode);
}
