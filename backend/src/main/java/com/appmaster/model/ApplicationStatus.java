package com.appmaster.model;

/**
 * Enum representing the lifecycle status of an application.
 */
public enum ApplicationStatus {
    /**
     * Application is currently in use.
     */
    ACTIVE("Active"),

    /**
     * Application temporarily not in use but may return.
     */
    INACTIVE("Inactive"),

    /**
     * Application marked for retirement.
     */
    DEPRECATED("Deprecated"),

    /**
     * Application being evaluated.
     */
    UNDER_REVIEW("Under Review"),

    /**
     * Soft-deleted application (excluded from default queries).
     */
    DELETED("Deleted");

    private final String displayName;

    ApplicationStatus(String displayName) {
        this.displayName = displayName;
    }

    public String getDisplayName() {
        return displayName;
    }
}
