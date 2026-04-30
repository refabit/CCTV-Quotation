'use client';

import { useState, useEffect, useCallback } from 'react';
import { QuotationData, LineItem } from '@/types/quotation';
import {
  defaultQuotationData,
  calculateSubtotal,
  calculateGrandTotal,
  saveQuotationToStorage,
  loadQuotationFromStorage,
  clearQuotationStorage,
} from '@/lib/quotation-utils';
import { generateQuotationPDF } from '@/lib/pdf-generator';
import { HeaderSection } from './header-section';
import { ScopeOfWorkSection } from './scope-of-work';
import { LineItemsTable } from './line-items-table';
import { PaymentTermsSection } from './payment-terms';
import { AcceptanceSection } from './acceptance-section';
import { FormActions } from './form-actions';
import { PrintPreviewModal } from './print-preview-modal';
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
import { Tabs, TabsContent, TabsList, TabsTrigger } from '@/components/ui/tabs';

export function QuotationForm() {
  const [formData, setFormData] = useState<QuotationData>(defaultQuotationData);
  const [showPrintPreview, setShowPrintPreview] = useState(false);
  const [showRecoveryDialog, setShowRecoveryDialog] = useState(false);
  const [recoveredData, setRecoveredData] = useState<QuotationData | null>(null);
  const [saveDebounceTimer, setSaveDebounceTimer] = useState<NodeJS.Timeout | null>(null);

  // Check for saved draft on mount
  useEffect(() => {
    const saved = loadQuotationFromStorage();
    if (saved) {
      setRecoveredData(saved);
      setShowRecoveryDialog(true);
    }
  }, []);

  // Auto-save to localStorage with debouncing
  const debouncedSave = useCallback(
    (data: QuotationData) => {
      if (saveDebounceTimer) {
        clearTimeout(saveDebounceTimer);
      }

      const timer = setTimeout(() => {
        saveQuotationToStorage(data);
      }, 500);

      setSaveDebounceTimer(timer);
    },
    [saveDebounceTimer]
  );

  // Handle form data changes
  const handleFormDataChange = useCallback(
    (updates: Partial<QuotationData>) => {
      const newData = { ...formData, ...updates };
      setFormData(newData);
      debouncedSave(newData);
    },
    [formData, debouncedSave]
  );

  // Update line item
  const handleLineItemChange = useCallback(
    (id: string, updates: Partial<LineItem>) => {
      const newLineItems = formData.lineItems.map((item) =>
        item.id === id ? { ...item, ...updates } : item
      );
      handleFormDataChange({ lineItems: newLineItems });
    },
    [formData, handleFormDataChange]
  );

  // Add line item
  const handleAddLineItem = useCallback(() => {
    const newId = Math.max(...formData.lineItems.map((i) => parseInt(i.id))) + 1;
    const newLineItem: LineItem = {
      id: newId.toString(),
      description: '',
      qty: 0,
      unitPrice: 0,
      total: 0,
    };
    handleFormDataChange({
      lineItems: [...formData.lineItems, newLineItem],
    });
  }, [formData, handleFormDataChange]);

  // Remove line item
  const handleRemoveLineItem = useCallback(
    (id: string) => {
      const newLineItems = formData.lineItems.filter((item) => item.id !== id);
      handleFormDataChange({ lineItems: newLineItems });
    },
    [formData, handleFormDataChange]
  );

  // Calculate totals
  const subtotal = calculateSubtotal(formData.lineItems);
  const grandTotal = calculateGrandTotal(subtotal, formData.labour);

  // Handle labour change
  const handleLabourChange = useCallback(
    (value: number) => {
      handleFormDataChange({ labour: value });
    },
    [handleFormDataChange]
  );

  // Handle scope of work change
  const handleScopeChange = useCallback(
    (updates: any) => {
      const newScope = { ...formData.scopeOfWork, ...updates };
      handleFormDataChange({ scopeOfWork: newScope });
    },
    [formData, handleFormDataChange]
  );

  // Handle payment terms change
  const handlePaymentTermsChange = useCallback(
    (updates: any) => {
      const newTerms = { ...formData.paymentTerms, ...updates };
      handleFormDataChange({ paymentTerms: newTerms });
    },
    [formData, handleFormDataChange]
  );

  // Handle acceptance change
  const handleAcceptanceChange = useCallback(
    (field: 'acceptedBy' | 'signature' | 'acceptanceDate', value: string) => {
      handleFormDataChange({ [field]: value });
    },
    [handleFormDataChange]
  );

  // Generate PDF
  const handleGeneratePDF = useCallback(() => {
    generateQuotationPDF(formData);
  }, [formData]);

  // Reset form
  const handleReset = useCallback(() => {
    setFormData(defaultQuotationData);
    debouncedSave(defaultQuotationData);
  }, [debouncedSave]);

  // Clear storage
  const handleClearStorage = useCallback(() => {
    clearQuotationStorage();
    setFormData(defaultQuotationData);
  }, []);

  // Recovery dialog handlers
  const handleRecoverDraft = () => {
    if (recoveredData) {
      setFormData(recoveredData);
      setShowRecoveryDialog(false);
    }
  };

  const handleDiscardDraft = () => {
    clearQuotationStorage();
    setShowRecoveryDialog(false);
  };

  return (
    <>
      {/* Recovery Dialog */}
      <AlertDialog open={showRecoveryDialog} onOpenChange={setShowRecoveryDialog}>
        <AlertDialogContent>
          <AlertDialogHeader>
            <AlertDialogTitle>Recover Draft</AlertDialogTitle>
            <AlertDialogDescription>
              We found a saved draft of your quotation. Would you like to recover it or start fresh?
            </AlertDialogDescription>
          </AlertDialogHeader>
          <AlertDialogFooter>
            <AlertDialogCancel onClick={handleDiscardDraft}>
              Start Fresh
            </AlertDialogCancel>
            <AlertDialogAction
              onClick={handleRecoverDraft}
              className="bg-red-700 hover:bg-red-800"
            >
              Recover Draft
            </AlertDialogAction>
          </AlertDialogFooter>
        </AlertDialogContent>
      </AlertDialog>

      {/* Print Preview Modal */}
      <PrintPreviewModal
        isOpen={showPrintPreview}
        onClose={() => setShowPrintPreview(false)}
        quotationData={formData}
      />

      {/* Form Container */}
      <div className="w-full space-y-6">
        {/* Action Buttons */}
        <FormActions
          onPrintPreview={() => setShowPrintPreview(true)}
          onGeneratePDF={handleGeneratePDF}
          onReset={handleReset}
          onClearStorage={handleClearStorage}
          quotationData={formData}
        />

        {/* Desktop Layout: 2-Column */}
        <div className="hidden lg:grid lg:grid-cols-3 gap-6">
          {/* Left Column */}
          <div className="lg:col-span-2 space-y-6">
            <HeaderSection
              data={formData}
              onDataChange={handleFormDataChange}
            />

            <ScopeOfWorkSection
              scopeOfWork={formData.scopeOfWork}
              onScopeChange={handleScopeChange}
            />

            <LineItemsTable
              lineItems={formData.lineItems}
              onLineItemChange={handleLineItemChange}
              onAddLineItem={handleAddLineItem}
              onRemoveLineItem={handleRemoveLineItem}
              subtotal={subtotal}
              labour={formData.labour}
              onLabourChange={handleLabourChange}
              grandTotal={grandTotal}
            />
          </div>

          {/* Right Column */}
          <div className="space-y-6">
            <PaymentTermsSection
              paymentTerms={formData.paymentTerms}
              onPaymentTermsChange={handlePaymentTermsChange}
              grandTotal={grandTotal}
            />

            <AcceptanceSection
              acceptedBy={formData.acceptedBy}
              signature={formData.signature}
              acceptanceDate={formData.acceptanceDate}
              onAcceptanceChange={handleAcceptanceChange}
            />
          </div>
        </div>

        {/* Tablet Layout: Tabs */}
        <div className="hidden md:block lg:hidden">
          <Tabs defaultValue="header" className="w-full">
            <TabsList className="grid w-full grid-cols-4" style={{ background: '#1C1C22', border: '1px solid rgba(194,27,36,0.2)' }}>
              <TabsTrigger value="header" style={{ color: '#9090A8' }} className="data-[state=active]:text-[#C21B24] data-[state=active]:bg-[rgba(194,27,36,0.12)]">Header</TabsTrigger>
              <TabsTrigger value="items" style={{ color: '#9090A8' }} className="data-[state=active]:text-[#C21B24] data-[state=active]:bg-[rgba(194,27,36,0.12)]">Items</TabsTrigger>
              <TabsTrigger value="terms" style={{ color: '#9090A8' }} className="data-[state=active]:text-[#C21B24] data-[state=active]:bg-[rgba(194,27,36,0.12)]">Terms</TabsTrigger>
              <TabsTrigger value="acceptance" style={{ color: '#9090A8' }} className="data-[state=active]:text-[#C21B24] data-[state=active]:bg-[rgba(194,27,36,0.12)]">Accept</TabsTrigger>
            </TabsList>

            <div className="space-y-6 mt-6">
              <TabsContent value="header">
                <HeaderSection
                  data={formData}
                  onDataChange={handleFormDataChange}
                />
                <div className="mt-6">
                  <ScopeOfWorkSection
                    scopeOfWork={formData.scopeOfWork}
                    onScopeChange={handleScopeChange}
                  />
                </div>
              </TabsContent>

              <TabsContent value="items">
                <LineItemsTable
                  lineItems={formData.lineItems}
                  onLineItemChange={handleLineItemChange}
                  onAddLineItem={handleAddLineItem}
                  onRemoveLineItem={handleRemoveLineItem}
                  subtotal={subtotal}
                  labour={formData.labour}
                  onLabourChange={handleLabourChange}
                  grandTotal={grandTotal}
                />
              </TabsContent>

              <TabsContent value="terms">
                <PaymentTermsSection
                  paymentTerms={formData.paymentTerms}
                  onPaymentTermsChange={handlePaymentTermsChange}
                  grandTotal={grandTotal}
                />
              </TabsContent>

              <TabsContent value="acceptance">
                <AcceptanceSection
                  acceptedBy={formData.acceptedBy}
                  signature={formData.signature}
                  acceptanceDate={formData.acceptanceDate}
                  onAcceptanceChange={handleAcceptanceChange}
                />
              </TabsContent>
            </div>
          </Tabs>
        </div>

        {/* Mobile Layout: Accordion-like */}
        <div className="md:hidden space-y-6">
          <HeaderSection
            data={formData}
            onDataChange={handleFormDataChange}
          />

          <ScopeOfWorkSection
            scopeOfWork={formData.scopeOfWork}
            onScopeChange={handleScopeChange}
          />

          <LineItemsTable
            lineItems={formData.lineItems}
            onLineItemChange={handleLineItemChange}
            onAddLineItem={handleAddLineItem}
            onRemoveLineItem={handleRemoveLineItem}
            subtotal={subtotal}
            labour={formData.labour}
            onLabourChange={handleLabourChange}
            grandTotal={grandTotal}
          />

          <PaymentTermsSection
            paymentTerms={formData.paymentTerms}
            onPaymentTermsChange={handlePaymentTermsChange}
            grandTotal={grandTotal}
          />

          <AcceptanceSection
            acceptedBy={formData.acceptedBy}
            signature={formData.signature}
            acceptanceDate={formData.acceptanceDate}
            onAcceptanceChange={handleAcceptanceChange}
          />
        </div>
      </div>
    </>
  );
}
