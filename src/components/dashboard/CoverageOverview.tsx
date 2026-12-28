import React, { useMemo } from 'react';
import { ArrowRight } from 'lucide-react';
import { SectionHeader } from '../common/SectionHeader';
import { ProjectMap } from '../projects/ProjectMap';
import { ProjectTimeline } from '../projects/ProjectTimeline';
import { MiningProject } from '../../types/project';
import { CommercialOpportunity } from '../../types/opportunity';

interface CoverageOverviewProps {
  projects: MiningProject[];
  opportunities: CommercialOpportunity[];
  onSelectProject: (project: MiningProject) => void;
  onOpenView: (view: 'mapa' | 'linea') => void;
}

const TIMELINE_ROWS = 8;

const Panel: React.FC<{
  title: string;
  linkLabel: string;
  onOpen: () => void;
  className: string;
  children: React.ReactNode;
}> = ({ title, linkLabel, onOpen, className, children }) => (
  <div className={`min-w-0 flex flex-col rounded-2xl border border-slate-800 bg-slate-900 overflow-hidden ${className}`}>
    <div className="px-5 py-3.5 border-b border-slate-800 flex items-center justify-between gap-3">
      <h3 className="flex items-center gap-2 text-[11px] font-bold uppercase tracking-[0.16em] text-white">
        <span className="w-1.5 h-1.5 bg-amber-400 shrink-0" />
        {title}
      </h3>
      <button onClick={onOpen} className="shrink-0 flex items-center gap-1.5 text-[11px] font-semibold text-amber-400 hover:text-amber-300">
        {linkLabel} <ArrowRight className="w-3.5 h-3.5" />
      </button>
    </div>
    <div className="p-5 flex-1">{children}</div>
  </div>
);

/** Cobertura de la plataforma en la página principal: dónde están los proyectos y desde cuándo hay registro. */
export const CoverageOverview: React.FC<CoverageOverviewProps> = ({ projects, opportunities, onSelectProject, onOpenView }) => {
  const { milestones, firstYear } = useMemo(() => {
    const dates = projects.flatMap((p) => (p.history || []).map((h) => h.date)).filter(Boolean).sort();
    return { milestones: dates.length, firstYear: dates[0]?.slice(0, 4) };
  }, [projects]);

  if (projects.length === 0) return null;

  return (
    <section className="mb-8 space-y-5">
      <SectionHeader
        eyebrow="Cobertura de la plataforma"
        title="Dónde y desde cuándo"
        description="La ubicación de cada proyecto y los hitos registrados con fuente y fecha."
        stats={[
          { value: projects.length, label: 'Proyectos' },
          { value: milestones.toLocaleString('es-CL'), label: 'Hitos' },
          ...(firstYear ? [{ value: firstYear, label: 'Primer hito' }] : []),
        ]}
      />
      <div className="grid grid-cols-12 gap-5">
        <Panel title="Línea de tiempo" linkLabel="Ver completa" onOpen={() => onOpenView('linea')} className="col-span-12 xl:col-span-7">
          <ProjectTimeline
            projects={projects}
            opportunities={opportunities}
            onSelectProject={onSelectProject}
            compact
            maxRows={TIMELINE_ROWS}
          />
        </Panel>
        <Panel title="Distribución geográfica" linkLabel="Ver mapa" onOpen={() => onOpenView('mapa')} className="col-span-12 xl:col-span-5">
          <ProjectMap projects={projects} onSelectProject={onSelectProject} compact />
        </Panel>
      </div>
    </section>
  );
};
