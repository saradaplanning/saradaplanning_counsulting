import React, { useState } from 'react';
import { ConsultationRecord } from '../types';
import {
  Search,
  PlusCircle,
  Phone,
  Calendar,
  Building,
  FileText,
  FileSpreadsheet,
  CalendarCheck,
  ChevronRight,
  Sparkles,
} from 'lucide-react';

interface ConsultationListProps {
  consultations: ConsultationRecord[];
  onSelectRecord: (record: ConsultationRecord) => void;
  onNewConsultation: () => void;
  onCreateQuotation: (record: ConsultationRecord) => void;
  onCreateBooking: (record: ConsultationRecord) => void;
}

export const ConsultationList: React.FC<ConsultationListProps> = ({
  consultations,
  onSelectRecord,
  onNewConsultation,
  onCreateQuotation,
  onCreateBooking,
}) => {
  const [searchQuery, setSearchQuery] = useState('');
  const [statusFilter, setStatusFilter] = useState<string>('ALL');

  const filtered = consultations.filter((item) => {
    const matchesSearch =
      item.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.clientCompany && item.clientCompany.toLowerCase().includes(searchQuery.toLowerCase())) ||
      item.clientContact.includes(searchQuery) ||
      item.rawNotes.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (item.scopeOfWork && item.scopeOfWork.toLowerCase().includes(searchQuery.toLowerCase()));

    const matchesStatus = statusFilter === 'ALL' || item.status === statusFilter;
    return matchesSearch && matchesStatus;
  });

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Top Banner / Quick Action Bar */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
            <span>전화 상담 기록 & 정리 대시보드</span>
            <span className="text-xs font-normal text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded-full">
              총 {consultations.length}건
            </span>
          </h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            상담 내용을 확인하고 클릭 한 번으로 맞춤 견적서 및 예약확인서 PDF를 작성할 수 있습니다.
          </p>
        </div>

        <button
          id="hero-new-consultation-btn"
          onClick={onNewConsultation}
          className="px-4 py-2.5 bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 text-xs font-semibold shadow-xs"
        >
          <PlusCircle className="w-4 h-4" />
          <span>새 전화 상담 기록하기</span>
        </button>
      </div>

      {/* Search & Filter Bar */}
      <div className="flex flex-col sm:flex-row items-center justify-between gap-3 bg-white p-3.5 rounded-xl border border-neutral-200">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            id="search-consultation-input"
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="고객명, 연락처, 회사명, 작업내용 검색..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white transition-all"
          />
        </div>

        <div className="flex items-center gap-1.5 w-full sm:w-auto overflow-x-auto pb-1 sm:pb-0">
          {['ALL', '상담기록', '정리완료', '견적작성', '예약완료'].map((status) => (
            <button
              key={status}
              onClick={() => setStatusFilter(status)}
              className={`px-2.5 py-1 text-xs rounded-lg font-medium whitespace-nowrap transition-colors ${
                statusFilter === status
                  ? 'bg-neutral-900 text-white'
                  : 'bg-neutral-100 text-neutral-600 hover:bg-neutral-200'
              }`}
            >
              {status === 'ALL' ? '전체 보기' : status}
            </button>
          ))}
        </div>
      </div>

      {/* Consultations List */}
      {filtered.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-400 mx-auto flex items-center justify-center mb-3">
            <Phone className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-neutral-800">상담 기록이 없습니다</h3>
          <p className="text-xs text-neutral-500 mt-1 max-w-sm mx-auto">
            {searchQuery
              ? '검색 조건에 맞는 상담 기록이 없습니다. 검색어를 변경해보세요.'
              : '새로운 전화 상담 기록을 등록하고 체계적으로 관리해보세요.'}
          </p>
          <button
            onClick={onNewConsultation}
            className="mt-4 px-4 py-2 bg-neutral-900 text-white text-xs font-semibold rounded-lg hover:bg-neutral-800 transition-colors inline-flex items-center gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            새 상담 기록 등록
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filtered.map((item) => (
            <div
              key={item.id}
              className="bg-white rounded-xl border border-neutral-200 hover:border-neutral-400 transition-all p-5 flex flex-col justify-between shadow-xs hover:shadow-sm"
            >
              <div>
                {/* Header info */}
                <div className="flex items-start justify-between gap-2 mb-3">
                  <div>
                    <div className="flex items-center gap-1.5">
                      <h4 className="font-bold text-sm text-neutral-900">{item.clientName}</h4>
                      {item.clientCompany && (
                        <span className="text-[11px] text-neutral-500 font-medium flex items-center gap-0.5">
                          <Building className="w-3 h-3 text-neutral-400" />
                          {item.clientCompany}
                        </span>
                      )}
                    </div>
                    <div className="flex items-center gap-3 text-xs text-neutral-500 mt-1">
                      <span className="flex items-center gap-1">
                        <Phone className="w-3 h-3 text-neutral-400" />
                        {item.clientContact}
                      </span>
                      <span className="flex items-center gap-1">
                        <Calendar className="w-3 h-3 text-neutral-400" />
                        {item.consultationDate}
                      </span>
                    </div>
                  </div>

                  <span
                    className={`text-[10px] font-semibold px-2 py-0.5 rounded-full border ${
                      item.status === '견적작성'
                        ? 'bg-blue-50 text-blue-700 border-blue-200'
                        : item.status === '예약완료'
                        ? 'bg-emerald-50 text-emerald-700 border-emerald-200'
                        : 'bg-neutral-100 text-neutral-700 border-neutral-200'
                    }`}
                  >
                    {item.status}
                  </span>
                </div>

                {/* Scope of work / notes preview */}
                <div className="space-y-2 mb-4">
                  {item.scopeOfWork ? (
                    <div className="bg-neutral-50 p-2.5 rounded-lg border border-neutral-100 text-xs">
                      <span className="text-[10px] font-bold uppercase text-neutral-500 block mb-0.5">
                        작업 범위
                      </span>
                      <p className="text-neutral-800 line-clamp-2 leading-relaxed">
                        {item.scopeOfWork}
                      </p>
                    </div>
                  ) : (
                    <div className="bg-amber-50/50 p-2 rounded-lg border border-amber-100 text-xs text-amber-800">
                      작업 범위: <span className="font-semibold">확인 필요</span>
                    </div>
                  )}

                  <div className="text-xs text-neutral-600 line-clamp-2 leading-relaxed px-1">
                    <span className="font-medium text-neutral-800">상담 요약: </span>
                    {item.rawNotes}
                  </div>

                  {item.desiredTimeline && (
                    <div className="text-[11px] text-neutral-500 px-1 flex items-center gap-1">
                      <Calendar className="w-3 h-3 text-neutral-400" />
                      <span>희망 일정: {item.desiredTimeline}</span>
                    </div>
                  )}
                </div>
              </div>

              {/* Action Buttons */}
              <div className="pt-3 border-t border-neutral-100 flex items-center justify-between gap-1">
                <button
                  onClick={() => onSelectRecord(item)}
                  className="px-2.5 py-1.5 text-xs text-neutral-800 bg-neutral-100 hover:bg-neutral-200 rounded-lg transition-colors font-medium flex items-center gap-1"
                >
                  <FileText className="w-3.5 h-3.5 text-neutral-600" />
                  <span>정리본 보기</span>
                </button>

                <div className="flex items-center gap-1">
                  <button
                    onClick={() => onCreateQuotation(item)}
                    title="견적서 작성"
                    className="p-1.5 text-xs text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors border border-neutral-200 flex items-center gap-1"
                  >
                    <FileSpreadsheet className="w-3.5 h-3.5 text-blue-600" />
                    <span className="hidden sm:inline">견적서</span>
                  </button>

                  <button
                    onClick={() => onCreateBooking(item)}
                    title="예약확인서 작성"
                    className="p-1.5 text-xs text-neutral-700 hover:text-neutral-900 hover:bg-neutral-100 rounded-lg transition-colors border border-neutral-200 flex items-center gap-1"
                  >
                    <CalendarCheck className="w-3.5 h-3.5 text-emerald-600" />
                    <span className="hidden sm:inline">예약서</span>
                  </button>
                </div>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
