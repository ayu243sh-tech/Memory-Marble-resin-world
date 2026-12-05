import React, { useState } from 'react';
import { MessageSquare, X, Send } from 'lucide-react';

export const WhatsAppChatWidget: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const [customMsg, setCustomMsg] = useState('');

  const quickPrompts = [
    'How do I dry my wedding bouquet before sending?',
    'Can I combine two photos for a graphite portrait?',
    'What is the urgent turnaround time for gifts?',
  ];

  const handleSend = (text: string) => {
    if (!text.trim()) return;
    const encoded = encodeURIComponent(`Hi Memory Marble Atelier, ${text}`);
    window.open(`https://wa.me/919876543210?text=${encoded}`, '_blank');
    setCustomMsg('');
    setIsOpen(false);
  };

  return (
    <div className="fixed bottom-16 md:bottom-5 right-4 sm:right-6 z-40">
      {isOpen ? (
        <div className="bg-white rounded-md shadow-lg border border-[#E6E0D6] w-[min(calc(100vw-2rem),22rem)] overflow-hidden">
          <div className="bg-[#1C1917] text-[#FAF9F6] px-4 py-3 flex items-center justify-between">
            <div>
              <h4 className="font-serif text-base font-medium">Atelier Inquiry</h4>
              <p className="text-[11px] text-[#B8AEA2]">Direct WhatsApp consultation</p>
            </div>
            <button
              onClick={() => setIsOpen(false)}
              className="text-[#B8AEA2] hover:text-white p-1 cursor-pointer"
              aria-label="Close inquiry panel"
            >
              <X size={16} />
            </button>
          </div>

          <div className="p-4 bg-[#FDF2F4] space-y-2.5 text-xs">
            <p className="text-[#575049] leading-relaxed">
              Ask about bouquet drying, portrait references, or custom timelines.
            </p>

            <div className="space-y-1.5 pt-1">
              {quickPrompts.map((q, idx) => (
                <button
                  key={idx}
                  onClick={() => handleSend(q)}
                  className="w-full text-left px-3 py-2 rounded-md bg-white hover:bg-[#F4F1EB] border border-[#E6E0D6] text-[#1C1917] text-[11px] transition-colors cursor-pointer flex items-center justify-between gap-2"
                >
                  <span className="truncate">{q}</span>
                  <span className="text-[#8C6D3F] shrink-0">&rarr;</span>
                </button>
              ))}
            </div>
          </div>

          <div className="p-3 bg-white border-t border-[#E6E0D6] flex items-center gap-2">
            <input
              type="text"
              placeholder="Write your question..."
              value={customMsg}
              onChange={(e) => setCustomMsg(e.target.value)}
              onKeyDown={(e) => {
                if (e.key === 'Enter') handleSend(customMsg);
              }}
              className="flex-1 bg-[#FDF2F4] border border-[#E6E0D6] rounded-md px-3 py-2 text-xs text-[#1C1917] focus:outline-none focus:border-[#6E2A35]"
            />
            <button
              onClick={() => handleSend(customMsg)}
              className="p-2 bg-[#1C1917] hover:bg-[#332E2A] text-white rounded-md transition-colors cursor-pointer"
              aria-label="Send message on WhatsApp"
            >
              <Send size={14} />
            </button>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setIsOpen(true)}
          className="flex items-center gap-2 bg-[#1C1917] hover:bg-[#332E2A] text-[#FAF9F6] px-4 py-2.5 rounded-md shadow-md border border-[#38322C] transition-colors cursor-pointer"
          aria-label="Atelier Inquiry"
        >
          <MessageSquare size={15} />
          <span className="text-xs font-medium hidden sm:inline whitespace-nowrap">
            Ask Studio
          </span>
        </button>
      )}
    </div>
  );
};
