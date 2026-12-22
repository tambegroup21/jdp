import { useEffect, useState } from 'react';
import { AnimatePresence, motion } from 'framer-motion';
import { Check, Copy, ExternalLink, MessageCircle, X } from 'lucide-react';
import { BUSINESS_CONFIG } from '../config/business';
import { formatWhatsAppUrl } from '../shared/quotation';
import type { LocaleContent } from '../data/content';

interface WhatsAppWidgetProps {
  content: LocaleContent['whatsapp'];
  onGoToForm: () => void;
  externalOpen?: boolean;
  onExternalClose?: () => void;
}

export function WhatsAppWidget({
  content,
  onGoToForm,
  externalOpen = false,
  onExternalClose,
}: WhatsAppWidgetProps) {
  const [sheetOpen, setSheetOpen] = useState(false);
  const [copied, setCopied] = useState(false);

  const directUrl = formatWhatsAppUrl(BUSINESS_CONFIG.whatsappNumber, content.prefilledMessage);
  const isOpen = sheetOpen || externalOpen;

  const closeSheet = () => {
    setSheetOpen(false);
    onExternalClose?.();
  };

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') closeSheet();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  });

  const handleCopy = async () => {
    try {
      await navigator.clipboard.writeText(content.prefilledMessage);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(false);
    }
  };

  const handlePrimaryClick = () => {
    if (directUrl) {
      const a = document.createElement('a');
      a.href = directUrl;
      a.target = '_blank';
      a.rel = 'noopener noreferrer';
      a.click();
      return;
    }
    setSheetOpen(true);
  };

  return (
    <>
      <button
        type="button"
        onClick={handlePrimaryClick}
        aria-label={content.floatingLabel}
        className="fixed bottom-5 right-5 z-40 inline-flex items-center gap-2 h-12 px-4 sm:px-5 rounded-full bg-[#1D1D1F] text-white shadow-lg hover:bg-[#3A3A3C] transition-colors duration-200 cursor-pointer"
      >
        <MessageCircle className="w-4 h-4 text-[#C5A572]" />
        <span className="hidden sm:inline text-[12px] font-semibold whitespace-nowrap">
          {content.floatingLabel}
        </span>
      </button>

      <AnimatePresence>
        {isOpen && (
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-label={content.sheetTitle}
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={closeSheet}
            className="fixed inset-0 z-50 bg-[#1D1D1F]/60 backdrop-blur-lg p-4 flex items-center justify-center"
          >
            <motion.div
              initial={{ opacity: 0, scale: 0.96, y: 12 }}
              animate={{ opacity: 1, scale: 1, y: 0 }}
              exit={{ opacity: 0, scale: 0.97, y: 8 }}
              transition={{ duration: 0.22 }}
              onClick={(e) => e.stopPropagation()}
              className="w-full max-w-md bg-white text-[#1D1D1F] p-7 sm:p-8 rounded-[24px] shadow-2xl"
            >
              <div className="flex items-start justify-between gap-4 pb-4 border-b border-[#1D1D1F]/10">
                <h3 className="text-xl font-bold text-[#1D1D1F]">
                  {content.sheetTitle}
                </h3>
                <button
                  type="button"
                  aria-label={content.closeLabel}
                  onClick={closeSheet}
                  className="w-9 h-9 rounded-full bg-[#F5F5F7] text-[#1D1D1F] flex items-center justify-center hover:bg-[#E8E8ED] transition-colors cursor-pointer shrink-0"
                >
                  <X className="w-4 h-4" />
                </button>
              </div>

              <p className="mt-4 text-[14px] text-[#6E6E73] leading-relaxed">
                {content.sheetIntro}
              </p>

              <div className="mt-5 bg-[#F5F5F7] rounded-[14px] p-4 text-[14px] text-[#1D1D1F] leading-relaxed">
                {content.prefilledMessage}
              </div>

              {!directUrl && (
                <p className="mt-4 text-[12px] text-[#7A5E2B] bg-[#FAF4E8] rounded-[12px] p-3 leading-relaxed">
                  {content.unconfiguredNote}
                </p>
              )}

              <div className="mt-6 flex flex-wrap gap-3">
                {directUrl ? (
                  <a
                    href={directUrl}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13px] font-semibold hover:bg-[#3A3A3C] transition-colors"
                  >
                    <ExternalLink className="w-3.5 h-3.5" />
                    <span>{content.openDirectCta}</span>
                  </a>
                ) : (
                  <button
                    type="button"
                    onClick={() => {
                      closeSheet();
                      onGoToForm();
                    }}
                    className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#1D1D1F] text-white text-[13px] font-semibold hover:bg-[#3A3A3C] transition-colors cursor-pointer"
                  >
                    {content.openFormCta}
                  </button>
                )}

                <button
                  type="button"
                  onClick={handleCopy}
                  className="inline-flex items-center gap-2 px-5 py-2.5 rounded-full bg-[#F5F5F7] text-[#1D1D1F] text-[13px] font-semibold hover:bg-[#E8E8ED] transition-colors cursor-pointer"
                >
                  {copied ? <Check className="w-3.5 h-3.5" /> : <Copy className="w-3.5 h-3.5" />}
                  <span>{copied ? content.copied : content.copyCta}</span>
                </button>
              </div>
            </motion.div>
          </motion.div>
        )}
      </AnimatePresence>
    </>
  );
}
