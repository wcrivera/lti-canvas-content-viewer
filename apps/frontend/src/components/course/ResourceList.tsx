// ============================================================================
// RESOURCE LIST COMPONENT
// ============================================================================

import { FileText, Video, ClipboardList, ExternalLink } from 'lucide-react';

interface ResourceListProps {
  groups: any[];
}

export function ResourceList({ groups }: ResourceListProps) {
  if (groups.length === 0) {
    return (
      <div className="text-center py-8 text-gray-500">
        No hay contenido disponible en esta sección
      </div>
    );
  }

  return (
    <div className="space-y-6">
      {groups.map((group, index) => (
        <div key={index} className="border-l-4 border-primary-500 pl-4">
          <h3 className="text-lg font-semibold text-gray-900 mb-3">
            {group.title}
          </h3>

          {/* Diapositivas */}
          {group.resources.diapositivas.length > 0 && (
            <div className="mb-3">
              <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <FileText size={16} />
                Diapositivas
              </h4>
              <ul className="space-y-1">
                {group.resources.diapositivas.map((diapo: any) => (
                  <li key={diapo.id}>
                    <a
                      href={diapo.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-800 flex items-center gap-1 text-sm"
                    >
                      {diapo.title}
                      <ExternalLink size={12} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Videos */}
          {group.resources.videos.length > 0 && (
            <div className="mb-3">
              <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <Video size={16} />
                Videos
              </h4>
              <ul className="space-y-1">
                {group.resources.videos.map((video: any) => (
                  <li key={video.id}>
                    <a
                      href={video.external_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-800 flex items-center gap-1 text-sm"
                    >
                      {video.title}
                      <ExternalLink size={12} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}

          {/* Quizzes */}
          {group.resources.quizzes.length > 0 && (
            <div className="mb-3">
              <h4 className="text-sm font-medium text-gray-700 mb-2 flex items-center gap-2">
                <ClipboardList size={16} />
                Ejercicios
              </h4>
              <ul className="space-y-1">
                {group.resources.quizzes.map((quiz: any) => (
                  <li key={quiz.id}>
                    <a
                      href={quiz.html_url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="text-primary-600 hover:text-primary-800 flex items-center gap-1 text-sm"
                    >
                      {quiz.title}
                      <ExternalLink size={12} />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
          )}
        </div>
      ))}
    </div>
  );
}

export default ResourceList;
