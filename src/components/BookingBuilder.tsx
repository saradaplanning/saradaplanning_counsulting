import React, { useState } from 'react';
import { BookingConfirmation, BusinessProfile, ConsultationRecord } from '../types';
import { BookingDocView } from './BookingDocView';
import { exportElementToPdf } from '../utils/pdfExport';
import {
  CalendarCheck,
  Download,
  Printer,
  Eye,
  Edit3,
  AlertCircle,
  CheckCircle2,
  Calendar,
  Clock,
  MapPin,
  Phone,
  User,
  Building,
  Save,
  ArrowLeft,
  Info,
} from 'lucide-react';

interface BookingBuilderProps {
  initialBooking?: BookingConfirmation | null;
  consultationRecord?: ConsultationRecord | null;
  profile: BusinessProfile;
  onSave: (booking: BookingConfirmation) => void;
  onCancel: () => void;
}

export const BookingBuilder: React.FC<BookingBuilderProps> = ({
  initialBooking,
  consultationRecord,
  profile,
  onSave,
  onCancel,
}) => {
  const getTomorrowDate = () => {
    const d = new Date();
    d.setDate(d.getDate() + 1);
    return d.toISOString().split('T')[0];
  };

  const [formData, setFormData] = useState<BookingConfirmation>(() => {
    if (initialBooking) return initialBooking;

    return {
      id: `booking-${Date.now()}`,
      consultationId: consultationRecord?.id,
      confirmationNumber: `BK-${new Date().toISOString().slice(0, 10).replace(/-/g, '')}-${Math.floor(100 + Math.random() * 900)}`,
      clientName: consultationRecord?.clientName || '',
      clientContact: consultationRecord?.clientContact || '',
      clientCompany: consultationRecord?.clientCompany || '',
      businessInfo: profile,
      scheduleDate: consultationRecord?.desiredTimeline || getTomorrowDate(),
      scheduleTime: '14:00',
      bookingSubject: consultationRecord?.scopeOfWork
        ? `${consultationRecord.scopeOfWork} 관련 1차 전략 컨설팅 미팅`
        : '디자인 컨설팅 전략 상담 및 킥오프 미팅',
      locationType: 'ONLINE',
      locationDetails: 'Google Meet 또는 Zoom 화상 회의 (미팅 링크는 상담 당일 오전 카카오톡/문자로 발송됩니다)',
      clientPhone: consultationRecord?.clientContact || '',
      studioPhone: profile.contact,
      notice: '1. 원활한 디자인 컨설팅 진행을 위해 기존 브랜드 자료나 참고 레퍼런스 이미지를 미팅 전 전달해주시면 더욱 구체적인 제안이 가능합니다.\n2. 일정 변경 또는 취소는 미팅 예정일 최소 24시간 전까지 연락 부탁드립니다.\n3. 화상 미팅 시 마이크 및 카메라 환경을 사전에 점검해주시기 바랍니다.',
      createdAt: new Date().toISOString(),
      updatedAt: new Date().toISOString(),
    };
  });

  const [mode, setMode] = useState<'edit' | 'preview'>('edit');
  const [isExporting, setIsExporting] = useState(false);
  const [validationErrors, setValidationErrors] = useState<string[]>([]);
  const [savedToast, setSavedToast] = useState(false);

  const validateBooking = (): boolean => {
    const errors: string[] = [];
    if (!formData.clientName?.trim()) {
      errors.push('고객명을 입력해주세요.');
    }
    if (!formData.scheduleDate?.trim()) {
      errors.push('상담 또는 작업 일정을 입력해주세요.');
    }
    if (!formData.bookingSubject?.trim()) {
      errors.push('예약 내용을 입력해주세요.');
    }
    if (!formData.locationDetails?.trim()) {
      errors.push('장소 또는 진행 방식 상세 내용을 입력해주세요.');
    }

    setValidationErrors(errors);
    return errors.length === 0;
  };

  const handleSaveOnly = () => {
    if (!validateBooking()) return;
    onSave(formData);
    setSavedToast(true);
    setTimeout(() => setSavedToast(false), 2000);
  };

  const handleExportPdf = async () => {
    if (!validateBooking()) {
      setMode('edit');
      return;
    }
    setMode('preview');
    setIsExporting(true);

    setTimeout(async () => {
      const filename = `예약확인서_${formData.clientName}_${formData.scheduleDate.replace(/[^0-9]/g, '')}`;
      const success = await exportElementToPdf('booking-pdf-document', filename);
      setIsExporting(false);
      if (success) {
        onSave(formData);
      }
    }, 400);
  };

  const handlePrint = () => {
    if (!validateBooking()) {
      setMode('edit');
      return;
    }
    setMode('preview');
    setTimeout(() => {
      window.print();
    }, 300);
  };

  const handleLocationTypeChange = (type: 'ONLINE' | 'OFFLINE' | 'PHONE') => {
    let details = '';
    if (type === 'ONLINE') {
      details = '화상 회의 (Zoom / Google Meet 링크는 미팅 당일 오전 발송)';
    } else if (type === 'OFFLINE') {
      details = formData.businessInfo.address
        ? `스튜디오 방문 미팅: ${formData.businessInfo.address}`
        : '스튜디오 대면 미팅 (상세 주소 별도 안내)';
    } else if (type === 'PHONE') {
      details = `유선 전화 상담: 대표 직통 (${formData.businessInfo.contact})`;
    }

    setFormData({
      ...formData,
      locationType: type,
      locationDetails: details,
    });
  };

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Header */}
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
              <CalendarCheck className="w-5 h-5 text-neutral-700" />
              <span>디자인 컨설팅 예약확인서 작성 및 발행</span>
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              상담 및 작업 일정을 확정하고 고객 전달용 예약확인서 PDF를 생성할 수 있습니다.
            </p>
          </div>
        </div>

        <div className="flex flex-wrap items-center gap-2">
          {/* Mode Switcher */}
          <div className="bg-neutral-100 p-1 rounded-xl flex items-center border border-neutral-200">
            <button
              id="booking-edit-mode-btn"
              onClick={() => setMode('edit')}
              className={`px-3 py-1.5 text-xs font-semibold rounded-lg transition-all flex items-center gap-1.5 ${
                mode === 'edit' ? 'bg-white text-neutral-900 shadow-xs' : 'text-neutral-600 hover:text-neutral-900'
              }`}
            >
              <Edit3 className="w-3.5 h-3.5" />
              입력 및 편집
            </button>
            <button
              id="booking-preview-mode-btn"
              onClick={() => {
                if (validateBooking()) setMode('preview');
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
            id="save-booking-data-btn"
            onClick={handleSaveOnly}
            className="px-3.5 py-2 text-xs font-semibold bg-white border border-neutral-300 text-neutral-800 rounded-xl hover:bg-neutral-50 transition-colors flex items-center gap-1.5"
          >
            <Save className="w-3.5 h-3.5 text-neutral-600" />
            <span>{savedToast ? '저장 완료!' : '예약 저장'}</span>
          </button>

          <button
            id="print-booking-btn"
            onClick={handlePrint}
            className="px-3.5 py-2 text-xs font-semibold bg-white border border-neutral-300 text-neutral-800 rounded-xl hover:bg-neutral-50 transition-colors flex items-center gap-1.5"
          >
            <Printer className="w-3.5 h-3.5 text-neutral-600" />
            <span>인쇄</span>
          </button>

          <button
            id="download-booking-pdf-btn"
            onClick={handleExportPdf}
            disabled={isExporting}
            className="px-4 py-2 text-xs font-bold bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-colors flex items-center gap-1.5 shadow-xs disabled:opacity-50"
          >
            <Download className="w-3.5 h-3.5" />
            <span>{isExporting ? 'PDF 생성 중...' : 'PDF 다운로드'}</span>
          </button>
        </div>
      </div>

      {/* Validation Alert */}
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

      {/* Content */}
      {mode === 'edit' ? (
        <div className="grid grid-cols-1 lg:grid-cols-3 gap-6">
          {/* Main Edit Form (2 cols) */}
          <div className="lg:col-span-2 space-y-6">
            {/* Customer & Schedule info */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <User className="w-3.5 h-3.5" />
                예약 고객 정보
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-3 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1">
                    고객명 <span className="text-rose-500">*</span>
                  </label>
                  <input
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
                    type="text"
                    value={formData.clientPhone}
                    onChange={(e) =>
                      setFormData({ ...formData, clientPhone: e.target.value, clientContact: e.target.value })
                    }
                    placeholder="예: 010-1234-5678"
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1">
                    고객 소속 / 상호
                  </label>
                  <input
                    type="text"
                    value={formData.clientCompany || ''}
                    onChange={(e) => setFormData({ ...formData, clientCompany: e.target.value })}
                    placeholder="예: (주)모던디자인"
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>
            </div>

            {/* Schedule & Subject Card */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-4">
              <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 flex items-center gap-1.5">
                <Calendar className="w-3.5 h-3.5" />
                상담 또는 작업 일정 및 내용
              </h3>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                    <Calendar className="w-3 h-3 text-neutral-400" />
                    예약 일자 (또는 일정 텍스트) <span className="text-rose-500">*</span>
                  </label>
                  <input
                    type="text"
                    required
                    value={formData.scheduleDate}
                    onChange={(e) => setFormData({ ...formData, scheduleDate: e.target.value })}
                    placeholder="예: 2026-08-20 또는 2026년 8월 20일(목)"
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>

                <div>
                  <label className="block text-xs font-semibold text-neutral-800 mb-1 flex items-center gap-1">
                    <Clock className="w-3 h-3 text-neutral-400" />
                    예약 시간
                  </label>
                  <input
                    type="text"
                    value={formData.scheduleTime}
                    onChange={(e) => setFormData({ ...formData, scheduleTime: e.target.value })}
                    placeholder="예: 14:00 ~ 15:30 (약 90분)"
                    className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs font-semibold text-neutral-800 mb-1">
                  예약 내용 (미팅 목적 / 컨설팅 범위) <span className="text-rose-500">*</span>
                </label>
                <textarea
                  rows={2}
                  value={formData.bookingSubject}
                  onChange={(e) => setFormData({ ...formData, bookingSubject: e.target.value })}
                  placeholder="예: 신규 브랜드 아이덴티티 수립을 위한 1차 디자인 전략 컨설팅 미팅"
                  className="w-full p-2.5 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>

              {/* Location Mode Toggle */}
              <div>
                <label className="block text-xs font-semibold text-neutral-800 mb-2 flex items-center gap-1">
                  <MapPin className="w-3 h-3 text-neutral-400" />
                  장소 또는 진행 방식 선택 <span className="text-rose-500">*</span>
                </label>

                <div className="grid grid-cols-3 gap-2 mb-3">
                  <button
                    type="button"
                    onClick={() => handleLocationTypeChange('ONLINE')}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                      formData.locationType === 'ONLINE'
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    화상 미팅 (온라인)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLocationTypeChange('OFFLINE')}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                      formData.locationType === 'OFFLINE'
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    대면 미팅 (스튜디오)
                  </button>
                  <button
                    type="button"
                    onClick={() => handleLocationTypeChange('PHONE')}
                    className={`py-2 px-3 text-xs font-semibold rounded-lg border transition-all ${
                      formData.locationType === 'PHONE'
                        ? 'bg-neutral-900 text-white border-neutral-900'
                        : 'bg-white text-neutral-700 border-neutral-200 hover:bg-neutral-50'
                    }`}
                  >
                    유선 상담 (전화)
                  </button>
                </div>

                <input
                  type="text"
                  value={formData.locationDetails}
                  onChange={(e) => setFormData({ ...formData, locationDetails: e.target.value })}
                  placeholder="세부 장소 주소나 미팅 진행 방식을 상세히 입력하세요."
                  className="w-full px-3 py-2 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900"
                />
              </div>
            </div>

            {/* Notice / Guidelines Card */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-3">
              <label className="block text-xs font-bold uppercase tracking-wider text-neutral-700 flex items-center gap-1.5">
                <Info className="w-3.5 h-3.5 text-neutral-600" />
                고객 전달 안내사항 및 준비사항
              </label>
              <textarea
                rows={4}
                value={formData.notice}
                onChange={(e) => setFormData({ ...formData, notice: e.target.value })}
                placeholder="사전 준비 자료, 주차 정보, 취소 및 일정 변경 규정 등을 입력하세요."
                className="w-full p-3 text-xs bg-white border border-neutral-300 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 leading-relaxed"
              />
            </div>
          </div>

          {/* Right Column: Studio / Representative Profile & Summary */}
          <div className="space-y-6">
            {/* Supplier / Representative Info */}
            <div className="bg-white rounded-xl border border-neutral-200 p-5 shadow-xs space-y-4">
              <div className="flex items-center justify-between border-b border-neutral-100 pb-2">
                <h4 className="text-xs font-bold uppercase text-neutral-600 flex items-center gap-1.5">
                  <Building className="w-3.5 h-3.5" />
                  업체 및 대표자 정보
                </h4>
                <span className="text-[10px] text-neutral-400">발송자 정보</span>
              </div>

              <div className="space-y-3 text-xs">
                <div>
                  <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                    업체명 (스튜디오명)
                  </label>
                  <input
                    type="text"
                    value={formData.businessInfo.companyName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessInfo: { ...formData.businessInfo, companyName: e.target.value },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-neutral-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                    대표자명
                  </label>
                  <input
                    type="text"
                    value={formData.businessInfo.ceoName}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        businessInfo: { ...formData.businessInfo, ceoName: e.target.value },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-neutral-300 rounded-lg"
                  />
                </div>

                <div>
                  <label className="block text-[11px] font-semibold text-neutral-600 mb-1">
                    대표 연락처
                  </label>
                  <input
                    type="text"
                    value={formData.studioPhone}
                    onChange={(e) =>
                      setFormData({
                        ...formData,
                        studioPhone: e.target.value,
                        businessInfo: { ...formData.businessInfo, contact: e.target.value },
                      })
                    }
                    className="w-full px-2.5 py-1.5 text-xs bg-white border border-neutral-300 rounded-lg"
                  />
                </div>
              </div>
            </div>

            {/* Quick Action Preview Card */}
            <div className="bg-neutral-900 text-white rounded-2xl p-6 shadow-sm space-y-4">
              <h4 className="text-xs font-bold uppercase tracking-wider text-neutral-400">
                예약확인서 발행
              </h4>
              <p className="text-xs text-neutral-300 leading-relaxed">
                모든 내용이 준비되었으면 미리보기 화면에서 최종 문서를 확인한 후 PDF로 생성할 수 있습니다.
              </p>

              <button
                type="button"
                onClick={() => {
                  if (validateBooking()) setMode('preview');
                }}
                className="w-full py-3 bg-white text-neutral-900 rounded-xl font-bold text-xs hover:bg-neutral-100 transition-colors flex items-center justify-center gap-2 shadow-xs"
              >
                <Eye className="w-4 h-4" />
                <span>문서 미리보기 & PDF 발행</span>
              </button>
            </div>
          </div>
        </div>
      ) : (
        /* Preview Mode */
        <div className="space-y-6">
          <div className="bg-neutral-100 p-4 rounded-xl text-center text-xs text-neutral-600 flex items-center justify-center gap-2">
            <CheckCircle2 className="w-4 h-4 text-emerald-600" />
            <span>실제 고객에게 전달되는 A4 규격 예약확인서 문서 화면입니다. 상단의 <strong>[PDF 다운로드]</strong> 버튼을 누르면 즉시 파일로 저장됩니다.</span>
          </div>

          <div className="overflow-x-auto pb-8">
            <div id="printable-document">
              <BookingDocView booking={formData} />
            </div>
          </div>
        </div>
      )}
    </div>
  );
};
