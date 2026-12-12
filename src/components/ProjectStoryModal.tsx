import { useEffect, useState } from 'react';
import { ArrowUpRight, X } from 'lucide-react';
import type { ProjectItem } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface ProjectStoryModalProps {
  project: ProjectItem | null;
  onClose: () => void;
}

export function ProjectStoryModal({ project, onClose }: ProjectStoryModalProps) {
  const [activeShotIndex, setActiveShotIndex] = useState(0);

  useEffect(() => {
    setActiveShotIndex(0);
  }, [project?.id]);

  useEffect(() => {
    if (!project) return;

    const handleKeyDown = (event: KeyboardEvent) => {
      if (event.key === 'Escape') {
        onClose();
      }
    };

    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', handleKeyDown);

    return () => {
      document.body.style.overflow = previousOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [project, onClose]);

  if (!project) return null;

  const activeShot = project.screenshots[activeShotIndex] ?? project.screenshots[0];

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="project-story-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1E1C]/55 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-2xl border border-[#E5DFD3] bg-[#FCFBF8] shadow-[0_24px_60px_rgba(31,30,28,0.22)]"
      >
        {/* Top Close Bar */}
        <div className="sticky top-0 z-10 flex items-center justify-between border-b border-[#E5DFD3] bg-[#FCFBF8]/95 px-6 py-4 backdrop-blur-md">
          <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#5C574F]">
            <span className="font-semibold text-[#7A5C22]">Câu chuyện sản phẩm</span>
            <span aria-hidden="true">·</span>
            <span>
              {project.indexLabel} / {project.title}
            </span>
            <span aria-hidden="true">·</span>
            <span className="tabular-figures">{project.year}</span>
          </div>

          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng cửa sổ câu chuyện sản phẩm"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E5DFD3] bg-[#F2EFE8] text-[#1F1E1C] transition-colors hover:border-[#C9A255]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {/* Authentic App Store Screenshot Gallery */}
        <div className="border-b border-[#E5DFD3] bg-gradient-to-b from-[#F2EFE8] to-[#EAE4D8] px-6 py-7 sm:px-8">
          <div className="grid grid-cols-3 gap-3 sm:gap-5">
            {project.screenshots.map((shot, idx) => {
              const isSelected = idx === activeShotIndex;
              return (
                <button
                  key={shot.src}
                  type="button"
                  onClick={() => setActiveShotIndex(idx)}
                  aria-pressed={isSelected}
                  className={`cursor-pointer overflow-hidden rounded-[18px] border bg-[#FCFBF8] transition-all duration-200 ${
                    isSelected
                      ? 'border-[#C9A255] ring-2 ring-[#C9A255]/35 shadow-[0_14px_30px_rgba(31,30,28,0.16)] -translate-y-1'
                      : 'border-[#1F1E1C]/12 opacity-85 hover:opacity-100'
                  }`}
                >
                  <ResilientImage
                    src={shot.src}
                    alt={shot.caption}
                    fallbackTitle={project.title}
                    className="aspect-[9/19.5] w-full object-cover"
                  />
                </button>
              );
            })}
          </div>
          {activeShot && (
            <p className="mt-4 text-center text-xs font-medium text-[#5C574F]">
              Ảnh chụp App Store ({activeShotIndex + 1}/{project.screenshots.length}) ·{' '}
              {activeShot.caption}
            </p>
          )}
        </div>

        {/* Story Content */}
        <div className="p-6 sm:p-8">
          <div className="flex items-center gap-3.5">
            <ResilientImage
              src={project.iconSrc}
              alt={`Biểu tượng ứng dụng ${project.title}`}
              fallbackTitle={project.title}
              className="h-14 w-14 shrink-0 rounded-[14px] border border-[#E5DFD3] object-cover shadow-xs"
            />
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#7A5C22]">
                {project.metaTags.map((tag, index) => (
                  <span key={tag} className="inline-flex items-center gap-2">
                    {index > 0 && <span aria-hidden="true">·</span>}
                    <span>{tag}</span>
                  </span>
                ))}
              </div>
              <h2
                id="project-story-title"
                className="mt-1 font-display text-2xl font-medium text-[#1F1E1C] sm:text-[1.75rem]"
              >
                {project.indexLabel} / {project.title}
              </h2>
              <p className="text-sm font-medium text-[#5C574F]">{project.subtitle}</p>
            </div>
          </div>

          <div className="mt-6 grid grid-cols-1 gap-6 border-t border-[#E5DFD3] pt-6 sm:grid-cols-2">
            <div>
              <h3 className="font-display text-base font-medium text-[#1F1E1C]">
                Bối cảnh hình thành
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-[#5C574F]">
                {project.storyContext}
              </p>
            </div>
            <div>
              <h3 className="font-display text-base font-medium text-[#1F1E1C]">
                Triết lý trải nghiệm
              </h3>
              <p className="mt-2 text-[14.5px] leading-[1.7] text-[#5C574F]">
                {project.designPhilosophy}
              </p>
            </div>
          </div>

          <div className="mt-6 border-t border-[#E5DFD3] pt-6">
            <h3 className="font-display text-base font-medium text-[#1F1E1C]">
              Điểm nhấn chế tác
            </h3>
            <ul className="mt-3 space-y-2.5 text-[14.5px] leading-relaxed text-[#5C574F]">
              {project.highlights.map((highlight) => (
                <li key={highlight} className="flex items-start gap-2.5">
                  <span
                    aria-hidden="true"
                    className="mt-2 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A255]"
                  />
                  <span>{highlight}</span>
                </li>
              ))}
            </ul>
            <p className="mt-4 text-xs font-medium text-[#7A5C22]">{project.stackNote}</p>
          </div>

          <div className="mt-8 flex flex-wrap items-center justify-between gap-3 border-t border-[#E5DFD3] pt-6">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] cursor-pointer items-center rounded-xl border border-[#E5DFD3] bg-[#F2EFE8] px-4 py-2 text-xs font-medium text-[#1F1E1C] transition-colors hover:border-[#C9A255]"
            >
              Quay lại danh sách
            </button>

            <div className="flex flex-wrap items-center gap-2.5">
              {project.secondaryLinkUrl && project.secondaryLinkLabel && (
                <a
                  href={project.secondaryLinkUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex min-h-[42px] items-center gap-1.5 rounded-xl border border-[#C9A255]/75 bg-[#F4ECD8]/70 px-4 py-2 text-xs font-medium text-[#1F1E1C] transition-colors hover:bg-[#F4ECD8]"
                >
                  <span>{project.secondaryLinkLabel}</span>
                  <ArrowUpRight className="h-3.5 w-3.5 text-[#7A5C22]" />
                </a>
              )}

              <a
                href={project.linkUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex min-h-[42px] items-center gap-2 rounded-xl bg-[#1F1E1C] px-5 py-2.5 text-xs font-medium text-[#FCFBF8] transition-colors hover:bg-[#35332F]"
              >
                <span>{project.linkLabel}</span>
                <ArrowUpRight className="h-4 w-4 text-[#C9A255]" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
