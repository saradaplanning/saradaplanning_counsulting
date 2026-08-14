export interface ConsultationRecord {
  id: string;
  clientName: string;
  clientContact: string;
  clientCompany?: string;
  consultationDate: string; // YYYY-MM-DD
  consultationTime?: string;
  rawNotes: string; // 상담 내용
  clientRequests: string; // 고객의 요청사항
  scopeOfWork: string; // 작업 범위
  desiredTimeline: string; // 희망 일정
  otherNotes: string; // 기타 메모
  status: '상담기록' | '정리완료' | '견적작성' | '예약완료';
  createdAt: string;
  updatedAt: string;
}

export interface ConsultationSummary {
  clientInfo: {
    name: string;
    contact: string;
    company: string;
    date: string;
  };
  consultationSummary: string; // 상담 요약
  requests: string; // 요청사항
  scopeOfWork: string; // 작업 범위
  timeline: string; // 일정
  quotationRequirements: string; // 견적에 필요한 사항
  confirmationNeeded: string; // 추가 확인이 필요한 사항
}

export interface QuotationItem {
  id: string;
  name: string; // 작업명
  description: string; // 작업 내용
  quantity: number; // 수량
  unit: string; // 단위 (식, 건, 개, 페이지 등)
  unitPrice: number; // 단가
  amount: number; // 금액
}

export interface BusinessProfile {
  companyName: string; // 업체명
  ceoName: string; // 대표명
  registrationNumber: string; // 사업자등록번호
  contact: string; // 대표 연락처
  email: string; // 이메일
  address: string; // 사업장 주소
  bankName: string; // 은행명
  accountNumber: string; // 계좌번호
  accountHolder: string; // 예금주
}

export interface Quotation {
  id: string;
  consultationId?: string;
  quotationNumber: string;
  quotationDate: string; // 견적일 (YYYY-MM-DD)
  validUntil: string; // 유효기간
  projectName: string; // 작업명 / 프로젝트명
  clientName: string; // 고객명
  clientContact: string; // 고객 연락처
  clientCompany?: string; // 고객 소속/상호
  businessInfo: BusinessProfile;
  items: QuotationItem[];
  supplyAmount: number; // 공급가액
  taxRate: number; // 부가세율 (0% or 10%)
  taxAmount: number; // 세액
  totalAmount: number; // 총 견적금액
  notes: string; // 견적 관련 메모 / 작업조건 / 유의사항
  createdAt: string;
  updatedAt: string;
}

export interface BookingConfirmation {
  id: string;
  consultationId?: string;
  quotationId?: string;
  confirmationNumber: string;
  clientName: string;
  clientContact: string;
  clientCompany?: string;
  businessInfo: BusinessProfile;
  scheduleDate: string; // 상담 또는 작업 일정 일자
  scheduleTime: string; // 일정 시간
  bookingSubject: string; // 예약 내용 (예: 브랜드 아이덴티티 1차 전략 컨설팅 미팅)
  locationType: 'OFFLINE' | 'ONLINE' | 'PHONE'; // 진행 방식
  locationDetails: string; // 장소 또는 세부 진행 링크
  clientPhone: string; // 고객 연락처
  studioPhone: string; // 업체 연락처
  notice: string; // 안내사항 및 준비사항
  createdAt: string;
  updatedAt: string;
}

export type ViewTab = 'consultations' | 'new-consultation' | 'quotations' | 'new-quotation' | 'bookings' | 'new-booking' | 'settings';
