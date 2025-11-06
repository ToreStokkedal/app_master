import { Component } from 'react';
import type { ErrorInfo, ReactNode } from 'react';
import { Box, Typography, Button, Alert } from '@mui/material';

interface Props {
  children: ReactNode;
  fallback?: ReactNode;
}

interface State {
  hasError: boolean;
  error: Error | null;
  errorInfo: ErrorInfo | null;
}

/**
 * Error Boundary component to catch React component errors.
 * Wraps children and displays a fallback UI when an error occurs.
 * 
 * Usage:
 * <ErrorBoundary>
 *   <YourComponent />
 * </ErrorBoundary>
 */
export default class ErrorBoundary extends Component<Props, State> {
  constructor(props: Props) {
    super(props);
    this.state = {
      hasError: false,
      error: null,
      errorInfo: null,
    };
  }

  static getDerivedStateFromError(error: Error): Partial<State> {
    // Update state so the next render will show the fallback UI
    return { hasError: true, error };
  }

  componentDidCatch(error: Error, errorInfo: ErrorInfo) {
    // Log error details for debugging
    console.error('ErrorBoundary caught an error:', error, errorInfo);
    
    // Update state with error details
    this.setState({
      error,
      errorInfo,
    });
  }

  handleReset = () => {
    // Reset error state to try rendering again
    this.setState({
      hasError: false,
      error: null,
      errorInfo: null,
    });
  };

  handleReload = () => {
    // Reload the page to reset the application
    window.location.reload();
  };

  render() {
    const { hasError, error, errorInfo } = this.state;
    const { children, fallback } = this.props;

    if (hasError) {
      // Custom fallback UI provided
      if (fallback) {
        return fallback;
      }

      // Default fallback UI
      return (
        <Box
          sx={{
            display: 'flex',
            flexDirection: 'column',
            alignItems: 'center',
            justifyContent: 'center',
            minHeight: '100vh',
            p: 3,
            backgroundColor: '#f5f5f5',
          }}
        >
          <Alert severity="error" sx={{ mb: 3, maxWidth: 600 }}>
            <Typography variant="h5" component="h1" gutterBottom>
              Oops! Something went wrong
            </Typography>
            <Typography variant="body1" paragraph>
              The application encountered an unexpected error. This has been logged for investigation.
            </Typography>
            {error && (
              <Typography variant="body2" sx={{ fontFamily: 'monospace', mt: 2 }}>
                <strong>Error:</strong> {error.toString()}
              </Typography>
            )}
          </Alert>

          <Box sx={{ display: 'flex', gap: 2 }}>
            <Button variant="contained" color="primary" onClick={this.handleReset}>
              Try Again
            </Button>
            <Button variant="outlined" color="secondary" onClick={this.handleReload}>
              Reload Page
            </Button>
          </Box>

          {/* Show detailed error in development mode */}
          {import.meta.env.DEV && errorInfo && (
            <Box
              sx={{
                mt: 4,
                p: 2,
                backgroundColor: '#fff',
                border: '1px solid #ccc',
                borderRadius: 1,
                maxWidth: 800,
                width: '100%',
                overflow: 'auto',
              }}
            >
              <Typography variant="h6" gutterBottom>
                Component Stack Trace
              </Typography>
              <Typography
                variant="body2"
                component="pre"
                sx={{
                  fontFamily: 'monospace',
                  fontSize: '0.875rem',
                  whiteSpace: 'pre-wrap',
                  wordBreak: 'break-word',
                }}
              >
                {errorInfo.componentStack}
              </Typography>
            </Box>
          )}
        </Box>
      );
    }

    return children;
  }
}
