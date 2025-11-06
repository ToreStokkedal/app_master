import { useState, useEffect } from 'react';
import {
  Box,
  TextField,
  Button,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Paper,
  Typography,
  InputAdornment,
  Stack,
} from '@mui/material';
import type { Application } from '../types/Application';
import { ApplicationStatus } from '../types/Application';
import { sanitizeInput, sanitizeCurrency, sanitizeInteger } from '../utils/sanitize';

interface ApplicationFormProps {
  application?: Application;
  onSubmit: (data: ApplicationFormData) => Promise<void>;
  onCancel: () => void;
  isEdit?: boolean;
}

export interface ApplicationFormData {
  name: string;
  description?: string;
  vendor: string;
  owner: string;
  numberOfActiveUsers: number;
  numberOfAllowedUsers?: number;
  yearlyCost?: number;
  status?: ApplicationStatus;
}

/**
 * Form component for creating and editing applications.
 * Includes validation and error handling.
 */
export default function ApplicationForm({
  application,
  onSubmit,
  onCancel,
  isEdit = false,
}: ApplicationFormProps) {
  const [formData, setFormData] = useState<ApplicationFormData>({
    name: '',
    description: '',
    vendor: '',
    owner: '',
    numberOfActiveUsers: 0,
    numberOfAllowedUsers: undefined,
    yearlyCost: undefined,
    status: ApplicationStatus.ACTIVE,
  });

  const [errors, setErrors] = useState<Record<string, string>>({});
  const [submitting, setSubmitting] = useState(false);

  // Initialize form with application data if editing
  useEffect(() => {
    if (application) {
      setFormData({
        name: application.name,
        description: application.description || '',
        vendor: application.vendor,
        owner: application.owner,
        numberOfActiveUsers: application.numberOfActiveUsers,
        numberOfAllowedUsers: application.numberOfAllowedUsers,
        yearlyCost: application.yearlyCost,
        status: application.status,
      });
    }
  }, [application]);

  const validateForm = (): boolean => {
    const newErrors: Record<string, string> = {};

    // Required fields
    if (!formData.name.trim()) {
      newErrors.name = 'Name is required';
    } else if (formData.name.length > 255) {
      newErrors.name = 'Name must not exceed 255 characters';
    }

    if (!formData.vendor.trim()) {
      newErrors.vendor = 'Vendor is required';
    } else if (formData.vendor.length > 255) {
      newErrors.vendor = 'Vendor must not exceed 255 characters';
    }

    if (!formData.owner.trim()) {
      newErrors.owner = 'Owner is required';
    } else if (formData.owner.length > 255) {
      newErrors.owner = 'Owner must not exceed 255 characters';
    }

    // Non-negative integers
    if (formData.numberOfActiveUsers < 0) {
      newErrors.numberOfActiveUsers = 'Number of active users must be non-negative';
    }

    if (formData.numberOfAllowedUsers !== undefined && formData.numberOfAllowedUsers < 0) {
      newErrors.numberOfAllowedUsers = 'Number of allowed users must be non-negative';
    }

    // Currency validation (2 decimal places, non-negative)
    if (formData.yearlyCost !== undefined) {
      if (formData.yearlyCost < 0) {
        newErrors.yearlyCost = 'Yearly cost must be non-negative';
      } else if (!/^\d+(\.\d{1,2})?$/.test(formData.yearlyCost.toString())) {
        newErrors.yearlyCost = 'Yearly cost must have at most 2 decimal places';
      }
    }

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!validateForm()) {
      return;
    }

    setSubmitting(true);
    try {
      await onSubmit(formData);
    } catch (error) {
      // Error handling is done by parent component
      console.error('Form submission error:', error);
    } finally {
      setSubmitting(false);
    }
  };

  const handleChange = (field: keyof ApplicationFormData) => (
    event: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement> | any
  ) => {
    let value = event.target.value;
    
    // Sanitize text inputs
    if (typeof value === 'string' && (field === 'name' || field === 'vendor' || field === 'owner' || field === 'description')) {
      value = sanitizeInput(value);
    }
    
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    // Clear error for this field when user starts typing
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  const handleNumberChange = (field: keyof ApplicationFormData) => (
    event: React.ChangeEvent<HTMLInputElement>
  ) => {
    let value: number | undefined = event.target.value === '' ? undefined : Number(event.target.value);
    
    // Sanitize numeric inputs
    if (value !== undefined) {
      if (field === 'yearlyCost') {
        value = sanitizeCurrency(value);
      } else if (field === 'numberOfActiveUsers' || field === 'numberOfAllowedUsers') {
        value = sanitizeInteger(value);
      }
    }
    
    setFormData((prev) => ({ ...prev, [field]: value }));
    
    if (errors[field]) {
      setErrors((prev) => {
        const newErrors = { ...prev };
        delete newErrors[field];
        return newErrors;
      });
    }
  };

  return (
    <Paper elevation={2} sx={{ p: 3 }} component="section" aria-labelledby="form-title">
      <Typography variant="h5" component="h2" id="form-title" gutterBottom>
        {isEdit ? 'Edit Application' : 'Create New Application'}
      </Typography>

      <Box 
        component="form" 
        onSubmit={handleSubmit} 
        noValidate
        aria-label={isEdit ? 'Edit application form' : 'Create application form'}
      >
        <Stack spacing={3}>
          {/* Name */}
          <TextField
            required
            fullWidth
            label="Name"
            value={formData.name}
            onChange={handleChange('name')}
            error={!!errors.name}
            helperText={errors.name}
            disabled={submitting}
            inputProps={{
              'aria-required': 'true',
              'aria-invalid': !!errors.name,
              'aria-describedby': errors.name ? 'name-error' : undefined,
            }}
          />

          {/* Description */}
          <TextField
            fullWidth
            multiline
            rows={4}
            label="Description"
            value={formData.description}
            onChange={handleChange('description')}
            error={!!errors.description}
            helperText={errors.description}
            disabled={submitting}
            inputProps={{
              'aria-label': 'Application description',
            }}
          />

          {/* Vendor and Owner - Responsive */}
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2 
          }}>
            <TextField
              required
              fullWidth
              label="Vendor"
              value={formData.vendor}
              onChange={handleChange('vendor')}
              error={!!errors.vendor}
              helperText={errors.vendor}
              disabled={submitting}
            />
            <TextField
              required
              fullWidth
              label="Owner"
              value={formData.owner}
              onChange={handleChange('owner')}
              error={!!errors.owner}
              helperText={errors.owner}
              disabled={submitting}
            />
          </Box>

          {/* User Counts - Responsive */}
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2 
          }}>
            <TextField
              required
              fullWidth
              type="number"
              label="Number of Active Users"
              value={formData.numberOfActiveUsers}
              onChange={handleNumberChange('numberOfActiveUsers')}
              error={!!errors.numberOfActiveUsers}
              helperText={errors.numberOfActiveUsers}
              disabled={submitting}
              inputProps={{ min: 0, step: 1 }}
            />
            <TextField
              fullWidth
              type="number"
              label="Number of Allowed Users"
              value={formData.numberOfAllowedUsers || ''}
              onChange={handleNumberChange('numberOfAllowedUsers')}
              error={!!errors.numberOfAllowedUsers}
              helperText={errors.numberOfAllowedUsers}
              disabled={submitting}
              inputProps={{ min: 0, step: 1 }}
            />
          </Box>

          {/* Yearly Cost and Status - Responsive */}
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column', sm: 'row' },
            gap: 2 
          }}>
            <TextField
              fullWidth
              type="number"
              label="Yearly Cost"
              value={formData.yearlyCost || ''}
              onChange={handleNumberChange('yearlyCost')}
              error={!!errors.yearlyCost}
              helperText={errors.yearlyCost}
              disabled={submitting}
              InputProps={{
                startAdornment: <InputAdornment position="start">$</InputAdornment>,
              }}
              inputProps={{ min: 0, step: 0.01 }}
            />
            
            {/* Status (only show in edit mode) */}
            {isEdit && (
              <FormControl fullWidth>
                <InputLabel>Status</InputLabel>
                <Select
                  value={formData.status}
                  onChange={handleChange('status')}
                  label="Status"
                  disabled={submitting}
                >
                  <MenuItem value={ApplicationStatus.ACTIVE}>Active</MenuItem>
                  <MenuItem value={ApplicationStatus.INACTIVE}>Inactive</MenuItem>
                  <MenuItem value={ApplicationStatus.DEPRECATED}>Deprecated</MenuItem>
                  <MenuItem value={ApplicationStatus.UNDER_REVIEW}>Under Review</MenuItem>
                </Select>
              </FormControl>
            )}
          </Box>

          {/* Buttons - Responsive */}
          <Box sx={{ 
            display: 'flex', 
            flexDirection: { xs: 'column-reverse', sm: 'row' },
            gap: 2, 
            justifyContent: 'flex-end' 
          }}>
            <Button
              variant="outlined"
              onClick={onCancel}
              disabled={submitting}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              Cancel
            </Button>
            <Button
              type="submit"
              variant="contained"
              disabled={submitting}
              sx={{ width: { xs: '100%', sm: 'auto' } }}
            >
              {submitting ? 'Saving...' : isEdit ? 'Update' : 'Create'}
            </Button>
          </Box>
        </Stack>
      </Box>
    </Paper>
  );
}
