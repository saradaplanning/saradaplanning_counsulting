import React, { useState, useEffect } from 'react';
import { ConsultationRecord } from '../types';
import { Phone, User, Calendar, Clock, FileText, CheckSquare, Sparkles, ArrowRight, Bookmark, AlertCircle, Building } from 'lucide-react';

interface ConsultationFormProps {
  initialData?: ConsultationRecord | null;
  onSave: (record: ConsultationRecord, nextAction?: 'view_summary' | 'create_quotation' | 'create_booking') => void;
  onCancel: () => void;
}

export const ConsultationForm: React.FC<ConsultationFormProps> = ({
  initialData,
  onSave,
  onCancel,
}) => {
  const getTodayDate = () => {
    const now = new Date();
    const year = now.getFullYear();
    const month = String(now.getMonth() + 1).padStart(2, '0');
    const day = String(now.getDate()).padStart(2, '0');
    return `${year}-${month}-${day}`;
  };

  const getCurrentTime = () => {
    const now = new Date();
    const hours = String(now.getHours()).padStart(2, '0');
    const minutes = String(now.getMinutes()).padStart(2, '0');
    return `${hours}:${minutes}`;
  };

  const [formData, setFormData] = useState<Partial<ConsultationRecord>>({
    clientName: '',
    clientContact: '',
    clientCompany: '',
    consultationDate: getTodayDate(),
    consultationTime: getCurrentTime(),
    rawNotes: '',
    clientRequests: '',
    scopeOfWork: '',
    desiredTimeline: '',
    otherNotes: '',
    status: '상담기록',
  });

  const [errors, setErrors] = useState<{ [key: string]: string }>({});

  useEffect(() => {
    if (initialData) {
      setFormData(initialData);
    }
  }, [initialData]);

  const validate = () => {
    const newErrors: { [key: string]: string } = {};
    if (!formData.clientName?.trim()) {
      newErrors.clientName = '고객명을 입력해주세요.';
    }
    if (!formData.clientContact?.trim()) {
      newErrors.clientContact = '연락처를 입력해주세요.';
    }
    if (!formData.consultationDate) {
      newErrors.consultationDate = '상담 날짜를 선택해주세요.';
    }
    if (!formData.rawNotes?.trim()) {
      newErrors.rawNotes = '상담 내용을 입력해주세요.';
    }
    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (nextAction: 'view_summary' | 'create_quotation' | 'create_booking' = 'view_summary') => {
    if (!validate()) {
      window.scrollTo({ top: 0, behavior: 'smooth' });
      return;
    }

    const now = new Date().toISOString();
    const recordToSave: ConsultationRecord = {
      id: initialData?.id || `consult-${Date.now()}`,
      clientName: formData.clientName!.trim(),
      clientContact: formData.clientContact!.trim(),
      clientCompany: formData.clientCompany?.trim() || '',
      consultationDate: formData.consultationDate!,
      consultationTime: formData.consultationTime || '',
      rawNotes: formData.rawNotes!.trim(),
      clientRequests: formData.clientRequests?.trim() || '',
      scopeOfWork: formData.scopeOfWork?.trim() || '',
      desiredTimeline: formData.desiredTimeline?.trim() || '',
      otherNotes: formData.otherNotes?.trim() || '',
      status: initialData?.status || '상담기록',
      createdAt: initialData?.createdAt || now,
      updatedAt: now,
    };

    onSave(recordToSave, nextAction);
  };

  const applyTemplate = (category: string) => {
    if (category === 'brand') {
      setFormData((prev) => ({
        ...prev,
        clientRequests: (prev.clientRequests ? prev.clientRequests + '\n' : '') + '• 신규 브랜드 BI 로고 심볼 및 워드마크 디자인, 기본 응용 그래픽',
        scopeOfWork: (prev.scopeOfWork ? prev.scopeOfWork + '\n' : '') + '• BI 로고 디자인 시안 3종 + 수정 2회, 컬러/폰트 가이드북, 명함 서식',
        desiredTimeline: prev.desiredTimeline || '상담일 기준 3주 이내 1차 시안 납품',
      }));
    } else if (category === 'web') {
      setFormData((prev) => ({
        ...prev,
        clientRequests: (prev.clientRequests ? prev.clientRequests + '\n' : '') + '• 기업 공식 웹사이트 반응형 UI/UX 리뉴얼 및 디자인 시스템 구축',
        scopeOfWork: (prev.scopeOfWork ? prev.scopeOfWork + '\n' : '') + '• 메인 1p + 서브 5p Figma UI 디자인 및 반응형 모바일 그리드 가이드',
        desiredTimeline: prev.desiredTimeline || '기획 확정 후 4주 이내 최종 에셋 납품',
      }));
    } else if (category === 'package') {
      setFormData((prev) => ({
        ...prev,
        clientRequests: (prev.clientRequests ? prev.clientRequests + '\n' : '') + '• 신제품 단상자 패키지 지기구조 그래픽 및 라벨 스티커 디자인',
        scopeOfWork: (prev.scopeOfWork ? prev.scopeOfWork + '\n' : '') + '• 패키지 전개도 인쇄용 감리 데이터(AI 칼선), 3D 목업 렌더링 2컷',
        desiredTimeline: prev.desiredTimeline || '인쇄 일정에 맞춰 2주 이내 감리 파일 완료',
      }));
    }
  };

  return (
    <div className="max-w-4xl mx-auto py-6 px-4 sm:px-6">
      {/* Title Bar */}
      <div className="mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-3 pb-4 border-b border-neutral-200">
        <div>
          <h2 className="text-xl font-bold text-neutral-900 tracking-tight flex items-center gap-2">
            <Phone className="w-5 h-5 text-neutral-700" />
            {initialData ? '전화 상담 기록 수정' : '새 전화 상담 기록 작성'}
          </h2>
          <p className="text-xs text-neutral-500 mt-1">
            고객과 나눈 전화 상담 내용을 사실 그대로 기록하면 자동으로 7가지 핵심 항목으로 정리됩니다.
          </p>
        </div>
        <div className="flex items-center gap-2">
          <button
            id="cancel-consultation-form-btn"
            type="button"
            onClick={onCancel}
            className="px-3.5 py-1.5 text-xs text-neutral-600 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors"
          >
            취소 / 목록으로
          </button>
        </div>
      </div>

      {/* Validation Banner */}
      {Object.keys(errors).length > 0 && (
        <div className="mb-6 p-4 rounded-xl bg-rose-50 border border-rose-200 text-rose-800 text-xs flex items-start gap-2.5">
          <AlertCircle className="w-4 h-4 text-rose-600 mt-0.5 shrink-0" />
          <div>
            <span className="font-semibold">필수 정보를 확인해주세요:</span>
            <ul className="mt-1 list-disc list-inside space-y-0.5">
              {Object.values(errors).map((err, i) => (
                <li key={i}>{err}</li>
              ))}
            </ul>
          </div>
        </div>
      )}

      {/* Form Container */}
      <div className="bg-white rounded-xl border border-neutral-200 shadow-xs overflow-hidden">
        {/* Section 1: Customer & Consultation Timing */}
        <div className="p-6 border-b border-neutral-100 bg-neutral-50/50">
          <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-4 flex items-center gap-1.5">
            <User className="w-3.5 h-3.5" />
            고객 기본 정보 및 상담 일시
          </h3>

          <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1">
                고객명 <span className="text-rose-500">*</span>
              </label>
              <input
                id="consultation-client-name-input"
                type="text"
                value={formData.clientName || ''}
                onChange={(e) => setFormData({ ...formData, clientName: e.target.value })}
                placeholder="예: 홍길동"
                className={`w-full px-3 py-2 text-sm bg-white border ${
                  errors.clientName ? 'border-rose-400 focus:ring-rose-200' : 'border-neutral-300 focus:ring-neutral-900'
                } rounded-lg focus:outline-none focus:ring-2`}
              />
              {errors.clientName && <p className="text-[11px] text-rose-600 mt-1">{errors.clientName}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1">
                고객 연락처 <span className="text-rose-500">*</span>
              </label>
              <input
                id="consultation-client-contact-input"
                type="text"
                value={formData.clientContact || ''}
                onChange={(e) => setFormData({ ...formData, clientContact: e.target.value })}
                placeholder="예: 010-1234-5678"
                className={`w-full px-3 py-2 text-sm bg-white border ${
                  errors.clientContact ? 'border-rose-400 focus:ring-rose-200' : 'border-neutral-300 focus:ring-neutral-900'
                } rounded-lg focus:outline-none focus:ring-2`}
              />
              {errors.clientContact && <p className="text-[11px] text-rose-600 mt-1">{errors.clientContact}</p>}
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                <Building className="w-3.5 h-3.5 text-neutral-400" />
                소속 / 회사명 <span className="text-neutral-400 text-[10px] font-normal">(선택)</span>
              </label>
              <input
                id="consultation-client-company-input"
                type="text"
                value={formData.clientCompany || ''}
                onChange={(e) => setFormData({ ...formData, clientCompany: e.target.value })}
                placeholder="예: (주)디자인랩 또는 개인"
                className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-4">
            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                상담 날짜 <span className="text-rose-500">*</span>
              </label>
              <input
                id="consultation-date-input"
                type="date"
                value={formData.consultationDate || ''}
                onChange={(e) => setFormData({ ...formData, consultationDate: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                <Clock className="w-3.5 h-3.5 text-neutral-500" />
                상담 시간 <span className="text-neutral-400 text-[10px] font-normal">(선택)</span>
              </label>
              <input
                id="consultation-time-input"
                type="time"
                value={formData.consultationTime || ''}
                onChange={(e) => setFormData({ ...formData, consultationTime: e.target.value })}
                className="w-full px-3 py-2 text-sm bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>
        </div>

        {/* Section 2: Detailed Raw Consultation Record */}
        <div className="p-6 space-y-5">
          {/* Quick presets helper */}
          <div className="flex items-center justify-between">
            <label className="text-xs font-bold uppercase tracking-wider text-neutral-600 flex items-center gap-1.5">
              <FileText className="w-3.5 h-3.5 text-neutral-700" />
              상담 내용 <span className="text-rose-500">*</span>
            </label>
            <div className="flex items-center gap-1.5">
              <span className="text-[11px] text-neutral-500 flex items-center gap-1">
                <Sparkles className="w-3 h-3 text-amber-500" /> 빠른 템플릿 입력:
              </span>
              <button
                type="button"
                onClick={() => applyTemplate('brand')}
                className="px-2 py-0.5 text-[11px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded transition-colors"
              >
                + BI/로고
              </button>
              <button
                type="button"
                onClick={() => applyTemplate('web')}
                className="px-2 py-0.5 text-[11px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded transition-colors"
              >
                + 웹 UI
              </button>
              <button
                type="button"
                onClick={() => applyTemplate('package')}
                className="px-2 py-0.5 text-[11px] bg-neutral-100 hover:bg-neutral-200 text-neutral-700 rounded transition-colors"
              >
                + 패키지
              </button>
            </div>
          </div>

          <div>
            <textarea
              id="consultation-raw-notes-input"
              rows={4}
              value={formData.rawNotes || ''}
              onChange={(e) => setFormData({ ...formData, rawNotes: e.target.value })}
              placeholder="통화 중 고객이 이야기한 핵심 배경, 현재 진행 상황, 애로사항, 통화 요점을 사실 위주로 기록하세요."
              className={`w-full p-3 text-sm border ${
                errors.rawNotes ? 'border-rose-400 focus:ring-rose-200' : 'border-neutral-300 focus:ring-neutral-900'
              } rounded-lg focus:outline-none focus:ring-2`}
            />
            {errors.rawNotes && <p className="text-[11px] text-rose-600 mt-1">{errors.rawNotes}</p>}
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                <CheckSquare className="w-3.5 h-3.5 text-neutral-500" />
                고객의 요청사항
              </label>
              <textarea
                id="consultation-client-requests-input"
                rows={3}
                value={formData.clientRequests || ''}
                onChange={(e) => setFormData({ ...formData, clientRequests: e.target.value })}
                placeholder="고객이 특별히 희망하거나 질문한 요구사항 (미입력 시 '확인 필요'로 처리)"
                className="w-full p-2.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                <Bookmark className="w-3.5 h-3.5 text-neutral-500" />
                작업 범위
              </label>
              <textarea
                id="consultation-scope-of-work-input"
                rows={3}
                value={formData.scopeOfWork || ''}
                onChange={(e) => setFormData({ ...formData, scopeOfWork: e.target.value })}
                placeholder="구체적인 산출물 항목, 시안 수, 산출물 규격 (미입력 시 '확인 필요'로 처리)"
                className="w-full p-2.5 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-5 pt-2">
            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                희망 일정
              </label>
              <input
                id="consultation-desired-timeline-input"
                type="text"
                value={formData.desiredTimeline || ''}
                onChange={(e) => setFormData({ ...formData, desiredTimeline: e.target.value })}
                placeholder="예: 2026년 9월 15일까지 완료 또는 1차 시안 2주 소요"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>

            <div>
              <label className="block text-xs font-semibold text-neutral-800 mb-1">
                기타 메모
              </label>
              <input
                id="consultation-other-notes-input"
                type="text"
                value={formData.otherNotes || ''}
                onChange={(e) => setFormData({ ...formData, otherNotes: e.target.value })}
                placeholder="예: 레퍼런스 메일 발송 예정, 예산 범위 약 300만원 등"
                className="w-full px-3 py-2 text-sm border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
              />
            </div>
          </div>
        </div>

        {/* Footer Actions */}
        <div className="px-6 py-4 bg-neutral-50 border-t border-neutral-200 flex flex-wrap items-center justify-between gap-3">
          <span className="text-xs text-neutral-500">
            * 입력하지 않은 항목은 임의 생성 없이 <strong>&lsquo;확인 필요&rsquo;</strong>로 정직하게 표시됩니다.
          </span>

          <div className="flex flex-wrap items-center gap-2">
            <button
              id="save-and-view-summary-btn"
              type="button"
              onClick={() => handleSubmit('view_summary')}
              className="px-4 py-2 text-xs font-semibold bg-neutral-900 text-white rounded-lg hover:bg-neutral-800 transition-colors flex items-center gap-1.5 shadow-xs"
            >
              <span>상담 저장 및 정리본 보기</span>
            </button>

            <button
              id="save-and-create-quotation-btn"
              type="button"
              onClick={() => handleSubmit('create_quotation')}
              className="px-4 py-2 text-xs font-medium bg-white text-neutral-800 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors flex items-center gap-1.5"
            >
              <span>저장 후 견적서 작성</span>
              <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
            </button>

            <button
              id="save-and-create-booking-btn"
              type="button"
              onClick={() => handleSubmit('create_booking')}
              className="px-4 py-2 text-xs font-medium bg-white text-neutral-800 border border-neutral-300 rounded-lg hover:bg-neutral-100 transition-colors flex items-center gap-1.5"
            >
              <span>저장 후 예약확인서 작성</span>
              <ArrowRight className="w-3.5 h-3.5 text-neutral-500" />
            </button>
          </div>
        </div>
      </div>
    </div>
  );
};
