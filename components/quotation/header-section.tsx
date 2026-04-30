'use client';

import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { QuotationData } from '@/types/quotation';
import React from 'react';

interface HeaderSectionProps {
  data: QuotationData;
  onDataChange: (updates: Partial<QuotationData>) => void;
}

const cardStyle: React.CSSProperties = {
  background: '#141418',
  border: '1px solid rgba(194,27,36,0.2)',
  padding: '24px',
  borderRadius: '10px',
  boxShadow: '0 4px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
};

const labelStyle: React.CSSProperties = {
  color: '#9090A8',
  fontSize: '11px',
  fontWeight: 600,
  letterSpacing: '0.08em',
  textTransform: 'uppercase',
};

const inputStyle: React.CSSProperties = {
  background: '#1C1C22',
  border: '1px solid rgba(255,255,255,0.08)',
  color: '#F0F0F5',
  borderRadius: '6px',
  fontSize: '13px',
};

export function HeaderSection({ data, onDataChange }: HeaderSectionProps) {
  const handleChange = (field: keyof QuotationData, value: string) => {
    onDataChange({ [field]: value });
  };

  return (
    <div style={cardStyle}>
      {/* Brand header */}
      <div className="flex items-center gap-3 mb-6">
        <div style={{ width: '3px', height: '36px', background: '#C21B24', borderRadius: '2px', boxShadow: '0 0 8px rgba(194,27,36,0.6)' }} />
        <div>
          <h2 style={{ color: '#F0F0F5', fontSize: '18px', fontWeight: 700, letterSpacing: '0.04em' }}>
            REFABIT TECHNOLOGIES
          </h2>
          <p style={{ color: '#C21B24', fontSize: '11px', fontWeight: 500, letterSpacing: '0.08em' }}>
            Professional CCTV Solutions
          </p>
        </div>
      </div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
        <div className="space-y-2">
          <Label htmlFor="quotationNo" style={labelStyle}>Quotation No.</Label>
          <Input id="quotationNo" value={data.quotationNo}
            onChange={(e) => handleChange('quotationNo', e.target.value)}
            placeholder="RQ-2403-0001" style={{ ...inputStyle, fontFamily: 'monospace' }} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="date" style={labelStyle}>Date</Label>
          <Input id="date" type="date" value={data.date}
            onChange={(e) => handleChange('date', e.target.value)} style={inputStyle} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="clientName" style={labelStyle}>Client Name</Label>
          <Input id="clientName" value={data.clientName}
            onChange={(e) => handleChange('clientName', e.target.value)}
            placeholder="Enter client name" style={inputStyle} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="address" style={labelStyle}>Address</Label>
          <Input id="address" value={data.address}
            onChange={(e) => handleChange('address', e.target.value)}
            placeholder="Enter address" style={inputStyle} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="phone" style={labelStyle}>Phone</Label>
          <Input id="phone" type="tel" value={data.phone}
            onChange={(e) => handleChange('phone', e.target.value)}
            placeholder="Enter phone number" style={inputStyle} />
        </div>

        <div className="space-y-2">
          <Label htmlFor="email" style={labelStyle}>Email</Label>
          <Input id="email" type="email" value={data.email}
            onChange={(e) => handleChange('email', e.target.value)}
            placeholder="Enter email address" style={inputStyle} />
        </div>
      </div>
    </div>
  );
}
