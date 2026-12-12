import { CORE_PILLARS } from '../data/portfolio';

export function MetricsStrip() {
  return (
    <section
      aria-label="Ba cam kết cốt lõi trong từng sản phẩm"
      className="border-y border-[#E5DFD3] bg-[#F2EFE8]/45 px-5 sm:px-8 lg:px-12"
    >
      <div className="grid grid-cols-1 divide-y divide-[#E5DFD3] sm:grid-cols-3 sm:divide-x sm:divide-y-0">
        {CORE_PILLARS.map((pillar, idx) => (
          <div
            key={pillar.index}
            className={`py-7 sm:py-8 ${
              idx === 0
                ? 'sm:pr-8'
                : idx === 1
                  ? 'sm:px-8'
                  : 'sm:pl-8'
            }`}
          >
            <div className="flex items-center gap-2.5 text-xs font-medium text-[#7A5C22]">
              <span className="tabular-figures font-semibold">{pillar.index}</span>
              <span aria-hidden="true">·</span>
              <span>Nguyên tắc chế tác</span>
            </div>
            <h2 className="mt-2 font-display text-[1.1rem] font-semibold leading-snug text-[#1F1E1C]">
              {pillar.title}
            </h2>
            <p className="mt-2 text-[13.5px] leading-[1.68] text-[#5C574F]">
              {pillar.description}
            </p>
          </div>
        ))}
      </div>
    </section>
  );
}
