import { useState } from 'react';
import { Menu, X } from 'lucide-react';

interface NavbarProps {
  onOpenSayHello: () => void;
}

const NAV_LINKS = [
  { label: 'Dự án đã làm', href: '#du-an' },
  { label: 'Đang phát triển', href: '#dang-phat-trien' },
  { label: 'Hành trình', href: '#hanh-trinh' },
  { label: 'Kết nối', href: '#ket-noi' },
];

export function Navbar({ onOpenSayHello }: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  const handleSayHelloClick = () => {
    setMobileOpen(false);
    onOpenSayHello();
  };

  return (
    <header className="sticky top-0 z-30 border-b border-[#E5DFD3] bg-[#FCFBF8]/92 backdrop-blur-md">
      <div className="flex items-center justify-between gap-4 px-5 py-3.5 sm:px-8 xl:px-10">
        {/* Zone 1: Brand Monogram + Name */}
        <a
          href="#top"
          className="group flex items-center gap-3 whitespace-nowrap shrink-0 focus-visible:outline-none"
        >
          <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-xl border border-[#C9A255]/60 bg-[#F4ECD8]/70 font-display text-sm font-semibold tracking-tight text-[#1F1E1C] transition-colors duration-200 group-hover:border-[#C9A255] group-hover:bg-[#F4ECD8]">
            NP
          </span>
          <span className="text-sm font-medium tracking-[-0.01em] text-[#1F1E1C]">
            <span className="font-semibold">Nguyễn Thanh Phong</span>
            <span className="hidden sm:inline text-[#5C574F]"> — Indie Dev &amp; Creator</span>
          </span>
        </a>

        {/* Zone 2: Center Navigation Links */}
        <nav
          aria-label="Điều hướng chính"
          className="hidden xl:flex items-center gap-5 text-[13.5px] font-medium text-[#5C574F]"
        >
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="relative py-1 whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1F1E1C] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C9A255] after:transition-all after:duration-200 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
          <button
            type="button"
            onClick={handleSayHelloClick}
            className="relative cursor-pointer py-1 whitespace-nowrap shrink-0 text-[#1F1E1C] transition-colors duration-150 hover:text-[#7A5C22] after:absolute after:bottom-0 after:left-0 after:h-[1.5px] after:w-0 after:bg-[#C9A255] after:transition-all after:duration-200 hover:after:w-full"
          >
            Say Hello 👋
          </button>
        </nav>

        {/* Zone 3: Champagne-Gold Status Pill & Mobile Menu Toggle */}
        <div className="flex items-center gap-2.5 shrink-0">
          <button
            type="button"
            onClick={handleSayHelloClick}
            className="hidden sm:inline-flex cursor-pointer items-center gap-2 rounded-full border border-[#C9A255]/75 bg-[#F4ECD8] px-4 py-2 text-xs font-medium text-[#5C4415] whitespace-nowrap shrink-0 transition-all duration-200 hover:border-[#C9A255] hover:bg-[#EFE2C2] hover:text-[#1F1E1C]"
          >
            <span aria-hidden="true" className="text-[#A88235] text-[11px]">
              ✦
            </span>
            <span>Sẵn sàng kết nối &amp; hợp tác</span>
          </button>

          <button
            type="button"
            onClick={() => setMobileOpen((prev) => !prev)}
            aria-expanded={mobileOpen}
            aria-label={mobileOpen ? 'Đóng menu điều hướng' : 'Mở menu điều hướng'}
            className="inline-flex h-10 w-10 cursor-pointer items-center justify-center rounded-xl border border-[#E5DFD3] bg-[#F2EFE8]/70 text-[#1F1E1C] transition-colors hover:border-[#C9A255] xl:hidden"
          >
            {mobileOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Responsive Navigation Drawer */}
      {mobileOpen && (
        <div className="border-t border-[#E5DFD3] bg-[#FCFBF8] px-5 py-4 sm:px-8 xl:hidden">
          <nav aria-label="Điều hướng di động" className="flex flex-col gap-1">
            {NAV_LINKS.map((item) => (
              <a
                key={item.href}
                href={item.href}
                onClick={() => setMobileOpen(false)}
                className="flex min-h-[44px] items-center rounded-xl px-3 text-sm font-medium text-[#1F1E1C] transition-colors hover:bg-[#F2EFE8]"
              >
                {item.label}
              </a>
            ))}
            <button
              type="button"
              onClick={handleSayHelloClick}
              className="flex min-h-[44px] cursor-pointer items-center justify-between rounded-xl px-3 text-left text-sm font-medium text-[#1F1E1C] transition-colors hover:bg-[#F2EFE8]"
            >
              <span>Say Hello 👋</span>
              <span className="text-xs text-[#7A5C22]">Gửi lời nhắn</span>
            </button>
            <div className="mt-2 pt-2 border-t border-[#E5DFD3] sm:hidden">
              <button
                type="button"
                onClick={handleSayHelloClick}
                className="flex min-h-[44px] w-full cursor-pointer items-center justify-center gap-2 rounded-full border border-[#C9A255]/75 bg-[#F4ECD8] px-4 py-2 text-xs font-medium text-[#5C4415]"
              >
                <span aria-hidden="true" className="text-[#A88235]">
                  ✦
                </span>
                <span>Sẵn sàng kết nối &amp; hợp tác</span>
              </button>
            </div>
          </nav>
        </div>
      )}
    </header>
  );
}
