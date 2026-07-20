package com.bloodbank.repository;

import com.bloodbank.entity.BloodInventory;
import com.bloodbank.enums.BloodGroup;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.util.Optional;

@Repository
public interface BloodInventoryRepository extends JpaRepository<BloodInventory, Long> {

    Optional<BloodInventory> findByBloodGroup(BloodGroup bloodGroup);

    boolean existsByBloodGroup(BloodGroup bloodGroup);
}
