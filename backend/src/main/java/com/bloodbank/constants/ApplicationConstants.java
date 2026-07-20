package com.bloodbank.constants;

public class ApplicationConstants {
    
    public static final String APPLICATION_NAME = "Blood Bank Shortage Prediction and Intelligent Donor Mobilization System";
    public static final String APPLICATION_VERSION = "1.0.0";
    
    public static final String API_V1_BASE_PATH = "/api/v1";
    
    public static final String JWT_HEADER = "Authorization";
    public static final String JWT_TOKEN_PREFIX = "Bearer ";
    
    public static final long JWT_EXPIRATION_TIME = 86400000;
    
    private ApplicationConstants() {
        throw new UnsupportedOperationException("Utility class cannot be instantiated");
    }
}
