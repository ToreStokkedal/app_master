package com.appmaster.controller;

import com.appmaster.dto.ApplicationCreateRequest;
import com.appmaster.dto.ApplicationDTO;
import com.appmaster.dto.ApplicationUpdateRequest;
import com.appmaster.mapper.ApplicationMapper;
import com.appmaster.model.Application;
import com.appmaster.model.ApplicationStatus;
import com.appmaster.service.ApplicationService;
import jakarta.validation.Valid;
import jakarta.validation.constraints.Max;
import jakarta.validation.constraints.Min;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.PageRequest;
import org.springframework.data.domain.Pageable;
import org.springframework.data.domain.Sort;
import org.springframework.http.ResponseEntity;
import org.springframework.web.bind.annotation.*;
import org.springframework.web.servlet.support.ServletUriComponentsBuilder;

import java.net.URI;
import java.util.HashMap;
import java.util.Map;

/**
 * REST controller for Application endpoints.
 */
@RestController
@RequestMapping("/api/v1/applications")
@CrossOrigin(origins = {"http://localhost:5173", "http://localhost:3000"})
public class ApplicationController {

    private final ApplicationService applicationService;
    private final ApplicationMapper applicationMapper;

    public ApplicationController(ApplicationService applicationService, ApplicationMapper applicationMapper) {
        this.applicationService = applicationService;
        this.applicationMapper = applicationMapper;
    }

    /**
     * GET /api/v1/applications - Search and list applications with pagination.
     *
     * @param q       Search query (searches name and vendor)
     * @param status  Filter by status
     * @param page    Page number (0-indexed)
     * @param size    Page size (1-100)
     * @param sort    Sort field and direction (e.g., "name,asc" or "createdAt,desc")
     * @return Paginated list of applications
     */
    @GetMapping
    public ResponseEntity<Map<String, Object>> searchApplications(
            @RequestParam(required = false) String q,
            @RequestParam(required = false) ApplicationStatus status,
            @RequestParam(defaultValue = "0") @Min(0) Integer page,
            @RequestParam(defaultValue = "20") @Min(1) @Max(100) Integer size,
            @RequestParam(defaultValue = "name,asc") String sort) {

        // Parse sort parameter
        String[] sortParams = sort.split(",");
        String sortField = sortParams[0];
        Sort.Direction sortDirection = sortParams.length > 1 && "desc".equalsIgnoreCase(sortParams[1])
                ? Sort.Direction.DESC
                : Sort.Direction.ASC;

        Pageable pageable = PageRequest.of(page, size, Sort.by(sortDirection, sortField));

        // Search applications
        Page<Application> applicationPage = applicationService.searchApplications(q, status, pageable);

        // Convert to DTOs
        Page<ApplicationDTO> dtoPage = applicationPage.map(applicationMapper::toDTO);

        // Build response
        Map<String, Object> response = new HashMap<>();
        response.put("content", dtoPage.getContent());
        response.put("totalElements", dtoPage.getTotalElements());
        response.put("totalPages", dtoPage.getTotalPages());
        response.put("number", dtoPage.getNumber());
        response.put("size", dtoPage.getSize());
        response.put("first", dtoPage.isFirst());
        response.put("last", dtoPage.isLast());

        return ResponseEntity.ok(response);
    }

    /**
     * GET /api/v1/applications/{id} - Get application by ID.
     *
     * @param id Application ID
     * @return Application details
     */
    @GetMapping("/{id}")
    public ResponseEntity<ApplicationDTO> getApplicationById(@PathVariable String id) {
        Application application = applicationService.getApplicationById(id);
        return ResponseEntity.ok(applicationMapper.toDTO(application));
    }

    /**
     * POST /api/v1/applications - Create a new application.
     *
     * @param request Application creation request
     * @return Created application with 201 status
     */
    @PostMapping
    public ResponseEntity<ApplicationDTO> createApplication(@Valid @RequestBody ApplicationCreateRequest request) {
        Application application = applicationMapper.toEntity(request);
        Application created = applicationService.createApplication(application);
        ApplicationDTO dto = applicationMapper.toDTO(created);
        
        // Return 201 Created with Location header
        URI location = ServletUriComponentsBuilder
                .fromCurrentRequest()
                .path("/{id}")
                .buildAndExpand(created.getApplicationId())
                .toUri();
        return ResponseEntity.created(location).body(dto);
    }

    /**
     * PUT /api/v1/applications/{id} - Update an existing application.
     *
     * @param id      Application ID
     * @param request Application update request
     * @return Updated application
     */
    @PutMapping("/{id}")
    public ResponseEntity<ApplicationDTO> updateApplication(
            @PathVariable String id,
            @Valid @RequestBody ApplicationUpdateRequest request) {
        
        Application application = applicationMapper.toEntity(request);
        Application updated = applicationService.updateApplication(id, application);
        return ResponseEntity.ok(applicationMapper.toDTO(updated));
    }

    /**
     * DELETE /api/v1/applications/{id} - Soft delete an application.
     * Sets status to DELETED and deletedAt timestamp.
     *
     * @param id Application ID
     * @return 204 No Content on success
     */
    @DeleteMapping("/{id}")
    public ResponseEntity<Void> deleteApplication(@PathVariable String id) {
        applicationService.softDeleteApplication(id);
        return ResponseEntity.noContent().build();
    }
}
