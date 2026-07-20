package com.bloodbank.repository;

import com.bloodbank.entity.AuditLog;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.stereotype.Repository;

import java.time.LocalDateTime;
import java.util.List;

@Repository
public interface AuditLogRepository extends JpaRepository<AuditLog, Long> {

    List<AuditLog> findByUserId(Long userId);

    List<AuditLog> findByModule(String module);

    List<AuditLog> findByActionTimeBetween(LocalDateTime startDate, LocalDateTime endDate);

    List<AuditLog> findByActionTimeAfter(LocalDateTime dateTime);
}
