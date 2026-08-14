import React, { useState } from 'react';
import { Quotation, QuotationItem, BusinessProfile, ConsultationRecord } from '../types';
import { QuotationDocView } from './QuotationDocView';
import { exportElementToPdf } from '../utils/pdfExport';
import {
  Plus,
  Trash2,
  FileSpreadsheet,
  Download,
  Printer,
  Eye,
  Edit3,
  AlertCircle,
  CheckCircle2,
  Building,
  User,
  Calendar,
  Save,
  ArrowLeft,
} from 'lucide-react';

interface QuotationBuilderProps {
  initialQuotation?: Quotation | null;
  consultationRecord?: ConsultationRecord | null;
  profile: BusinessProfile;
  onSave: (quotation: Quotation) => void;
  onCancel: () => void;
}

export const QuotationBuilder: React.FC<QuotationBuilderProps> = ({
  initialQuotation,
  consultationRecord,
  profile,
  onSave,
  onCancel,
}) => {
  const getTodayDate = () => new Date().toISOString().split('T')[0];

  const getDefaultValidUntil = () => {
    const d = new Date();
    d.setDate(d.getDate() + 14); // 2 weeks default validity
    return d.toISOString().split('T')[0];
  };

  const createInitialItems = (): QuotationItem[] => {
    if (initialQuotation?.items && initialQuotation.items.length > 0) {
      return initialQuotation.items;
    }
    if (consultationRecord?.scopeOfWork) {
      return [
        {
          id: `item-${Date.now()}-1`,
          name: '디자인 컨설팅 및 제작',
          description: consultationRecord.scopeOfWork,
          quantity: 1,
          unit: '식',
          unitPrice: 0,
          amount: 0,
        },
      ];
    }
    return [
      {
        id: `item-${Date.now()}-1`,
        name: '브랜드 아이덴티티 디자인',
        description: 'BI 심볼/워드마크 시안 3종 제안, 기본 응용 서식 가이드',
        quantity: 1,
        unit: '식',
        unitPrice: 0,
        amount: 0,
      },
    ];
  };

  const [formData, setFormData] = useState<Quotation>(() => {
    if (initialQuotation) return initialQuotation;

    const initialItems = createInitialItems();
    const subtotal = initialItems.reduce((acc, it) => acc + it.amount, 0);

    return {
      id: `quotation-${Date.now()}`,
      consultationId: consultationRecord?.id,
      quotationNumber: `EST-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`,
      quotationDate: getTodayDate(),
      validUntil: getDefaultValidUntil(),
      projectName: consultationRecord?.scopeOfWork
        ? `${consultationRecord.clientName} 디자인 컨설팅 프로젝트`
        : '디자인 컨설팅 및 그래픽 개발',
      clientName: consultationRecord?.clientName || '',
      clientContact: consultationRecord?.clientContact || '',
      clientCompany: consultationRecord?.clientCompany || '',
      businessInfo: profile,
      items: initialItems,
      supplyAmount: subtotal,
      taxRate: 10,
      taxAmount: Math.round(subtotal * 0.1),
      totalAmount: subtotal + Math.round(subtotal * 0.1),
      notes: '1. 작업 착수 시 계약금 50%, 최종 완료 및 에셋 전달 시 잔금 50% 입금 조건입니다.\n2. 기본 수정은 2회 포함되어 있으며, 범위 외 추가 수정 및 신규 시안 요청 시 별도 협의합니다.\n3. 최종 납품 전 원본 저작권은 당사에 있으며, 잔금 완납 후 고객에게 양도됩니다.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  });

  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [isExporting, setIsExporting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [savedToast, setSavedToast] = useState(false);

  // Recalculate item amounts and total
  const updateItemsAndTotals = (newItems: QuotationItem[], currentTaxRate = formData.taxRate) => {
    const calculatedItems = newItems.map((item) => ({
      ...item,
      amount: Math.round((Number(item.quantity) || 0) * (Number(item.unitPrice) || 0)),
    }));

    const supplyAmount = calculatedItems.reduce((sum, item) => sum + item.amount, 0);
    const taxAmount = currentTaxRate === 10 ? Math.round(supplyAmount * 0.1) : 0;
    const totalAmount = supplyAmount + taxAmount;

    setFormData((prev) => ({
      ...prev,
      items: calculatedItems,
      supplyAmount,
      taxRate: currentTaxRate,
      taxAmount,
      totalAmount,
    }));
  };

  const handleAddItem = () => {
    const newItem: QuotationItem = {
      id: `item-${Date.now()}-${formData.items.length + 1}`,
      name: '',
      description: '',
      quantity: 1,
      unit: '식',
      unitPrice: 0,
      amount: 0,
    };
    updateItemsAndTotals([...formData.items, newItem]);
  };

  const handleRemoveItem = (id: string) => {
    if (formData.items.length <= 1) {
      alert('최소 1개 이상의 견적 항목이 필요합니다.');
      return;
    }
    const filtered = formData.items.filter((item) => item.id !== id);
    updateItemsAndTotals(filtered);
  };

  const handleItemChange = (id: string, field: keyof QuotationItem, value: any) => {
    const newItems = formData.items.map((item) => {
      if (item.id === id) {
        return { ...item, [field]: value };
      }
      return item;
    });
    updateItemsAndTotals(newItems);
  };

  const validateQuotation = (): boolean => {
    const errors: string[] = [];
    if (!formData.clientName?.trim()) {
      errors.push('고객명을 입력해주세요.');
    }
    if (!formData.quotationDate) {
      errors.push('견적 일자를 선택해주세요.');
    }
    if (formData.items.length === 0) {
      errors.push('최소 1개 이상의 견적 작업 항목을 추가해주세요.');
    }

    formData.items.forEach((item, idx) => {
      if (!item.name?.trim()) {
        errors.push(`항목 #${idx + 1}의 작업명을 입력해주세요.`);
      }
      if (item.quantity <= 0) {
        errors.push(`항목 #${idx + 1}의 수량을 1 이상으로 입력해주세요.`);
      }
    });

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSaveOnly = () => {
    if (!validateQuotation()) {
      return;
    }
    onSave(formData);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleExportPdf = async () => {
    if (!validateQuotation()) {
      setMode('edit');
      return;
    }
    // Switch to preview view if not already
    setMode('preview');
    setIsExporting(true);

    setTimeout(async () => {
      const filename = `견적서_${formData.clientName}_${formData.quotationDate}`;
      const success = await exportElementToPdf('quotation-pdf-document', filename);
      setIsExporting(false);
      if (success) {
        onSave(formData);
      }
    }, 400);
  };

  const handlePrint = () => {
    if (!validateQuotation()) {
      setMode('edit');
      return;
    }
    setMode('preview');
    setTimeout(() => {
      window.print();
    }, 300);
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Top Header */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
        <div className="flex items-center gap-3">
          <button
            onClick={onCancel}
            className="p-2 hover:bg-neutral-100 rounded-xl text-neutral-600 border border-neutral-200 transition-colors"
            title="목록으로 이동"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <div>
            <h2 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-neutral-700" />
              <span>디자인 컨설팅 견적서 작성 및 발행</span>
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              견적 정보를 입력하고 실제 고객 전달용 A4 견적서 PDF를 다운로드할 수 있습니다.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Switcher */}
          <div className="bg-neutral-100 p-1 rounded-xl flex items-center border border-neutral-200">
            <button
              id="quotation-edit-mode-btn"
              onClick={() => setMode('edit')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                mode === 'edit' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              입력 및 편집
            </button>
            <button
              id="quotation-preview-mode-btn"
              onClick={() => {
                if (validateQuotation()) setMode('preview');
              }}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                mode === 'preview' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Eye className="w-3.5 h-3.5" />
              A4 미리보기
            </button>
          </div>

          <button
            id="save-quotation-data-btn"
            onClick={handleSaveOnly}
            className="px-3.5 py-2 text-xs font-semibold bg-white border border-neutral-300 text-neutral-800 rounded-xl hover:bg-neutral-50 transition-colors flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5 text-neutral-600" />
            <span>{savedToast ? '저장 완료!' : '견적 저장'}</span>
          </button>

          <button
            id="print-quotation-btn"
            onClick={handlePrint}
            className="px-3.5 py-2 text-xs font-semibold bg-white border border-neutral-300 text-neutral-800 rounded-xl hover:bg-neutral-50 transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5 text-neutral-600" />
            <span>인쇄</span>
          </button>

          <button
            id="download-quotation-pdf-btn"
            onClick={handleExportPdf}
            disabled={isExporting}
            className="px-4 py-2 text-xs font-bold bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-colors flex items-center gap-1.5 shadow-xs disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'PDF 생성 중...' : 'PDF 다운로드'}</span>
          </button>
        </div>
      </div>

      {/* Validation Banner */}
      {validationErrors.length > 0 && (
        <div className="p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
          <div>
            <span className="font-semibold">PDF 생성 전 다음 정보를 확인해주세요:</span>
            <ul className="mt-1 list-disc list-inside space-y-0.5">
              {validationErrors.map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Main Content Area */}
      {mode === 'edit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Left Column: Form & Items (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Basic Info Card */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                수신 고객 및 기본 견적 정보
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1">
                    고객명 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quotation-client-name-field"
                    type="text"
                    required
                    value={formData.clientName}
                    onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                    placeholder="예: 홍길동"
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1">
                    고객 연락처
                  </label>
                  <input
                    id="quotation-client-contact-field"
                    type="text"
                    value={formData.clientContact}
                    onChange={(e) => setFormData({ ...formData, clientContact: e.target.value })}
                    placeholder="예: 010-1234-5678"
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1">
                    고객 소속 / 상호
                  </label>
                  <input
                    id="quotation-client-company-field"
                    type="text"
                    value={formData.clientCompany || ''}
                    onChange={(e) => setFormData({ ...formData, clientCompany: e.target.value })}
                    placeholder="예: 모던테이블 F&B"
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4 pt-2">
                <div className="sm:col-span-1">
                  <label className="block text-xs font-semibold text-neutral-800 mb-1">
                    작업명 / 프로젝트명 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quotation-project-name-field"
                    type="text"
                    required
                    value={formData.projectName}
                    onChange={(e) => setFormData({ ...formData, projectName: e.target.value })}
                    placeholder="예: 브랜드 아이덴티티 개발"
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-neutral-400" />
                    견적 일자 <span className="text-rose-500">*</span>
                  </label>
                  <input
                    id="quotation-date-field"
                    type="date"
                    required
                    value={formData.quotationDate}
                    onChange={(e) => setFormData({ ...formData, quotationDate: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-neutral-400" />
                    유효 기간
                  </label>
                  <input
                    id="quotation-valid-until-field"
                    type="date"
                    value={formData.validUntil}
                    onChange={(e) => setFormData({ ...formData, validUntil: e.target.value })}
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>
            </div>

            {/* Quotation Line Items Table Card */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between">
                <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-600 flex items-center gap-1.5">
                  <FileSpreadsheet className="w-3.5 h-3.5 text-neutral-700" />
                  견적 세부 항목 ({formData.items.length}개)
                </h3>
                <button
                  id="add-quotation-item-btn"
                  type="button"
                  onClick={handleAddItem}
                  className="px-3 py-1.5 text-xs bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors flex items-center gap-1 font-semibold"
                >
                  <Plus className="w-3.5 h-3.5" />
                  항목 추가
                </button>
              </div>

              {/* Items List */}
              <div className="space-y-3">
                {formData.items.map((item, index) => (
                  <div
                    key={item.id}
                    className="p-4 rounded-xl border border-neutral-200 bg-neutral-50/50 space-y-3 hover:border-neutral-300 transition-colors"
                  >
                    <div className="flex items-center justify-between">
                      <span className="text-xs font-bold text-neutral-700 bg-neutral-200 px-2 py-0.5 rounded">
                        항목 #{index + 1}
                      </span>
                      <button
                        type="button"
                        onClick={() => handleRemoveItem(item.id)}
                        className="text-neutral-400 hover:text-rose-600 p-1 transition-colors"
                        title="항목 삭제"
                      >
                        <Trash2 className="w-3.5 h-3.5" />
                      </button>
                    </div>

                    <div className="grid grid-cols-1 sm:grid-cols-3 gap-3">
                      <div className="sm:col-span-1">
                        <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
                          작업명 <span className="text-rose-500">*</span>
                        </label>
                        <input
                          type="text"
                          required
                          value={item.name}
                          onChange={(e) => handleItemChange(item.id, 'name', e.target.value)}
                          placeholder="예: BI 로고 디자인"
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                        />
                      </div>
                      <div className="sm:col-span-2">
                        <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
                          작업 내용 및 상세 규격
                        </label>
                        <input
                          type="text"
                          value={item.description}
                          onChange={(e) => handleItemChange(item.id, 'description', e.target.value)}
                          placeholder="예: 시안 3종, 2회 수정, 원본 AI 및 가이드북 제공"
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-2 sm:grid-cols-4 gap-3 pt-1">
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
                          수량
                        </label>
                        <input
                          type="number"
                          min="1"
                          value={item.quantity}
                          onChange={(e) => handleItemChange(item.id, 'quantity', Number(e.target.value))}
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
                          단위
                        </label>
                        <input
                          type="text"
                          value={item.unit}
                          onChange={(e) => handleItemChange(item.id, 'unit', e.target.value)}
                          placeholder="식, 건, 개"
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 text-center"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
                          단가 (원)
                        </label>
                        <input
                          type="number"
                          min="0"
                          step="10000"
                          value={item.unitPrice || ''}
                          onChange={(e) => handleItemChange(item.id, 'unitPrice', Number(e.target.value))}
                          placeholder="0"
                          className="w-full px-2.5 py-1.5 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 text-right font-mono"
                        />
                      </div>
                      <div>
                        <label className="block text-[11px] font-semibold text-neutral-700 mb-1">
                          금액 (자동 계산)
                        </label>
                        <div className="px-2.5 py-1.5 text-xs bg-neutral-200/70 border border-neutral-300 rounded-lg font-bold text-right font-mono text-neutral-900">
                          {((item.quantity || 0) * (item.unitPrice || 0)).toLocaleString()} 원
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Notes and Terms Card */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700">
                견적 관련 메모 / 작업 조건 / 유의사항
              </label>
              <textarea
                rows={4}
                value={formData.notes}
                onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
                placeholder="결제 조건(계약금/잔금), 수정 횟수, 원본 파일 제공 범위 등을 입력하세요."
                className="w-full p-3 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
              />
            </div>
          </div>

          {/* Right Column: Amount Summary & Supplier Details (1 col) */}
          <div className="space-y-6">
            {/* Calculation Summary Card */}
            <div className="bg-neutral-900 text-white rounded-2xl p-6 shadow-sm space-y-5">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                견적 금액 정산 요약
              </h3>

              {/* VAT Switch */}
              <div className="bg-neutral-800 p-2.5 rounded-xl flex items-center justify-between text-xs">
                <span className="text-neutral-300">부가가치세 (VAT)</span>
                <div className="flex items-center gap-1">
                  <button
                    type="button"
                    onClick={() => updateItemsAndTotals(formData.items, 10)}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all ${
                      formData.taxRate === 10 ? 'bg-white text-neutral-900' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    10% 별도
                  </button>
                  <button
                    type="button"
                    onClick={() => updateItemsAndTotals(formData.items, 0)}
                    className={`px-2.5 py-1 rounded text-[11px] font-semibold transition-all ${
                      formData.taxRate === 0 ? 'bg-white text-neutral-900' : 'text-neutral-400 hover:text-white'
                    }`}
                  >
                    면세 / 영세
                  </button>
                </div>
              </div>

              <div className="space-y-3 pt-2 border-t border-neutral-800 text-xs">
                <div className="flex justify-between text-neutral-400">
                  <span>공급가액</span>
                  <span className="font-mono text-neutral-200">
                    {formData.supplyAmount.toLocaleString()} 원
                  </span>
                </div>
                {formData.taxRate > 0 && (
                  <div className="flex justify-between text-neutral-400">
                    <span>부가세 (10%)</span>
                    <span className="font-mono text-neutral-200">
                      {formData.taxAmount.toLocaleString()} 원
                    </span>
                  </div>
                )}
                <div className="pt-3 border-t border-neutral-700 flex justify-between items-baseline">
                  <span className="font-bold text-sm text-neutral-200">총 견적금액</span>
                  <span className="text-2xl font-black text-white font-mono tracking-tight">
                    ₩ {formData.totalAmount.toLocaleString()}
                  </span>
                </div>
              </div>

              <button
                type="button"
                onClick={() => {
                  if (validateQuotation()) setMode('preview');
                }}
                className="w-full py-3 bg-white text-neutral-900 rounded-xl font-bold text-xs hover:bg-neutral-100 transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <Eye className="w-4 h-4" />
                <span>문서 미리보기 & PDF 발행</span>
              </button>
            </div>

            {/* Supplier Profile Info Preview */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-3 text-xs">
              <div className="flex items-center justify-between">
                <h4 className="font-bold text-neutral-700 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5 text-neutral-500" />
                  공급자 (대표) 정보
                </h4>
                <span className="text-[10px] text-neutral-400">스튜디오 설정 연동</span>
              </div>
              <div className="space-y-1.5 text-neutral-600 bg-neutral-50 p-3 rounded-lg border border-neutral-100">
                <p>
                  <strong className="text-neutral-900">{formData.businessInfo.companyName}</strong> (대표:{' '}
                  {formData.businessInfo.ceoName})
                </p>
                <p>연락처: {formData.businessInfo.contact}</p>
                {formData.businessInfo.email && <p>이메일: {formData.businessInfo.email}</p>}
                {formData.businessInfo.bankName && (
                  <p className="pt-1 border-t border-neutral-200 text-neutral-800">
                    계좌: {formData.businessInfo.bankName} {formData.businessInfo.accountNumber}
                  </p>
                )}
              </div>
            </div>
          </div>
        </div>
      ) : (
        /* Preview Mode */
        <div className="space-y-6">
          <div className="bg-neutral-100 p-4 rounded-xl text-center text-xs text-neutral-600 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>실제 고객에게 전달되는 A4 규격 견적서 문서 화면입니다. 상단의 <strong>[PDF 다운로드]</strong> 버튼을 누르면 즉시 파일로 저장됩니다.</span>
          </div>

          <div className="overflow-x-auto pb-8">
            <div id="printable-document">
              <QuotationDocView quotation={formData} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
