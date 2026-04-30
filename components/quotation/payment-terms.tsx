'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { PaymentTerms } from '@/types/quotation';
import React from 'react';

interface PaymentTermsProps {
  paymentTerms: PaymentTerms;
  onPaymentTermsChange: (updates: Partial<PaymentTerms>) => void;
  grandTotal: number;
}

const cardStyle: React.CSSProperties = {
  background: '#141418',
  border: '1px solid rgba(194,27,36,0.2)',
  padding: '24px',
  borderRadius: '10px',
  boxShadow: '0 4px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
};

const inputStyle: React.CSSProperties = {
  background: '#1C1C22',
  border: '1px solid rgba(255,255,255,0.08)',
  color: '#F0F0F5',
  borderRadius: '6px',
  fontSize: '13px',
};

const labelStyle: React.CSSProperties = {
  color: '#9090A8',
  fontSize: '10px',
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
};

interface PaymentTierProps {
  id: string;
  label: string;
  desc: string;
  percentage: number;
  amount: number;
  onPercentageChange: (v: string) => void;
}

function PaymentTier({ id, label, desc, percentage, amount, onPercentageChange }: PaymentTierProps) {
  return (
    <div className="p-4 rounded-lg transition-all duration-200"
      style={{ background: '#1C1C22', border: '1px solid rgba(255,255,255,0.06)' }}>
      <div className="flex items-center justify-between mb-3">
        <div>
          <p style={{ color: '#F0F0F5', fontSize: '13px', fontWeight: 600 }}>{label}</p>
          <p style={{ color: '#5A5A6E', fontSize: '11px' }}>{desc}</p>
        </div>
        <div className="flex items-center gap-2">
          <Input id={id} type="number" min="0" max="100" step="1"
            value={percentage || ''}
            onChange={(e) => onPercentageChange(e.target.value)}
            placeholder="0"
            style={{ ...inputStyle, width: '64px', textAlign: 'center', fontWeight: 600 }} />
          <span style={{ color: '#9090A8', fontSize: '13px' }}>%</span>
        </div>
      </div>
      <div className="flex items-center justify-between">
        <span style={{ color: '#5A5A6E', fontSize: '11px' }}>Amount</span>
        <span style={{ color: '#C21B24', fontSize: '14px', fontWeight: 700 }}>
          KES {amount.toFixed(2)}
        </span>
      </div>
      {/* Progress bar */}
      <div className="mt-3" style={{ height: '3px', background: 'rgba(255,255,255,0.06)', borderRadius: '2px' }}>
        <div style={{
          height: '100%',
          width: `${Math.min(percentage, 100)}%`,
          background: '#C21B24',
          borderRadius: '2px',
          boxShadow: '0 0 6px rgba(194,27,36,0.5)',
          transition: 'width 0.3s ease',
        }} />
      </div>
    </div>
  );
}

export function PaymentTermsSection({ paymentTerms, onPaymentTermsChange, grandTotal }: PaymentTermsProps) {
  const calc = (pct: number) => parseFloat(((grandTotal * pct) / 100).toFixed(2));
  const handle = (field: keyof PaymentTerms, v: string) =>
    onPaymentTermsChange({ [field]: Math.max(0, Math.min(100, parseFloat(v) || 0)) });

  const upfront = calc(paymentTerms.upfrontPercentage);
  const completion = calc(paymentTerms.completionPercentage);
  const handover = calc(paymentTerms.finalHandoverPercentage);
  const totalPct = paymentTerms.upfrontPercentage + paymentTerms.completionPercentage + paymentTerms.finalHandoverPercentage;
  const isWarn = totalPct !== 100;

  return (
    <div style={cardStyle}>
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width: '3px', height: '20px', background: '#C21B24', borderRadius: '2px', boxShadow: '0 0 8px rgba(194,27,36,0.6)' }} />
        <h3 style={{ color: '#F0F0F5', fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Payment Terms
        </h3>
      </div>

      <div className="space-y-3">
        <PaymentTier id="upfront" label="Upfront" desc="Upon order"
          percentage={paymentTerms.upfrontPercentage} amount={upfront}
          onPercentageChange={(v) => handle('upfrontPercentage', v)} />
        <PaymentTier id="completion" label="Upon Completion" desc="After installation"
          percentage={paymentTerms.completionPercentage} amount={completion}
          onPercentageChange={(v) => handle('completionPercentage', v)} />
        <PaymentTier id="handover" label="Final Handover" desc="Upon final delivery"
          percentage={paymentTerms.finalHandoverPercentage} amount={handover}
          onPercentageChange={(v) => handle('finalHandoverPercentage', v)} />
      </div>

      {/* Summary */}
      <div className="mt-4 p-3 rounded-lg flex items-center justify-between"
        style={{
          background: isWarn ? 'rgba(255,200,0,0.06)' : 'rgba(194,27,36,0.08)',
          border: isWarn ? '1px solid rgba(255,200,0,0.2)' : '1px solid rgba(194,27,36,0.25)',
        }}>
        <div>
          <p style={{ color: '#9090A8', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Total Coverage</p>
          <p style={{ color: isWarn ? '#FFD700' : '#C21B24', fontSize: '20px', fontWeight: 800 }}>{totalPct}%</p>
        </div>
        <div className="text-right">
          <p style={{ color: '#9090A8', fontSize: '10px', textTransform: 'uppercase', letterSpacing: '0.08em' }}>Total Amount</p>
          <p style={{ color: '#F0F0F5', fontSize: '16px', fontWeight: 700 }}>
            KES {(upfront + completion + handover).toFixed(2)}
          </p>
        </div>
      </div>

      {isWarn && (
        <p style={{ color: '#FFD700', fontSize: '11px', marginTop: '8px' }}>
          ⚠ Percentages should total 100% for full payment coverage
        </p>
      )}
    </div>
  );
}
