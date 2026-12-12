import { useState } from 'react';
import { ArrowUpRight, BookOpen } from 'lucide-react';
import { PROJECTS, type ProjectCategory, type ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface BentoProjectsProps {
  onSelectProject: (project: ProjectItem) => void;
}

const FILTER_TABS: { id: ProjectCategory; label: string }[] = [
  { id: 'all', label: 'Tất cả' },
  { id: 'game', label: 'iOS Game' },
  { id: 'photography', label: 'Nhiếp ảnh' },
];

export function BentoProjects({ onSelectProject }: BentoProjectsProps) {
  const [activeCategory, setActiveCategory] = useState<ProjectCategory>('all');

  const visibleProjects =
    activeCategory === 'all'
      ? PROJECTS
      : PROJECTS.filter((project) => project.category === activeCategory);

  const isFiltered = activeCategory !== 'all';

  return (
    <section id="du-an" className="scroll-mt-20 px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      {/* Section Header + Interactive Filter Controls */}
      <div className="flex flex-col gap-5 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.03em] text-[#7A5C22]">
            2025—2026 · Sản phẩm trên App Store
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.75rem,3vw,2.4rem)] font-medium leading-[1.2] tracking-[-0.015em] text-[#1F1E1C] text-balance">
            Dự án tiêu biểu &amp; Câu chuyện sản phẩm
          </h2>
        </div>

        <div
          role="tablist"
          aria-label="Lọc dự án theo lĩnh vực"
          className="inline-flex w-fit items-center gap-1 rounded-xl border border-[#E5DFD3] bg-[#F2EFE8] p-1"
        >
          {FILTER_TABS.map((tab) => {
            const isActive = activeCategory === tab.id;
            return (
              <button
                key={tab.id}
                type="button"
                role="tab"
                aria-selected={isActive}
                onClick={() => setActiveCategory(tab.id)}
                className={`cursor-pointer rounded-lg px-3.5 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-all duration-150 ${
                  isActive
                    ? 'bg-[#FCFBF8] text-[#1F1E1C] shadow-[0_1px_2px_rgba(31,30,28,0.08)]'
                    : 'text-[#5C574F] hover:text-[#1F1E1C]'
                }`}
              >
                {tab.label}
              </button>
            );
          })}
        </div>
      </div>

      {/* App Store Bento Grid */}
      <div className="mt-9 grid grid-cols-1 gap-6 lg:grid-cols-12">
        {visibleProjects.map((project) => {
          const isFeatured = Boolean(project.featured);

          const colSpanClass = isFiltered ? 'lg:col-span-12' : 'lg:col-span-6';

          const cardSurfaceClass = isFeatured
            ? 'border-[#C9A255] bg-gradient-to-br from-[#FCFBF8] via-[#FAF6EC] to-[#F4ECD8]/65 shadow-[0_10px_30px_rgba(201,162,85,0.12)]'
            : 'border-[#E5DFD3] bg-[#F2EFE8] hover:border-[#CFC7B7]';

          const stageBgClass = isFeatured
            ? 'bg-gradient-to-b from-[#F4ECD8]/55 via-[#EFE7D5]/60 to-[#E8DEC8]/75'
            : 'bg-gradient-to-b from-[#EAE5DA] via-[#E5DFD3]/90 to-[#DED7C8]';

          if (isFiltered) {
            return (
              <article
                key={project.id}
                className={`${colSpanClass} group overflow-hidden rounded-2xl border transition-all duration-200 ${cardSurfaceClass}`}
              >
                <div className="grid grid-cols-1 items-stretch md:grid-cols-12">
                  {/* Real App Store Screenshots Stage */}
                  <button
                    type="button"
                    onClick={() => onSelectProject(project)}
                    aria-label={`Xem bộ ảnh App Store và câu chuyện của ${project.title}`}
                    className={`flex cursor-pointer items-center justify-center gap-4 px-6 py-8 md:col-span-6 ${stageBgClass}`}
                  >
                    {project.screenshots.slice(0, 3).map((shot, idx) => (
                      <div
                        key={shot.src}
                        className={`w-[30%] max-w-[165px] overflow-hidden rounded-[18px] border border-[#1F1E1C]/12 bg-[#FCFBF8] shadow-[0_12px_28px_rgba(31,30,28,0.14)] transition-transform duration-300 ease-out group-hover:-translate-y-1 ${
                          idx === 1 ? '-translate-y-2' : 'translate-y-1'
                        }`}
                      >
                        <ResilientImage
                          src={shot.src}
                          alt={shot.caption}
                          fallbackTitle={project.title}
                          className="aspect-[9/19.5] w-full object-cover"
                        />
                      </div>
                    ))}
                  </button>

                  {/* Story Pane */}
                  <div className="flex flex-col justify-between p-6 sm:p-8 md:col-span-6">
                    <div>
                      <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#5C574F]">
                        {project.metaTags.map((tag, index) => (
                          <span key={tag} className="inline-flex items-center gap-2">
                            {index > 0 && <span aria-hidden="true">·</span>}
                            <span>{tag}</span>
                          </span>
                        ))}
                        <span aria-hidden="true">·</span>
                        <span className="tabular-figures">{project.year}</span>
                        {isFeatured && (
                          <>
                            <span aria-hidden="true">·</span>
                            <span className="font-semibold text-[#8C6B29]">✦ Nổi bật</span>
                          </>
                        )}
                      </div>

                      <div className="mt-4 flex items-center gap-3.5">
                        <ResilientImage
                          src={project.iconSrc}
                          alt={`Biểu tượng ứng dụng ${project.title} trên App Store`}
                          fallbackTitle={project.title}
                          className="h-12 w-12 shrink-0 rounded-[13px] border border-[#E5DFD3] object-cover shadow-xs"
                        />
                        <div>
                          <h3 className="font-display text-2xl font-medium tracking-[-0.015em] text-[#1F1E1C]">
                            {project.indexLabel} / {project.title}
                          </h3>
                          <p className="text-sm font-medium text-[#7A5C22]">{project.subtitle}</p>
                        </div>
                      </div>

                      <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5C574F]">
                        {project.shortDescription}
                      </p>

                      <ul className="mt-5 space-y-2 border-t border-[#E5DFD3] pt-4 text-[13.5px] text-[#5C574F]">
                        {project.highlights.slice(0, 2).map((point) => (
                          <li key={point} className="flex items-start gap-2.5">
                            <span
                              aria-hidden="true"
                              className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A255]"
                            />
                            <span>{point}</span>
                          </li>
                        ))}
                      </ul>
                    </div>

                    <div className="mt-7 flex flex-wrap items-center gap-3 pt-2">
                      <a
                        href={project.linkUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl bg-[#1F1E1C] px-4 py-2 text-xs font-medium text-[#FCFBF8] whitespace-nowrap shrink-0 transition-colors hover:bg-[#35332F]"
                      >
                        <span>{project.linkLabel}</span>
                        <ArrowUpRight className="h-3.5 w-3.5 text-[#C9A255]" />
                      </a>

                      <button
                        type="button"
                        onClick={() => onSelectProject(project)}
                        className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl border border-[#E5DFD3] bg-[#FCFBF8] px-4 py-2 text-xs font-medium text-[#1F1E1C] whitespace-nowrap shrink-0 transition-colors hover:border-[#C9A255] hover:bg-[#F4ECD8]/55"
                      >
                        <BookOpen className="h-3.5 w-3.5 text-[#7A5C22]" />
                        <span>Đọc câu chuyện</span>
                      </button>
                    </div>
                  </div>
                </div>
              </article>
            );
          }

          return (
            <article
              key={project.id}
              className={`${colSpanClass} group flex flex-col justify-between overflow-hidden rounded-2xl border transition-all duration-200 ${cardSurfaceClass}`}
            >
              <div>
                {/* Real App Store Screenshots Stage (2 crisp uncropped iPhone screenshots side by side) */}
                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  aria-label={`Xem bộ ảnh App Store và câu chuyện của ${project.title}`}
                  className={`relative flex w-full cursor-pointer items-center justify-center gap-4 overflow-hidden border-b border-[#E5DFD3]/80 px-6 py-7 sm:gap-6 sm:px-8 sm:py-8 ${stageBgClass}`}
                >
                  {project.screenshots.slice(0, 2).map((shot, idx) => (
                    <div
                      key={shot.src}
                      className={`w-[44%] max-w-[190px] overflow-hidden rounded-[20px] border border-[#1F1E1C]/12 bg-[#FCFBF8] shadow-[0_14px_32px_rgba(31,30,28,0.14)] transition-transform duration-300 ease-out ${
                        idx === 0
                          ? 'group-hover:-translate-y-1.5'
                          : 'translate-y-2 group-hover:translate-y-0.5'
                      }`}
                    >
                      <ResilientImage
                        src={shot.src}
                        alt={shot.caption}
                        fallbackTitle={project.title}
                        className="aspect-[9/19.5] w-full object-cover"
                      />
                    </div>
                  ))}
                </button>

                {/* Card Copy + Official App Store Icon */}
                <div className="p-6 pb-4 sm:p-7 sm:pb-4">
                  <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#5C574F]">
                    {project.metaTags.map((tag, index) => (
                      <span key={tag} className="inline-flex items-center gap-2">
                        {index > 0 && <span aria-hidden="true">·</span>}
                        <span>{tag}</span>
                      </span>
                    ))}
                    <span aria-hidden="true">·</span>
                    <span className="tabular-figures">{project.year}</span>
                    {isFeatured && (
                      <>
                        <span aria-hidden="true">·</span>
                        <span className="font-semibold text-[#8C6B29]">✦ Nổi bật</span>
                      </>
                    )}
                  </div>

                  <div className="mt-3.5 flex items-center gap-3.5">
                    <ResilientImage
                      src={project.iconSrc}
                      alt={`Biểu tượng ứng dụng ${project.title} trên App Store`}
                      fallbackTitle={project.title}
                      className="h-12 w-12 shrink-0 rounded-[13px] border border-[#E5DFD3] object-cover shadow-xs"
                    />
                    <div className="min-w-0">
                      <h3 className="font-display text-[1.45rem] font-medium leading-snug tracking-[-0.015em] text-[#1F1E1C] sm:text-[1.6rem]">
                        {project.indexLabel} / {project.title}
                      </h3>
                      <p className="mt-0.5 text-sm font-medium text-[#7A5C22]">{project.subtitle}</p>
                    </div>
                  </div>

                  <p className="mt-4 text-[14.5px] leading-[1.7] text-[#5C574F]">
                    {project.shortDescription}
                  </p>
                </div>
              </div>

              {/* Card Actions */}
              <div className="flex flex-wrap items-center justify-between gap-3 px-6 pt-2 pb-6 sm:px-7 sm:pb-7">
                <a
                  href={project.linkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={`inline-flex min-h-[42px] items-center gap-1.5 rounded-xl px-4 py-2 text-xs font-medium whitespace-nowrap shrink-0 transition-colors ${
                    isFeatured
                      ? 'bg-[#1F1E1C] text-[#FCFBF8] hover:bg-[#35332F]'
                      : 'border border-[#1F1E1C]/15 bg-[#FCFBF8] text-[#1F1E1C] hover:border-[#C9A255] hover:bg-[#F4ECD8]/65'
                  }`}
                >
                  <span>{project.linkLabel}</span>
                  <ArrowUpRight
                    className={`h-3.5 w-3.5 ${isFeatured ? 'text-[#C9A255]' : 'text-[#7A5C22]'}`}
                  />
                </a>

                <button
                  type="button"
                  onClick={() => onSelectProject(project)}
                  className="inline-flex min-h-[42px] cursor-pointer items-center gap-1.5 rounded-xl px-3 py-2 text-xs font-medium text-[#5C574F] whitespace-nowrap shrink-0 transition-colors hover:bg-[#FCFBF8]/80 hover:text-[#1F1E1C]"
                >
                  <BookOpen className="h-3.5 w-3.5 text-[#7A5C22]" />
                  <span>Đọc câu chuyện</span>
                </button>
              </div>
            </article>
          );
        })}
      </div>
    </section>
  );
}
