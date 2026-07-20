package com.bloodbank.repository;

import com.bloodbank.entity.Donor;
import com.bloodbank.enums.AvailabilityStatus;
import com.bloodbank.enums.BloodGroup;
import com.bloodbank.enums.VerificationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.List;
import java.util.Optional;

@Repository
public interface DonorRepository extends JpaRepository<Donor, Long> {

    Optional<Donor> findByDonorCode(String donorCode);

    Optional<Donor> findByEmail(String email);

    boolean existsByDonorCode(String donorCode);

    boolean existsByEmail(String email);

    List<Donor> findByBloodGroupAndIsActiveTrue(BloodGroup bloodGroup);

    List<Donor> findByAvailabilityStatusAndIsActiveTrue(AvailabilityStatus availabilityStatus);

    List<Donor> findByVerificationStatusAndIsActiveTrue(VerificationStatus verificationStatus);

    Optional<Donor> findByEmailAndIsActiveTrue(String email);

    Optional<Donor> findByDonorCodeAndIsActiveTrue(String donorCode);
}
