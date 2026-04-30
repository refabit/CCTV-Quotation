'use client';

import { ScopeOfWork } from '@/types/quotation';
import React from 'react';

interface ScopeOfWorkProps {
  scopeOfWork: ScopeOfWork;
  onScopeChange: (updates: Partial<ScopeOfWork>) => void;
}

const scopeItems = [
  { id: 'installation', label: 'Supply and Professional Installation of HD CCTV Cameras', desc: 'Complete camera supply and installation service' },
  { id: 'placement', label: 'Strategic Placement for Clear and Detailed Video Footage', desc: 'Optimal coverage of all key areas' },
  { id: 'motionDetection', label: 'Motion Detection and Real-time Alerts Integration', desc: 'Immediate response to detected activity' },
  { id: 'remoteViewing', label: 'Remote Viewing via Mobile Devices and Computers', desc: 'Monitor from anywhere, anytime' },
  { id: 'testing', label: 'Comprehensive Testing and User Training', desc: 'Full system validation and staff training' },
];

const cardStyle: React.CSSProperties = {
  background: '#141418',
  border: '1px solid rgba(194,27,36,0.2)',
  padding: '24px',
  borderRadius: '10px',
  boxShadow: '0 4px 32px rgba(0,0,0,0.5), inset 0 1px 0 rgba(255,255,255,0.04)',
};

export function ScopeOfWorkSection({ scopeOfWork, onScopeChange }: ScopeOfWorkProps) {
  return (
    <div style={cardStyle}>
      <div className="flex items-center gap-3 mb-5">
        <div style={{ width: '3px', height: '20px', background: '#C21B24', borderRadius: '2px', boxShadow: '0 0 8px rgba(194,27,36,0.6)' }} />
        <h3 style={{ color: '#F0F0F5', fontSize: '13px', fontWeight: 700, letterSpacing: '0.12em', textTransform: 'uppercase' }}>
          Scope of Work
        </h3>
      </div>

      <div className="space-y-2">
        {scopeItems.map((item) => {
          const checked = scopeOfWork[item.id as keyof ScopeOfWork];
          return (
            <button
              key={item.id}
              type="button"
              onClick={() => onScopeChange({ [item.id]: !checked })}
              className="w-full text-left flex items-start gap-4 p-3 rounded-lg transition-all duration-200"
              style={{
                background: checked ? 'rgba(194,27,36,0.08)' : 'transparent',
                border: checked ? '1px solid rgba(194,27,36,0.35)' : '1px solid rgba(255,255,255,0.05)',
                cursor: 'pointer',
              }}
            >
              <div
                className="flex-shrink-0 mt-0.5 flex items-center justify-center"
                style={{
                  width: '18px', height: '18px', borderRadius: '4px',
                  border: checked ? '2px solid #C21B24' : '2px solid rgba(255,255,255,0.2)',
                  background: checked ? '#C21B24' : 'transparent',
                  boxShadow: checked ? '0 0 8px rgba(194,27,36,0.5)' : 'none',
                  transition: 'all 0.2s', flexShrink: 0,
                }}
              >
                {checked && (
                  <svg width="10" height="8" viewBox="0 0 10 8" fill="none">
                    <path d="M1 4L3.5 6.5L9 1" stroke="white" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round" />
                  </svg>
                )}
              </div>
              <div className="flex-1 min-w-0">
                <p style={{ color: checked ? '#F0F0F5' : '#9090A8', fontSize: '13px', fontWeight: checked ? 500 : 400, transition: 'color 0.2s' }}>
                  {item.label}
                </p>
                <p style={{ color: '#5A5A6E', fontSize: '11px', marginTop: '2px' }}>{item.desc}</p>
              </div>
            </button>
          );
        })}
      </div>
    </div>
  );
}
