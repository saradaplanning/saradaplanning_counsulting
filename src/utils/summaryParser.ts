import { ConsultationRecord, ConsultationSummary } from '../types';

/**
 * Creates a structured summary from a consultation record strictly following the prompt rules:
 * - Does NOT hallucinate or create imaginary details not provided by the user.
 * - If information is missing or empty, marks as '확인 필요' or displays blank.
 */
export function generateConsultationSummary(record: ConsultationRecord): ConsultationSummary {
  // 1. Client Info
  const clientInfo = {
    name: record.clientName?.trim() || '확인 필요 (미입력)',
    contact: record.clientContact?.trim() || '확인 필요 (미입력)',
    company: record.clientCompany?.trim() || '(미지정)',
    date: record.consultationDate ? `${record.consultationDate}${record.consultationTime ? ' ' + record.consultationTime : ''}` : '확인 필요 (미입력)',
  };

  // 2. Consultation Summary
  let consultationSummary = record.rawNotes?.trim() || '';
  if (!consultationSummary) {
    consultationSummary = '확인 필요 (상담 내용이 기록되지 않았습니다)';
  }

  // 3. Requests
  let requests = record.clientRequests?.trim() || '';
  if (!requests) {
    requests = '확인 필요 (고객 요청사항 미입력)';
  }

  // 4. Scope of Work
  let scopeOfWork = record.scopeOfWork?.trim() || '';
  if (!scopeOfWork) {
    scopeOfWork = '확인 필요 (작업 범위 미지정)';
  }

  // 5. Timeline
  let timeline = record.desiredTimeline?.trim() || '';
  if (!timeline) {
    timeline = '확인 필요 (희망 일정 미지정)';
  }

  // 6. Items needed for quotation (견적에 필요한 사항)
  const quotationChecklist: string[] = [];
  if (record.scopeOfWork?.trim()) {
    quotationChecklist.push(`• 작업 항목: ${record.scopeOfWork.trim()}`);
  } else {
    quotationChecklist.push('• 작업 항목 및 세부 내역: [확인 필요]');
  }

  if (record.desiredTimeline?.trim()) {
    quotationChecklist.push(`• 일정 기준: ${record.desiredTimeline.trim()}`);
  } else {
    quotationChecklist.push('• 제작 마감일 및 납기: [확인 필요]');
  }

  quotationChecklist.push('• 작업별 세부 단가 및 공급 수량 책정 필요');
  quotationChecklist.push('• 부가세(VAT) 포함 여부 및 세금계산서 발행 정보');

  const quotationRequirements = quotationChecklist.join('\n');

  // 7. Items needing additional confirmation (추가 확인이 필요한 사항)
  const confirmationList: string[] = [];
  if (!record.clientContact?.trim()) {
    confirmationList.push('• 고객 연락처 확인 필요');
  }
  if (!record.scopeOfWork?.trim()) {
    confirmationList.push('• 구체적인 디자인 산출물 범위(포맷, 해상도, 시안 수) 확인 필요');
  }
  if (!record.desiredTimeline?.trim()) {
    confirmationList.push('• 최종 납품 희망일 및 중간 피드백 일정 확인 필요');
  }
  if (!record.clientRequests?.trim()) {
    confirmationList.push('• 세부 브랜드 톤앤매너 및 요구사항 레퍼런스 확인 필요');
  }
  if (record.otherNotes?.trim()) {
    confirmationList.push(`• 기타 메모 사항 점검: ${record.otherNotes.trim()}`);
  }

  if (confirmationList.length === 0) {
    confirmationList.push('• 기본 입력 사항 완료 (견적서 작성 진행 가능)');
  }

  const confirmationNeeded = confirmationList.join('\n');

  return {
    clientInfo,
    consultationSummary,
    requests,
    scopeOfWork,
    timeline,
    quotationRequirements,
    confirmationNeeded,
  };
}
