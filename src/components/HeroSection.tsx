import { ArrowDownRight, Mail } from 'lucide-react';
import { HERO_PORTRAIT } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface HeroSectionProps {
  onOpenSayHello: () => void;
}

export function HeroSection({ onOpenSayHello }: HeroSectionProps) {
  return (
    <section
      id="top"
      className="px-5 pt-10 pb-10 sm:px-8 sm:pt-14 sm:pb-12 lg:px-12 lg:pt-16 lg:pb-14"
    >
      <div className="grid grid-cols-1 items-stretch gap-8 lg:grid-cols-12 lg:gap-12">
        {/* Left Column: Editorial Headline, Friendly Bio, Handwritten Note & CTA */}
        <div className="flex flex-col justify-between lg:col-span-7">
          <div>
            <p className="text-xs font-medium tracking-[0.02em] text-[#7A5C22]">
              Xin chào, tôi là Nguyễn Thanh Phong · Indie Developer &amp; Digital Creator
            </p>

            <h1 className="mt-4 max-w-2xl font-display text-[clamp(2.15rem,4.1vw,3.55rem)] font-medium leading-[1.12] tracking-[-0.02em] text-[#1F1E1C] text-balance">
              Kiến tạo những sản phẩm số tinh tế, lấy trải nghiệm con người làm trung tâm.
            </h1>

            <p className="mt-6 max-w-[60ch] text-[15.5px] leading-[1.75] text-[#5C574F] sm:text-base">
              Tôi yêu cảm giác biến những ý tưởng gần gũi ngoài đời thật thành ứng dụng iOS và trò
              chơi mô phỏng ấm áp. Từ ly cà phê phin đầu ngõ đến cuộn phim 35mm hoài niệm, mỗi sản
              phẩm đều được chăm chút từ chi tiết nhỏ nhất để mang lại sự dễ chịu khi bạn chạm vào
              mỗi ngày.
            </p>

            {/* Handwritten "Crafted with care" note + graceful curved SVG arrow */}
            <div className="mt-5 flex items-start gap-2.5 pl-1">
              <span className="font-handwritten text-[26px] leading-none text-[#8C6B29] -rotate-2 select-none">
                Crafted with care
              </span>
              <svg
                aria-hidden="true"
                viewBox="0 0 88 38"
                fill="none"
                className="mt-1 h-8 w-20 shrink-0 text-[#C9A255]"
              >
                <path
                  d="M4 8C24 4 46 6 61 17C69 23 73 28 76 33"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeDasharray="1 0"
                />
                <path
                  d="M67 31.5L76.5 34L77.5 24.5"
                  stroke="currentColor"
                  strokeWidth="1.75"
                  strokeLinecap="round"
                  strokeLinejoin="round"
                />
              </svg>
            </div>
          </div>

          {/* Primary Action & Quiet Secondary Text Action */}
          <div className="mt-8 flex flex-wrap items-center gap-4 pt-2 sm:mt-10">
            <a
              href="#du-an"
              className="inline-flex min-h-[46px] items-center gap-2 rounded-xl bg-[#1F1E1C] px-6 py-3 text-sm font-medium text-[#FCFBF8] whitespace-nowrap shrink-0 transition-all duration-200 hover:bg-[#35332F] active:scale-[0.99]"
            >
              <span>Khám phá dự án</span>
              <ArrowDownRight className="h-4 w-4 text-[#C9A255]" />
            </a>

            <button
              type="button"
              onClick={onOpenSayHello}
              className="inline-flex min-h-[46px] cursor-pointer items-center gap-2 rounded-xl border border-[#E5DFD3] bg-[#F2EFE8]/75 px-5 py-3 text-sm font-medium text-[#1F1E1C] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#C9A255] hover:bg-[#F4ECD8]/70"
            >
              <Mail className="h-4 w-4 text-[#7A5C22]" />
              <span>Trò chuyện cùng Phong</span>
            </button>
          </div>
        </div>

        {/* Right Column: Rounded Portrait Card + Floating Focus Badge */}
        <div className="lg:col-span-5">
          <div className="relative flex h-full min-h-[380px] flex-col overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#F2EFE8] sm:min-h-[440px]">
            <ResilientImage
              src={HERO_PORTRAIT.src}
              alt={HERO_PORTRAIT.alt}
              fallbackTitle="Nguyễn Thanh Phong"
              loading="eager"
              className="h-full w-full object-cover object-top"
            />

            {/* Measured bottom contrast scrim for seamless floating badge legibility */}
            <div
              aria-hidden="true"
              className="pointer-events-none absolute inset-x-0 bottom-0 h-44 bg-gradient-to-t from-[#1F1E1C]/55 via-[#1F1E1C]/15 to-transparent"
            />

            {/* Floating Focus Badge */}
            <div className="absolute inset-x-4 bottom-4 sm:inset-x-5 sm:bottom-5">
              <div className="rounded-xl border border-[#C9A255]/55 bg-[#FCFBF8]/94 px-4 py-3.5 shadow-[0_8px_24px_rgba(31,30,28,0.10)] backdrop-blur-md">
                <p className="text-[13px] leading-[1.55] text-[#1F1E1C]">
                  <span className="font-semibold text-[#8C6B29]">✦ Đang tập trung vào:</span>{' '}
                  Phát triển hệ sinh thái game 2.5D &amp; mở rộng ứng dụng Vibe Camera trên App
                  Store.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
