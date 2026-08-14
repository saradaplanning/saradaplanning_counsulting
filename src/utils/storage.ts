import { ConsultationRecord, Quotation, BookingConfirmation, BusinessProfile } from '../types';

const STORAGE_KEYS = {
  CONSULTATIONS: 'dc_consultations_v1',
  QUOTATIONS: 'dc_quotations_v1',
  BOOKINGS: 'dc_bookings_v1',
  PROFILE: 'dc_profile_v1',
};

export const DEFAULT_PROFILE: BusinessProfile = {
  companyName: '스튜디오 아틀리에 (Atelier Design Lab)',
  ceoName: '김서연',
  registrationNumber: '123-45-67890',
  contact: '010-9876-5432',
  email: 'contact@atelierdesign.kr',
  address: '서울특별시 강남구 테헤란로 152 강남타워 8층',
  bankName: '국민은행',
  accountNumber: '123402-04-567890',
  accountHolder: '스튜디오 아틀리에 (김서연)',
};

const SEED_CONSULTATIONS: ConsultationRecord[] = [
  {
    id: 'seed-consult-1',
    clientName: '이지훈',
    clientContact: '010-3456-7890',
    clientCompany: '모던테이블 F&B',
    consultationDate: '2026-08-14',
    consultationTime: '14:30',
    rawNotes: '신규 브런치 카페 런칭을 앞두고 브랜드 아이덴티티 및 패키지 디자인 상담 요청. 전화로 25분간 통화함. 다음 달 중순 인테리어 시공 마감에 맞춰 간판 및 패키지 파일 납품 필요하다고 강조하심.',
    clientRequests: '고급스럽고 미니멀한 로고 심볼 및 워드마크, 테이크아웃 컵/슬리브 패키지 2종, 메뉴판 1종 디자인 제작 원함.',
    scopeOfWork: 'BI 로고 디자인 (시안 3종 + 수정 2회), 테이크아웃 패키지(컵, 홀더, 스티커), 매장 메뉴판(인쇄용 및 포스용 PDF)',
    desiredTimeline: '2026-09-15까지 최종 인쇄용 파일 전달 요망',
    otherNotes: '기존에 봐둔 레퍼런스 무드보드 이메일로 송부 예정. 필요시 대면 미팅 가능하다고 하심.',
    status: '상담기록',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 2).toISOString(),
  },
  {
    id: 'seed-consult-2',
    clientName: '박민경 이사',
    clientContact: '010-8765-4321',
    clientCompany: '넥스트솔루션즈',
    consultationDate: '2026-08-13',
    consultationTime: '11:00',
    rawNotes: 'B2B SaaS 기업 웹사이트 리뉴얼 및 제품 소개서 디자인 건 유선 문의. 9월 투자 유치 IR 일정에 맞추어 랜딩페이지 UI 기획 및 비주얼 가이드라인 수립 필요.',
    clientRequests: '반응형 웹사이트 UI 디자인(피그마 작업물 납품) 및 15페이지 분량의 회사소개서/IR 피치덱 템플릿 제작',
    scopeOfWork: '메인 + 서브 5페이지 UI/UX 디자인 가이드, 기업 IR 덱 템플릿(Keynote/Figma)',
    desiredTimeline: '9월 10일 1차 시안, 9월 25일 최종 완료',
    otherNotes: '개발팀이 내부에 있어 개발은 진행하지 않고 디자인 에셋만 납품.',
    status: '견적작성',
    createdAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
    updatedAt: new Date(Date.now() - 1000 * 60 * 60 * 24).toISOString(),
  }
];

export const getStoredConsultations = (): ConsultationRecord[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.CONSULTATIONS);
    if (!raw) {
      localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(SEED_CONSULTATIONS));
      return SEED_CONSULTATIONS;
    }
    return JSON.parse(raw);
  } catch {
    return SEED_CONSULTATIONS;
  }
};

export const saveConsultations = (items: ConsultationRecord[]): void => {
  localStorage.setItem(STORAGE_KEYS.CONSULTATIONS, JSON.stringify(items));
};

export const getStoredQuotations = (): Quotation[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.QUOTATIONS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveQuotations = (items: Quotation[]): void => {
  localStorage.setItem(STORAGE_KEYS.QUOTATIONS, JSON.stringify(items));
};

export const getStoredBookings = (): BookingConfirmation[] => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.BOOKINGS);
    return raw ? JSON.parse(raw) : [];
  } catch {
    return [];
  }
};

export const saveBookings = (items: BookingConfirmation[]): void => {
  localStorage.setItem(STORAGE_KEYS.BOOKINGS, JSON.stringify(items));
};

export const getStoredProfile = (): BusinessProfile => {
  try {
    const raw = localStorage.getItem(STORAGE_KEYS.PROFILE);
    return raw ? JSON.parse(raw) : DEFAULT_PROFILE;
  } catch {
    return DEFAULT_PROFILE;
  }
};

export const saveProfile = (profile: BusinessProfile): void => {
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
};
