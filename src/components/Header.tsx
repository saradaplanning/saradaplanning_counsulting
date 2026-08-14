import React from 'react';
import { ViewTab, BusinessProfile } from '../types';
import { PhoneCall, PlusCircle, FileText, CalendarCheck, Settings, Layers } from 'lucide-react';

interface HeaderProps {
  currentTab: ViewTab;
  onTabChange: (tab: ViewTab) => void;
  onOpenProfile: () => void;
  profile: BusinessProfile;
  consultationCount: number;
  quotationCount: number;
  bookingCount: number;
}

export const Header: React.FC<HeaderProps> = ({
  currentTab,
  onTabChange,
  onOpenProfile,
  profile,
  consultationCount,
  quotationCount,
  bookingCount,
}) => {
  return (
    <header className="bg-white border-b border-neutral-200 sticky top-0 z-30 shadow-xs">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-16">
          {/* Brand / Logo */}
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => onTabChange('consultations')}>
            <div className="w-10 h-10 rounded-xl bg-neutral-900 flex items-center justify-center text-white shadow-sm">
              <Layers className="w-5 h-5" />
            </div>
            <div>
              <div className="flex items-center gap-2">
                <h1 className="text-base font-bold text-neutral-900 tracking-tight">
                  {profile.companyName || '디자인 컨설팅'}
                </h1>
                <span className="text-[11px] font-medium px-2 py-0.5 rounded-full bg-neutral-100 text-neutral-600 border border-neutral-200">
                  대표용 업무 솔루션
                </span>
              </div>
              <p className="text-xs text-neutral-500">
                상담 기록 · 실시간 요약 정리 · 견적서 & 예약확인서 PDF 발행
              </p>
            </div>
          </div>

          {/* Navigation Controls */}
          <div className="flex items-center gap-1 sm:gap-2">
            <nav className="flex items-center space-x-1 bg-neutral-100/80 p-1 rounded-xl border border-neutral-200">
              <button
                id="nav-consultations-tab"
                onClick={() => onTabChange('consultations')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  currentTab === 'consultations'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50'
                }`}
              >
                <PhoneCall className="w-3.5 h-3.5" />
                <span>상담 목록</span>
                <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-neutral-200 text-neutral-700 font-semibold">
                  {consultationCount}
                </span>
              </button>

              <button
                id="nav-new-consultation-btn"
                onClick={() => onTabChange('new-consultation')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  currentTab === 'new-consultation'
                    ? 'bg-neutral-900 text-white shadow-xs font-semibold'
                    : 'bg-neutral-900/90 text-white hover:bg-neutral-900'
                }`}
              >
                <PlusCircle className="w-3.5 h-3.5" />
                <span>새 상담 기록</span>
              </button>

              <button
                id="nav-quotations-tab"
                onClick={() => onTabChange('quotations')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  currentTab === 'quotations' || currentTab === 'new-quotation'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50'
                }`}
              >
                <FileText className="w-3.5 h-3.5" />
                <span>견적서</span>
                {quotationCount > 0 && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-neutral-200 text-neutral-700 font-semibold">
                    {quotationCount}
                  </span>
                )}
              </button>

              <button
                id="nav-bookings-tab"
                onClick={() => onTabChange('bookings')}
                className={`px-3 py-1.5 rounded-lg text-xs font-medium transition-all flex items-center gap-1.5 ${
                  currentTab === 'bookings' || currentTab === 'new-booking'
                    ? 'bg-white text-neutral-900 shadow-xs font-semibold'
                    : 'text-neutral-600 hover:text-neutral-900 hover:bg-neutral-200/50'
                }`}
              >
                <CalendarCheck className="w-3.5 h-3.5" />
                <span>예약확인서</span>
                {bookingCount > 0 && (
                  <span className="text-[10px] px-1.5 py-0.2 rounded-full bg-neutral-200 text-neutral-700 font-semibold">
                    {bookingCount}
                  </span>
                )}
              </button>
            </nav>

            {/* Profile Settings Button */}
            <button
              id="open-profile-settings-btn"
              onClick={onOpenProfile}
              title="대표자 및 스튜디오 정보 설정"
              className="p-2 rounded-xl text-neutral-600 hover:text-neutral-900 hover:bg-neutral-100 border border-neutral-200 transition-colors flex items-center gap-1.5 text-xs font-medium"
            >
              <Settings className="w-4 h-4" />
              <span className="hidden md:inline">스튜디오 설정</span>
            </button>
          </div>
        </div>
      </div>
    </header>
  );
};
