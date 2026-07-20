package com.bloodbank.dto.request;

import com.bloodbank.enums.BloodGroup;
import jakarta.validation.constraints.*;
import lombok.AllArgsConstructor;
import lombok.Builder;
import lombok.Data;
import lombok.NoArgsConstructor;

@Data
@Builder
@NoArgsConstructor
@AllArgsConstructor
public class UpdateInventoryRequest {

    @NotNull(message = "Blood group is required")
    private BloodGroup bloodGroup;

    @NotNull(message = "Available units is required")
    @Min(value = 0, message = "Available units must be non-negative")
    private Integer availableUnits;

    @NotNull(message = "Reserved units is required")
    @Min(value = 0, message = "Reserved units must be non-negative")
    private Integer reservedUnits;

    @NotNull(message = "Expired units is required")
    @Min(value = 0, message = "Expired units must be non-negative")
    private Integer expiredUnits;

    @NotNull(message = "Minimum threshold is required")
    @Min(value = 0, message = "Minimum threshold must be non-negative")
    private Integer minimumThreshold;
}
