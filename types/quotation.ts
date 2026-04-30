export interface LineItem {
  id: string;
  description: string;
  qty: number;
  unitPrice: number;
  total: number;
}

export interface PaymentTerms {
  upfrontPercentage: number;
  completionPercentage: number;
  finalHandoverPercentage: number;
}

export interface ScopeOfWork {
  installation: boolean;
  placement: boolean;
  motionDetection: boolean;
  remoteViewing: boolean;
  testing: boolean;
}

export interface QuotationData {
  quotationNo: string;
  date: string;
  clientName: string;
  address: string;
  phone: string;
  email: string;
  scopeOfWork: ScopeOfWork;
  lineItems: LineItem[];
  labour: number;
  paymentTerms: PaymentTerms;
  acceptedBy: string;
  signature: string;
  acceptanceDate: string;
}

export interface QuotationFormContextType {
  formData: QuotationData;
  updateFormData: (data: Partial<QuotationData>) => void;
  updateLineItem: (id: string, updates: Partial<LineItem>) => void;
  addLineItem: () => void;
  removeLineItem: (id: string) => void;
  calculateTotals: () => { subtotal: number; grandTotal: number };
  saveToLocalStorage: () => void;
  loadFromLocalStorage: () => boolean;
}
