package com.bloodbank.controller;

import com.bloodbank.dto.HealthResponse;
import io.swagger.v3.oas.annotations.Operation;
import io.swagger.v3.oas.annotations.tags.Tag;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.GetMapping;
import org.springframework.web.bind.annotation.RequestMapping;
import org.springframework.web.bind.annotation.RestController;

@RestController
@RequestMapping("/api/v1")
@Tag(name = "Health", description = "Health Check API")
public class HealthController {

    @GetMapping("/health")
    @Operation(summary = "Health Check", description = "Check if the application is running")
    public ResponseEntity<HealthResponse> health() {
        HealthResponse response = HealthResponse.builder()
                .status("UP")
                .application("Blood Bank Shortage Prediction and Intelligent Donor Mobilization System")
                .version("1.0.0")
                .build();
        
        return ResponseEntity.ok(response);
    }
}
