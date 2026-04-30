'use client';

import { Input } from '@/components/ui/input';
import { Button } from '@/components/ui/button';
import { LineItem } from '@/types/quotation';
import { Trash2, Plus } from 'lucide-react';
import React from 'react';

interface LineItemsTableProps {
  lineItems: LineItem[];
  onLineItemChange: (id: string, updates: Partial<LineItem>) => void;
  onAddLineItem: () => void;
  onRemoveLineItem: (id: string) => void;
  subtotal: number;
  labour: number;
  onLabourChange: (value: number) => void;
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
  fontSize: '12px',
};

export function LineItemsTable({
  lineItems, onLineItemChange, onAddLineItem, onRemoveLineItem, subtotal, labour, onLabourChange, grandTotal,
}: LineItemsTableProps) {
  const handleQtyChange = (id: string, qty: string) => {
    const numQty = parseFloat(qty) || 0;
    const item = lineItems.find((i) => i.id === id);
    if (item) onLineItemChange(id, { qty: numQty, total: parseFloat((numQty * item.unitPrice).toFixed(2)) });
  };

  const handleUnitPriceChange = (id: string, price: string) => {
    const numPrice = parseFloat(price) || 0;
    const item = lineItems.find((i) => i.id === id);
    if (item) onLineItemChange(id, { unitPrice: numPrice, total: parseFloat((item.qty * numPrice).toFixed(2)) });
  };

  return (
    <div style={cardStyle}>
      {/* Heading */}
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width: '3px', height: '20px', background: '#C21B24', borderRadius: '2px', boxShadow: '0 0 8px rgba(194,27,36,0.6)' }} />
        <h3 style={{ color: '#F0F0F5', fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Line Items
        </h3>
      </div>

      {/* Table */}
      <div className="overflow-x-auto mb-4">
        <table className="w-full">
          <thead>
            <tr style={{ borderBottom: '1px solid rgba(194,27,36,0.3)' }}>
              {['Description', 'QTY', 'Unit Price', 'Total', ''].map((h, i) => (
                <th key={i} className={['text-left', 'text-center', 'text-right', 'text-right', 'text-center'][i]}
                  style={{ padding: '10px 8px', fontSize: '10px', fontWeight: 700, letterSpacing: '0.1em', textTransform: 'uppercase', color: '#C21B24' }}>
                  {h}
                </th>
              ))}
            </tr>
          </thead>
          <tbody>
            {lineItems.map((item) => (
              <tr key={item.id}
                style={{ borderBottom: '1px solid rgba(255,255,255,0.04)' }}
                className="group hover:bg-white/[0.02] transition-colors">
                <td className="py-2 px-2">
                  <Input value={item.description}
                    onChange={(e) => onLineItemChange(item.id, { description: e.target.value })}
                    placeholder="e.g., IP Camera" style={inputStyle} />
                </td>
                <td className="py-2 px-2">
                  <Input type="number" min="0" value={item.qty || ''}
                    onChange={(e) => handleQtyChange(item.id, e.target.value)}
                    placeholder="0" style={{ ...inputStyle, textAlign: 'center' }} />
                </td>
                <td className="py-2 px-2">
                  <div className="flex items-center gap-1">
                    <span style={{ color: '#5A5A6E', fontSize: '11px' }}>KES</span>
                    <Input type="number" min="0" step="0.01" value={item.unitPrice || ''}
                      onChange={(e) => handleUnitPriceChange(item.id, e.target.value)}
                      placeholder="0.00" style={{ ...inputStyle, textAlign: 'right' }} />
                  </div>
                </td>
                <td className="py-2 px-2 text-right">
                  <span style={{ color: '#C21B24', fontWeight: 600, fontSize: '13px' }}>
                    KES {item.total.toFixed(2)}
                  </span>
                </td>
                <td className="py-2 px-2 text-center">
                  <button type="button" onClick={() => onRemoveLineItem(item.id)}
                    className="p-1.5 rounded transition-all duration-200 opacity-40 hover:opacity-100"
                    style={{ color: '#C21B24', background: 'transparent', border: 'none', cursor: 'pointer' }}
                    onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(194,27,36,0.12)')}
                    onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      {/* Add button */}
      <button type="button" onClick={onAddLineItem}
        className="flex items-center gap-2 px-4 py-2 rounded-lg mb-6 transition-all duration-200 text-sm font-medium"
        style={{ border: '1px dashed rgba(194,27,36,0.4)', color: '#C21B24', background: 'transparent', cursor: 'pointer' }}
        onMouseEnter={(e) => (e.currentTarget.style.background = 'rgba(194,27,36,0.08)')}
        onMouseLeave={(e) => (e.currentTarget.style.background = 'transparent')}>
        <Plus className="w-4 h-4" />
        Add Line Item
      </button>

      {/* Totals card */}
      <div style={{ background: '#1C1C22', borderRadius: '8px', border: '1px solid rgba(194,27,36,0.2)', overflow: 'hidden' }}>
        <div className="px-5 py-3 flex justify-between items-center" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <span style={{ color: '#9090A8', fontSize: '12px' }}>Subtotal</span>
          <span style={{ color: '#F0F0F5', fontWeight: 500, fontSize: '13px' }}>KES {subtotal.toFixed(2)}</span>
        </div>
        <div className="px-5 py-3 flex justify-between items-center" style={{ borderBottom: '1px solid rgba(255,255,255,0.05)' }}>
          <label htmlFor="labour" style={{ color: '#9090A8', fontSize: '12px', cursor: 'pointer' }}>Labour</label>
          <div className="flex items-center gap-2">
            <span style={{ color: '#5A5A6E', fontSize: '11px' }}>KES</span>
            <Input id="labour" type="number" min="0" step="0.01" value={labour || ''}
              onChange={(e) => onLabourChange(parseFloat(e.target.value) || 0)}
              placeholder="0.00"
              style={{ ...inputStyle, width: '100px', textAlign: 'right', fontSize: '13px' }} />
          </div>
        </div>
        {/* Grand Total */}
        <div className="px-5 py-4 flex justify-between items-center" style={{ background: '#C21B24' }}>
          <span style={{ color: 'rgba(255,255,255,0.9)', fontWeight: 700, fontSize: '13px', letterSpacing: '0.06em', textTransform: 'uppercase' }}>
            Grand Total
          </span>
          <span style={{ color: '#FFFFFF', fontWeight: 800, fontSize: '20px', letterSpacing: '-0.01em' }}>
            KES {grandTotal.toFixed(2)}
          </span>
        </div>
      </div>
    </div>
  );
}
