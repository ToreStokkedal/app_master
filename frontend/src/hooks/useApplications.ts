import { useState, useEffect, useCallback } from 'react';
import { api } from '../services/api';
import type { Application, ApplicationPage, ApplicationStatus } from '../types/Application';

interface UseApplicationsResult {
  applications: Application[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
  searchTerm: string;
  statusFilter: ApplicationStatus | '';
  loading: boolean;
  error: string | null;
  handlePageChange: (newPage: number) => void;
  handlePageSizeChange: (newSize: number) => void;
  handleSearch: (term: string) => void;
  handleStatusFilter: (status: ApplicationStatus | '') => void;
  refetch: () => void;
}

/**
 * Custom hook for managing application list state and data fetching.
 */
export function useApplications(): UseApplicationsResult {
  const [applications, setApplications] = useState<Application[]>([]);
  const [totalElements, setTotalElements] = useState(0);
  const [totalPages, setTotalPages] = useState(0);
  const [page, setPage] = useState(0);
  const [size, setSize] = useState(20);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | ''>('');
  const [loading, setLoading] = useState(false);
  const [error, setError] = useState<string | null>(null);

  const fetchApplications = useCallback(async () => {
    setLoading(true);
    setError(null);

    try {
      const params = new URLSearchParams();
      params.append('page', page.toString());
      params.append('size', size.toString());
      params.append('sort', 'name,asc');

      if (searchTerm) {
        params.append('q', searchTerm);
      }

      if (statusFilter) {
        params.append('status', statusFilter);
      }

      const response = await api.get<ApplicationPage>(`/applications?${params.toString()}`);
      
      setApplications(response.content);
      setTotalElements(response.totalElements);
      setTotalPages(response.totalPages);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch applications';
      setError(errorMessage);
      setApplications([]);
      setTotalElements(0);
      setTotalPages(0);
    } finally {
      setLoading(false);
    }
  }, [page, size, searchTerm, statusFilter]);

  useEffect(() => {
    fetchApplications();
  }, [fetchApplications]);

  const handlePageChange = useCallback((newPage: number) => {
    setPage(newPage);
  }, []);

  const handlePageSizeChange = useCallback((newSize: number) => {
    setSize(newSize);
    setPage(0); // Reset to first page when changing page size
  }, []);

  const handleSearch = useCallback((term: string) => {
    setSearchTerm(term);
    setPage(0); // Reset to first page when searching
  }, []);

  const handleStatusFilter = useCallback((status: ApplicationStatus | '') => {
    setStatusFilter(status);
    setPage(0); // Reset to first page when filtering
  }, []);

  const refetch = useCallback(() => {
    fetchApplications();
  }, [fetchApplications]);

  return {
    applications,
    totalElements,
    totalPages,
    page,
    size,
    searchTerm,
    statusFilter,
    loading,
    error,
    handlePageChange,
    handlePageSizeChange,
    handleSearch,
    handleStatusFilter,
    refetch,
  };
}
