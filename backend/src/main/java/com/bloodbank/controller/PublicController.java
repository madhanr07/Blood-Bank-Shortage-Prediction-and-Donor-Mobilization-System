package com.bloodbank.controller;

import com.bloodbank.dto.common.ApiResponse;
import com.bloodbank.dto.request.CreateDonorRequest;
import com.bloodbank.dto.response.DonorResponse;
import com.bloodbank.service.DonorService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.HttpStatus;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/public")
@RequiredArgsConstructor
@Tag(name = "Public APIs", description = "Public APIs without authentication")
public class PublicController {

    private final DonorService donorService;

    @PostMapping("/register")
    @Operation(summary = "Public donor registration", description = "Public donor registration without authentication")
    public ResponseEntity<ApiResponse<DonorResponse>> registerDonor(@Valid @RequestBody CreateDonorRequest request) {
        DonorResponse response = donorService.registerDonor(request);
        return ResponseEntity.status(HttpStatus.CREATED)
                .body(ApiResponse.success("Donor registered successfully. Please wait for verification.", response));
    }
}
