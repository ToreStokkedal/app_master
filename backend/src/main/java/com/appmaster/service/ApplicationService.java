package com.appmaster.service;

import com.appmaster.model.Application;
import com.appmaster.model.ApplicationStatus;
import com.appmaster.repository.ApplicationRepository;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.stereotype.Service;
import org.springframework.transaction.annotation.Transactional;

import java.util.NoSuchElementException;
import java.util.Optional;

/**
 * Service layer for Application business logic.
 */
@Service
@Transactional
public class ApplicationService {

    private final ApplicationRepository applicationRepository;

    public ApplicationService(ApplicationRepository applicationRepository) {
        this.applicationRepository = applicationRepository;
    }

    /**
     * Search applications by name or vendor.
     * Automatically excludes deleted applications.
     *
     * @param searchTerm Search term (can be null or empty for all applications)
     * @param status     Optional status filter
     * @param pageable   Pagination information
     * @return Page of applications
     */
    @Transactional(readOnly = true)
    public Page<Application> searchApplications(String searchTerm, ApplicationStatus status, Pageable pageable) {
        // If search term is empty or null, return all non-deleted applications
        if (searchTerm == null || searchTerm.trim().isEmpty()) {
            if (status != null) {
                return applicationRepository.findByStatus(status, pageable);
            }
            return applicationRepository.findAllExcludingDeleted(pageable);
        }

        // Search with term
        if (status != null) {
            return applicationRepository.searchByNameOrVendorAndStatus(searchTerm.trim(), status, pageable);
        }
        return applicationRepository.searchByNameOrVendor(searchTerm.trim(), pageable);
    }

    /**
     * Get application by ID.
     *
     * @param applicationId Application ID
     * @return Application entity
     * @throws NoSuchElementException if application not found
     */
    @Transactional(readOnly = true)
    public Application getApplicationById(String applicationId) {
        return applicationRepository.findById(applicationId)
                .orElseThrow(() -> new NoSuchElementException("Application not found with ID: " + applicationId));
    }

    /**
     * Get all applications with pagination (excluding deleted).
     *
     * @param pageable Pagination information
     * @return Page of applications
     */
    @Transactional(readOnly = true)
    public Page<Application> getAllApplications(Pageable pageable) {
        return applicationRepository.findAllExcludingDeleted(pageable);
    }

    /**
     * Create a new application.
     *
     * @param application Application to create
     * @return Created application
     */
    public Application createApplication(Application application) {
        // Set default status if not provided
        if (application.getStatus() == null) {
            application.setStatus(ApplicationStatus.ACTIVE);
        }
        return applicationRepository.save(application);
    }

    /**
     * Update an existing application.
     *
     * @param applicationId Application ID
     * @param application   Updated application data
     * @return Updated application
     * @throws NoSuchElementException if application not found
     */
    public Application updateApplication(String applicationId, Application application) {
        Application existing = getApplicationById(applicationId);
        
        // Update fields (non-null values only)
        if (application.getName() != null) {
            existing.setName(application.getName());
        }
        if (application.getDescription() != null) {
            existing.setDescription(application.getDescription());
        }
        if (application.getVendor() != null) {
            existing.setVendor(application.getVendor());
        }
        if (application.getOwner() != null) {
            existing.setOwner(application.getOwner());
        }
        if (application.getNumberOfActiveUsers() != null) {
            existing.setNumberOfActiveUsers(application.getNumberOfActiveUsers());
        }
        if (application.getNumberOfAllowedUsers() != null) {
            existing.setNumberOfAllowedUsers(application.getNumberOfAllowedUsers());
        }
        if (application.getYearlyCost() != null) {
            existing.setYearlyCost(application.getYearlyCost());
        }
        if (application.getStatus() != null) {
            existing.setStatus(application.getStatus());
        }

        return applicationRepository.save(existing);
    }

    /**
     * Soft delete an application by setting status to DELETED and deletedAt timestamp.
     *
     * @param applicationId Application ID
     * @throws NoSuchElementException if application not found
     */
    public void softDeleteApplication(String applicationId) {
        Application application = getApplicationById(applicationId);
        application.setStatus(ApplicationStatus.DELETED);
        application.setDeletedAt(java.time.LocalDateTime.now());
        applicationRepository.save(application);
    }
}
