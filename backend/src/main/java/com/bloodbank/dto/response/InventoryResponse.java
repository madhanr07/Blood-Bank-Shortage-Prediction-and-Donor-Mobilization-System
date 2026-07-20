package com.bloodbank.dto.response;

import com.bloodbank.enums.BloodGroup;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

import java.time.LocalDateTime;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class InventoryResponse {
    private Long id;
    private BloodGroup bloodGroup;
    private Integer availableUnits;
    private Integer reservedUnits;
    private Integer expiredUnits;
    private Integer minimumThreshold;
    private LocalDateTime lastUpdated;
    private LocalDateTime createdAt;
    private LocalDateTime updatedAt;
}
