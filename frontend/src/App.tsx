import ErrorBoundary from './components/ErrorBoundary';
import ApplicationsPage from './pages/ApplicationsPage';

function App() {
  return (
    <ErrorBoundary>
      <ApplicationsPage />
    </ErrorBoundary>
  );
}

export default App
