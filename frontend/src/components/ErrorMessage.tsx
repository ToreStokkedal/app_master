import { Alert, AlertTitle, Box } from '@mui/material';

interface ErrorMessageProps {
  title?: string;
  message: string;
  severity?: 'error' | 'warning' | 'info';
}

/**
 * Error message component for displaying errors to users.
 */
export default function ErrorMessage({
  title = 'Error',
  message,
  severity = 'error',
}: ErrorMessageProps) {
  return (
    <Box sx={{ my: 2 }}>
      <Alert severity={severity}>
        <AlertTitle>{title}</AlertTitle>
        {message}
      </Alert>
    </Box>
  );
}
