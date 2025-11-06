package com.appmaster.mapper;

import com.appmaster.dto.ApplicationCreateRequest;
import com.appmaster.dto.ApplicationDTO;
import com.appmaster.dto.ApplicationUpdateRequest;
import com.appmaster.model.Application;
import org.springframework.stereotype.Component;

/**
 * Mapper utility for converting between Application entity and DTOs.
 */
@Component
public class ApplicationMapper {

    /**
     * Convert Application entity to ApplicationDTO.
     *
     * @param application Application entity
     * @return ApplicationDTO
     */
    public ApplicationDTO toDTO(Application application) {
        if (application == null) {
            return null;
        }

        return new ApplicationDTO(
                application.getApplicationId(),
                application.getName(),
                application.getDescription(),
                application.getVendor(),
                application.getOwner(),
                application.getNumberOfActiveUsers(),
                application.getNumberOfAllowedUsers(),
                application.getYearlyCost(),
                application.getStatus(),
                application.getCreatedAt(),
                application.getUpdatedAt(),
                application.getDeletedAt()
        );
    }

    /**
     * Convert ApplicationCreateRequest to Application entity.
     *
     * @param request ApplicationCreateRequest
     * @return Application entity
     */
    public Application toEntity(ApplicationCreateRequest request) {
        if (request == null) {
            return null;
        }

        Application application = new Application();
        application.setName(request.getName());
        application.setDescription(request.getDescription());
        application.setVendor(request.getVendor());
        application.setOwner(request.getOwner());
        application.setNumberOfActiveUsers(request.getNumberOfActiveUsers() != null ? 
                request.getNumberOfActiveUsers() : 0);
        application.setNumberOfAllowedUsers(request.getNumberOfAllowedUsers());
        application.setYearlyCost(request.getYearlyCost());

        return application;
    }

    /**
     * Convert ApplicationUpdateRequest to Application entity.
     * Used for partial updates.
     *
     * @param request ApplicationUpdateRequest
     * @return Application entity with only non-null fields set
     */
    public Application toEntity(ApplicationUpdateRequest request) {
        if (request == null) {
            return null;
        }

        Application application = new Application();
        application.setName(request.getName());
        application.setDescription(request.getDescription());
        application.setVendor(request.getVendor());
        application.setOwner(request.getOwner());
        application.setNumberOfActiveUsers(request.getNumberOfActiveUsers());
        application.setNumberOfAllowedUsers(request.getNumberOfAllowedUsers());
        application.setYearlyCost(request.getYearlyCost());
        application.setStatus(request.getStatus());

        return application;
    }

    /**
     * Update existing Application entity with values from ApplicationUpdateRequest.
     * Only updates non-null fields.
     *
     * @param application Existing Application entity
     * @param request     ApplicationUpdateRequest
     */
    public void updateEntityFromRequest(Application application, ApplicationUpdateRequest request) {
        if (application == null || request == null) {
            return;
        }

        if (request.getName() != null) {
            application.setName(request.getName());
        }
        if (request.getDescription() != null) {
            application.setDescription(request.getDescription());
        }
        if (request.getVendor() != null) {
            application.setVendor(request.getVendor());
        }
        if (request.getOwner() != null) {
            application.setOwner(request.getOwner());
        }
        if (request.getNumberOfActiveUsers() != null) {
            application.setNumberOfActiveUsers(request.getNumberOfActiveUsers());
        }
        if (request.getNumberOfAllowedUsers() != null) {
            application.setNumberOfAllowedUsers(request.getNumberOfAllowedUsers());
        }
        if (request.getYearlyCost() != null) {
            application.setYearlyCost(request.getYearlyCost());
        }
        if (request.getStatus() != null) {
            application.setStatus(request.getStatus());
        }
    }
}
