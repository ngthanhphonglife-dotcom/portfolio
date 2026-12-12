import { useState } from 'react';
import { ArrowLeft, ArrowRight } from 'lucide-react';
import { CRAFT_STEPS } from '../data/portfolio';

export function JourneySection() {
  const [activeIndex, setActiveIndex] = useState(0);
  const currentStep = CRAFT_STEPS[activeIndex];

  const handlePrev = () => {
    setActiveIndex((prev) => (prev === 0 ? CRAFT_STEPS.length - 1 : prev - 1));
  };

  const handleNext = () => {
    setActiveIndex((prev) => (prev === CRAFT_STEPS.length - 1 ? 0 : prev + 1));
  };

  return (
    <section
      id="hanh-trinh"
      className="scroll-mt-20 border-t border-[#E5DFD3] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20"
    >
      {/* Header Row */}
      <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
        <div>
          <p className="text-xs font-medium tracking-[0.03em] text-[#7A5C22]">
            Hành trình chế tác · Góc nhìn Indie
          </p>
          <h2 className="mt-2 font-display text-[clamp(1.7rem,2.9vw,2.35rem)] font-medium leading-[1.18] tracking-[-0.02em] text-[#1F1E1C] text-balance">
            Cách một ý tưởng nhỏ trở thành sản phẩm hoàn chỉnh
          </h2>
        </div>

        <div className="flex items-center gap-2 self-start sm:self-auto">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Xem bước trước"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5DFD3] bg-[#F2EFE8] text-[#1F1E1C] transition-colors hover:border-[#C9A255] hover:bg-[#F4ECD8]/70"
          >
            <ArrowLeft className="h-4 w-4" />
          </button>
          <span className="tabular-figures min-w-[3.5rem] text-center text-xs font-medium text-[#5C574F]">
            {currentStep.stepNumber} / 0{CRAFT_STEPS.length}
          </span>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Xem bước tiếp theo"
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5DFD3] bg-[#F2EFE8] text-[#1F1E1C] transition-colors hover:border-[#C9A255] hover:bg-[#F4ECD8]/70"
          >
            <ArrowRight className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Interactive Split Craft Notebook */}
      <div className="mt-8 overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#F2EFE8]">
        <div className="grid grid-cols-1 lg:grid-cols-12">
          {/* Left Interactive Step Selector */}
          <div
            role="tablist"
            aria-label="Các bước trong quy trình sáng tạo"
            className="divide-y divide-[#E5DFD3] border-b border-[#E5DFD3] lg:col-span-4 lg:border-r lg:border-b-0"
          >
            {CRAFT_STEPS.map((step, index) => {
              const isActive = index === activeIndex;
              return (
                <button
                  key={step.id}
                  type="button"
                  role="tab"
                  aria-selected={isActive}
                  onClick={() => setActiveIndex(index)}
                  className={`flex w-full cursor-pointer items-center justify-between gap-4 px-5 py-4 text-left transition-colors duration-150 sm:px-6 sm:py-5 ${
                    isActive
                      ? 'bg-[#FCFBF8] text-[#1F1E1C]'
                      : 'bg-transparent text-[#5C574F] hover:bg-[#FCFBF8]/55 hover:text-[#1F1E1C]'
                  }`}
                >
                  <div className="flex items-baseline gap-3.5 min-w-0">
                    <span
                      className={`font-display tabular-figures text-base font-medium transition-colors ${
                        isActive ? 'text-[#8C6B29]' : 'text-[#9A9387]'
                      }`}
                    >
                      {step.stepNumber}
                    </span>
                    <span className="truncate text-[14.5px] font-semibold">
                      {step.shortTitle}
                    </span>
                  </div>

                  <span
                    aria-hidden="true"
                    className={`text-xs transition-opacity ${
                      isActive ? 'text-[#C9A255] opacity-100' : 'opacity-0'
                    }`}
                  >
                    ✦
                  </span>
                </button>
              );
            })}
          </div>

          {/* Right Active Step Story Panel */}
          <div
            role="tabpanel"
            aria-label={currentStep.shortTitle}
            className="flex flex-col justify-between bg-[#FCFBF8] p-6 sm:p-8 lg:col-span-8 lg:p-10"
          >
            <div>
              <div className="flex flex-wrap items-center gap-2 text-xs font-medium text-[#7A5C22]">
                <span className="tabular-figures">Bước {currentStep.stepNumber}</span>
                <span aria-hidden="true">·</span>
                <span>{currentStep.shortTitle}</span>
              </div>

              <h3 className="mt-3 max-w-2xl font-display text-[1.5rem] font-medium leading-[1.25] tracking-[-0.015em] text-[#1F1E1C] text-balance sm:text-[1.85rem]">
                {currentStep.headline}
              </h3>

              <p className="mt-4 max-w-[64ch] text-[15px] leading-[1.75] text-[#5C574F]">
                {currentStep.summary}
              </p>

              <div className="mt-6 border-t border-[#E5DFD3] pt-5">
                <p className="text-xs font-medium text-[#7A5C22]">Nguyên tắc giữ vững</p>
                <p className="mt-1.5 text-[14.5px] leading-[1.68] text-[#1F1E1C]">
                  {currentStep.principle}
                </p>
              </div>
            </div>

            <div className="mt-8 flex flex-col gap-4 border-t border-[#E5DFD3] pt-5 sm:flex-row sm:items-end sm:justify-between">
              <p className="font-handwritten-vi text-[18px] leading-snug text-[#8C6B29]">
                {currentStep.handwrittenNote}
              </p>

              <div className="flex flex-wrap items-center gap-x-2 gap-y-1 text-xs font-medium text-[#5C574F]">
                {currentStep.tools.map((tool, idx) => (
                  <span key={tool} className="inline-flex items-center gap-2">
                    {idx > 0 && <span aria-hidden="true">·</span>}
                    <span>{tool}</span>
                  </span>
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
