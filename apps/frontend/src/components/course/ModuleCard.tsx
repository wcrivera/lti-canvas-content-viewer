// ============================================================================
// MODULE CARD COMPONENT
// ============================================================================

import { BookOpen, Users, PenTool } from 'lucide-react';
import { Card } from '../ui/Card';
import { Tabs } from '../ui/Tabs';
import { ResourceList } from './ResourceList';

interface ModuleCardProps {
  module: any;
}

export function ModuleCard({ module }: ModuleCardProps) {
  const { parsed_structure } = module;

  const tabs = [
    {
      label: (
        <span className="flex items-center gap-2">
          <BookOpen size={18} />
          Clases ({parsed_structure.clases.length})
        </span>
      ),
      content: <ResourceList groups={parsed_structure.clases} />,
    },
    {
      label: (
        <span className="flex items-center gap-2">
          <Users size={18} />
          Ayudantías ({parsed_structure.ayudantias.length})
        </span>
      ),
      content: <ResourceList groups={parsed_structure.ayudantias} />,
    },
    {
      label: (
        <span className="flex items-center gap-2">
          <PenTool size={18} />
          Ejercicios ({parsed_structure.ejercicios.length})
        </span>
      ),
      content: <ResourceList groups={parsed_structure.ejercicios} />,
    },
  ];

  return (
    <Card className="mb-6">
      <h2 className="text-2xl font-bold text-gray-900 mb-6">{module.name}</h2>
      <Tabs tabs={tabs} />
    </Card>
  );
}

export default ModuleCard;
