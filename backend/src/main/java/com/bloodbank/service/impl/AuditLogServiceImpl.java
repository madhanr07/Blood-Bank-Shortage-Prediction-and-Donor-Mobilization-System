package com.bloodbank.service.impl;

import com.bloodbank.entity.AuditLog;
import com.bloodbank.entity.User;
import com.bloodbank.repository.AuditLogRepository;
import com.bloodbank.repository.UserRepository;
import com.bloodbank.service.AuditLogService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;

@Service
@RequiredArgsConstructor
public class AuditLogServiceImpl implements AuditLogService {

    private final AuditLogRepository auditLogRepository;
    private final UserRepository userRepository;

    @Override
    public void logAudit(Long userId, String module, String action, String description, String ipAddress) {
        AuditLog auditLog = new AuditLog();
        
        if (userId != null) {
            User user = userRepository.findById(userId).orElse(null);
            auditLog.setUser(user);
        }
        
        auditLog.setModule(module);
        auditLog.setAction(action);
        auditLog.setDescription(description);
        auditLog.setIpAddress(ipAddress);
        
        auditLogRepository.save(auditLog);
    }
}
