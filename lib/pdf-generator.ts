import jsPDF from 'jspdf';
import autoTable from 'jspdf-autotable';
import { QuotationData } from '@/types/quotation';
import {
  calculateSubtotal,
  calculateGrandTotal,
  calculateUpfrontAmount,
  calculateCompletionAmount,
  calculateFinalHandoverAmount,
} from './quotation-utils';

// Brand colors (red theme)
const RED = [194, 27, 36] as [number, number, number]; // #C21B24
const DARK = [30, 30, 30] as [number, number, number];
const LIGHT = [255, 245, 245] as [number, number, number];
const WHITE = [255, 255, 255] as [number, number, number];
const GRAY = [120, 120, 120] as [number, number, number];
const BORDER = [220, 180, 180] as [number, number, number];

export function generateQuotationPDF(data: QuotationData): void {
  const pdf = new jsPDF({ orientation: 'portrait', unit: 'mm', format: 'a4' });

  const pageWidth = pdf.internal.pageSize.getWidth();
  const pageHeight = pdf.internal.pageSize.getHeight();
  const margin = 15;
  const contentWidth = pageWidth - 2 * margin;
  let y = margin;

  // ── Header band ─────────────────────────────────────────────────────────────
  pdf.setFillColor(...RED);
  pdf.rect(0, 0, pageWidth, 32, 'F');

  // Thin accent strip at bottom of header
  pdf.setFillColor(150, 15, 22);
  pdf.rect(0, 30, pageWidth, 2, 'F');

  pdf.setTextColor(...WHITE);
  pdf.setFontSize(22);
  pdf.setFont('helvetica', 'bold');
  pdf.text('REFABIT TECHNOLOGIES', margin, 13);

  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  pdf.text('Professional CCTV Solutions', margin, 20);

  // Quote number block (top-right)
  const qBlockX = pageWidth - margin - 48;
  pdf.setFillColor(150, 15, 22);
  pdf.roundedRect(qBlockX, 4, 48, 22, 2, 2, 'F');
  pdf.setFontSize(7);
  pdf.setFont('helvetica', 'bold');
  pdf.text('QUOTATION NO.', qBlockX + 24, 10, { align: 'center' });
  pdf.setFontSize(11);
  pdf.text(data.quotationNo, qBlockX + 24, 17, { align: 'center' });
  pdf.setFontSize(7);
  pdf.setFont('helvetica', 'normal');
  pdf.text(data.date, qBlockX + 24, 23, { align: 'center' });

  y = 40;

  // ── "QUOTATION" title row ────────────────────────────────────────────────────
  pdf.setTextColor(...RED);
  pdf.setFontSize(16);
  pdf.setFont('helvetica', 'bold');
  pdf.text('QUOTATION', margin, y);

  // Horizontal rule
  y += 4;
  pdf.setDrawColor(...RED);
  pdf.setLineWidth(0.4);
  pdf.line(margin, y, pageWidth - margin, y);
  y += 8;

  // ── Client Information ───────────────────────────────────────────────────────
  pdf.setFillColor(...RED);
  pdf.setTextColor(...WHITE);
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'bold');
  pdf.roundedRect(margin, y - 4, contentWidth, 7, 1, 1, 'F');
  pdf.text('CLIENT INFORMATION', margin + 3, y + 0.5);

  y += 9;
  pdf.setTextColor(...DARK);
  pdf.setFont('helvetica', 'normal');
  pdf.setFontSize(9);

  const clientFields: [string, string][] = [
    ['Name', data.clientName],
    ['Address', data.address],
    ['Phone', data.phone],
    ['Email', data.email],
  ];

  clientFields.forEach(([label, value]) => {
    pdf.setFont('helvetica', 'bold');
    pdf.setTextColor(...GRAY);
    pdf.text(`${label}:`, margin + 2, y);
    pdf.setFont('helvetica', 'normal');
    pdf.setTextColor(...DARK);
    pdf.text(value, margin + 22, y);
    y += 6;
  });

  y += 4;

  // ── Scope of Work ────────────────────────────────────────────────────────────
  pdf.setFillColor(...RED);
  pdf.setTextColor(...WHITE);
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'bold');
  pdf.roundedRect(margin, y - 4, contentWidth, 7, 1, 1, 'F');
  pdf.text('SCOPE OF WORK', margin + 3, y + 0.5);

  y += 9;
  pdf.setFontSize(9);

  const scopeItems = [
    { label: 'Supply and Professional Installation', value: data.scopeOfWork.installation },
    { label: 'Strategic Placement for Clear Video Footage', value: data.scopeOfWork.placement },
    { label: 'Motion Detection and Real-time Alerts', value: data.scopeOfWork.motionDetection },
    { label: 'Remote Viewing and Monitoring Capability', value: data.scopeOfWork.remoteViewing },
    { label: 'Comprehensive Testing and Training', value: data.scopeOfWork.testing },
  ];

  scopeItems.forEach(item => {
    const isChecked = item.value;
    // Checkbox background
    if (isChecked) {
      pdf.setFillColor(...RED);
      pdf.roundedRect(margin + 2, y - 4, 5, 5, 0.5, 0.5, 'F');
      pdf.setTextColor(...WHITE);
    } else {
      pdf.setDrawColor(...BORDER);
      pdf.setLineWidth(0.3);
      pdf.roundedRect(margin + 2, y - 4, 5, 5, 0.5, 0.5, 'S');
      pdf.setTextColor(...GRAY);
    }
    pdf.setFont('helvetica', 'bold');
    pdf.setFontSize(7);
    pdf.text('✓', margin + 3.5, y - 0.2);

    pdf.setFont('helvetica', 'normal');
    pdf.setFontSize(9);
    pdf.setTextColor(...DARK);
    pdf.text(item.label, margin + 10, y, { maxWidth: contentWidth - 12 });
    y += 6;
  });

  y += 4;

  // ── Line Items Table ─────────────────────────────────────────────────────────
  const tableData = data.lineItems.map(item => [
    item.description,
    item.qty.toString(),
    `KES ${item.unitPrice.toFixed(2)}`,
    `KES ${item.total.toFixed(2)}`,
  ]);

  autoTable(pdf, {
    startY: y,
    head: [['Description', 'QTY', 'Unit Price', 'Total']],
    body: tableData,
    margin,
    theme: 'grid',
    headStyles: {
      fillColor: RED,
      textColor: WHITE,
      fontStyle: 'bold',
      fontSize: 9,
    },
    bodyStyles: {
      fontSize: 9,
      textColor: DARK,
    },
    alternateRowStyles: {
      fillColor: LIGHT,
    },
    columnStyles: {
      0: { halign: 'left' },
      1: { halign: 'center' },
      2: { halign: 'right' },
      3: { halign: 'right' },
    },
  });

  y = (pdf as any).lastAutoTable.finalY + 6;

  // ── Totals block (right-aligned card) ───────────────────────────────────────
  const subtotal = calculateSubtotal(data.lineItems);
  const grandTotal = calculateGrandTotal(subtotal, data.labour);
  const boxW = 80;
  const boxX = pageWidth - margin - boxW;

  pdf.setFillColor(250, 240, 240);
  pdf.rect(boxX, y, boxW, 28, 'F');

  const labelX = boxX + 4;
  const valueX = boxX + boxW - 4;

  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(...GRAY);
  pdf.text('Subtotal', labelX, y + 8);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(...DARK);
  pdf.text(`KES ${subtotal.toFixed(2)}`, valueX, y + 8, { align: 'right' });

  pdf.setFont('helvetica', 'bold');
  pdf.setTextColor(...GRAY);
  pdf.text('Labour', labelX, y + 16);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(...DARK);
  pdf.text(`KES ${data.labour.toFixed(2)}`, valueX, y + 16, { align: 'right' });

  // Grand total row
  pdf.setFillColor(...RED);
  pdf.rect(boxX, y + 20, boxW, 8, 'F');
  pdf.setFont('helvetica', 'bold');
  pdf.setFontSize(10);
  pdf.setTextColor(...WHITE);
  pdf.text('Grand Total', labelX, y + 26);
  pdf.text(`KES ${grandTotal.toFixed(2)}`, valueX, y + 26, { align: 'right' });

  y += 36;

  // ── Payment Terms ────────────────────────────────────────────────────────────
  pdf.setFillColor(...RED);
  pdf.setTextColor(...WHITE);
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'bold');
  pdf.roundedRect(margin, y - 4, contentWidth, 7, 1, 1, 'F');
  pdf.text('PAYMENT TERMS', margin + 3, y + 0.5);

  y += 9;
  const upfront = calculateUpfrontAmount(grandTotal, data.paymentTerms.upfrontPercentage);
  const completion = calculateCompletionAmount(grandTotal, data.paymentTerms.completionPercentage);
  const finalHandover = calculateFinalHandoverAmount(grandTotal, data.paymentTerms.finalHandoverPercentage);

  const paymentLines = [
    `${data.paymentTerms.upfrontPercentage}% Upfront: KES ${upfront.toFixed(2)}`,
    `${data.paymentTerms.completionPercentage}% Upon Completion: KES ${completion.toFixed(2)}`,
    `${data.paymentTerms.finalHandoverPercentage}% Upon Final Handover: KES ${finalHandover.toFixed(2)}`,
  ];

  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(...DARK);
  paymentLines.forEach(line => {
    pdf.text(`• ${line}`, margin + 4, y);
    y += 6;
  });

  y += 6;

  // ── Acceptance of Quote ──────────────────────────────────────────────────────
  pdf.setFillColor(...RED);
  pdf.setTextColor(...WHITE);
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'bold');
  pdf.roundedRect(margin, y - 4, contentWidth, 7, 1, 1, 'F');
  pdf.text('ACCEPTANCE OF QUOTE', margin + 3, y + 0.5);

  y += 10;
  pdf.setFontSize(9);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(...DARK);
  pdf.text('I hereby accept the above quotation and terms:', margin, y);

  y += 10;
  pdf.setDrawColor(...DARK);
  pdf.setLineWidth(0.3);
  pdf.line(margin, y, margin + 55, y);
  pdf.text('Name', margin, y + 5);

  pdf.line(margin + 70, y, pageWidth - margin, y);
  pdf.text('Signature', margin + 70, y + 5);

  y += 14;
  pdf.line(margin, y, margin + 55, y);
  pdf.text('Date', margin, y + 5);

  // ── Footer ───────────────────────────────────────────────────────────────────
  pdf.setFillColor(...RED);
  pdf.rect(0, pageHeight - 12, pageWidth, 12, 'F');
  pdf.setFontSize(8);
  pdf.setFont('helvetica', 'normal');
  pdf.setTextColor(...WHITE);
  pdf.text(
    'Thank you for choosing Refabit Technologies for your CCTV solution needs.',
    pageWidth / 2,
    pageHeight - 5,
    { align: 'center' }
  );

  pdf.save(`Quotation-${data.quotationNo}-${Date.now()}.pdf`);
}

export function generatePrintPreviewHTML(data: QuotationData): string {
  const subtotal = calculateSubtotal(data.lineItems);
  const grandTotal = calculateGrandTotal(subtotal, data.labour);
  const upfront = calculateUpfrontAmount(grandTotal, data.paymentTerms.upfrontPercentage);
  const completion = calculateCompletionAmount(grandTotal, data.paymentTerms.completionPercentage);
  const finalHandover = calculateFinalHandoverAmount(grandTotal, data.paymentTerms.finalHandoverPercentage);

  const scopeChecks = [
    { label: 'Supply and Professional Installation', value: data.scopeOfWork.installation },
    { label: 'Strategic Placement for Clear Video Footage', value: data.scopeOfWork.placement },
    { label: 'Motion Detection and Real-time Alerts', value: data.scopeOfWork.motionDetection },
    { label: 'Remote Viewing and Monitoring Capability', value: data.scopeOfWork.remoteViewing },
    { label: 'Comprehensive Testing and Training', value: data.scopeOfWork.testing },
  ];

  return `
    <!DOCTYPE html>
    <html>
    <head>
      <meta charset="UTF-8">
      <title>Quotation - ${data.quotationNo}</title>
      <link rel="preconnect" href="https://fonts.googleapis.com">
      <link rel="preconnect" href="https://fonts.gstatic.com" crossorigin>
      <link href="https://fonts.googleapis.com/css2?family=Poppins:wght@300;400;500;600;700&display=swap" rel="stylesheet">
      <style>
        :root {
          --red:      #C21B24;
          --red-dark: #960F16;
          --red-light:#FFF5F5;
          --dark:     #1E1E1E;
          --gray:     #787878;
          --border:   #DCC0C0;
          --white:    #FFFFFF;
        }
        * { margin: 0; padding: 0; box-sizing: border-box; }
        body {
          font-family: 'Poppins', Arial, sans-serif;
          color: var(--dark);
          background: #f4f4f4;
          line-height: 1.5;
        }
        .container {
          max-width: 210mm;
          min-height: 297mm;
          margin: 0 auto;
          background: var(--white);
          box-shadow: 0 4px 30px rgba(0,0,0,0.12);
          overflow: hidden;
        }

        /* ── Header ── */
        header {
          background: var(--red);
          padding: 20px 20px 0 20px;
          position: relative;
          display: flex;
          align-items: flex-end;
          justify-content: space-between;
        }
        .header-left { padding-bottom: 16px; }
        header h1 {
          font-size: 22px;
          font-weight: 700;
          color: var(--white);
          letter-spacing: 1px;
          margin-bottom: 3px;
        }
        .subtitle {
          font-size: 9px;
          font-weight: 300;
          color: rgba(255,255,255,0.8);
          letter-spacing: 0.5px;
        }
        .quote-badge {
          background: var(--red-dark);
          border-radius: 6px 6px 0 0;
          padding: 10px 16px;
          text-align: center;
          min-width: 120px;
        }
        .quote-badge .badge-label {
          font-size: 7px;
          font-weight: 600;
          color: rgba(255,255,255,0.7);
          letter-spacing: 1.5px;
          text-transform: uppercase;
        }
        .quote-badge .badge-number {
          font-size: 14px;
          font-weight: 700;
          color: var(--white);
          display: block;
          margin: 2px 0;
        }
        .quote-badge .badge-date {
          font-size: 8px;
          color: rgba(255,255,255,0.7);
        }
        .header-strip {
          background: var(--red-dark);
          height: 3px;
          width: 100%;
        }

        /* ── Body ── */
        .body { padding: 20px; }

        /* ── Quote title row ── */
        .quote-title-row {
          display: flex;
          align-items: center;
          gap: 12px;
          margin-bottom: 18px;
        }
        .quote-title-text {
          font-size: 16px;
          font-weight: 700;
          color: var(--red);
          letter-spacing: 2px;
        }
        .title-rule {
          flex: 1;
          height: 1.5px;
          background: linear-gradient(to right, var(--red), transparent);
        }

        /* ── Section heading ── */
        .section-heading {
          background: var(--red);
          color: var(--white);
          font-size: 8px;
          font-weight: 600;
          letter-spacing: 1.5px;
          text-transform: uppercase;
          padding: 5px 10px;
          border-radius: 4px;
          margin-bottom: 10px;
        }
        section { margin-bottom: 14px; }

        /* ── Client info ── */
        .client-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 5px 20px;
          font-size: 9px;
        }
        .client-field { display: flex; gap: 6px; }
        .client-field .field-label {
          color: var(--gray);
          font-weight: 600;
          min-width: 48px;
        }
        .client-field .field-value { color: var(--dark); }

        /* ── Scope checklist ── */
        .scope-list { list-style: none; display: flex; flex-direction: column; gap: 4px; }
        .scope-list li {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: 9px;
          color: var(--dark);
        }
        .check-box {
          width: 14px;
          height: 14px;
          border-radius: 3px;
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
          font-size: 9px;
          font-weight: 700;
        }
        .check-box.checked { background: var(--red); color: var(--white); }
        .check-box.unchecked { border: 1.5px solid var(--border); color: transparent; }

        /* ── Table ── */
        table {
          width: 100%;
          border-collapse: collapse;
          font-size: 9px;
          margin-bottom: 10px;
        }
        th, td { padding: 7px 9px; text-align: left; }
        thead tr { background: var(--red); }
        th {
          color: var(--white);
          font-weight: 600;
          font-size: 8px;
          letter-spacing: 0.5px;
          text-transform: uppercase;
        }
        tbody tr { border-bottom: 1px solid var(--red-light); }
        tbody tr:nth-child(even) { background: var(--red-light); }
        tbody tr:nth-child(odd)  { background: var(--white); }

        /* ── Totals ── */
        .totals-wrap {
          display: flex;
          justify-content: flex-end;
          margin-bottom: 14px;
        }
        .totals {
          width: 220px;
          border-radius: 6px;
          overflow: hidden;
          font-size: 9px;
          border: 1px solid var(--red-light);
        }
        .totals-body { background: #FFF8F8; }
        .calc-row {
          display: flex;
          justify-content: space-between;
          padding: 6px 12px;
        }
        .calc-row .lbl { color: var(--gray); font-weight: 500; }
        .calc-row .val { color: var(--dark); font-weight: 500; }
        .calc-row.grand {
          background: var(--red);
          font-size: 11px;
          font-weight: 700;
        }
        .calc-row.grand .lbl,
        .calc-row.grand .val { color: var(--white); }

        /* ── Payment terms ── */
        .payment-list {
          list-style: none;
          display: flex;
          flex-direction: column;
          gap: 4px;
          font-size: 9px;
        }
        .payment-list li::before { content: '•'; color: var(--red); margin-right: 6px; }

        /* ── Acceptance ── */
        .acceptance-text { font-size: 9px; margin-bottom: 12px; color: var(--gray); }
        .signature-grid {
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 20px;
          margin-bottom: 14px;
        }
        .sig-block { display: flex; flex-direction: column; gap: 4px; }
        .sig-line { border-top: 1px solid var(--dark); height: 20px; }
        .sig-label { font-size: 8px; font-weight: 600; color: var(--gray); }
        .sig-single { width: 50%; }

        /* ── Footer ── */
        footer {
          background: var(--red);
          color: rgba(255,255,255,0.9);
          text-align: center;
          font-size: 8px;
          padding: 8px;
          font-weight: 300;
          letter-spacing: 0.3px;
        }

        /* ── Print ── */
        @media print {
          body { background: white; }
          .container { box-shadow: none; max-width: 100%; }
        }
      </style>
    </head>
    <body>
      <div class="container">

        <header>
          <div class="header-left">
            <h1>REFABIT TECHNOLOGIES</h1>
            <div class="subtitle">Professional CCTV Solutions</div>
          </div>
          <div class="quote-badge">
            <div class="badge-label">Quotation No.</div>
            <span class="badge-number">${data.quotationNo}</span>
            <div class="badge-date">${data.date}</div>
          </div>
        </header>
        <div class="header-strip"></div>

        <div class="body">

          <div class="quote-title-row">
            <span class="quote-title-text">QUOTATION</span>
            <div class="title-rule"></div>
          </div>

          <section>
            <div class="section-heading">Client Information</div>
            <div class="client-grid">
              <div class="client-field">
                <span class="field-label">Name</span>
                <span class="field-value">${data.clientName}</span>
              </div>
              <div class="client-field">
                <span class="field-label">Phone</span>
                <span class="field-value">${data.phone}</span>
              </div>
              <div class="client-field">
                <span class="field-label">Address</span>
                <span class="field-value">${data.address}</span>
              </div>
              <div class="client-field">
                <span class="field-label">Email</span>
                <span class="field-value">${data.email}</span>
              </div>
            </div>
          </section>

          <section>
            <div class="section-heading">Scope of Work</div>
            <ul class="scope-list">
              ${scopeChecks.map(item => `
                <li>
                  <span class="check-box ${item.value ? 'checked' : 'unchecked'}">✓</span>
                  ${item.label}
                </li>`).join('')}
            </ul>
          </section>

          <section>
            <div class="section-heading">Line Items</div>
            <table>
              <thead>
                <tr>
                  <th>Description</th>
                  <th style="text-align:center">QTY</th>
                  <th style="text-align:right">Unit Price</th>
                  <th style="text-align:right">Total</th>
                </tr>
              </thead>
              <tbody>
                ${data.lineItems.map(item => `
                  <tr>
                    <td>${item.description}</td>
                    <td style="text-align:center">${item.qty}</td>
                    <td style="text-align:right">KES ${item.unitPrice.toFixed(2)}</td>
                    <td style="text-align:right">KES ${item.total.toFixed(2)}</td>
                  </tr>`).join('')}
              </tbody>
            </table>
          </section>

          <div class="totals-wrap">
            <div class="totals">
              <div class="totals-body">
                <div class="calc-row">
                  <span class="lbl">Subtotal</span>
                  <span class="val">KES ${subtotal.toFixed(2)}</span>
                </div>
                <div class="calc-row">
                  <span class="lbl">Labour</span>
                  <span class="val">KES ${data.labour.toFixed(2)}</span>
                </div>
              </div>
              <div class="calc-row grand">
                <span class="lbl">Grand Total</span>
                <span class="val">KES ${grandTotal.toFixed(2)}</span>
              </div>
            </div>
          </div>

          <section>
            <div class="section-heading">Payment Terms</div>
            <ul class="payment-list">
              <li>${data.paymentTerms.upfrontPercentage}% Upfront: KES ${upfront.toFixed(2)}</li>
              <li>${data.paymentTerms.completionPercentage}% Upon Completion: KES ${completion.toFixed(2)}</li>
              <li>${data.paymentTerms.finalHandoverPercentage}% Upon Final Handover: KES ${finalHandover.toFixed(2)}</li>
            </ul>
          </section>

          <section>
            <div class="section-heading">Acceptance of Quote</div>
            <p class="acceptance-text">I hereby accept the above quotation and terms:</p>
            <div class="signature-grid">
              <div class="sig-block">
                <div class="sig-line"></div>
                <div class="sig-label">Name</div>
              </div>
              <div class="sig-block">
                <div class="sig-line"></div>
                <div class="sig-label">Signature</div>
              </div>
            </div>
            <div class="sig-block sig-single">
              <div class="sig-line"></div>
              <div class="sig-label">Date</div>
            </div>
          </section>

        </div>

        <footer>
          Thank you for choosing Refabit Technologies for your CCTV solution needs.
        </footer>

      </div>
    </body>
    </html>
  `;
}
