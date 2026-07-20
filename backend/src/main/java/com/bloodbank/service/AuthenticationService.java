package com.bloodbank.service;

import com.bloodbank.dto.request.LoginRequest;
import com.bloodbank.dto.response.LoginResponse;

public interface AuthenticationService {

    LoginResponse login(LoginRequest request);

    LoginResponse donorLogin(LoginRequest request);
}
