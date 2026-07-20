package com.bloodbank.repository;

import com.bloodbank.entity.Donation;
import com.bloodbank.enums.BloodGroup;
import com.bloodbank.enums.DonationStatus;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDate;
import java.util.List;

@Repository
public interface DonationRepository extends JpaRepository<Donation, Long> {

    List<Donation> findByDonorId(Long donorId);

    List<Donation> findByStaffId(Long staffId);

    List<Donation> findByBloodGroup(BloodGroup bloodGroup);

    List<Donation> findByDonationDateBetween(LocalDate startDate, LocalDate endDate);

    List<Donation> findByStatus(DonationStatus status);
}
