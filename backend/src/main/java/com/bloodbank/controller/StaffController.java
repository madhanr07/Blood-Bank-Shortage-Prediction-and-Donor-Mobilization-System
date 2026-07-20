package com.bloodbank.controller;

import com.bloodbank.dto.common.ApiResponse;
import com.bloodbank.dto.request.CreateDonationRequest;
import com.bloodbank.dto.request.UpdateInventoryRequest;
import com.bloodbank.dto.request.VerifyDonorRequest;
import com.bloodbank.dto.response.DonationResponse;
import com.bloodbank.dto.response.DonorResponse;
import com.bloodbank.dto.response.InventoryResponse;
import com.bloodbank.service.DonationService;
import com.bloodbank.service.DonorService;
import com.bloodbank.service.InventoryService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.security.SecurityRequirement;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.security.access.prepost.PreAuthorize;
import org.springframework.web.bind.annotation.*;

import java.util.List;

@RestController
@RequestMapping("/api/v1/staff")
@RequiredArgsConstructor
@Tag(name = "Staff Operations", description = "Staff management APIs for Donor, Inventory, and Donation")
@SecurityRequirement(name = "bearerAuth")
public class StaffController {

    private final DonorService donorService;
    private final InventoryService inventoryService;
    private final DonationService donationService;

    @PostMapping("/donors")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Register donor", description = "Register a new donor (staff registration)")
    public ResponseEntity<ApiResponse<DonorResponse>> registerDonor(@Valid @RequestBody com.bloodbank.dto.request.CreateDonorRequest request) {
        DonorResponse response = donorService.registerDonor(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Donor registered successfully", response));
    }

    @GetMapping("/donors/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get donor by ID", description = "Retrieve donor details by ID")
    public ResponseEntity<ApiResponse<DonorResponse>> getDonorById(@PathVariable Long id) {
        DonorResponse response = donorService.getDonorById(id);
        return ResponseEntity.ok(ApiResponse.success("Donor retrieved successfully", response));
    }

    @GetMapping("/donors")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get all donors", description = "Retrieve all donors")
    public ResponseEntity<ApiResponse<List<DonorResponse>>> getAllDonors() {
        List<DonorResponse> response = donorService.getAllDonors();
        return ResponseEntity.ok(ApiResponse.success("Donor list retrieved successfully", response));
    }

    @GetMapping("/donors/blood-group/{bloodGroup}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get donors by blood group", description = "Retrieve donors by blood group")
    public ResponseEntity<ApiResponse<List<DonorResponse>>> getDonorsByBloodGroup(@PathVariable String bloodGroup) {
        List<DonorResponse> response = donorService.getDonorsByBloodGroup(bloodGroup);
        return ResponseEntity.ok(ApiResponse.success("Donors retrieved successfully", response));
    }

    @GetMapping("/donors/pending")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get pending donors", description = "Retrieve all pending verification donors")
    public ResponseEntity<ApiResponse<List<DonorResponse>>> getPendingDonors() {
        List<DonorResponse> response = donorService.getPendingDonors();
        return ResponseEntity.ok(ApiResponse.success("Pending donors retrieved successfully", response));
    }

    @PutMapping("/donors/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Update donor", description = "Update donor details")
    public ResponseEntity<ApiResponse<DonorResponse>> updateDonor(
            @PathVariable Long id,
            @Valid @RequestBody com.bloodbank.dto.request.UpdateDonorRequest request) {
        DonorResponse response = donorService.updateDonor(id, request);
        return ResponseEntity.ok(ApiResponse.success("Donor updated successfully", response));
    }

    @PatchMapping("/donors/{id}/verify")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Verify donor", description = "Approve or reject donor registration")
    public ResponseEntity<ApiResponse<DonorResponse>> verifyDonor(
            @PathVariable Long id,
            @Valid @RequestBody VerifyDonorRequest request) {
        DonorResponse response = donorService.verifyDonor(id, request);
        return ResponseEntity.ok(ApiResponse.success("Donor verification updated successfully", response));
    }

    @DeleteMapping("/donors/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Delete donor", description = "Soft delete donor")
    public ResponseEntity<ApiResponse<Void>> deleteDonor(@PathVariable Long id) {
        donorService.deleteDonor(id);
        return ResponseEntity.ok(ApiResponse.success("Donor deleted successfully", null));
    }

    @GetMapping("/inventory")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get all inventory", description = "Retrieve all blood inventory")
    public ResponseEntity<ApiResponse<List<InventoryResponse>>> getAllInventory() {
        List<InventoryResponse> response = inventoryService.getAllInventory();
        return ResponseEntity.ok(ApiResponse.success("Inventory retrieved successfully", response));
    }

    @GetMapping("/inventory/{bloodGroup}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get inventory by blood group", description = "Retrieve inventory by blood group")
    public ResponseEntity<ApiResponse<InventoryResponse>> getInventoryByBloodGroup(@PathVariable String bloodGroup) {
        InventoryResponse response = inventoryService.getInventoryByBloodGroup(bloodGroup);
        return ResponseEntity.ok(ApiResponse.success("Inventory retrieved successfully", response));
    }

    @PostMapping("/inventory")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Create or update inventory", description = "Create or update blood inventory")
    public ResponseEntity<ApiResponse<InventoryResponse>> createOrUpdateInventory(@Valid @RequestBody UpdateInventoryRequest request) {
        InventoryResponse response = inventoryService.createOrUpdateInventory(request);
        return ResponseEntity.ok(ApiResponse.success("Inventory created/updated successfully", response));
    }

    @PutMapping("/inventory/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Update inventory", description = "Update blood inventory")
    public ResponseEntity<ApiResponse<InventoryResponse>> updateInventory(
            @PathVariable Long id,
            @Valid @RequestBody UpdateInventoryRequest request) {
        InventoryResponse response = inventoryService.updateInventory(id, request);
        return ResponseEntity.ok(ApiResponse.success("Inventory updated successfully", response));
    }

    @DeleteMapping("/inventory/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Delete inventory", description = "Delete blood inventory")
    public ResponseEntity<ApiResponse<Void>> deleteInventory(@PathVariable Long id) {
        inventoryService.deleteInventory(id);
        return ResponseEntity.ok(ApiResponse.success("Inventory deleted successfully", null));
    }

    @PostMapping("/donations")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Record donation", description = "Record a new blood donation")
    public ResponseEntity<ApiResponse<DonationResponse>> recordDonation(@Valid @RequestBody CreateDonationRequest request) {
        DonationResponse response = donationService.recordDonation(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Donation recorded successfully", response));
    }

    @GetMapping("/donations/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get donation by ID", description = "Retrieve donation details by ID")
    public ResponseEntity<ApiResponse<DonationResponse>> getDonationById(@PathVariable Long id) {
        DonationResponse response = donationService.getDonationById(id);
        return ResponseEntity.ok(ApiResponse.success("Donation retrieved successfully", response));
    }

    @GetMapping("/donations")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get all donations", description = "Retrieve all donations")
    public ResponseEntity<ApiResponse<List<DonationResponse>>> getAllDonations() {
        List<DonationResponse> response = donationService.getAllDonations();
        return ResponseEntity.ok(ApiResponse.success("Donations retrieved successfully", response));
    }

    @GetMapping("/donations/donor/{donorId}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Get donations by donor", description = "Retrieve donations by donor ID")
    public ResponseEntity<ApiResponse<List<DonationResponse>>> getDonationsByDonorId(@PathVariable Long donorId) {
        List<DonationResponse> response = donationService.getDonationsByDonorId(donorId);
        return ResponseEntity.ok(ApiResponse.success("Donations retrieved successfully", response));
    }

    @DeleteMapping("/donations/{id}")
    @PreAuthorize("hasAnyRole('ADMIN', 'STAFF')")
    @Operation(summary = "Delete donation", description = "Delete donation record")
    public ResponseEntity<ApiResponse<Void>> deleteDonation(@PathVariable Long id) {
        donationService.deleteDonation(id);
        return ResponseEntity.ok(ApiResponse.success("Donation deleted successfully", null));
    }
}
