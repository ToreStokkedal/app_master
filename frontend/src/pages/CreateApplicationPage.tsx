import { useState } from 'react';
import { Box, Typography, Alert } from '@mui/material';
import Layout from '../components/Layout';
import ApplicationForm from '../components/ApplicationForm';
import type { ApplicationFormData } from '../components/ApplicationForm';
import { api } from '../services/api';

interface CreateApplicationPageProps {
  onSuccess: () => void;
  onCancel: () => void;
}

/**
 * Page for creating a new application.
 */
export default function CreateApplicationPage({ onSuccess, onCancel }: CreateApplicationPageProps) {
  const [error, setError] = useState<string | null>(null);

  const handleSubmit = async (data: ApplicationFormData) => {
    try {
      setError(null);
      await api.post('/applications', data);
      onSuccess(); // Notify parent to refresh list
    } catch (err) {
      const errorMessage = err instanceof Error ? err.message : 'Failed to create application';
      setError(errorMessage);
      throw err; // Re-throw to let form handle submitting state
    }
  };

  return (
    <Layout>
      <Box>
        <Typography variant="h4" component="h1" gutterBottom>
          Create New Application
        </Typography>

        {error && (
          <Alert severity="error" sx={{ mb: 3 }}>
            {error}
          </Alert>
        )}

        <ApplicationForm
          onSubmit={handleSubmit}
          onCancel={onCancel}
          isEdit={false}
        />
      </Box>
    </Layout>
  );
}
