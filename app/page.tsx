import { QuotationForm } from '@/components/quotation/quotation-form';

export const metadata = {
  title: 'CCTV Quotation System | Refabit Technologies',
  description:
    'Professional CCTV quotation generator for Refabit Technologies. Create, preview, and download professional quotations for CCTV installations.',
};

export default function Home() {
  return (
    <main className="min-h-screen tech-grid py-10 px-4" style={{ background: '#0D0D0F' }}>
      <div className="max-w-7xl mx-auto">

        {/* Header */}
        <div className="text-center mb-12 relative">
          {/* Red glow behind title */}
          <div
            className="absolute inset-0 flex items-center justify-center pointer-events-none"
            style={{ top: '-20px' }}
          >
            <div
              style={{
                width: '320px',
                height: '60px',
                background: 'radial-gradient(ellipse, rgba(194,27,36,0.35) 0%, transparent 70%)',
                filter: 'blur(16px)',
              }}
            />
          </div>

          {/* Badge */}
          <div className="inline-flex items-center gap-2 mb-4 px-3 py-1 rounded-full border text-xs font-semibold tracking-widest uppercase"
            style={{ borderColor: 'rgba(194,27,36,0.4)', color: '#C21B24', background: 'rgba(194,27,36,0.08)' }}>
            <span className="w-1.5 h-1.5 rounded-full bg-[#C21B24] animate-pulse inline-block" />
            Refabit Technologies
          </div>

          <h1
            className="text-4xl font-bold tracking-tight mb-3"
            style={{
              color: '#F0F0F5',
              fontFamily: "'Poppins', sans-serif",
              textShadow: '0 0 40px rgba(194,27,36,0.5)',
            }}
          >
            CCTV Quotation{' '}
            <span style={{ color: '#C21B24' }}>System</span>
          </h1>
          <p className="text-sm" style={{ color: '#606078', fontFamily: "'Poppins', sans-serif" }}>
            Professional quotation management — powered by Refabit Technologies
          </p>
        </div>

        {/* Form Container */}
        <QuotationForm />

        {/* Footer */}
        <div className="mt-14 text-center text-xs" style={{ color: '#404055' }}>
          <div className="mb-2 flex items-center justify-center gap-2">
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to right, transparent, rgba(194,27,36,0.4))' }} />
            <span style={{ color: '#C21B24', fontSize: '10px' }}>◆</span>
            <div style={{ width: '40px', height: '1px', background: 'linear-gradient(to left, transparent, rgba(194,27,36,0.4))' }} />
          </div>
          <p>© 2026 Kaireaux. All rights reserved.</p>
          <p className="mt-1">Drafts are automatically saved to your device. Your data is never sent to our servers.</p>
        </div>

      </div>
    </main>
  );
}

