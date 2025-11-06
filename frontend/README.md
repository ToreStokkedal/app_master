# Application Inventory - Frontend

React + TypeScript web application for managing an application inventory system.

## Overview

This frontend application provides an intuitive interface for searching, viewing, creating, updating, and deleting application records. Built with React 18+ and TypeScript, it uses Material-UI for components and Vite for fast development.

## Technology Stack

- **React**: 18.3.1
- **TypeScript**: 5.9.3
- **Build Tool**: Vite 7.1.7
- **UI Framework**: Material-UI (MUI) 7.3.4
- **HTTP Client**: Axios 1.7.9
- **Routing**: React Router 7.1.1
- **State Management**: React Hooks (built-in)
- **Date Formatting**: date-fns 4.1.0
- **Testing**: Vitest + React Testing Library

## Architecture

### Component Structure

```
src/
├── components/              # Reusable UI components
│   ├── ApplicationList.tsx      # Table with search, filter, pagination
│   ├── ApplicationDetail.tsx    # Single application view with actions
│   ├── ApplicationForm.tsx      # Shared create/edit form
│   ├── DeleteConfirmationModal.tsx  # Delete confirmation dialog
│   ├── ErrorMessage.tsx         # Error display component
│   ├── Layout.tsx               # Page layout wrapper
│   └── LoadingSpinner.tsx       # Loading indicator
├── pages/                   # Page-level components
│   ├── ApplicationsPage.tsx     # Main list/search page
│   ├── CreateApplicationPage.tsx    # Create form page
│   └── EditApplicationPage.tsx      # Edit form page
├── services/                # API integration
│   └── api.ts                   # Axios client with interceptors
├── hooks/                   # Custom React hooks
│   └── useApplications.ts       # Application data fetching logic
├── types/                   # TypeScript type definitions
│   └── Application.ts           # Application interface and enums
├── utils/                   # Utility functions
│   └── dateFormatter.ts         # UTC to local timezone conversion
├── App.tsx                  # Root component with routing
├── main.tsx                 # Application entry point
└── index.css                # Global styles
```

### State Management Pattern

This application uses React hooks for state management:
- **Local State**: `useState` for component-specific state
- **Data Fetching**: Custom `useApplications` hook encapsulates API calls
- **Effects**: `useEffect` for data loading and URL synchronization

### Data Flow

```
User Action → Component → Custom Hook → API Service → Backend
                ↑                                          ↓
                └─────────── State Update ←────────────────┘
```

## Prerequisites

- **Node.js**: 18+ (20+ recommended) - [Download](https://nodejs.org/)
- **npm**: 9+ (comes with Node.js)
- **Backend API**: Running at `http://localhost:8080` (see `/backend/README.md`)

## Quick Start

### 1. Install Dependencies

```bash
cd frontend
npm install
```

### 2. Configure Environment

Create `.env.local` file:

```env
VITE_API_BASE_URL=http://localhost:8080/api/v1
```

### 3. Start Development Server

```bash
npm run dev
```

The application will be available at `http://localhost:5173`

### 4. Build for Production

```bash
npm run build

# Preview production build
npm run preview
```

Build output will be in `dist/` directory.

## Available Scripts

### Development

```bash
# Start development server with hot reload
npm run dev

# Start dev server on specific port
npm run dev -- --port 3000

# Start dev server and open browser
npm run dev -- --open
```

### Building

```bash
# Production build
npm run build

# Preview production build locally
npm run preview
```

### Testing

```bash
# Run tests
npm test

# Run tests in watch mode
npm run test:watch

# Run tests with coverage
npm run test:coverage
```

### Code Quality

```bash
# Lint TypeScript files
npm run lint

# Fix linting errors
npm run lint:fix

# Type checking
npx tsc --noEmit
```

## Configuration

### Vite Configuration

Edit `vite.config.ts` to customize build settings:

```typescript
export default defineConfig({
  plugins: [react()],
  server: {
    port: 5173,
    proxy: {
      '/api': {
        target: 'http://localhost:8080',
        changeOrigin: true,
      },
    },
  },
});
```

### TypeScript Configuration

- `tsconfig.json`: Base TypeScript configuration
- `tsconfig.app.json`: Application-specific settings
- `tsconfig.node.json`: Vite/Node.js tooling settings

### Environment Variables

Create environment-specific files:

- `.env.local`: Local development (not committed)
- `.env.development`: Development defaults
- `.env.production`: Production overrides

**Available Variables**:
- `VITE_API_BASE_URL`: Backend API base URL (required)

## Application Features

### 1. Application List & Search

**Path**: `/` (ApplicationsPage)

**Features**:
- Paginated table view with 20 items per page (default)
- Real-time search by name or vendor
- Filter by status (Active, Inactive, Deprecated, Under Review)
- Column sorting (name column only)
- Click row to view details
- Page size selector (10/25/50 items)
- URL state synchronization for bookmarking

**Components**:
- `ApplicationsPage.tsx`: Page container
- `ApplicationList.tsx`: Table with search/filter controls

### 2. Application Detail

**Path**: `/detail` (embedded in ApplicationsPage)

**Features**:
- View all application fields
- Timestamps displayed in local timezone
- Edit button → Edit page
- Delete button → Confirmation modal
- Back to list button

**Components**:
- `ApplicationDetail.tsx`: Detail view with action buttons

### 3. Create Application

**Path**: `/create` (embedded in ApplicationsPage)

**Features**:
- Form with all required and optional fields
- Client-side validation (required fields, number formats, currency)
- Success notification on creation
- Cancel button returns to list
- Form clears on successful submission

**Components**:
- `CreateApplicationPage.tsx`: Page wrapper
- `ApplicationForm.tsx`: Shared form component

### 4. Edit Application

**Path**: `/edit` (embedded in ApplicationsPage)

**Features**:
- Pre-populated form with existing data
- Same validation as create form
- Success notification on update
- Cancel button returns to detail view
- Timestamps update automatically

**Components**:
- `EditApplicationPage.tsx`: Page wrapper
- `ApplicationForm.tsx`: Shared form component (reused)

### 5. Delete Application

**Features**:
- Confirmation modal before deletion
- Shows application name in confirmation
- Success notification on deletion
- Returns to list after deletion
- Soft delete (backend sets status to "Deleted")

**Components**:
- `DeleteConfirmationModal.tsx`: Confirmation dialog

## Component API

### ApplicationList

```typescript
interface ApplicationListProps {
  applications: Application[];
  totalElements: number;
  totalPages: number;
  page: number;
  size: number;
  onPageChange: (page: number) => void;
  onPageSizeChange: (size: number) => void;
  onSearch: (term: string) => void;
  onStatusFilter: (status: ApplicationStatus | '') => void;
  onApplicationClick: (application: Application) => void;
}
```

### ApplicationDetail

```typescript
interface ApplicationDetailProps {
  application: Application;
  onBack: () => void;
  onEdit: () => void;
  onDelete: () => void;
}
```

### ApplicationForm

```typescript
interface ApplicationFormProps {
  initialData?: Application;
  onSubmit: (data: ApplicationFormData) => Promise<void>;
  onCancel: () => void;
  mode: 'create' | 'edit';
}
```

### DeleteConfirmationModal

```typescript
interface DeleteConfirmationModalProps {
  open: boolean;
  onConfirm: () => Promise<void>;
  onCancel: () => void;
  applicationName: string;
  deleting: boolean;
}
```

## Custom Hooks

### useApplications

Manages application data fetching and state:

```typescript
const {
  applications,        // Current page of applications
  totalElements,       // Total count across all pages
  totalPages,          // Total number of pages
  page,                // Current page number (0-indexed)
  size,                // Items per page
  searchTerm,          // Current search term
  statusFilter,        // Current status filter
  loading,             // Loading state
  error,               // Error message
  handlePageChange,    // Change page
  handlePageSizeChange,// Change page size
  handleSearch,        // Update search term
  handleStatusFilter,  // Update status filter
  refetch,             // Manually refresh data
} = useApplications();
```

**Usage**:

```typescript
import { useApplications } from '../hooks/useApplications';

function MyComponent() {
  const { applications, loading, error, handleSearch } = useApplications();

  if (loading) return <LoadingSpinner />;
  if (error) return <ErrorMessage message={error} />;

  return <ApplicationList applications={applications} onSearch={handleSearch} />;
}
```

## Type Definitions

### Application

```typescript
interface Application {
  applicationId: number;
  name: string;
  vendor: string;
  owner: string;
  numberOfActiveUsers: number;
  numberOfAllowedUsers: number;
  yearlyCost: number;
  status: ApplicationStatus;
  createdAt: string;      // ISO 8601 UTC string
  updatedAt: string;      // ISO 8601 UTC string
  deletedAt: string | null;
}
```

### ApplicationStatus

```typescript
enum ApplicationStatus {
  Active = 'Active',
  Inactive = 'Inactive',
  Deprecated = 'Deprecated',
  UnderReview = 'Under Review',
  Deleted = 'Deleted',
}
```

### ApplicationFormData

```typescript
interface ApplicationFormData {
  name: string;
  vendor: string;
  owner: string;
  numberOfActiveUsers: number;
  numberOfAllowedUsers: number;
  yearlyCost: number;
  status: ApplicationStatus;
}
```

## API Integration

### API Service

Located in `src/services/api.ts`, provides:

```typescript
// Base configuration
const api = axios.create({
  baseURL: import.meta.env.VITE_API_BASE_URL,
  headers: { 'Content-Type': 'application/json' },
});

// Generic methods
api.get<T>(url: string, config?: AxiosRequestConfig): Promise<T>
api.post<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>
api.put<T>(url: string, data?: any, config?: AxiosRequestConfig): Promise<T>
api.delete<T>(url: string, config?: AxiosRequestConfig): Promise<T>
```

### Error Handling

API errors are intercepted and transformed:

```typescript
try {
  const application = await api.get<Application>(`/applications/${id}`);
} catch (error) {
  if (error instanceof Error) {
    console.error(error.message);
  }
}
```

Error format from backend:

```json
{
  "timestamp": "2025-11-06T10:30:00Z",
  "status": 404,
  "error": "Not Found",
  "message": "Application not found with id: 999",
  "path": "/api/v1/applications/999"
}
```

## Styling

### Material-UI Theming

Default MUI theme with customizations:

```typescript
import { ThemeProvider, createTheme } from '@mui/material';

const theme = createTheme({
  palette: {
    primary: { main: '#1976d2' },
    secondary: { main: '#dc004e' },
  },
});

<ThemeProvider theme={theme}>
  <App />
</ThemeProvider>
```

### Global Styles

Located in `src/index.css`:
- CSS reset
- Body and container styles
- Responsive breakpoints

### Component Styling

Uses MUI's `sx` prop for inline styling:

```typescript
<Box sx={{ display: 'flex', gap: 2, mb: 3 }}>
  {/* content */}
</Box>
```

## Validation

### Client-Side Validation

Implemented in `ApplicationForm.tsx`:

**Required Fields**:
- Name: 1-100 characters
- Vendor: 1-100 characters
- Owner: 1-100 characters

**Optional Fields**:
- Number of Active Users: Non-negative integer
- Number of Allowed Users: Non-negative integer
- Yearly Cost: Non-negative decimal with 2 decimal places

**Example Validation**:

```typescript
const validateForm = (data: ApplicationFormData): Record<string, string> => {
  const errors: Record<string, string> = {};

  if (!data.name.trim()) {
    errors.name = 'Name is required';
  }

  if (data.yearlyCost < 0) {
    errors.yearlyCost = 'Yearly cost cannot be negative';
  }

  // More validations...

  return errors;
};
```

### Server-Side Validation

Backend validates all submissions. Frontend displays validation errors:

```typescript
try {
  await api.post('/applications', data);
} catch (error) {
  if (error.response?.status === 400) {
    setErrors(error.response.data.fieldErrors);
  }
}
```

## Testing

### Unit Tests

Test individual components:

```typescript
// ApplicationList.test.tsx
import { render, screen } from '@testing-library/react';
import ApplicationList from './ApplicationList';

test('renders application list', () => {
  render(<ApplicationList applications={mockApps} />);
  expect(screen.getByText('Application Inventory')).toBeInTheDocument();
});
```

### Integration Tests

Test component interactions:

```typescript
// ApplicationsPage.test.tsx
import { render, screen, fireEvent } from '@testing-library/react';
import ApplicationsPage from './ApplicationsPage';

test('search filters applications', async () => {
  render(<ApplicationsPage />);
  
  const searchInput = screen.getByLabelText('Search');
  fireEvent.change(searchInput, { target: { value: 'Office' } });
  
  // Assertions...
});
```

### E2E Tests

Manual E2E testing documented in:
`/specs/001-app-inventory-crud/E2E_TEST_RESULTS.md`

## Accessibility

### Current Implementation

- Semantic HTML elements
- Material-UI accessibility built-in
- Form labels and error messages
- Keyboard navigation (basic)

### Recommended Improvements

- [ ] Add ARIA labels to interactive elements
- [ ] Improve keyboard navigation (tab order)
- [ ] Add screen reader announcements for dynamic content
- [ ] Ensure color contrast meets WCAG AA standards
- [ ] Add focus indicators for all interactive elements

## Performance

### Optimization Techniques

1. **Code Splitting**: Vite automatic code splitting
2. **Lazy Loading**: Components loaded on demand
3. **Memoization**: React.memo for expensive components
4. **Debouncing**: Search input debounced (300ms)

### Build Size

Production build typically:
- **Bundle size**: ~300-400 KB (gzipped)
- **Vendor chunk**: React, MUI, Axios
- **App chunk**: Application code

## Troubleshooting

### Cannot connect to backend

```bash
# Verify backend is running
curl http://localhost:8080/api/v1/applications

# Check VITE_API_BASE_URL in .env.local
cat .env.local
```

### Port already in use

```bash
# Kill process on port 5173
lsof -ti:5173 | xargs kill -9

# Or use different port
npm run dev -- --port 3000
```

### TypeScript errors

```bash
# Clear TypeScript cache
rm -rf node_modules/.vite

# Reinstall dependencies
npm ci

# Check TypeScript config
npx tsc --noEmit
```

### Build fails

```bash
# Clear build cache
rm -rf dist node_modules/.vite

# Reinstall and rebuild
npm ci
npm run build
```

### Hot reload not working

```bash
# Restart dev server
# Ctrl+C, then npm run dev

# Clear Vite cache
rm -rf node_modules/.vite
```

## Development Guidelines

### Code Style

- Follow [Airbnb React/JSX Style Guide](https://github.com/airbnb/javascript/tree/master/react)
- Use functional components with hooks (no class components)
- Prefer TypeScript strict mode
- Use ESLint recommendations

### Best Practices

1. **Component Organization**:
   - One component per file
   - Co-locate related files (component + test)
   - Export named components, not default

2. **State Management**:
   - Lift state only when needed
   - Use custom hooks for shared logic
   - Avoid prop drilling (use context for deep trees)

3. **Performance**:
   - Avoid inline function definitions in JSX
   - Use React.memo for expensive components
   - Debounce user input

4. **Error Handling**:
   - Always handle promise rejections
   - Display user-friendly error messages
   - Log errors for debugging

5. **Accessibility**:
   - Use semantic HTML
   - Provide alt text for images
   - Ensure keyboard navigation works

### Adding New Features

1. **Create Types** (`src/types/`)
2. **Create API Methods** (`src/services/api.ts`)
3. **Create Custom Hook** (if needed, `src/hooks/`)
4. **Create Component** (`src/components/` or `src/pages/`)
5. **Add Tests** (`.test.tsx` files)
6. **Update Routes** (`src/App.tsx`)
7. **Update Documentation** (this README)

## Additional Resources

- **Feature Specification**: `/specs/001-app-inventory-crud/spec.md`
- **API Contract**: `/contracts/openapi.yaml`
- **Backend README**: `/backend/README.md`
- **E2E Test Results**: `/specs/001-app-inventory-crud/E2E_TEST_RESULTS.md`

## Browser Support

- Chrome 90+
- Firefox 88+
- Safari 14+
- Edge 90+

## Support

For questions or issues, refer to:
- Project specification: `/specs/001-app-inventory-crud/`
- Backend API documentation: `/backend/README.md`
- OpenAPI contract: `/contracts/openapi.yaml`
