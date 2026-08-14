import React from 'react';
import { BookingConfirmation } from '../types';
import { Calendar, Clock, MapPin, Phone, User, Building, Info } from 'lucide-react';

interface BookingDocViewProps {
  booking: BookingConfirmation;
}

export const BookingDocView: React.FC<BookingDocViewProps> = ({ booking }) => {
  const getLocationLabel = () => {
    if (booking.locationType === 'ONLINE') return '화상 미팅 (온라인 Zoom/Google Meet)';
    if (booking.locationType === 'PHONE') return '유선 통화 (대표 직통 전화)';
    return '대면 미팅 (스튜디오/지정 장소)';
  };

  return (
    <div
      id="booking-pdf-document"
      className="w-full bg-white p-8 sm:p-12 text-neutral-900 border border-neutral-200 shadow-sm mx-auto min-h-[1050px] flex flex-col justify-between"
      style={{ maxWidth: '820px' }}
    >
      <div>
        {/* Header */}
        <div className="border-b-2 border-neutral-900 pb-6 mb-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[11px] font-bold tracking-widest text-neutral-500 uppercase block mb-1">
                DESIGN CONSULTING BOOKING CONFIRMATION
              </span>
              <h1 className="text-3xl font-black tracking-tight text-neutral-900">
                예&nbsp;약&nbsp;확&nbsp;인&nbsp;서
              </h1>
            </div>
            <div className="text-right text-xs space-y-1 text-neutral-600">
              <p>
                <span className="font-semibold text-neutral-800">예약 번호:</span> {booking.confirmationNumber}
              </p>
              <p>
                <span className="font-semibold text-neutral-800">발행 일자:</span> {new Date().toISOString().split('T')[0]}
              </p>
            </div>
          </div>
        </div>

        {/* Intro Greeting */}
        <div className="mb-6 bg-neutral-50 p-4 rounded-xl border border-neutral-200 text-xs sm:text-sm leading-relaxed text-neutral-800">
          <p className="font-bold text-neutral-900 mb-1">
            {booking.clientName} 님 귀하
            {booking.clientCompany && <span className="font-normal text-neutral-600"> ({booking.clientCompany})</span>}
          </p>
          <p className="text-neutral-600">
            {booking.businessInfo.companyName}와의 디자인 컨설팅 상담 및 프로젝트 일정이 아래와 같이 확정되었습니다.
          </p>
        </div>

        {/* Main Schedule & Booking Info Grid */}
        <div className="space-y-4 mb-8">
          <div className="border border-neutral-300 rounded-xl overflow-hidden">
            <div className="bg-neutral-900 text-white px-4 py-2.5 text-xs font-bold uppercase tracking-wider flex items-center justify-between">
              <span>상담 및 작업 예약 세부 사항</span>
              <span className="text-[11px] font-normal text-neutral-300">확정된 일정</span>
            </div>

            <div className="divide-y divide-neutral-200 text-xs">
              {/* Schedule Date & Time */}
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5 bg-neutral-50/40">
                <span className="font-bold text-neutral-700 flex items-center gap-1.5 sm:col-span-1">
                  <Calendar className="w-4 h-4 text-neutral-600" />
                  상담 또는 작업 일정
                </span>
                <span className="text-neutral-900 font-bold text-sm sm:col-span-2 flex items-center gap-2">
                  <span>{booking.scheduleDate || '확인 필요 (미입력)'}</span>
                  {booking.scheduleTime && (
                    <span className="text-xs bg-neutral-200 px-2 py-0.5 rounded font-semibold text-neutral-800">
                      {booking.scheduleTime}
                    </span>
                  )}
                </span>
              </div>

              {/* Booking Subject / Details */}
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
                <span className="font-bold text-neutral-700 flex items-center gap-1.5 sm:col-span-1">
                  <Info className="w-4 h-4 text-neutral-600" />
                  예약 내용
                </span>
                <span className="text-neutral-900 font-medium sm:col-span-2 whitespace-pre-wrap leading-relaxed">
                  {booking.bookingSubject || '디자인 컨설팅 상담 및 전략 미팅'}
                </span>
              </div>

              {/* Location or Mode */}
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5 bg-neutral-50/40">
                <span className="font-bold text-neutral-700 flex items-center gap-1.5 sm:col-span-1">
                  <MapPin className="w-4 h-4 text-neutral-600" />
                  장소 또는 진행 방식
                </span>
                <div className="sm:col-span-2 space-y-1">
                  <span className="inline-block font-bold text-neutral-900">
                    {getLocationLabel()}
                  </span>
                  {booking.locationDetails && (
                    <p className="text-neutral-700 text-xs bg-white p-2 rounded border border-neutral-200">
                      {booking.locationDetails}
                    </p>
                  )}
                </div>
              </div>

              {/* Contact numbers */}
              <div className="grid grid-cols-1 sm:grid-cols-3 p-3.5">
                <span className="font-bold text-neutral-700 flex items-center gap-1.5 sm:col-span-1">
                  <Phone className="w-4 h-4 text-neutral-600" />
                  비상 및 문의 연락처
                </span>
                <div className="sm:col-span-2 space-y-1 text-xs text-neutral-800">
                  <p>
                    <span className="text-neutral-500">고객 연락처:</span>{' '}
                    <span className="font-semibold">{booking.clientPhone || booking.clientContact || '-'}</span>
                  </p>
                  <p>
                    <span className="text-neutral-500">업체(대표) 연락처:</span>{' '}
                    <span className="font-semibold">{booking.studioPhone || booking.businessInfo.contact || '-'}</span>
                  </p>
                </div>
              </div>
            </div>
          </div>

          {/* Supplier Info */}
          <div className="bg-neutral-50 p-4 rounded-xl border border-neutral-200">
            <h4 className="text-xs font-bold uppercase text-neutral-600 mb-2 flex items-center gap-1.5">
              <Building className="w-3.5 h-3.5" />
              업체 및 대표자 정보
            </h4>
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-2 text-xs text-neutral-700">
              <p>
                <span className="text-neutral-500">업체명:</span>{' '}
                <span className="font-semibold text-neutral-900">{booking.businessInfo.companyName}</span>
              </p>
              <p>
                <span className="text-neutral-500">대표자명:</span>{' '}
                <span className="font-semibold text-neutral-900">{booking.businessInfo.ceoName}</span>
              </p>
              {booking.businessInfo.email && (
                <p>
                  <span className="text-neutral-500">이메일:</span> {booking.businessInfo.email}
                </p>
              )}
              {booking.businessInfo.address && (
                <p>
                  <span className="text-neutral-500">주소:</span> {booking.businessInfo.address}
                </p>
              )}
            </div>
          </div>

          {/* Notice & Guidelines */}
          {booking.notice && (
            <div className="p-4 bg-amber-50/40 border border-amber-200 rounded-xl text-xs">
              <h4 className="font-bold text-amber-900 mb-2 flex items-center gap-1.5">
                <Info className="w-4 h-4 text-amber-700" />
                안내사항 및 유의사항
              </h4>
              <div className="text-amber-900/90 whitespace-pre-wrap leading-relaxed space-y-1">
                {booking.notice}
              </div>
            </div>
          )}
        </div>
      </div>

      {/* Footer */}
      <div className="border-t border-neutral-200 pt-6 text-center">
        <p className="text-xs text-neutral-500 mb-2">
          예약된 일정에 원활한 상담과 프로젝트가 진행될 수 있도록 최선을 다하겠습니다.
        </p>
        <p className="text-sm font-bold text-neutral-900 tracking-wider">
          {booking.businessInfo.companyName || '디자인 컨설팅'} 대표 {booking.businessInfo.ceoName}
        </p>
      </div>
    </div>
  );
};
