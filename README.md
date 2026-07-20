# Blood Bank Shortage Prediction and Intelligent Donor Mobilization System

A modern, enterprise-grade web application for managing hospital blood bank operations with future AI integration for blood shortage prediction and intelligent donor mobilization.

## Project Overview

This system is designed for a single hospital blood bank to modernize operations while preparing for future Artificial Intelligence integration. The project is developed in phases, with Phase 1 focusing on building a robust application foundation.

### Future Capabilities (Planned for Later Phases)

- Machine Learning-based blood shortage prediction
- Intelligent donor recommendation system
- Staff and donor management
- Blood inventory tracking
- Hospital blood request processing
- Emergency donor notifications
- Comprehensive reporting and analytics

## Technology Stack

### Backend

- **Java 17** - Programming language
- **Spring Boot 3.2.0** - Application framework
- **Maven** - Dependency management
- **Spring Security** - Security framework
- **Spring Data JPA** - Data persistence
- **Hibernate** - ORM framework
- **MySQL 8** - Database
- **JWT (io.jsonwebtoken 0.12.3)** - Authentication tokens
- **Lombok** - Code generation
- **Bean Validation** - Input validation
- **Swagger / OpenAPI (springdoc-openapi 2.3.0)** - API documentation
- **SLF4J** - Logging framework

### Frontend

- **React 18** - UI library
- **Vite 5.0.8** - Build tool
- **JavaScript** - Programming language
- **React Router DOM 6.20.0** - Client-side routing
- **Axios 1.6.2** - HTTP client
- **Material UI (MUI) 5.15.0** - UI component library
- **React Hook Form 7.48.2** - Form management
- **Yup 1.4.0** - Form validation
- **React Toastify 9.1.3** - Toast notifications

## Project Structure

### Backend Architecture (Clean Architecture)

```
backend/
├── src/
│   ├── main/
│   │   ├── java/com/bloodbank/
│   │   │   ├── BloodBankApplication.java          # Main application class
│   │   │   ├── config/                             # Configuration classes
│   │   │   │   ├── JwtConfig.java                 # JWT configuration
│   │   │   │   ├── SecurityConfig.java            # Security configuration
│   │   │   │   └── SwaggerConfig.java             # Swagger configuration
│   │   │   ├── controller/                         # REST controllers
│   │   │   │   └── HealthController.java          # Health check endpoint
│   │   │   ├── dto/                                # Data Transfer Objects
│   │   │   │   ├── ErrorResponse.java
│   │   │   │   ├── ValidationErrorResponse.java
│   │   │   │   └── HealthResponse.java
│   │   │   ├── entity/                             # JPA entities (future)
│   │   │   ├── repository/                         # JPA repositories (future)
│   │   │   ├── service/                            # Business logic (future)
│   │   │   ├── security/                           # Security components
│   │   │   │   ├── JwtAuthenticationEntryPoint.java
│   │   │   │   └── JwtAuthenticationFilter.java
│   │   │   ├── exception/                          # Exception handling
│   │   │   │   ├── GlobalExceptionHandler.java
│   │   │   │   └── ResourceNotFoundException.java
│   │   │   ├── mapper/                             # Object mappers (future)
│   │   │   ├── util/                               # Utility classes
│   │   │   │   └── LoggerUtil.java
│   │   │   └── constants/                          # Application constants
│   │   │       └── ApplicationConstants.java
│   │   └── resources/
│   │       └── application.yml                     # Application configuration
│   └── test/                                        # Test classes (future)
└── pom.xml                                          # Maven dependencies
```

### Frontend Architecture

```
frontend/
├── src/
│   ├── assets/                                      # Static assets (future)
│   ├── components/                                  # Reusable components (future)
│   ├── layouts/                                     # Layout components (future)
│   ├── pages/                                       # Page components
│   │   ├── LandingPage.jsx                         # Landing page
│   │   ├── HospitalLoginPage.jsx                   # Hospital login UI
│   │   ├── DonorLoginPage.jsx                      # Donor login UI
│   │   ├── DonorRegistrationPage.jsx              # Donor registration UI
│   │   └── NotFoundPage.jsx                        # 404 page
│   ├── routes/                                      # Route configuration (future)
│   ├── services/                                    # API services (future)
│   ├── contexts/                                    # React contexts (future)
│   ├── hooks/                                       # Custom hooks (future)
│   ├── utils/                                       # Utility functions (future)
│   ├── theme/                                       # Material UI theme
│   │   └── index.js
│   ├── constants/                                   # Application constants (future)
│   ├── App.jsx                                      # Root component
│   └── main.jsx                                     # Application entry point
├── index.html                                       # HTML template
├── package.json                                     # Node dependencies
└── vite.config.js                                   # Vite configuration
```

## Phase 1 Setup Instructions

### Prerequisites

- **Java 17** or higher
- **Maven 3.6+**
- **Node.js 18+** and npm
- **MySQL 8** (optional for Phase 1, required for future phases)

### Backend Setup

1. **Navigate to backend directory:**
   ```bash
   cd backend
   ```

2. **Install dependencies:**
   ```bash
   mvn clean install
   ```

3. **Configure MySQL (optional for Phase 1):**
   - Create a MySQL database named `blood_bank_db`
   - Update credentials in `src/main/resources/application.yml` if needed

4. **Run the application:**
   ```bash
   mvn spring-boot:run
   ```

5. **Access Swagger UI:**
   - Open browser: `http://localhost:8080/swagger-ui.html`

6. **Test Health API:**
   - Endpoint: `GET http://localhost:8080/api/v1/health`
   - Expected response:
     ```json
     {
       "status": "UP",
       "application": "Blood Bank Shortage Prediction and Intelligent Donor Mobilization System",
       "version": "1.0.0"
     }
     ```

### Frontend Setup

1. **Navigate to frontend directory:**
   ```bash
   cd frontend
   ```

2. **Install dependencies:**
   ```bash
   npm install
   ```

3. **Run the development server:**
   ```bash
   npm run dev
   ```

4. **Access the application:**
   - Open browser: `http://localhost:3000`

5. **Build for production:**
   ```bash
   npm run build
   ```

## Phase 1 Features

### Backend

- ✅ Spring Boot 3.x project structure
- ✅ Maven configuration with all required dependencies
- ✅ MySQL database connection configuration
- ✅ Spring Security configuration with JWT infrastructure
- ✅ Swagger/OpenAPI documentation
- ✅ Bean Validation setup
- ✅ Global Exception Handler
- ✅ Logging configuration (SLF4J)
- ✅ Health Check API (`GET /api/v1/health`)
- ✅ Clean Architecture folder structure
- ✅ Security filter chain with JWT authentication filter
- ✅ Custom exception classes and DTOs

### Frontend

- ✅ React 18 + Vite project structure
- ✅ Material UI (MUI) integration with custom healthcare theme
- ✅ React Router DOM for client-side routing
- ✅ Axios for HTTP requests (configured but not connected)
- ✅ Theme Provider with custom color scheme (Dark Red primary)
- ✅ Landing Page with feature highlights
- ✅ Hospital Login Page (UI only)
- ✅ Donor Login Page (UI only)
- ✅ Donor Registration Page (UI only)
- ✅ 404 Not Found Page
- ✅ Responsive design (Desktop, Tablet, Mobile)
- ✅ Modern UI/UX with Material UI components

## UI/UX Design

### Theme

- **Primary Color:** Dark Red (#8B0000)
- **Secondary Color:** White (#FFFFFF)
- **Background:** Light Gray (#F5F5F5)
- **Typography:** Roboto font family
- **Design Style:** Modern, minimalistic, professional healthcare application

### Design Principles

- Desktop-first responsive design
- Professional spacing and soft shadows
- Rounded cards and buttons
- Clean layout with minimal animations
- Accessible and user-friendly interface

## Development Guidelines

### Backend

- Follow SOLID principles
- Use Constructor Injection (no Field Injection)
- Never expose Entity classes directly (use DTOs)
- Implement proper validation using Bean Validation
- Use ResponseEntity for API responses
- Follow DRY (Don't Repeat Yourself) and KISS (Keep It Simple, Stupid)
- No hardcoded values (use constants)
- No TODO comments or incomplete code
- No deprecated APIs

### Frontend

- Create reusable components
- Follow React best practices
- Use Material UI components consistently
- Implement proper error handling
- Maintain clean code structure
- No hardcoded values (use constants)

## Future Phases

Phase 1 focuses only on infrastructure setup. The following features will be implemented in future phases:

- Database tables and entities
- Authentication APIs (Login, Registration)
- Staff management module
- Admin dashboard
- Donor management module
- Blood inventory management
- Donation tracking
- Hospital blood request processing
- Reports and analytics
- Email notifications
- Emergency campaigns
- Machine Learning integration
- Blood shortage prediction
- Intelligent donor recommendation
- AI-powered dashboard

## Contributing

This is a phased development project. Each phase is independent and builds upon the previous phase. Only implement features specified in the current phase.

## License

This project is developed as part of a final year project for educational purposes.

## Contact

For questions or support, please contact the development team.

---

**Phase 1 Status:** ✅ Complete

**Current Version:** 1.0.0

**Last Updated:** July 2026
