package com.appmaster.repository;

import com.appmaster.model.Application;
import com.appmaster.model.ApplicationStatus;
import org.springframework.data.domain.Page;
import org.springframework.data.domain.Pageable;
import org.springframework.data.jpa.repository.JpaRepository;
import org.springframework.data.jpa.repository.Query;
import org.springframework.data.repository.query.Param;
import org.springframework.stereotype.Repository;

import java.util.List;

/**
 * Repository interface for Application entity operations.
 * Extends JpaRepository to provide standard CRUD operations.
 */
@Repository
public interface ApplicationRepository extends JpaRepository<Application, String> {

    /**
     * Search applications by name or vendor with pagination.
     * Excludes deleted applications by default.
     *
     * @param searchTerm Search term to match against name or vendor
     * @param pageable   Pagination information
     * @return Page of applications matching the search criteria
     */
    @Query("SELECT a FROM Application a WHERE " +
           "(LOWER(a.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(a.vendor) LIKE LOWER(CONCAT('%', :searchTerm, '%'))) AND " +
           "a.status != com.appmaster.model.ApplicationStatus.DELETED")
    Page<Application> searchByNameOrVendor(@Param("searchTerm") String searchTerm, Pageable pageable);

    /**
     * Find applications by status with pagination.
     *
     * @param status   Application status to filter by
     * @param pageable Pagination information
     * @return Page of applications with the specified status
     */
    Page<Application> findByStatus(ApplicationStatus status, Pageable pageable);

    /**
     * Find applications excluding deleted ones with pagination.
     *
     * @param pageable Pagination information
     * @return Page of non-deleted applications
     */
    @Query("SELECT a FROM Application a WHERE a.status != com.appmaster.model.ApplicationStatus.DELETED")
    Page<Application> findAllExcludingDeleted(Pageable pageable);

    /**
     * Search applications by name or vendor and filter by status.
     *
     * @param searchTerm Search term to match against name or vendor
     * @param status     Application status to filter by
     * @param pageable   Pagination information
     * @return Page of applications matching both search and status criteria
     */
    @Query("SELECT a FROM Application a WHERE " +
           "(LOWER(a.name) LIKE LOWER(CONCAT('%', :searchTerm, '%')) OR " +
           "LOWER(a.vendor) LIKE LOWER(CONCAT('%', :searchTerm, '%'))) AND " +
           "a.status = :status")
    Page<Application> searchByNameOrVendorAndStatus(
            @Param("searchTerm") String searchTerm,
            @Param("status") ApplicationStatus status,
            Pageable pageable
    );

    /**
     * Find all applications by multiple statuses with pagination.
     *
     * @param statuses List of statuses to include
     * @param pageable Pagination information
     * @return Page of applications matching any of the specified statuses
     */
    Page<Application> findByStatusIn(List<ApplicationStatus> statuses, Pageable pageable);
}
