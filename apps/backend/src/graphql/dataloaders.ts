// ============================================================================
// DATALOADERS - Batch loading para evitar N+1 queries
// ============================================================================

import DataLoader from 'dataloader';
import { ModuleCacheMetadata } from '../models/ModuleCacheMetadata';
import { ModuleItemCacheMetadata } from '../models/ModuleItemCacheMetadata';

export function createModuleLoader() {
  return new DataLoader(async (moduleIds: readonly number[]) => {
    const modules = await ModuleCacheMetadata.find({
      canvas_module_id: { $in: moduleIds as number[] },
    });

    const moduleMap = new Map(modules.map((m) => [m.canvas_module_id, m]));
    return moduleIds.map((id) => moduleMap.get(id) || null);
  });
}

export function createModuleItemsLoader() {
  return new DataLoader(async (moduleIds: readonly number[]) => {
    const items = await ModuleItemCacheMetadata.find({
      canvas_module_id: { $in: moduleIds as number[] },
    }).sort({ 'canvas_data.position': 1 });

    const itemsByModule = new Map<number, typeof items>();
    for (const item of items) {
      const moduleItems = itemsByModule.get(item.canvas_module_id) || [];
      moduleItems.push(item);
      itemsByModule.set(item.canvas_module_id, moduleItems);
    }

    return moduleIds.map((id) => itemsByModule.get(id) || []);
  });
}

export default {
  createModuleLoader,
  createModuleItemsLoader,
};
