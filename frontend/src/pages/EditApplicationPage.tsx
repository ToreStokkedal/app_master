import { useState, useEffect } from 'react';
import { Box, Typography, Alert } from '@mui/material';
import Layout from '../components/Layout';
import ApplicationForm from '../components/ApplicationForm';
import type { ApplicationFormData } from '../components/ApplicationForm';
import LoadingSpinner from '../components/LoadingSpinner';
import type { Application } from '../types/Application';
import { api } from '../services/api';

interface EditApplicationPageProps {
  applicationId: string;
  onSuccess: () => void;
  onCancel: () => void;
}

/**
 * Page for editing an existing application.
 */
export default function EditApplicationPage({ applicationId, onSuccess, onCancel }: EditApplicationPageProps) {
  const [application, setApplication] = useState<Application | null>(null);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [submitError, setSubmitError] = useState<string | null>(null);

  // Load application data
  useEffect(() => {
    const fetchApplication = async () => {
      try {
        setLoading(true);
        setError(null);
        const data = await api.get<Application>(`/applications/${applicationId}`);
        setApplication(data);
      } catch (err) {
        const errorMessage = err instanceof Error ? err.message : 'Failed to load application';
        setError(errorMessage);
      } finally {
        setLoading(false);
      }
    };

    fetchApplication();
  }, [applicationId]);

  const handleSubmit = async (data: ApplicationFormData) => {
    try {
      setSubmitError(null);
      await api.put(`/applications/${applicationId}`, data);
      onSuccess(); // Notify parent to refresh
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to update application';
      setSubmitError(errorMessage);
      throw err; // Re-throw to let form handle submitting state
    }
  };

  if (loading) {
    return (
      <Layout>
        <LoadingSpinner message="Loading application..." />
      </Layout>
    );
  }

  if (error || !application) {
    return (
      <Layout>
        <Alert severity="error">{error || 'Application not found'}</Alert>
      </Layout>
    );
  }

  return (
    <Layout>
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          Edit Application
        </Typography>

        {submitError && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {submitError}
          </Alert>
        )}

        <ApplicationForm
          application={application}
          onSubmit={handleSubmit}
          onCancel={onCancel}
          isEdit={true}
        />
      </Box>
    </Layout>
  );
}
