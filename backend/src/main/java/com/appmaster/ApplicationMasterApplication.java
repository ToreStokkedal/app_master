package com.appmaster;

import org.springframework.boot.SpringApplication;
import org.springframework.boot.autoconfigure.SpringBootApplication;

/**
 * Main application class for Application Master backend service.
 * 
 * This Spring Boot application manages the inventory of applications
 * used within a company, providing CRUD operations and search functionality.
 */
@SpringBootApplication
public class ApplicationMasterApplication {

    public static void main(String[] args) {
        SpringApplication.run(ApplicationMasterApplication.class, args);
    }
}
