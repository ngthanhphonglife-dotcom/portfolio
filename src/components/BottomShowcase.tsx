import { useState } from 'react';
import { Check, Copy, Mail, MessageSquare } from 'lucide-react';
import { CHANNELS, CONTACT_EMAIL, INCUBATING_PROJECTS } from '../data/portfolio';
import { ResilientImage } from './ResilientImage';

interface BottomShowcaseProps {
  onOpenSayHello: () => void;
}

export function BottomShowcase({ onOpenSayHello }: BottomShowcaseProps) {
  const [copiedEmail, setCopiedEmail] = useState(false);
  const incubating = INCUBATING_PROJECTS[0];
  const emailChannel = CHANNELS[0];

  const handleCopyEmail = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopiedEmail(true);
      window.setTimeout(() => setCopiedEmail(false), 2400);
    } catch {
      setCopiedEmail(false);
    }
  };

  return (
    <section className="border-t border-[#E5DFD3] px-5 py-14 sm:px-8 sm:py-16 lg:px-12 lg:py-20">
      <div className="grid grid-cols-1 items-stretch gap-6 lg:grid-cols-12 lg:gap-8">
        {/* Left Card: Dự án đang ấp ủ (Game 2.5D Văn hóa & Tu tiên) */}
        <div
          id="dang-phat-trien"
          className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-[#F2EFE8] p-6 sm:p-8 lg:col-span-7"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.03em] text-[#7A5C22]">
              Đang phát triển · Phòng thử nghiệm
            </p>
            <h2 className="mt-2 font-display text-[1.65rem] font-medium leading-tight tracking-[-0.015em] text-[#1F1E1C] sm:text-[1.9rem]">
              Dự án đang ấp ủ
            </h2>

            {incubating && (
              <>
                <div className="mt-5 overflow-hidden rounded-xl border border-[#E5DFD3] bg-[#EAE5DA]">
                  <ResilientImage
                    src={incubating.imageSrc}
                    alt={incubating.imageAlt}
                    fallbackTitle={incubating.title}
                    className="aspect-[16/9] w-full object-cover"
                  />
                </div>

                <div className="mt-6">
                  <p className="text-xs font-medium text-[#7A5C22]">{incubating.stage}</p>
                  <h3 className="mt-1 font-display text-xl font-medium text-[#1F1E1C] sm:text-[1.35rem]">
                    {incubating.title}
                  </h3>
                  <p className="mt-2.5 text-[14.5px] leading-[1.7] text-[#5C574F]">
                    {incubating.summary}
                  </p>

                  <ul className="mt-5 space-y-2.5 border-t border-[#E5DFD3] pt-4 text-[13.5px] leading-relaxed text-[#5C574F]">
                    {incubating.studioNotes.map((note) => (
                      <li key={note} className="flex items-start gap-2.5">
                        <span
                          aria-hidden="true"
                          className="mt-1.5 h-1.5 w-1.5 shrink-0 rounded-full bg-[#C9A255]"
                        />
                        <span>{note}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </>
            )}
          </div>
        </div>

        {/* Right Card: Kết nối trực tiếp qua Email */}
        <div
          id="ket-noi"
          className="scroll-mt-24 flex flex-col justify-between rounded-2xl border border-[#E5DFD3] bg-[#F2EFE8] p-6 sm:p-8 lg:col-span-5"
        >
          <div>
            <p className="text-xs font-medium tracking-[0.03em] text-[#7A5C22]">
              Kết nối &amp; Hợp tác
            </p>
            <h2 className="mt-2 font-display text-[1.65rem] font-medium leading-tight tracking-[-0.015em] text-[#1F1E1C] sm:text-[1.9rem]">
              Kết nối trực tiếp
            </h2>
            <p className="mt-3 text-[14.5px] leading-[1.7] text-[#5C574F]">
              Luôn vui khi nhận được lời chào, góp ý cho Góc Phố Việt &amp; Vibe Camera hoặc trao
              đổi ý tưởng hợp tác sản phẩm mới.
            </p>

            {emailChannel && (
              <div className="mt-7 border-y border-[#E5DFD3] py-6">
                <p className="text-xs font-medium text-[#7A5C22]">Liên hệ trực tiếp qua Email</p>
                <a
                  href={emailChannel.href}
                  className="mt-2 block break-all font-display text-lg font-medium text-[#1F1E1C] transition-colors hover:text-[#7A5C22] sm:text-[1.2rem]"
                >
                  {emailChannel.handle}
                </a>
                <p className="mt-2 text-[13.5px] leading-relaxed text-[#5C574F]">
                  {emailChannel.description}
                </p>

                <div className="mt-5 flex flex-wrap items-center gap-2.5">
                  <button
                    type="button"
                    onClick={handleCopyEmail}
                    className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl border border-[#E5DFD3] bg-[#FCFBF8] px-4 py-2 text-xs font-medium text-[#1F1E1C] transition-colors hover:border-[#C9A255] hover:bg-[#F4ECD8]/65"
                  >
                    {copiedEmail ? (
                      <>
                        <Check className="h-3.5 w-3.5 text-[#7A5C22]" />
                        <span>Đã sao chép email</span>
                      </>
                    ) : (
                      <>
                        <Copy className="h-3.5 w-3.5 text-[#7A5C22]" />
                        <span>Sao chép địa chỉ email</span>
                      </>
                    )}
                  </button>

                  <a
                    href={emailChannel.href}
                    className="inline-flex min-h-[42px] items-center gap-2 rounded-xl border border-[#E5DFD3] bg-[#FCFBF8] px-4 py-2 text-xs font-medium text-[#1F1E1C] transition-colors hover:border-[#C9A255] hover:bg-[#F4ECD8]/65"
                  >
                    <Mail className="h-3.5 w-3.5 text-[#7A5C22]" />
                    <span>Mở ứng dụng Mail</span>
                  </a>
                </div>
              </div>
            )}

            <p className="mt-6 text-[13.5px] leading-[1.7] text-[#5C574F]">
              Thường phản hồi trong vòng 24 giờ cho các trao đổi về sản phẩm iOS, hợp tác sáng tạo
              hoặc góp ý tính năng mới.
            </p>
          </div>

          <div className="mt-8 pt-2">
            <button
              type="button"
              onClick={onOpenSayHello}
              className="flex min-h-[46px] w-full cursor-pointer items-center justify-center gap-2 rounded-xl bg-[#1F1E1C] px-5 py-3 text-sm font-medium text-[#FCFBF8] transition-colors hover:bg-[#35332F]"
            >
              <MessageSquare className="h-4 w-4 text-[#C9A255]" />
              <span>Say Hello 👋 · Gửi lời nhắn nhanh</span>
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
