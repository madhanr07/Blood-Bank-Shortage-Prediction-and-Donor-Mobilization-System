package com.bloodbank.controller;

import com.bloodbank.dto.common.ApiResponse;
import com.bloodbank.dto.request.LoginRequest;
import com.bloodbank.dto.response.LoginResponse;
import com.bloodbank.service.AuthenticationService;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import jakarta.validation.Valid;
import lombok.RequiredArgsConstructor;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;

@RestController
@RequestMapping("/api/v1/auth")
@RequiredArgsConstructor
@Tag(name = "Authentication", description = "Authentication APIs for Admin, Staff, and Donor")
public class AuthenticationController {

    private final AuthenticationService authenticationService;

    @PostMapping("/login")
    @Operation(summary = "Admin/Staff login", description = "Login for Admin and Staff users")
    public ResponseEntity<ApiResponse<LoginResponse>> login(@Valid @RequestBody LoginRequest request) {
        LoginResponse response = authenticationService.login(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }

    @PostMapping("/donor/login")
    @Operation(summary = "Donor login", description = "Login for Donor users")
    public ResponseEntity<ApiResponse<LoginResponse>> donorLogin(@Valid @RequestBody LoginRequest request) {
        LoginResponse response = authenticationService.donorLogin(request);
        return ResponseEntity.ok(ApiResponse.success("Login successful", response));
    }
}
