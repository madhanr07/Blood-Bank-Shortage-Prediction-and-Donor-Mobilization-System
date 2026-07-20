package com.bloodbank.service;

import com.bloodbank.dto.request.UpdateInventoryRequest;
import com.bloodbank.dto.response.InventoryResponse;

import java.util.List;

public interface InventoryService {

    InventoryResponse getInventoryByBloodGroup(String bloodGroup);

    List<InventoryResponse> getAllInventory();

    InventoryResponse updateInventory(Long id, UpdateInventoryRequest request);

    InventoryResponse createOrUpdateInventory(UpdateInventoryRequest request);

    void deleteInventory(Long id);
}
