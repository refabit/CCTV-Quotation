'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import React from 'react';

interface AcceptanceSectionProps {
  acceptedBy: string;
  signature: string;
  acceptanceDate: string;
  onAcceptanceChange: (
    field: 'acceptedBy' | 'signature' | 'acceptanceDate',
    value: string
  ) => void;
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

export function AcceptanceSection({ acceptedBy, signature, acceptanceDate, onAcceptanceChange }: AcceptanceSectionProps) {
  return (
    <div style={cardStyle}>
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width: '3px', height: '20px', background: '#C21B24', borderRadius: '2px', boxShadow: '0 0 8px rgba(194,27,36,0.6)' }} />
        <h3 style={{ color: '#F0F0F5', fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Acceptance of Quote
        </h3>
      </div>

      <p style={{ color: '#606078', fontSize: '12px', marginBottom: '20px' }}>
        I hereby accept the above quotation and terms:
      </p>

      <div className="space-y-5">
        {/* Signature field */}
        <div className="space-y-2">
          <Label style={labelStyle}>Signature</Label>
          <div style={{
            minHeight: '60px',
            borderRadius: '6px',
            border: '1px dashed rgba(194,27,36,0.3)',
            background: 'rgba(194,27,36,0.03)',
            display: 'flex',
            alignItems: 'flex-end',
            padding: '8px 12px',
            marginBottom: '6px',
          }}>
            <span style={{ color: '#5A5A6E', fontSize: '11px' }}>Sign here or type below</span>
          </div>
          <Input
            value={signature}
            onChange={(e) => onAcceptanceChange('signature', e.target.value)}
            placeholder='Type "Accepted" to confirm'
            style={inputStyle}
          />
        </div>

        {/* Name and Date */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          <div className="space-y-2">
            <Label htmlFor="acceptedBy" style={labelStyle}>Full Name</Label>
            <Input
              id="acceptedBy"
              value={acceptedBy}
              onChange={(e) => onAcceptanceChange('acceptedBy', e.target.value)}
              placeholder="Enter full name"
              style={inputStyle}
            />
          </div>
          <div className="space-y-2">
            <Label htmlFor="acceptanceDate" style={labelStyle}>Date</Label>
            <Input
              id="acceptanceDate"
              type="date"
              value={acceptanceDate}
              onChange={(e) => onAcceptanceChange('acceptanceDate', e.target.value)}
              style={inputStyle}
            />
          </div>
        </div>
      </div>

      {/* Note */}
      <div className="mt-5 p-3 rounded-lg" style={{ background: 'rgba(194,27,36,0.06)', border: '1px solid rgba(194,27,36,0.15)' }}>
        <p style={{ color: '#606078', fontSize: '11px', lineHeight: 1.6 }}>
          <span style={{ color: '#C21B24', fontWeight: 600 }}>Note:</span>{' '}
          This quotation is valid for 30 days from the date issued. Prices are subject to change without notice.
          All work to be completed to Refabit Technologies&apos; standards.
        </p>
      </div>
    </div>
  );
}
