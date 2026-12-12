import { useEffect, useState, type FormEvent } from 'react';
import { Check, Copy, Mail, Send, X } from 'lucide-react';
import { CONTACT_EMAIL } from '../data/portfolio';

interface SayHelloModalProps {
  open: boolean;
  onClose: () => void;
}

const TOPICS = [
  'Hợp tác dự án & sản phẩm',
  'Góp ý cho Góc Phố Việt / Vibe Camera',
  'Trao đổi về dự án Game 2.5D',
  'Kết nối & trò chuyện Indie Dev',
];

export function SayHelloModal({ open, onClose }: SayHelloModalProps) {
  const [selectedTopic, setSelectedTopic] = useState(TOPICS[0]);
  const [senderName, setSenderName] = useState('');
  const [message, setMessage] = useState('');
  const [copied, setCopied] = useState(false);

  useEffect(() => {
    if (!open) return;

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
  }, [open, onClose]);

  if (!open) return null;

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(CONTACT_EMAIL);
      setCopied(true);
      window.setTimeout(() => setCopied(false), 2400);
    } catch {
      setCopied(false);
    }
  };

  const handleComposeEmail = (event: FormEvent) => {
    event.preventDefault();
    const subject = `[Portfolio] ${selectedTopic}${senderName.trim() ? ` — từ ${senderName.trim()}` : ''}`;
    const bodyLines = [
      'Chào Phong,',
      '',
      message.trim() || 'Mình vừa ghé thăm portfolio của bạn và rất muốn kết nối trao đổi thêm.',
      '',
      senderName.trim() ? `Thân mến,\n${senderName.trim()}` : 'Thân mến,',
    ];
    const mailtoHref = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(bodyLines.join('\n'))}`;
    window.location.href = mailtoHref;
  };

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="say-hello-title"
      onClick={onClose}
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F1E1C]/55 p-4 backdrop-blur-sm sm:p-6"
    >
      <div
        onClick={(event) => event.stopPropagation()}
        className="w-full max-w-lg overflow-hidden rounded-2xl border border-[#E5DFD3] bg-[#FCFBF8] shadow-[0_24px_60px_rgba(31,30,28,0.22)]"
      >
        <div className="flex items-start justify-between gap-4 border-b border-[#E5DFD3] px-6 py-5">
          <div>
            <p className="text-xs font-medium text-[#7A5C22]">✦ Sẵn sàng kết nối &amp; hợp tác</p>
            <h2
              id="say-hello-title"
              className="mt-1 font-display text-2xl font-medium text-[#1F1E1C]"
            >
              Say Hello 👋
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Đóng hộp thoại gửi lời chào"
            className="inline-flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#E5DFD3] bg-[#F2EFE8] text-[#1F1E1C] transition-colors hover:border-[#C9A255]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        <form onSubmit={handleComposeEmail} className="space-y-5 p-6">
          {/* Direct Email Copy Strip */}
          <div className="flex flex-wrap items-center justify-between gap-3 rounded-xl border border-[#E5DFD3] bg-[#F2EFE8] px-4 py-3">
            <div className="flex items-center gap-2.5 min-w-0">
              <Mail className="h-4 w-4 shrink-0 text-[#7A5C22]" />
              <span className="truncate text-sm font-medium text-[#1F1E1C]">{CONTACT_EMAIL}</span>
            </div>
            <button
              type="button"
              onClick={handleCopy}
              className="inline-flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#E5DFD3] bg-[#FCFBF8] px-3 py-1.5 text-xs font-medium text-[#1F1E1C] transition-colors hover:border-[#C9A255]"
            >
              {copied ? (
                <>
                  <Check className="h-3.5 w-3.5 text-[#7A5C22]" />
                  <span>Đã sao chép</span>
                </>
              ) : (
                <>
                  <Copy className="h-3.5 w-3.5 text-[#7A5C22]" />
                  <span>Sao chép email</span>
                </>
              )}
            </button>
          </div>

          {/* Topic Selector */}
          <div>
            <span className="block text-xs font-medium text-[#5C574F]">Chủ đề trò chuyện</span>
            <div className="mt-2 grid grid-cols-1 gap-2 sm:grid-cols-2">
              {TOPICS.map((topic) => {
                const active = selectedTopic === topic;
                return (
                  <button
                    key={topic}
                    type="button"
                    onClick={() => setSelectedTopic(topic)}
                    className={`cursor-pointer rounded-xl border px-3 py-2.5 text-left text-xs font-medium transition-all ${
                      active
                        ? 'border-[#C9A255] bg-[#F4ECD8]/75 text-[#1F1E1C]'
                        : 'border-[#E5DFD3] bg-[#FCFBF8] text-[#5C574F] hover:border-[#CFC7B7] hover:text-[#1F1E1C]'
                    }`}
                  >
                    {topic}
                  </button>
                );
              })}
            </div>
          </div>

          {/* Name Input */}
          <div>
            <label htmlFor="hello-name" className="block text-xs font-medium text-[#5C574F]">
              Tên của bạn (tùy chọn)
            </label>
            <input
              id="hello-name"
              type="text"
              value={senderName}
              onChange={(event) => setSenderName(event.target.value)}
              placeholder="Ví dụ: Minh Anh"
              className="mt-1.5 w-full rounded-xl border border-[#E5DFD3] bg-[#FCFBF8] px-3.5 py-2.5 text-sm text-[#1F1E1C] placeholder:text-[#9A9387] focus:border-[#C9A255] focus:outline-none"
            />
          </div>

          {/* Message Input */}
          <div>
            <label htmlFor="hello-message" className="block text-xs font-medium text-[#5C574F]">
              Lời nhắn ngắn gửi Phong
            </label>
            <textarea
              id="hello-message"
              rows={3}
              value={message}
              onChange={(event) => setMessage(event.target.value)}
              placeholder="Chia sẻ ngắn gọn ý tưởng, câu hỏi hoặc dự án bạn muốn trao đổi..."
              className="mt-1.5 w-full resize-none rounded-xl border border-[#E5DFD3] bg-[#FCFBF8] px-3.5 py-2.5 text-sm leading-relaxed text-[#1F1E1C] placeholder:text-[#9A9387] focus:border-[#C9A255] focus:outline-none"
            />
          </div>

          <div className="flex flex-wrap items-center justify-end gap-3 pt-1">
            <button
              type="button"
              onClick={onClose}
              className="inline-flex min-h-[42px] cursor-pointer items-center rounded-xl border border-[#E5DFD3] bg-[#F2EFE8] px-4 py-2 text-xs font-medium text-[#1F1E1C] transition-colors hover:border-[#C9A255]"
            >
              Đóng
            </button>
            <button
              type="submit"
              className="inline-flex min-h-[42px] cursor-pointer items-center gap-2 rounded-xl bg-[#1F1E1C] px-5 py-2 text-xs font-medium text-[#FCFBF8] transition-colors hover:bg-[#35332F]"
            >
              <Send className="h-3.5 w-3.5 text-[#C9A255]" />
              <span>Mở ứng dụng Email để gửi</span>
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
