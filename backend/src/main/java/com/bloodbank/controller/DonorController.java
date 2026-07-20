package com.bloodbank.controller;

import com.bloodbank.dto.common.ApiResponse;
import com.bloodbank.dto.request.CreateDonorRequest;
import com.bloodbank.dto.request.UpdateDonorRequest;
import com.bloodbank.dto.response.DonorResponse;
import com.bloodbank.service.DonorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/donor")
@RequiredArgsConstructor
@Tag(name = "Donor Operations", description = "Donor self-service APIs")
@SecurityRequirement(name = "bearerAuth")
public class DonorController {

    private final DonorService donorService;

    @PostMapping("/register")
    @Operation(summary = "Self registration", description = "Donor self-registration")
    public ResponseEntity<ApiResponse<DonorResponse>> registerDonor(@Valid @RequestBody CreateDonorRequest request) {
        DonorResponse response = donorService.registerDonor(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Donor registered successfully. Please wait for verification.", response));
    }

    @GetMapping("/profile")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Get donor profile", description = "Retrieve current donor profile")
    public ResponseEntity<ApiResponse<DonorResponse>> getDonorProfile() {
        DonorResponse response = donorService.getDonorByEmail("current_user_email");
        return ResponseEntity.ok(ApiResponse.success("Profile retrieved successfully", response));
    }

    @PutMapping("/profile")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Update donor profile", description = "Update current donor profile")
    public ResponseEntity<ApiResponse<DonorResponse>> updateDonorProfile(@Valid @RequestBody UpdateDonorRequest request) {
        DonorResponse response = donorService.updateDonor(1L, request);
        return ResponseEntity.ok(ApiResponse.success("Profile updated successfully", response));
    }

    @PatchMapping("/availability")
    @PreAuthorize("hasRole('DONOR')")
    @Operation(summary = "Update availability", description = "Update donor availability status")
    public ResponseEntity<ApiResponse<DonorResponse>> updateAvailability(@Valid @RequestBody UpdateDonorRequest request) {
        DonorResponse response = donorService.updateDonor(1L, request);
        return ResponseEntity.ok(ApiResponse.success("Availability updated successfully", response));
    }
}
