// ============================================================================
// PARSER SERVICE - Parsea Canvas modules para UI
// ============================================================================

import { ICanvasModuleItem, IParsedModuleStructure, IClassGroup } from '@lti-canvas/shared-types';
import logger from '../utils/logger';

/**
 * Parsea items de Canvas en estructura para UI
 * SOLO parsea - NO modifica data original
 */
export function parseModuleItems(items: ICanvasModuleItem[]): IParsedModuleStructure {
  const clases: IClassGroup[] = [];
  const ayudantias: IClassGroup[] = [];
  const ejercicios: IClassGroup[] = [];

  let currentGroup: IClassGroup | null = null;
  let currentCategory: 'clases' | 'ayudantias' | 'ejercicios' = 'clases';

  logger.debug('Parsing module items', { total_items: items.length });

  // Sort by position
  const sortedItems = [...items].sort((a, b) => a.position - b.position);

  for (const item of sortedItems) {
    // Indent 0 + SubHeader = Nueva clase/ayudantía/ejercicio
    if (item.indent === 0 && item.type === 'SubHeader') {
      const title = item.title.toLowerCase();

      // Determinar categoría por nombre
      if (title.includes('ayudantía') || title.includes('ayudantia')) {
        currentCategory = 'ayudantias';
      } else if (title.includes('ejercicio')) {
        currentCategory = 'ejercicios';
      } else {
        // Por defecto es clase
        currentCategory = 'clases';
      }

      // Crear nuevo grupo
      currentGroup = {
        canvas_item: item,
        title: item.title,
        category: currentCategory,
        resources: {
          diapositivas: [],
          videos: [],
          quizzes: [],
        },
      };

      // Agregar a la categoría correspondiente
      if (currentCategory === 'clases') clases.push(currentGroup);
      else if (currentCategory === 'ayudantias') ayudantias.push(currentGroup);
      else if (currentCategory === 'ejercicios') ejercicios.push(currentGroup);

      logger.debug('New group created', {
        category: currentCategory,
        title: item.title,
        item_id: item.id,
      });
    }
    // Indent 1 = Recurso del grupo actual
    else if (item.indent === 1 && currentGroup) {
      if (item.type === 'Page') {
        currentGroup.resources.diapositivas.push(item);
      } else if (item.type === 'ExternalUrl') {
        currentGroup.resources.videos.push(item);
      } else if (item.type === 'Quiz' || item.type === 'Assignment') {
        currentGroup.resources.quizzes.push(item);
      }
    }
  }

  const result = { clases, ayudantias, ejercicios };
  
  logger.info('Module parsing completed', {
    total_classes: clases.length,
    total_ayudantias: ayudantias.length,
    total_ejercicios: ejercicios.length,
  });

  return result;
}

export default { parseModuleItems };
