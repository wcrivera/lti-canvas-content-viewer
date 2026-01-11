// ============================================================================
// APP COMPONENT
// ============================================================================

import { ApolloProvider } from '@apollo/client';
import { BrowserRouter, Routes, Route, Navigate } from 'react-router-dom';
import { apolloClient } from './graphql/client';
import { useLTISession } from './hooks/useLTISession';
import { Loading } from './components/ui/Loading';
import { CourseViewer } from './pages/CourseViewer';

function App() {
  const { session, loading, error } = useLTISession();

  if (loading) {
    return <Loading />;
  }

  if (error || !session) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center max-w-md">
          <h1 className="text-2xl font-bold text-red-600 mb-4">
            Error de Sesión
          </h1>
          <p className="text-gray-600 mb-4">
            {error || 'No se pudo validar la sesión. Por favor, accede desde Canvas.'}
          </p>
          <p className="text-sm text-gray-500">
            Si el problema persiste, contacta al administrador.
          </p>
        </div>
      </div>
    );
  }

  return (
    <ApolloProvider client={apolloClient}>
      <BrowserRouter>
        <Routes>
          <Route path="/module/:moduleId" element={<CourseViewer />} />
          <Route path="/" element={<Navigate to={`/module/${session.course_id}`} replace />} />
        </Routes>
      </BrowserRouter>
    </ApolloProvider>
  );
}

export default App;
