package com.bloodbank.service.impl;

import com.bloodbank.dto.request.UpdateInventoryRequest;
import com.bloodbank.dto.response.InventoryResponse;
import com.bloodbank.entity.BloodInventory;
import com.bloodbank.enums.BloodGroup;
import com.bloodbank.exception.ResourceNotFoundException;
import com.bloodbank.mapper.InventoryMapper;
import com.bloodbank.repository.BloodInventoryRepository;
import com.bloodbank.service.AuditLogService;
import com.bloodbank.service.InventoryService;
import lombok.RequiredArgsConstructor;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.List;
import java.util.stream.Collectors;

@Service
@RequiredArgsConstructor
public class InventoryServiceImpl implements InventoryService {

    private final BloodInventoryRepository inventoryRepository;
    private final InventoryMapper inventoryMapper;
    private final AuditLogService auditLogService;

    @Override
    public InventoryResponse getInventoryByBloodGroup(String bloodGroup) {
        BloodGroup bg = BloodGroup.valueOf(bloodGroup.toUpperCase());
        BloodInventory inventory = inventoryRepository.findByBloodGroup(bg)
                .orElseThrow(() -> new ResourceNotFoundException("Inventory not found for blood group: " + bloodGroup));
        return inventoryMapper.toResponse(inventory);
    }

    @Override
    public List<InventoryResponse> getAllInventory() {
        return inventoryRepository.findAll().stream()
                .map(inventoryMapper::toResponse)
                .collect(Collectors.toList());
    }

    @Override
    @Transactional
    public InventoryResponse updateInventory(Long id, UpdateInventoryRequest request) {
        BloodInventory inventory = inventoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inventory not found with id: " + id));

        inventoryMapper.updateEntityFromRequest(inventory, request);
        inventory = inventoryRepository.save(inventory);

        auditLogService.logAudit(null, "Inventory", "UPDATE", 
                "Inventory updated for blood group: " + inventory.getBloodGroup(), "SYSTEM");

        return inventoryMapper.toResponse(inventory);
    }

    @Override
    @Transactional
    public InventoryResponse createOrUpdateInventory(UpdateInventoryRequest request) {
        BloodInventory inventory = inventoryRepository.findByBloodGroup(request.getBloodGroup())
                .orElse(new BloodInventory());

        if (inventory.getId() == null) {
            inventory = inventoryMapper.toEntity(request);
        } else {
            inventoryMapper.updateEntityFromRequest(inventory, request);
        }

        inventory = inventoryRepository.save(inventory);

        auditLogService.logAudit(null, "Inventory", "CREATE_OR_UPDATE", 
                "Inventory created/updated for blood group: " + inventory.getBloodGroup(), "SYSTEM");

        return inventoryMapper.toResponse(inventory);
    }

    @Override
    @Transactional
    public void deleteInventory(Long id) {
        BloodInventory inventory = inventoryRepository.findById(id)
                .orElseThrow(() -> new ResourceNotFoundException("Inventory not found with id: " + id));

        inventoryRepository.delete(inventory);

        auditLogService.logAudit(null, "Inventory", "DELETE", 
                "Inventory deleted for blood group: " + inventory.getBloodGroup(), "SYSTEM");
    }
}
