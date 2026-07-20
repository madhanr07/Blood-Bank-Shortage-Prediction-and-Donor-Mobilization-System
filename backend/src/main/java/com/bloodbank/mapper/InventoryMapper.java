package com.bloodbank.mapper;

import com.bloodbank.dto.request.UpdateInventoryRequest;
import com.bloodbank.dto.response.InventoryResponse;
import com.bloodbank.entity.BloodInventory;
import org.springframework.stereotype.Component;

import java.time.LocalDateTime;

@Component
public class InventoryMapper {

    public BloodInventory toEntity(UpdateInventoryRequest request) {
        BloodInventory inventory = new BloodInventory();
        inventory.setBloodGroup(request.getBloodGroup());
        inventory.setAvailableUnits(request.getAvailableUnits());
        inventory.setReservedUnits(request.getReservedUnits());
        inventory.setExpiredUnits(request.getExpiredUnits());
        inventory.setMinimumThreshold(request.getMinimumThreshold());
        inventory.setLastUpdated(LocalDateTime.now());
        return inventory;
    }

    public void updateEntityFromRequest(BloodInventory inventory, UpdateInventoryRequest request) {
        if (request.getAvailableUnits() != null) {
            inventory.setAvailableUnits(request.getAvailableUnits());
        }
        if (request.getReservedUnits() != null) {
            inventory.setReservedUnits(request.getReservedUnits());
        }
        if (request.getExpiredUnits() != null) {
            inventory.setExpiredUnits(request.getExpiredUnits());
        }
        if (request.getMinimumThreshold() != null) {
            inventory.setMinimumThreshold(request.getMinimumThreshold());
        }
        inventory.setLastUpdated(LocalDateTime.now());
    }

    public InventoryResponse toResponse(BloodInventory inventory) {
        InventoryResponse response = new InventoryResponse();
        response.setId(inventory.getId());
        response.setBloodGroup(inventory.getBloodGroup());
        response.setAvailableUnits(inventory.getAvailableUnits());
        response.setReservedUnits(inventory.getReservedUnits());
        response.setExpiredUnits(inventory.getExpiredUnits());
        response.setMinimumThreshold(inventory.getMinimumThreshold());
        response.setLastUpdated(inventory.getLastUpdated());
        response.setCreatedAt(inventory.getCreatedAt());
        response.setUpdatedAt(inventory.getUpdatedAt());
        return response;
    }
}
