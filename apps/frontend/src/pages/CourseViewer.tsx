// ============================================================================
// COURSE VIEWER PAGE
// ============================================================================

import { useQuery } from '@apollo/client';
import { useParams } from 'react-router-dom';
import { GET_MODULE } from '../graphql/queries';
import { Loading } from '../components/ui/Loading';
import { ModuleCard } from '../components/course/ModuleCard';

export function CourseViewer() {
  const { moduleId } = useParams<{ moduleId: string }>();

  const { data, loading, error } = useQuery(GET_MODULE, {
    variables: { moduleId: parseInt(moduleId || '0') },
    skip: !moduleId,
  });

  if (loading) return <Loading />;

  if (error) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-red-600 mb-2">Error</h2>
          <p className="text-gray-600">{error.message}</p>
        </div>
      </div>
    );
  }

  if (!data || !data.module) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-gray-50">
        <div className="text-center">
          <h2 className="text-2xl font-bold text-gray-900 mb-2">
            Módulo no encontrado
          </h2>
          <p className="text-gray-600">
            El módulo solicitado no existe o no está disponible
          </p>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-gray-50 py-8 px-4">
      <div className="max-w-6xl mx-auto">
        <ModuleCard module={data.module} />
      </div>
    </div>
  );
}

export default CourseViewer;
