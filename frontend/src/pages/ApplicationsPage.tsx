import { useState, useEffect } from 'react';
import { Box, Typography, Button, Snackbar, Alert } from '@mui/material';
import AddIcon from '@mui/icons-material/Add';
import Layout from '../components/Layout';
import ApplicationList from '../components/ApplicationList';
import ApplicationDetail from '../components/ApplicationDetail';
import CreateApplicationPage from './CreateApplicationPage';
import EditApplicationPage from './EditApplicationPage';
import LoadingSpinner from '../components/LoadingSpinner';
import ErrorMessage from '../components/ErrorMessage';
import DeleteConfirmationModal from '../components/DeleteConfirmationModal';
import { useApplications } from '../hooks/useApplications';
import { api } from '../services/api';
import type { Application } from '../types/Application';
import { ApplicationStatus } from '../types/Application';

type ViewMode = 'list' | 'detail' | 'create' | 'edit';

export default function ApplicationsPage() {
  const {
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
    refetch
  } = useApplications();

  const [viewMode, setViewMode] = useState<ViewMode>('list');
  const [selectedApplicationId, setSelectedApplicationId] = useState<string | null>(null);
  const [selectedApplication, setSelectedApplication] = useState<Application | null>(null);
  const [detailLoading, setDetailLoading] = useState(false);
  const [detailError, setDetailError] = useState<string | null>(null);
  const [deleteModalOpen, setDeleteModalOpen] = useState(false);
  const [deleting, setDeleting] = useState(false);
  const [snackbarOpen, setSnackbarOpen] = useState(false);
  const [snackbarMessage, setSnackbarMessage] = useState('');
  const [snackbarSeverity, setSnackbarSeverity] = useState<'success' | 'error'>('success');

  const showSnackbar = (message: string, severity: 'success' | 'error' = 'success') => {
    setSnackbarMessage(message);
    setSnackbarSeverity(severity);
    setSnackbarOpen(true);
  };

  const handleCloseSnackbar = () => {
    setSnackbarOpen(false);
  };

  const handleCreateClick = () => {
    setViewMode('create');
  };

  const handleEditClick = () => {
    if (selectedApplicationId) {
      setViewMode('edit');
    }
  };

  const handleDeleteClick = () => {
    setDeleteModalOpen(true);
  };

  const handleDeleteConfirm = async () => {
    if (!selectedApplicationId) return;

    setDeleting(true);
    try {
      await api.delete(`/applications/${selectedApplicationId}`);
      setDeleteModalOpen(false);
      setViewMode('list');
      setSelectedApplicationId(null);
      setSelectedApplication(null);
      refetch();
      showSnackbar('Application deleted successfully', 'success');
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to delete application';
      showSnackbar(errorMessage, 'error');
    } finally {
      setDeleting(false);
    }
  };

  const handleDeleteCancel = () => {
    setDeleteModalOpen(false);
  };

  const handleCreateSuccess = () => {
    setViewMode('list');
    refetch();
    showSnackbar('Application created successfully', 'success');
  };

  const handleEditSuccess = () => {
    setViewMode('list');
    setSelectedApplicationId(null);
    setSelectedApplication(null);
    refetch();
    showSnackbar('Application updated successfully', 'success');
  };

  const handleCancel = () => {
    setViewMode('list');
    setSelectedApplicationId(null);
    setSelectedApplication(null);
  };

  useEffect(() => {
    const params = new URLSearchParams(window.location.search);
    const searchParam = params.get('search');
    const statusParam = params.get('status');
    const pageParam = params.get('page');
    const sizeParam = params.get('size');

    if (searchParam) handleSearch(searchParam);
    if (statusParam && Object.values(ApplicationStatus).includes(statusParam as ApplicationStatus)) {
      handleStatusFilter(statusParam as ApplicationStatus);
    }
    if (pageParam) handlePageChange(parseInt(pageParam, 10));
    if (sizeParam) handlePageSizeChange(parseInt(sizeParam, 10));
  }, []);

  const updateURL = (search?: string, status?: ApplicationStatus | '', currentPage?: number, currentSize?: number) => {
    const params = new URLSearchParams();
    
    if (search) params.set('search', search);
    if (status) params.set('status', status);
    if (currentPage !== undefined && currentPage > 0) params.set('page', currentPage.toString());
    if (currentSize !== undefined && currentSize !== 20) params.set('size', currentSize.toString());

    const queryString = params.toString();
    const newUrl = queryString ? `${window.location.pathname}?${queryString}` : window.location.pathname;
    window.history.replaceState({}, '', newUrl);
  };

  const handleSearchWithURL = (searchTerm: string) => {
    handleSearch(searchTerm);
    updateURL(searchTerm, statusFilter, page, size);
  };

  const handleStatusFilterWithURL = (status: ApplicationStatus | '') => {
    handleStatusFilter(status);
    updateURL(searchTerm, status, page, size);
  };

  const handlePageChangeWithURL = (newPage: number) => {
    handlePageChange(newPage);
    updateURL(searchTerm, statusFilter, newPage, size);
  };

  const handlePageSizeChangeWithURL = (newSize: number) => {
    handlePageSizeChange(newSize);
    updateURL(searchTerm, statusFilter, 0, newSize);
  };

  const handleApplicationClick = async (application: Application) => {
    setSelectedApplicationId(application.applicationId);
    setViewMode('detail');
    setDetailLoading(true);
    setDetailError(null);

    try {
      const fullApplication = await api.get<Application>(`/applications/${application.applicationId}`);
      setSelectedApplication(fullApplication);
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to fetch application details';
      setDetailError(errorMessage);
      setSelectedApplication(null);
    } finally {
      setDetailLoading(false);
    }
  };

  const handleBackToList = () => {
    setViewMode('list');
    setSelectedApplicationId(null);
    setSelectedApplication(null);
    setDetailError(null);
  };

  return (
    <Layout>
      <Box>
        {viewMode === 'list' && (
          <>
            <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', mb: 2 }}>
              <Typography variant="h4" component="h1">
                Application Inventory
              </Typography>
              <Button
                variant="contained"
                color="primary"
                startIcon={<AddIcon />}
                onClick={handleCreateClick}
              >
                Create Application
              </Button>
            </Box>

            {error && <ErrorMessage message={error} />}
            {loading && !applications.length && <LoadingSpinner message="Loading applications..." />}
            {!loading || applications.length > 0 ? (
              <ApplicationList
                applications={applications}
                totalElements={totalElements}
                page={page}
                size={size}
                onPageChange={handlePageChangeWithURL}
                onPageSizeChange={handlePageSizeChangeWithURL}
                onSearch={handleSearchWithURL}
                onStatusFilter={handleStatusFilterWithURL}
                onApplicationClick={handleApplicationClick}
              />
            ) : null}
          </>
        )}

        {viewMode === 'detail' && (
          <Box>
            {detailLoading && <LoadingSpinner message="Loading application details..." />}
            {detailError && <ErrorMessage message={detailError} />}
            {selectedApplication && (
              <ApplicationDetail
                application={selectedApplication}
                onBack={handleBackToList}
                onEdit={handleEditClick}
                onDelete={handleDeleteClick}
              />
            )}
          </Box>
        )}

        {viewMode === 'create' && (
          <CreateApplicationPage
            onSuccess={handleCreateSuccess}
            onCancel={handleCancel}
          />
        )}

        {viewMode === 'edit' && selectedApplicationId && (
          <EditApplicationPage
            applicationId={selectedApplicationId}
            onSuccess={handleEditSuccess}
            onCancel={handleCancel}
          />
        )}

        <DeleteConfirmationModal
          open={deleteModalOpen}
          onConfirm={handleDeleteConfirm}
          onCancel={handleDeleteCancel}
          applicationName={selectedApplication?.name || ''}
          isDeleting={deleting}
        />

        <Snackbar
          open={snackbarOpen}
          autoHideDuration={6000}
          onClose={handleCloseSnackbar}
          anchorOrigin={{ vertical: 'bottom', horizontal: 'center' }}
        >
          <Alert onClose={handleCloseSnackbar} severity={snackbarSeverity} sx={{ width: '100%' }}>
            {snackbarMessage}
          </Alert>
        </Snackbar>
      </Box>
    </Layout>
  );
}
