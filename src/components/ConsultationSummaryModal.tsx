import React, { useState } from 'react';
import { ConsultationRecord } from '../types';
import { generateConsultationSummary } from '../utils/summaryParser';
import {
  User,
  Phone,
  Calendar,
  FileText,
  CheckCircle2,
  AlertTriangle,
  FileSpreadsheet,
  CalendarCheck,
  Edit3,
  Trash2,
  X,
  Copy,
  Check,
} from 'lucide-react';

interface ConsultationSummaryModalProps {
  isOpen: boolean;
  onClose: () => void;
  record: ConsultationRecord | null;
  onEdit: (record: ConsultationRecord) => void;
  onDelete: (id: string) => void;
  onCreateQuotation: (record: ConsultationRecord) => void;
  onCreateBooking: (record: ConsultationRecord) => void;
}

export const ConsultationSummaryModal: React.FC<ConsultationSummaryModalProps> = ({
  isOpen,
  onClose,
  record,
  onEdit,
  onDelete,
  onCreateQuotation,
  onCreateBooking,
}) => {
  const [copied, setCopied] = useState(false);

  if (!isOpen || !record) return null;

  const summary = generateConsultationSummary(record);

  const handleCopyText = () => {
    const textToCopy = `[디자인 컨설팅 상담 정리본]
1. 고객 정보
- 고객명: ${summary.clientInfo.name} (${summary.clientInfo.company})
- 연락처: ${summary.clientInfo.contact}
- 상담일: ${summary.clientInfo.date}

2. 상담 요약
${summary.consultationSummary}

3. 요청사항
${summary.requests}

4. 작업 범위
${summary.scopeOfWork}

5. 일정
${summary.timeline}

6. 견적에 필요한 사항
${summary.quotationRequirements}

7. 추가 확인이 필요한 사항
${summary.confirmationNeeded}
`;
    navigator.clipboard.writeText(textToCopy);
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  };

  return (
    <div id="consultation-summary-modal-overlay" className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4 backdrop-blur-xs">
      <div className="bg-white rounded-2xl shadow-2xl max-w-3xl w-full max-h-[90vh] flex flex-col overflow-hidden border border-neutral-200">
        {/* Header */}
        <div className="px-6 py-4 border-b border-neutral-200 bg-neutral-900 text-white flex items-center justify-between">
          <div className="flex items-center gap-3">
            <div className="w-8 h-8 rounded-lg bg-neutral-800 flex items-center justify-center text-white">
              <FileText className="w-4 h-4 text-neutral-300" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h3 className="font-bold text-base">{record.clientName} 고객 상담 정리본</h3>
                {record.clientCompany && (
                  <span className="text-xs text-neutral-400">({record.clientCompany})</span>
                )}
              </div>
              <p className="text-xs text-neutral-400">
                상담일: {record.consultationDate} {record.consultationTime || ''}
              </p>
            </div>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="copy-summary-text-btn"
              onClick={handleCopyText}
              title="텍스트 복사"
              className="p-1.5 rounded-lg bg-neutral-800 hover:bg-neutral-700 text-neutral-300 hover:text-white transition-colors flex items-center gap-1 text-xs"
            >
              {copied ? <Check className="w-4 h-4 text-emerald-400" /> : <Copy className="w-4 h-4" />}
              <span className="hidden sm:inline">{copied ? '복사됨' : '정리본 복사'}</span>
            </button>
            <button
              id="close-summary-modal-btn"
              onClick={onClose}
              className="p-1.5 rounded-lg hover:bg-neutral-800 text-neutral-400 hover:text-white transition-colors"
            >
              <X className="w-5 h-5" />
            </button>
          </div>
        </div>

        {/* Structured 7-Point Summary Body */}
        <div className="p-6 overflow-y-auto space-y-5 flex-1 bg-neutral-50/40">
          {/* Item 1: Client Info */}
          <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 flex items-center gap-1.5">
              <User className="w-3.5 h-3.5 text-neutral-700" />
              1. 고객 정보
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-3 gap-3 text-xs">
              <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100">
                <span className="text-neutral-500 block mb-0.5">고객명 / 소속</span>
                <span className="font-semibold text-neutral-900">
                  {summary.clientInfo.name}{' '}
                  {summary.clientInfo.company && summary.clientInfo.company !== '(미지정)' && (
                    <span className="font-normal text-neutral-600">({summary.clientInfo.company})</span>
                  )}
                </span>
              </div>
              <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100">
                <span className="text-neutral-500 block mb-0.5">연락처</span>
                <span className="font-semibold text-neutral-900">{summary.clientInfo.contact}</span>
              </div>
              <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100">
                <span className="text-neutral-500 block mb-0.5">상담 일시</span>
                <span className="font-semibold text-neutral-900">{summary.clientInfo.date}</span>
              </div>
            </div>
          </div>

          {/* Item 2: Consultation Summary */}
          <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-neutral-700" />
              2. 상담 요약
            </h4>
            <p className="text-xs sm:text-sm text-neutral-800 leading-relaxed whitespace-pre-wrap bg-neutral-50 p-3 rounded-lg border border-neutral-100">
              {summary.consultationSummary}
            </p>
          </div>

          {/* Item 3 & 4: Requests & Scope of Work */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 flex items-center gap-1.5">
                <CheckCircle2 className="w-3.5 h-3.5 text-neutral-700" />
                3. 요청사항
              </h4>
              <div
                className={`text-xs sm:text-sm p-3 rounded-lg border leading-relaxed whitespace-pre-wrap ${
                  summary.requests.includes('확인 필요')
                    ? 'bg-amber-50/50 border-amber-200 text-amber-900'
                    : 'bg-neutral-50 border-neutral-100 text-neutral-800'
                }`}
              >
                {summary.requests}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 flex items-center gap-1.5">
                <FileSpreadsheet className="w-3.5 h-3.5 text-neutral-700" />
                4. 작업 범위
              </h4>
              <div
                className={`text-xs sm:text-sm p-3 rounded-lg border leading-relaxed whitespace-pre-wrap ${
                  summary.scopeOfWork.includes('확인 필요')
                    ? 'bg-amber-50/50 border-amber-200 text-amber-900'
                    : 'bg-neutral-50 border-neutral-100 text-neutral-800'
                }`}
              >
                {summary.scopeOfWork}
              </div>
            </div>
          </div>

          {/* Item 5: Timeline */}
          <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
            <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-2 flex items-center gap-1.5">
              <Calendar className="w-3.5 h-3.5 text-neutral-700" />
              5. 일정
            </h4>
            <div
              className={`text-xs sm:text-sm p-3 rounded-lg border leading-relaxed whitespace-pre-wrap ${
                summary.timeline.includes('확인 필요')
                  ? 'bg-amber-50/50 border-amber-200 text-amber-900'
                  : 'bg-neutral-50 border-neutral-100 text-neutral-800'
              }`}
            >
              {summary.timeline}
            </div>
          </div>

          {/* Item 6 & 7: Requirements for Quotation & Additional Confirmation Needed */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2 flex items-center gap-1.5">
                <FileSpreadsheet className="w-3.5 h-3.5 text-blue-600" />
                6. 견적에 필요한 사항
              </h4>
              <div className="text-xs text-neutral-800 p-3 rounded-lg bg-blue-50/40 border border-blue-100 leading-relaxed whitespace-pre-wrap">
                {summary.quotationRequirements}
              </div>
            </div>

            <div className="bg-white p-4 rounded-xl border border-neutral-200 shadow-xs">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-700 mb-2 flex items-center gap-1.5">
                <AlertTriangle className="w-3.5 h-3.5 text-amber-600" />
                7. 추가 확인이 필요한 사항
              </h4>
              <div className="text-xs text-neutral-800 p-3 rounded-lg bg-amber-50/40 border border-amber-100 leading-relaxed whitespace-pre-wrap">
                {summary.confirmationNeeded}
              </div>
            </div>
          </div>

          {/* Raw notes footnote if other notes exist */}
          {record.otherNotes && (
            <div className="bg-neutral-100/70 p-3 rounded-lg text-xs text-neutral-600">
              <span className="font-semibold text-neutral-800">기타 메모:</span> {record.otherNotes}
            </div>
          )}
        </div>

        {/* Action Footer */}
        <div className="px-6 py-4 bg-white border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button
              id="edit-consultation-btn"
              onClick={() => onEdit(record)}
              className="px-3 py-1.5 text-xs text-neutral-700 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors flex items-center gap-1.5 font-medium"
            >
              <Edit3 className="w-3.5 h-3.5" />
              상담 수정
            </button>
            <button
              id="delete-consultation-btn"
              onClick={() => {
                if (confirm(`'${record.clientName}' 고객의 상담 기록을 삭제하시겠습니까?`)) {
                  onDelete(record.id);
                  onClose();
                }
              }}
              className="px-3 py-1.5 text-xs text-rose-600 border border-rose-200 rounded-lg hover:bg-rose-50 transition-colors flex items-center gap-1.5"
            >
              <Trash2 className="w-3.5 h-3.5" />
              삭제
            </button>
          </div>

          <div className="flex items-center gap-2">
            <button
              id="summary-to-quotation-btn"
              onClick={() => {
                onClose();
                onCreateQuotation(record);
              }}
              className="px-4 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <FileSpreadsheet className="w-3.5 h-3.5" />
              <span>견적서 작성</span>
            </button>

            <button
              id="summary-to-booking-btn"
              onClick={() => {
                onClose();
                onCreateBooking(record);
              }}
              className="px-4 py-2 text-xs font-semibold bg-white text-neutral-900 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors flex items-center gap-1.5"
            >
              <CalendarCheck className="w-3.5 h-3.5" />
              <span>예약확인서 작성</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
