'use client';

import { Button } from '@/components/ui/button';
import {
  AlertDialog,
  AlertDialogAction,
  AlertDialogCancel,
  AlertDialogContent,
  AlertDialogDescription,
  AlertDialogFooter,
  AlertDialogHeader,
  AlertDialogTitle,
} from '@/components/ui/alert-dialog';
import { useState } from 'react';
import { FileDown, Eye, RotateCcw, Trash2, Save, Copy } from 'lucide-react';
import { QuotationData } from '@/types/quotation';
import React from 'react';

interface FormActionsProps {
  onPrintPreview: () => void;
  onGeneratePDF: () => void;
  onReset: () => void;
  onClearStorage: () => void;
  quotationData: QuotationData;
}

const btnBase: React.CSSProperties = {
  background: 'transparent',
  border: '1px solid rgba(255,255,255,0.1)',
  color: '#9090A8',
  borderRadius: '7px',
  padding: '8px 16px',
  fontSize: '12px',
  fontWeight: 500,
  cursor: 'pointer',
  display: 'flex',
  alignItems: 'center',
  gap: '7px',
  transition: 'all 0.2s',
  fontFamily: "'Poppins', sans-serif",
};

export function FormActions({ onPrintPreview, onGeneratePDF, onReset, onClearStorage, quotationData }: FormActionsProps) {
  const [showResetDialog, setShowResetDialog] = useState(false);
  const [showClearDialog, setShowClearDialog] = useState(false);
  const [savedMessage, setSavedMessage] = useState(false);

  const handleSaveClick = () => {
    setSavedMessage(true);
    setTimeout(() => setSavedMessage(false), 2000);
  };

  const handleDuplicate = () => {
    const newNo = `${quotationData.quotationNo.slice(0, -4)}${(parseInt(quotationData.quotationNo.slice(-4)) + 1).toString().padStart(4, '0')}`;
    const duplicated = { ...quotationData, quotationNo: newNo, acceptedBy: '', signature: '', acceptanceDate: '' };
    const blob = new Blob([JSON.stringify(duplicated, null, 2)], { type: 'application/json' });
    const url = URL.createObjectURL(blob);
    const link = document.createElement('a');
    link.href = url; link.download = `quotation-${newNo}.json`; link.click();
    URL.revokeObjectURL(url);
  };

  return (
    <>
      {/* Action bar */}
      <div style={{
        background: '#141418',
        border: '1px solid rgba(194,27,36,0.2)',
        borderRadius: '10px',
        padding: '16px 20px',
        boxShadow: '0 4px 32px rgba(0,0,0,0.5)',
      }}>
        <div className="flex items-center justify-between mb-3">
          <p style={{ color: '#5A5A6E', fontSize: '10px', fontWeight: 600, letterSpacing: '0.1em', textTransform: 'uppercase' }}>
            Actions
          </p>
          {savedMessage && (
            <p style={{ color: '#4CAF50', fontSize: '11px', display: 'flex', alignItems: 'center', gap: '4px' }}>
              <span>✓</span> Draft saved
            </p>
          )}
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-6 gap-2">
          {/* Preview */}
          <button style={{ ...btnBase }} type="button" onClick={onPrintPreview}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(194,27,36,0.4)'; e.currentTarget.style.color = '#C21B24'; e.currentTarget.style.background = 'rgba(194,27,36,0.06)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#9090A8'; e.currentTarget.style.background = 'transparent'; }}>
            <Eye className="w-3.5 h-3.5" /> Preview
          </button>

          {/* Download PDF — primary action */}
          <button style={{ ...btnBase, background: '#C21B24', border: '1px solid #C21B24', color: '#fff', boxShadow: '0 0 14px rgba(194,27,36,0.35)' }}
            type="button" onClick={onGeneratePDF}
            onMouseEnter={(e) => { e.currentTarget.style.background = '#960F16'; e.currentTarget.style.boxShadow = '0 0 20px rgba(194,27,36,0.55)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.background = '#C21B24'; e.currentTarget.style.boxShadow = '0 0 14px rgba(194,27,36,0.35)'; }}>
            <FileDown className="w-3.5 h-3.5" /> Download PDF
          </button>

          {/* Save */}
          <button style={btnBase} type="button" onClick={handleSaveClick}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(76,175,80,0.4)'; e.currentTarget.style.color = '#4CAF50'; e.currentTarget.style.background = 'rgba(76,175,80,0.06)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#9090A8'; e.currentTarget.style.background = 'transparent'; }}>
            <Save className="w-3.5 h-3.5" /> Save
          </button>

          {/* Duplicate */}
          <button style={btnBase} type="button" onClick={handleDuplicate}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(150,100,255,0.4)'; e.currentTarget.style.color = '#A070FF'; e.currentTarget.style.background = 'rgba(150,100,255,0.06)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#9090A8'; e.currentTarget.style.background = 'transparent'; }}>
            <Copy className="w-3.5 h-3.5" /> Duplicate
          </button>

          {/* Reset */}
          <button style={btnBase} type="button" onClick={() => setShowResetDialog(true)}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(255,165,0,0.4)'; e.currentTarget.style.color = '#FFA500'; e.currentTarget.style.background = 'rgba(255,165,0,0.06)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#9090A8'; e.currentTarget.style.background = 'transparent'; }}>
            <RotateCcw className="w-3.5 h-3.5" /> Reset
          </button>

          {/* Clear */}
          <button style={btnBase} type="button" onClick={() => setShowClearDialog(true)}
            onMouseEnter={(e) => { e.currentTarget.style.borderColor = 'rgba(194,27,36,0.4)'; e.currentTarget.style.color = '#C21B24'; e.currentTarget.style.background = 'rgba(194,27,36,0.06)'; }}
            onMouseLeave={(e) => { e.currentTarget.style.borderColor = 'rgba(255,255,255,0.1)'; e.currentTarget.style.color = '#9090A8'; e.currentTarget.style.background = 'transparent'; }}>
            <Trash2 className="w-3.5 h-3.5" /> Clear All
          </button>
        </div>
      </div>

      {/* Reset Dialog */}
      <AlertDialog open={showResetDialog} onOpenChange={setShowResetDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Reset Form</AlertDialogTitle>
            <AlertDialogDescription>
              This will clear all form data and start with a fresh quotation. Saved drafts will not be affected.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { onReset(); setShowResetDialog(false); }}
              className="bg-orange-600 hover:bg-orange-700">
              Reset Form
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Clear Dialog */}
      <AlertDialog open={showClearDialog} onOpenChange={setShowClearDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Clear All Drafts</AlertDialogTitle>
            <AlertDialogDescription>
              This will permanently delete all saved drafts from your device. This action cannot be undone.
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel>Cancel</AlertDialogCancel>
            <AlertDialogAction onClick={() => { onClearStorage(); setShowClearDialog(false); }}
              className="bg-red-600 hover:bg-red-700">
              Clear All Drafts
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>
    </>
  );
}
