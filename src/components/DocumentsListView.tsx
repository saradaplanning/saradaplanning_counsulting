import React, { useState } from 'react';
import { Quotation, BookingConfirmation } from '../types';
import {
  FileSpreadsheet,
  CalendarCheck,
  PlusCircle,
  Eye,
  Trash2,
  Calendar,
  Building,
  Phone,
  Search,
} from 'lucide-react';

interface DocumentsListViewProps {
  type: 'quotations' | 'bookings';
  quotations: Quotation[];
  bookings: BookingConfirmation[];
  onNewQuotation: () => void;
  onNewBooking: () => void;
  onSelectQuotation: (q: Quotation) => void;
  onSelectBooking: (b: BookingConfirmation) => void;
  onDeleteQuotation: (id: string) => void;
  onDeleteBooking: (id: string) => void;
}

export const DocumentsListView: React.FC<DocumentsListViewProps> = ({
  type,
  quotations,
  bookings,
  onNewQuotation,
  onNewBooking,
  onSelectQuotation,
  onSelectBooking,
  onDeleteQuotation,
  onDeleteBooking,
}) => {
  const [searchQuery, setSearchQuery] = useState('');

  if (type === 'quotations') {
    const filteredQuotations = quotations.filter(
      (q) =>
        q.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (q.clientCompany && q.clientCompany.toLowerCase().includes(searchQuery.toLowerCase())) ||
        q.quotationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
        (q.projectName && q.projectName.toLowerCase().includes(searchQuery.toLowerCase()))
    );

    return (
      <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
        {/* Banner */}
        <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
          <div>
            <h2 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
              <FileSpreadsheet className="w-5 h-5 text-neutral-700" />
              <span>작성된 견적서 목록</span>
              <span className="text-xs font-normal text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded-full">
                총 {quotations.length}건
              </span>
            </h2>
            <p className="text-xs text-neutral-500 mt-0.5">
              발행한 견적서를 열람하거나 내용을 수정하고 PDF로 다운로드할 수 있습니다.
            </p>
          </div>

          <button
            id="create-new-quotation-direct-btn"
            onClick={onNewQuotation}
            className="px-4 py-2.5 bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 text-xs font-semibold shadow-xs"
          >
            <PlusCircle className="w-4 h-4" />
            <span>새 견적서 작성하기</span>
          </button>
        </div>

        {/* Search */}
        <div className="bg-white p-3.5 rounded-xl border border-neutral-200 flex items-center">
          <div className="relative w-full sm:w-80">
            <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="고객명, 상호, 견적번호 검색..."
              className="w-full pl-9 pr-3 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white"
            />
          </div>
        </div>

        {/* Quotations List */}
        {filteredQuotations.length === 0 ? (
          <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center">
            <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-400 mx-auto flex items-center justify-center mb-3">
              <FileSpreadsheet className="w-6 h-6" />
            </div>
            <h3 className="text-sm font-semibold text-neutral-800">작성된 견적서가 없습니다</h3>
            <p className="text-xs text-neutral-500 mt-1">
              상담 기록에서 &lsquo;견적서 작성&rsquo;을 누르거나 상단 버튼을 통해 새 견적서를 작성하세요.
            </p>
            <button
              onClick={onNewQuotation}
              className="mt-4 px-4 py-2 bg-neutral-900 text-white text-xs font-semibold rounded-lg hover:bg-neutral-800 transition-colors inline-flex items-center gap-1.5"
            >
              <PlusCircle className="w-3.5 h-3.5" />
              새 견적서 작성
            </button>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {filteredQuotations.map((q) => (
              <div
                key={q.id}
                className="bg-white rounded-xl border border-neutral-200 hover:border-neutral-400 transition-all p-5 flex flex-col justify-between shadow-xs hover:shadow-sm"
              >
                <div>
                  <div className="flex items-start justify-between gap-2 mb-2">
                    <div>
                      <span className="text-[10px] font-mono font-semibold text-neutral-400 block">
                        {q.quotationNumber}
                      </span>
                      <h4 className="font-bold text-sm text-neutral-900 mt-0.5">{q.clientName} 님</h4>
                      {q.clientCompany && (
                        <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                          <Building className="w-3 h-3 text-neutral-400" />
                          {q.clientCompany}
                        </p>
                      )}
                    </div>
                    <span className="text-[11px] font-mono text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded">
                      {q.quotationDate}
                    </span>
                  </div>

                  <div className="my-3 p-3 bg-neutral-50 rounded-lg border border-neutral-100 space-y-1 text-xs">
                    <p className="font-semibold text-neutral-800 line-clamp-1">{q.projectName}</p>
                    <p className="text-[11px] text-neutral-500">
                      총 {q.items.length}개 항목 ({q.items.map((i) => i.name).filter(Boolean).slice(0, 2).join(', ') || '항목'})
                    </p>
                    <div className="pt-2 border-t border-neutral-200/80 flex items-baseline justify-between">
                      <span className="text-neutral-500 text-[11px]">총 견적금액:</span>
                      <span className="font-mono font-bold text-sm text-neutral-900">
                        ₩ {q.totalAmount.toLocaleString()}
                      </span>
                    </div>
                  </div>
                </div>

                <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                  <button
                    onClick={() => onSelectQuotation(q)}
                    className="px-3 py-1.5 text-xs bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg transition-colors font-semibold flex items-center gap-1.5"
                  >
                    <Eye className="w-3.5 h-3.5" />
                    <span>문서 확인 및 편집</span>
                  </button>

                  <button
                    onClick={() => {
                      if (confirm(`'${q.clientName}' 고객의 견적서 (${q.quotationNumber})를 삭제하시겠습니까?`)) {
                        onDeleteQuotation(q.id);
                      }
                    }}
                    className="p-1.5 text-neutral-400 hover:text-rose-600 transition-colors"
                    title="견적서 삭제"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    );
  }

  // Bookings View
  const filteredBookings = bookings.filter(
    (b) =>
      b.clientName.toLowerCase().includes(searchQuery.toLowerCase()) ||
      (b.clientCompany && b.clientCompany.toLowerCase().includes(searchQuery.toLowerCase())) ||
      b.confirmationNumber.toLowerCase().includes(searchQuery.toLowerCase()) ||
      b.scheduleDate.includes(searchQuery)
  );

  return (
    <div className="max-w-7xl mx-auto py-6 px-4 sm:px-6 lg:px-8 space-y-6">
      {/* Banner */}
      <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white p-5 rounded-2xl border border-neutral-200 shadow-xs">
        <div>
          <h2 className="text-lg font-bold text-neutral-900 tracking-tight flex items-center gap-2">
            <CalendarCheck className="w-5 h-5 text-neutral-700" />
            <span>작성된 예약확인서 목록</span>
            <span className="text-xs font-normal text-neutral-500 bg-neutral-100 px-2 py-0.5 rounded-full">
              총 {bookings.length}건
            </span>
          </h2>
          <p className="text-xs text-neutral-500 mt-0.5">
            발행한 예약확인서를 열람하거나 일정을 수정하고 PDF로 다운로드할 수 있습니다.
          </p>
        </div>

        <button
          id="create-new-booking-direct-btn"
          onClick={onNewBooking}
          className="px-4 py-2.5 bg-neutral-900 text-white rounded-xl hover:bg-neutral-800 transition-colors flex items-center justify-center gap-2 text-xs font-semibold shadow-xs"
        >
          <PlusCircle className="w-4 h-4" />
          <span>새 예약확인서 작성하기</span>
        </button>
      </div>

      {/* Search */}
      <div className="bg-white p-3.5 rounded-xl border border-neutral-200 flex items-center">
        <div className="relative w-full sm:w-80">
          <Search className="w-4 h-4 text-neutral-400 absolute left-3 top-1/2 -translate-y-1/2" />
          <input
            type="text"
            value={searchQuery}
            onChange={(e) => setSearchQuery(e.target.value)}
            placeholder="고객명, 상호, 예약번호 검색..."
            className="w-full pl-9 pr-3 py-1.5 text-xs bg-neutral-50 border border-neutral-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-neutral-900 focus:bg-white"
          />
        </div>
      </div>

      {/* Bookings List */}
      {filteredBookings.length === 0 ? (
        <div className="bg-white rounded-2xl border border-neutral-200 p-12 text-center">
          <div className="w-12 h-12 rounded-full bg-neutral-100 text-neutral-400 mx-auto flex items-center justify-center mb-3">
            <CalendarCheck className="w-6 h-6" />
          </div>
          <h3 className="text-sm font-semibold text-neutral-800">작성된 예약확인서가 없습니다</h3>
          <p className="text-xs text-neutral-500 mt-1">
            상담 기록에서 &lsquo;예약확인서 작성&rsquo;을 누르거나 상단 버튼을 통해 새 예약서를 작성하세요.
          </p>
          <button
            onClick={onNewBooking}
            className="mt-4 px-4 py-2 bg-neutral-900 text-white text-xs font-semibold rounded-lg hover:bg-neutral-800 transition-colors inline-flex items-center gap-1.5"
          >
            <PlusCircle className="w-3.5 h-3.5" />
            새 예약확인서 작성
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
          {filteredBookings.map((b) => (
            <div
              key={b.id}
              className="bg-white rounded-xl border border-neutral-200 hover:border-neutral-400 transition-all p-5 flex flex-col justify-between shadow-xs hover:shadow-sm"
            >
              <div>
                <div className="flex items-start justify-between gap-2 mb-2">
                  <div>
                    <span className="text-[10px] font-mono font-semibold text-neutral-400 block">
                      {b.confirmationNumber}
                    </span>
                    <h4 className="font-bold text-sm text-neutral-900 mt-0.5">{b.clientName} 님</h4>
                    {b.clientCompany && (
                      <p className="text-xs text-neutral-500 flex items-center gap-1 mt-0.5">
                        <Building className="w-3 h-3 text-neutral-400" />
                        {b.clientCompany}
                      </p>
                    )}
                  </div>
                  <span className="text-[10px] font-semibold px-2 py-0.5 rounded-full bg-emerald-50 text-emerald-700 border border-emerald-200">
                    {b.locationType === 'ONLINE' ? '화상 미팅' : b.locationType === 'PHONE' ? '유선 상담' : '대면 미팅'}
                  </span>
                </div>

                <div className="my-3 p-3 bg-neutral-50 rounded-lg border border-neutral-100 space-y-1.5 text-xs">
                  <div className="flex items-center gap-1.5 font-bold text-neutral-900">
                    <Calendar className="w-3.5 h-3.5 text-neutral-600" />
                    <span>{b.scheduleDate} {b.scheduleTime && `(${b.scheduleTime})`}</span>
                  </div>
                  <p className="text-neutral-700 line-clamp-2 text-[11px] leading-relaxed">
                    {b.bookingSubject}
                  </p>
                  <p className="text-neutral-500 text-[11px] flex items-center gap-1 pt-1 border-t border-neutral-200/60">
                    <Phone className="w-3 h-3 text-neutral-400" />
                    <span>연락처: {b.clientPhone || b.clientContact || '-'}</span>
                  </p>
                </div>
              </div>

              <div className="pt-3 border-t border-neutral-100 flex items-center justify-between">
                <button
                  onClick={() => onSelectBooking(b)}
                  className="px-3 py-1.5 text-xs bg-neutral-900 text-white hover:bg-neutral-800 rounded-lg transition-colors font-semibold flex items-center gap-1.5"
                >
                  <Eye className="w-3.5 h-3.5" />
                  <span>문서 확인 및 편집</span>
                </button>

                <button
                  onClick={() => {
                    if (confirm(`'${b.clientName}' 고객의 예약확인서 (${b.confirmationNumber})를 삭제하시겠습니까?`)) {
                      onDeleteBooking(b.id);
                    }
                  }}
                  className="p-1.5 text-neutral-400 hover:text-rose-600 transition-colors"
                  title="예약확인서 삭제"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                </button>
              </div>
            </div>
          ))}
        </div>
      )}
    </div>
  );
};
