// Clause titles are the shared structure of ISO management system standards.
// The questions are drafts written for this site: a KEGI auditor must review them.
export const clauses = ['조직상황', '리더십', '기획', '지원', '운용', '성과평가', '개선'];
export const standards = [
  { code: 'ISO 9001', name: '품질', q: [
    '고객이 무엇을 요구하는지 파악했는가', '경영진이 품질방침을 정하고 알렸는가', '품질목표를 측정할 수 있는가',
    '담당자가 업무에 필요한 교육을 받았는가', '부적합 제품이 출하되지 않게 막는가', '고객만족을 조사하고 분석하는가', '같은 불량이 반복되지 않게 고쳤는가'] },
  { code: 'ISO 27001', name: '정보보호', q: [
    '보호할 정보의 범위를 정했는가', '정보보호 책임과 권한을 나눴는가', '정보보호 위험을 평가했는가',
    '직원이 보안 수칙을 알고 있는가', '위험 처리 계획대로 실행하는가', '보안 통제가 효과 있는지 확인하는가', '보안 사고의 원인을 없앴는가'] },
  { code: 'ISO 42001', name: '인공지능', q: [
    '어떤 AI를 어떤 역할로 쓰는지 정했는가', 'AI 방침을 정하고 알렸는가', 'AI가 사람에게 줄 영향을 평가했는가',
    'AI 담당자가 필요한 역량을 갖췄는가', 'AI 위험 처리 계획대로 운영하는가', 'AI 시스템의 성능을 점검하는가', '문제가 된 AI 결과의 원인을 고쳤는가'] },
];
