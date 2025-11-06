import {
  Box,
  Paper,
  Typography,
  Chip,
  Divider,
  Button,
  Stack,
} from '@mui/material';
import { ArrowBack } from '@mui/icons-material';
import type { Application } from '../types/Application';
import { ApplicationStatus } from '../types/Application';
import { formatTimestamp } from '../utils/dateFormatter';

interface ApplicationDetailProps {
  application: Application;
  onBack: () => void;
  onEdit?: () => void;
  onDelete?: () => void;
}

/**
 * Application detail view component displaying all application attributes.
 */
export default function ApplicationDetail({ application, onBack, onEdit, onDelete }: ApplicationDetailProps) {
  const getStatusColor = (status: ApplicationStatus) => {
    switch (status) {
      case ApplicationStatus.ACTIVE:
        return 'success';
      case ApplicationStatus.INACTIVE:
        return 'default';
      case ApplicationStatus.DEPRECATED:
        return 'warning';
      case ApplicationStatus.UNDER_REVIEW:
        return 'info';
      case ApplicationStatus.DELETED:
        return 'error';
      default:
        return 'default';
    }
  };

  const formatCurrency = (amount?: number) => {
    if (amount === undefined || amount === null) return 'Not specified';
    return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <Box>
      <Box sx={{ display: 'flex', gap: 2, mb: 2 }}>
        <Button startIcon={<ArrowBack />} onClick={onBack}>
          Back to List
        </Button>
        {onEdit && (
          <Button variant="contained" color="primary" onClick={onEdit}>
            Edit
          </Button>
        )}
        {onDelete && (
          <Button variant="contained" color="error" onClick={onDelete}>
            Delete
          </Button>
        )}
      </Box>

      <Paper sx={{ p: 3 }}>
        {/* Header */}
        <Box sx={{ mb: 3 }}>
          <Box sx={{ display: 'flex', justifyContent: 'space-between', alignItems: 'start', mb: 1 }}>
            <Typography variant="h4" component="h1">
              {application.name}
            </Typography>
            <Chip
              label={application.status.replace('_', ' ')}
              color={getStatusColor(application.status)}
            />
          </Box>
          <Typography variant="subtitle1" color="text.secondary">
            {application.vendor}
          </Typography>
        </Box>

        <Divider sx={{ my: 3 }} />

        {/* Details */}
        <Stack spacing={3}>
          <Box>
            <Typography variant="subtitle2" color="text.secondary">
              Description
            </Typography>
            <Typography variant="body1">
              {application.description || 'No description available'}
            </Typography>
          </Box>

          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Owner
              </Typography>
              <Typography variant="body1">{application.owner}</Typography>
            </Box>

            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Vendor
              </Typography>
              <Typography variant="body1">{application.vendor}</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Active Users
              </Typography>
              <Typography variant="body1">{application.numberOfActiveUsers}</Typography>
            </Box>

            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Allowed Users
              </Typography>
              <Typography variant="body1">
                {application.numberOfAllowedUsers !== undefined && application.numberOfAllowedUsers !== null
                  ? application.numberOfAllowedUsers
                  : 'Unlimited'}
              </Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Yearly Cost
              </Typography>
              <Typography variant="body1">{formatCurrency(application.yearlyCost)}</Typography>
            </Box>

            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Status
              </Typography>
              <Typography variant="body1">{application.status.replace('_', ' ')}</Typography>
            </Box>
          </Box>

          <Box sx={{ display: 'flex', gap: 3, flexWrap: 'wrap' }}>
            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Created At
              </Typography>
              <Typography variant="body1">{formatTimestamp(application.createdAt)}</Typography>
            </Box>

            <Box sx={{ flex: '1 1 200px' }}>
              <Typography variant="subtitle2" color="text.secondary">
                Last Updated
              </Typography>
              <Typography variant="body1">{formatTimestamp(application.updatedAt)}</Typography>
            </Box>
          </Box>

          {application.deletedAt && (
            <Box>
              <Typography variant="subtitle2" color="error">
                Deleted At
              </Typography>
              <Typography variant="body1" color="error">
                {formatTimestamp(application.deletedAt)}
              </Typography>
            </Box>
          )}
        </Stack>
      </Paper>
    </Box>
  );
}
