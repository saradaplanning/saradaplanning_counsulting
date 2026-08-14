import React from 'react';
import { Quotation } from '../types';

interface QuotationDocViewProps {
  quotation: Quotation;
}

export const QuotationDocView: React.FC<QuotationDocViewProps> = ({ quotation }) => {
  const formatMoney = (val: number) => {
    return (val || 0).toLocaleString('ko-KR');
  };

  const numberToKoreanWon = (num: number): string => {
    if (!num || isNaN(num) || num === 0) return '영';
    const units = ['', '만', '억', '조'];
    const digits = ['', '일', '이', '삼', '사', '오', '육', '칠', '팔', '구'];
    const subUnits = ['', '십', '백', '천'];

    let result = '';
    let unitIndex = 0;
    let temp = Math.floor(num);

    while (temp > 0) {
      const part = temp % 10000;
      if (part > 0) {
        let partStr = '';
        let partTemp = part;
        let subIndex = 0;
        while (partTemp > 0) {
          const d = partTemp % 10;
          if (d > 0) {
            partStr = digits[d] + subUnits[subIndex] + partStr;
          }
          partTemp = Math.floor(partTemp / 10);
          subIndex++;
        }
        result = partStr + units[unitIndex] + ' ' + result;
      }
      temp = Math.floor(temp / 10000);
      unitIndex++;
    }
    return result.trim();
  };

  return (
    <div
      id="quotation-pdf-document"
      className="w-full bg-white p-8 sm:p-12 text-neutral-900 border border-neutral-200 shadow-sm mx-auto min-h-[1050px] flex flex-col justify-between"
      style={{ maxWidth: '820px' }}
    >
      <div>
        {/* Document Header */}
        <div className="border-b-2 border-neutral-900 pb-6 mb-6">
          <div className="flex items-end justify-between">
            <div>
              <span className="text-[11px] font-bold tracking-widest text-neutral-500 uppercase block mb-1">
                DESIGN CONSULTING QUOTATION
              </span>
              <h1 className="text-3xl font-black tracking-tight text-neutral-900">
                견&nbsp;&nbsp;적&nbsp;&nbsp;서
              </h1>
            </div>
            <div className="text-right text-xs space-y-1 text-neutral-600">
              <p>
                <span className="font-semibold text-neutral-800">견적 번호:</span> {quotation.quotationNumber}
              </p>
              <p>
                <span className="font-semibold text-neutral-800">견적 일자:</span> {quotation.quotationDate}
              </p>
              {quotation.validUntil && (
                <p>
                  <span className="font-semibold text-neutral-800">유효 기간:</span> {quotation.validUntil}
                </p>
              )}
            </div>
          </div>
        </div>

        {/* Client & Supplier Info Block */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-6 mb-8">
          {/* Recipient / Client */}
          <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3 pb-1 border-b border-neutral-200">
              수신 (고객 정보)
            </h3>
            <div className="space-y-2 text-xs">
              <div className="flex">
                <span className="w-20 text-neutral-500 font-medium">고객명</span>
                <span className="font-bold text-neutral-900 text-sm">
                  {quotation.clientName} 님 귀하
                </span>
              </div>
              {quotation.clientCompany && (
                <div className="flex">
                  <span className="w-20 text-neutral-500 font-medium">소속/상호</span>
                  <span className="text-neutral-800 font-semibold">{quotation.clientCompany}</span>
                </div>
              )}
              <div className="flex">
                <span className="w-20 text-neutral-500 font-medium">연락처</span>
                <span className="text-neutral-800">{quotation.clientContact || '-'}</span>
              </div>
              <div className="flex">
                <span className="w-20 text-neutral-500 font-medium">작업명</span>
                <span className="text-neutral-900 font-semibold">{quotation.projectName || '(미지정)'}</span>
              </div>
            </div>
          </div>

          {/* Supplier / Studio Info */}
          <div className="bg-neutral-50 p-4 rounded-lg border border-neutral-200">
            <h3 className="text-xs font-bold uppercase tracking-wider text-neutral-500 mb-3 pb-1 border-b border-neutral-200">
              공급자 (스튜디오 정보)
            </h3>
            <div className="space-y-1.5 text-xs">
              <div className="flex justify-between">
                <span className="text-neutral-500 font-medium">업체명</span>
                <span className="font-bold text-neutral-900">{quotation.businessInfo.companyName}</span>
              </div>
              <div className="flex justify-between">
                <span className="text-neutral-500 font-medium">대표자명</span>
                <span className="font-semibold text-neutral-900">{quotation.businessInfo.ceoName} (인)</span>
              </div>
              {quotation.businessInfo.registrationNumber && (
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-medium">등록번호</span>
                  <span className="text-neutral-800">{quotation.businessInfo.registrationNumber}</span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-neutral-500 font-medium">연락처</span>
                <span className="text-neutral-800">{quotation.businessInfo.contact}</span>
              </div>
              {quotation.businessInfo.email && (
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-medium">이메일</span>
                  <span className="text-neutral-800">{quotation.businessInfo.email}</span>
                </div>
              )}
              {quotation.businessInfo.address && (
                <div className="flex justify-between">
                  <span className="text-neutral-500 font-medium">사업장</span>
                  <span className="text-neutral-800 text-right truncate max-w-[200px]" title={quotation.businessInfo.address}>
                    {quotation.businessInfo.address}
                  </span>
                </div>
              )}
            </div>
          </div>
        </div>

        {/* Grand Total Highlight Bar */}
        <div className="bg-neutral-900 text-white p-4 rounded-lg mb-6 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
          <div>
            <span className="text-[11px] text-neutral-400 block font-medium">
              총 견적금액 ({quotation.taxRate === 10 ? '부가가치세 10% 포함' : quotation.taxRate === 0 ? '부가가치세 면세' : '부가세 별도'})
            </span>
            <span className="text-xs text-neutral-300 font-normal">
              일금 {numberToKoreanWon(quotation.totalAmount)}원정 (₩{formatMoney(quotation.totalAmount)})
            </span>
          </div>
          <div className="text-right">
            <span className="text-2xl font-black tracking-tight text-white">
              ₩ {formatMoney(quotation.totalAmount)}
            </span>
          </div>
        </div>

        {/* Items Table */}
        <div className="mb-6 overflow-hidden border border-neutral-300 rounded-lg">
          <table className="w-full text-left text-xs border-collapse">
            <thead>
              <tr className="bg-neutral-100 border-b border-neutral-300 text-neutral-700 font-bold uppercase text-[11px]">
                <th className="py-2.5 px-3 w-10 text-center">No</th>
                <th className="py-2.5 px-3 w-40">작업명</th>
                <th className="py-2.5 px-3">작업 내용 및 상세 규격</th>
                <th className="py-2.5 px-3 w-16 text-center">수량</th>
                <th className="py-2.5 px-3 w-24 text-right">단가 (원)</th>
                <th className="py-2.5 px-3 w-28 text-right">금액 (원)</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-neutral-200">
              {quotation.items && quotation.items.length > 0 ? (
                quotation.items.map((item, idx) => (
                  <tr key={item.id || idx} className="hover:bg-neutral-50/50">
                    <td className="py-3 px-3 text-center text-neutral-500 font-medium">{idx + 1}</td>
                    <td className="py-3 px-3 font-bold text-neutral-900">{item.name || '(항목명 미입력)'}</td>
                    <td className="py-3 px-3 text-neutral-700 whitespace-pre-wrap leading-relaxed">
                      {item.description || '-'}
                    </td>
                    <td className="py-3 px-3 text-center text-neutral-800 font-medium">
                      {item.quantity} {item.unit || '식'}
                    </td>
                    <td className="py-3 px-3 text-right text-neutral-800 font-mono">
                      {formatMoney(item.unitPrice)}
                    </td>
                    <td className="py-3 px-3 text-right font-bold text-neutral-900 font-mono">
                      {formatMoney(item.amount)}
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-6 text-center text-neutral-400 text-xs">
                    견적 항목이 없습니다. 항목을 추가해주세요.
                  </td>
                </tr>
              )}
            </tbody>
            {/* Calculation Totals */}
            <tfoot className="border-t-2 border-neutral-300 bg-neutral-50 font-medium text-xs text-neutral-800">
              <tr>
                <td colSpan={4} className="py-2 px-3 text-right text-neutral-500 font-normal">공급가액 소계</td>
                <td colSpan={2} className="py-2 px-3 text-right font-mono font-semibold">
                  ₩ {formatMoney(quotation.supplyAmount)}
                </td>
              </tr>
              {quotation.taxRate > 0 && (
                <tr>
                  <td colSpan={4} className="py-2 px-3 text-right text-neutral-500 font-normal">
                    부가가치세 (VAT {quotation.taxRate}%)
                  </td>
                  <td colSpan={2} className="py-2 px-3 text-right font-mono font-semibold">
                    ₩ {formatMoney(quotation.taxAmount)}
                  </td>
                </tr>
              )}
              <tr className="border-t border-neutral-300 bg-neutral-100 font-bold text-neutral-900 text-sm">
                <td colSpan={4} className="py-2.5 px-3 text-right">총 합계금액</td>
                <td colSpan={2} className="py-2.5 px-3 text-right font-mono text-base">
                  ₩ {formatMoney(quotation.totalAmount)}
                </td>
              </tr>
            </tfoot>
          </table>
        </div>

        {/* Notes & Banking Info */}
        <div className="space-y-4 mb-8">
          {quotation.notes && (
            <div className="p-4 bg-neutral-50 border border-neutral-200 rounded-lg text-xs">
              <h4 className="font-bold text-neutral-800 mb-1.5 flex items-center gap-1">
                [ 견적 관련 메모 및 작업 조건 ]
              </h4>
              <p className="text-neutral-700 whitespace-pre-wrap leading-relaxed">
                {quotation.notes}
              </p>
            </div>
          )}

          {quotation.businessInfo.bankName && quotation.businessInfo.accountNumber && (
            <div className="p-3 bg-neutral-100/60 border border-neutral-200 rounded-lg text-xs flex flex-col sm:flex-row sm:items-center justify-between gap-2">
              <span className="font-semibold text-neutral-800">입금 계좌 안내:</span>
              <span className="text-neutral-700 font-mono">
                {quotation.businessInfo.bankName} {quotation.businessInfo.accountNumber} (예금주: {quotation.businessInfo.accountHolder || quotation.businessInfo.ceoName})
              </span>
            </div>
          )}
        </div>
      </div>

      {/* Official Sign Off Footer */}
      <div className="border-t border-neutral-200 pt-6 text-center">
        <p className="text-xs text-neutral-500 mb-2">
          상기와 같이 성실히 작업을 수행할 것을 확약하며 견적서를 제출합니다.
        </p>
        <p className="text-sm font-bold text-neutral-900 tracking-wider">
          {quotation.businessInfo.companyName || '디자인 컨설팅'} 대표 {quotation.businessInfo.ceoName}
        </p>
      </div>
    </div>
  );
};
