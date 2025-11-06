import {
  Box,
  Paper,
  Table,
  TableBody,
  TableCell,
  TableContainer,
  TableHead,
  TablePagination,
  TableRow,
  TextField,
  FormControl,
  InputLabel,
  Select,
  MenuItem,
  Typography,
  Chip,
} from '@mui/material';
import type { Application } from '../types/Application';
import { ApplicationStatus } from '../types/Application';
import { useState } from 'react';
import { highlightText } from '../utils/highlightText';

interface ApplicationListProps {
  applications: Application[];
  totalElements: number;
  page: number;
  size: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onSearch: (searchTerm: string) => void;
  onStatusFilter: (status: ApplicationStatus | '') => void;
  onApplicationClick: (application: Application) => void;
}

/**
 * Application list component with table view, search, filtering, and pagination.
 */
export default function ApplicationList({
  applications,
  totalElements,
  page,
  size,
  onPageChange,
  onPageSizeChange,
  onSearch,
  onStatusFilter,
  onApplicationClick,
}: ApplicationListProps) {
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState<ApplicationStatus | ''>('');

  const handleSearchChange = (event: React.ChangeEvent<HTMLInputElement>) => {
    const value = event.target.value;
    setSearchTerm(value);
    onSearch(value);
  };

  const handleStatusChange = (event: any) => {
    const value = event.target.value as ApplicationStatus | '';
    setStatusFilter(value);
    onStatusFilter(value);
  };

  const handleChangePage = (_event: unknown, newPage: number) => {
    onPageChange(newPage);
  };

  const handleChangeRowsPerPage = (event: React.ChangeEvent<HTMLInputElement>) => {
    onPageSizeChange(parseInt(event.target.value, 10));
  };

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
    if (amount === undefined || amount === null) return '-';
    return `$${amount.toLocaleString('en-US', { minimumFractionDigits: 2, maximumFractionDigits: 2 })}`;
  };

  return (
    <Box component="section" aria-label="Application inventory list">
      {/* Search and Filter Controls - Responsive */}
      <Box 
        component="form" 
        role="search"
        sx={{ 
          display: 'flex', 
          flexDirection: { xs: 'column', sm: 'row' },
          gap: 2, 
          mb: 3 
        }}
        onSubmit={(e) => e.preventDefault()}
      >
        <TextField
          label="Search"
          placeholder="Search by name or vendor..."
          value={searchTerm}
          onChange={handleSearchChange}
          size="small"
          sx={{ flexGrow: 1 }}
          fullWidth
          inputProps={{
            'aria-label': 'Search applications by name or vendor',
          }}
        />
        <FormControl 
          size="small" 
          sx={{ 
            minWidth: { xs: '100%', sm: 200 }
          }}
        >
          <InputLabel id="status-filter-label">Status</InputLabel>
          <Select 
            labelId="status-filter-label"
            value={statusFilter} 
            onChange={handleStatusChange} 
            label="Status"
            inputProps={{
              'aria-label': 'Filter applications by status',
            }}
          >
            <MenuItem value="">All Statuses</MenuItem>
            <MenuItem value={ApplicationStatus.ACTIVE}>Active</MenuItem>
            <MenuItem value={ApplicationStatus.INACTIVE}>Inactive</MenuItem>
            <MenuItem value={ApplicationStatus.DEPRECATED}>Deprecated</MenuItem>
            <MenuItem value={ApplicationStatus.UNDER_REVIEW}>Under Review</MenuItem>
          </Select>
        </FormControl>
      </Box>

      {/* Application Table - Responsive */}
      <TableContainer component={Paper} sx={{ overflowX: 'auto' }}>
        <Table 
          sx={{ minWidth: { xs: 700, md: 750 } }}
          aria-label="Applications table"
        >
          <TableHead>
            <TableRow>
              <TableCell scope="col">Name</TableCell>
              <TableCell scope="col" sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Vendor</TableCell>
              <TableCell scope="col" sx={{ display: { xs: 'none', md: 'table-cell' } }}>Owner</TableCell>
              <TableCell scope="col" align="right" sx={{ display: { xs: 'none', sm: 'table-cell' } }}>Active Users</TableCell>
              <TableCell scope="col" align="right" sx={{ display: { xs: 'none', md: 'table-cell' } }}>Yearly Cost</TableCell>
              <TableCell scope="col">Status</TableCell>
            </TableRow>
          </TableHead>
          <TableBody>
            {applications.length === 0 ? (
              <TableRow>
                <TableCell colSpan={6} align="center">
                  <Typography variant="body2" color="text.secondary" sx={{ py: 4 }}>
                    No applications found
                  </Typography>
                </TableCell>
              </TableRow>
            ) : (
              applications.map((app) => (
                <TableRow
                  key={app.applicationId}
                  hover
                  onClick={() => onApplicationClick(app)}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' || e.key === ' ') {
                      e.preventDefault();
                      onApplicationClick(app);
                    }
                  }}
                  tabIndex={0}
                  role="button"
                  aria-label={`View details for ${app.name} by ${app.vendor}`}
                  sx={{ 
                    cursor: 'pointer',
                    '&:focus': {
                      outline: '2px solid',
                      outlineColor: 'primary.main',
                      outlineOffset: '-2px',
                    }
                  }}
                >
                  <TableCell component="th" scope="row">{highlightText(app.name, searchTerm)}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', sm: 'table-cell' } }}>{highlightText(app.vendor, searchTerm)}</TableCell>
                  <TableCell sx={{ display: { xs: 'none', md: 'table-cell' } }}>{app.owner}</TableCell>
                  <TableCell align="right" sx={{ display: { xs: 'none', sm: 'table-cell' } }}>
                    <span aria-label={`${app.numberOfActiveUsers} active users`}>{app.numberOfActiveUsers}</span>
                  </TableCell>
                  <TableCell align="right" sx={{ display: { xs: 'none', md: 'table-cell' } }}>
                    <span aria-label={`Yearly cost ${formatCurrency(app.yearlyCost)}`}>{formatCurrency(app.yearlyCost)}</span>
                  </TableCell>
                  <TableCell>
                    <Chip
                      label={app.status.replace('_', ' ')}
                      color={getStatusColor(app.status)}
                      size="small"
                      aria-label={`Status: ${app.status.replace('_', ' ')}`}
                    />
                  </TableCell>
                </TableRow>
              ))
            )}
          </TableBody>
        </Table>
      </TableContainer>

      {/* Pagination */}
      <TablePagination
        component="nav"
        count={totalElements}
        page={page}
        onPageChange={handleChangePage}
        rowsPerPage={size}
        onRowsPerPageChange={handleChangeRowsPerPage}
        rowsPerPageOptions={[10, 20, 50, 100]}
        aria-label="Application list pagination"
        labelRowsPerPage="Applications per page:"
      />
    </Box>
  );
}
