import { LineItem, QuotationData } from '@/types/quotation';

const STORAGE_KEY = 'refabit_quotation_draft';

export const defaultQuotationData: QuotationData = {
  quotationNo: generateQuotationNumber(),
  date: new Date().toISOString().split('T')[0],
  clientName: '',
  address: '',
  phone: '',
  email: '',
  scopeOfWork: {
    installation: false,
    placement: false,
    motionDetection: false,
    remoteViewing: false,
    testing: false,
  },
  lineItems: [
    { id: '1', description: 'Camera', qty: 0, unitPrice: 0, total: 0 },
    { id: '2', description: 'Video Recorder', qty: 0, unitPrice: 0, total: 0 },
    { id: '3', description: 'Storage (HDD)', qty: 0, unitPrice: 0, total: 0 },
    { id: '4', description: 'Cable', qty: 0, unitPrice: 0, total: 0 },
    { id: '5', description: 'Power Supply', qty: 0, unitPrice: 0, total: 0 },
    { id: '6', description: 'Monitor', qty: 0, unitPrice: 0, total: 0 },
    { id: '7', description: 'Accessories', qty: 0, unitPrice: 0, total: 0 },
    { id: '8', description: 'Miscellaneous', qty: 0, unitPrice: 0, total: 0 },
  ],
  labour: 0,
  paymentTerms: {
    upfrontPercentage: 0,
    completionPercentage: 0,
    finalHandoverPercentage: 0,
  },
  acceptedBy: '',
  signature: '',
  acceptanceDate: '',
};

export function generateQuotationNumber(): string {
  const today = new Date();
  const year = today.getFullYear().toString().slice(-2);
  const month = String(today.getMonth() + 1).padStart(2, '0');
  const random = Math.floor(Math.random() * 10000)
    .toString()
    .padStart(4, '0');
  return `RQ-${year}${month}-${random}`;
}

export function calculateLineItemTotal(qty: number, unitPrice: number): number {
  return parseFloat((qty * unitPrice).toFixed(2));
}

export function calculateSubtotal(lineItems: LineItem[]): number {
  return parseFloat(
    lineItems.reduce((sum, item) => sum + item.total, 0).toFixed(2)
  );
}

export function calculateGrandTotal(subtotal: number, labour: number): number {
  return parseFloat((subtotal + labour).toFixed(2));
}

export function calculateUpfrontAmount(
  grandTotal: number,
  percentage: number
): number {
  return parseFloat((grandTotal * (percentage / 100)).toFixed(2));
}

export function calculateCompletionAmount(
  grandTotal: number,
  percentage: number
): number {
  return parseFloat((grandTotal * (percentage / 100)).toFixed(2));
}

export function calculateFinalHandoverAmount(
  grandTotal: number,
  percentage: number
): number {
  return parseFloat((grandTotal * (percentage / 100)).toFixed(2));
}

export function saveQuotationToStorage(data: QuotationData): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(data));
  } catch (error) {
    console.error('Failed to save quotation to localStorage:', error);
  }
}

export function loadQuotationFromStorage(): QuotationData | null {
  try {
    const stored = localStorage.getItem(STORAGE_KEY);
    return stored ? JSON.parse(stored) : null;
  } catch (error) {
    console.error('Failed to load quotation from localStorage:', error);
    return null;
  }
}

export function clearQuotationStorage(): void {
  try {
    localStorage.removeItem(STORAGE_KEY);
  } catch (error) {
    console.error('Failed to clear quotation storage:', error);
  }
}
