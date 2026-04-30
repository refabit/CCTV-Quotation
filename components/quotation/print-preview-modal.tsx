'use client';

import { useEffect, useRef } from 'react';
import {
  Dialog,
  DialogContent,
  DialogHeader,
  DialogTitle,
  DialogFooter,
} from '@/components/ui/dialog';
import { QuotationData } from '@/types/quotation';
import { generatePrintPreviewHTML } from '@/lib/pdf-generator';
import { X, Printer } from 'lucide-react';
import React from 'react';

interface PrintPreviewModalProps {
  isOpen: boolean;
  onClose: () => void;
  quotationData: QuotationData;
}

const btnStyle: React.CSSProperties = {
  display: 'flex',
  alignItems: 'center',
  gap: '7px',
  padding: '8px 18px',
  borderRadius: '7px',
  fontSize: '13px',
  fontWeight: 500,
  cursor: 'pointer',
  transition: 'all 0.2s',
  fontFamily: "'Poppins', sans-serif",
};

export function PrintPreviewModal({ isOpen, onClose, quotationData }: PrintPreviewModalProps) {
  const iframeRef = useRef<HTMLIFrameElement>(null);

  useEffect(() => {
    if (isOpen && iframeRef.current) {
      iframeRef.current.srcdoc = generatePrintPreviewHTML(quotationData);
    }
  }, [isOpen, quotationData]);

  const handlePrint = () => {
    iframeRef.current?.contentWindow?.print();
  };

  return (
    <Dialog open={isOpen} onOpenChange={onClose}>
      <DialogContent
        className="max-w-4xl h-[90vh] p-0 flex flex-col"
        style={{ background: '#141418', border: '1px solid rgba(194,27,36,0.25)', borderRadius: '12px' }}
      >
        <DialogHeader
          className="px-6 py-4"
          style={{ borderBottom: '1px solid rgba(255,255,255,0.06)' }}
        >
          <div className="flex items-center gap-3">
            <div style={{ width: '3px', height: '18px', background: '#C21B24', borderRadius: '2px', boxShadow: '0 0 8px rgba(194,27,36,0.6)' }} />
            <DialogTitle style={{ color: '#F0F0F5', fontFamily: "'Poppins', sans-serif", fontSize: '14px', fontWeight: 600 }}>
              Print Preview
            </DialogTitle>
          </div>
        </DialogHeader>

        <div className="flex-1 overflow-hidden" style={{ background: '#0D0D0F' }}>
          <iframe
            ref={iframeRef}
            className="w-full h-full border-0"
            title="Print Preview"
          />
        </div>

        <DialogFooter
          className="px-6 py-4 flex justify-between"
          style={{ borderTop: '1px solid rgba(255,255,255,0.06)', background: '#141418' }}
        >
          <button
            type="button"
            onClick={onClose}
            style={{ ...btnStyle, background: 'transparent', border: '1px solid rgba(255,255,255,0.1)', color: '#9090A8' }}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(194,27,36,0.4)'; e.currentTarget.style.color = '#C21B24'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#9090A8'; }}
          >
            <X className="w-4 h-4" /> Close
          </button>
          <button
            type="button"
            onClick={handlePrint}
            style={{ ...btnStyle, background: '#C21B24', border: '1px solid #C21B24', color: '#fff', boxShadow: '0 0 14px rgba(194,27,36,0.4)' }}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#960F16'; e.currentTarget.style.boxShadow = '0 0 22px rgba(194,27,36,0.6)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#C21B24'; e.currentTarget.style.boxShadow = '0 0 14px rgba(194,27,36,0.4)'; }}
          >
            <Printer className="w-4 h-4" /> Print / Save as PDF
          </button>
        </DialogFooter>
      </DialogContent>
    </Dialog>
  );
}
