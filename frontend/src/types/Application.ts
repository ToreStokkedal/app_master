/**
 * TypeScript interfaces matching backend DTOs for Application entities.
 */

export enum ApplicationStatus {
  ACTIVE = 'ACTIVE',
  INACTIVE = 'INACTIVE',
  DEPRECATED = 'DEPRECATED',
  UNDER_REVIEW = 'UNDER_REVIEW',
  DELETED = 'DELETED',
}

export interface Application {
  applicationId: string;
  name: string;
  description?: string;
  vendor: string;
  owner: string;
  numberOfActiveUsers: number;
  numberOfAllowedUsers?: number;
  yearlyCost?: number;
  status: ApplicationStatus;
  createdAt: string;
  updatedAt: string;
  deletedAt?: string;
}

export interface ApplicationCreateRequest {
  name: string;
  description?: string;
  vendor: string;
  owner: string;
  numberOfActiveUsers?: number;
  numberOfAllowedUsers?: number;
  yearlyCost?: number;
}

export interface ApplicationUpdateRequest {
  name?: string;
  description?: string;
  vendor?: string;
  owner?: string;
  numberOfActiveUsers?: number;
  numberOfAllowedUsers?: number;
  yearlyCost?: number;
  status?: ApplicationStatus;
}

export interface ApplicationPage {
  content: Application[];
  totalElements: number;
  totalPages: number;
  number: number;
  size: number;
  first: boolean;
  last: boolean;
}

export interface ErrorResponse {
  timestamp: string;
  status: number;
  error: string;
  message: string;
  path: string;
  fieldErrors?: Record<string, string>;
}
