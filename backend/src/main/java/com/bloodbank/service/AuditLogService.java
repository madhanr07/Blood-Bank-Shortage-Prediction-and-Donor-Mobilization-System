package com.bloodbank.service;

public interface AuditLogService {

    void logAudit(Long userId, String module, String action, String description, String ipAddress);
}
