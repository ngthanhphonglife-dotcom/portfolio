import { useState } from 'react';
import { ArrowUp } from 'lucide-react';
import { BentoProjects } from './components/BentoProjects';
import { BottomShowcase } from './components/BottomShowcase';
import { HeroSection } from './components/HeroSection';
import { JourneySection } from './components/JourneySection';
import { MetricsStrip } from './components/MetricsStrip';
import { Navbar } from './components/Navbar';
import { ProjectStoryModal } from './components/ProjectStoryModal';
import { SayHelloModal } from './components/SayHelloModal';
import type { ProjectItem } from './data/portfolio';

export default function App() {
  const [selectedProject, setSelectedProject] = useState<ProjectItem | null>(null);
  const [sayHelloOpen, setSayHelloOpen] = useState(false);

  return (
    <div className="min-h-screen bg-[#F4F1EA] px-3 py-3 text-[#1F1E1C] sm:px-6 sm:py-6 lg:px-8 lg:py-8">
      {/* Porcelain White Main Container framed on Warm Ivory Canvas */}
      <div className="mx-auto max-w-[1260px] overflow-x-clip rounded-[24px] border border-[#E5DFD3] bg-[#FCFBF8] shadow-[0_14px_40px_rgba(31,30,28,0.04)]">
        <Navbar onOpenSayHello={() => setSayHelloOpen(true)} />

        <main>
          <HeroSection onOpenSayHello={() => setSayHelloOpen(true)} />
          <MetricsStrip />
          <BentoProjects onSelectProject={setSelectedProject} />
          <JourneySection />
          <BottomShowcase onOpenSayHello={() => setSayHelloOpen(true)} />
        </main>

        {/* Quiet Editorial Footer */}
        <footer className="border-t border-[#E5DFD3] bg-[#F2EFE8]/45 px-5 py-7 sm:px-8 lg:px-12">
          <div className="flex flex-col items-start justify-between gap-4 sm:flex-row sm:items-center">
            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-[#5C574F]">
              <span className="font-semibold text-[#1F1E1C]">Nguyễn Thanh Phong</span>
              <span aria-hidden="true">·</span>
              <span>© 2026</span>
              <span aria-hidden="true">·</span>
              <span>Chế tác bằng sự tỉ mỉ và trân trọng trải nghiệm người dùng.</span>
            </div>

            <a
              href="#top"
              className="inline-flex items-center gap-1.5 text-xs font-medium text-[#5C574F] whitespace-nowrap shrink-0 transition-colors hover:text-[#1F1E1C]"
            >
              <span>Lên đầu trang</span>
              <ArrowUp className="h-3.5 w-3.5 text-[#7A5C22]" />
            </a>
          </div>
        </footer>
      </div>

      {/* Interactive Overlays */}
      <ProjectStoryModal
        project={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
      <SayHelloModal
        open={sayHelloOpen}
        onClose={() => setSayHelloOpen(false)}
      />
    </div>
  );
}
