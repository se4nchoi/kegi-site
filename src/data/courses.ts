// Names and prices: client's 2027 plan deck, slide 10 ("2027년 수강신청서 기준").
// slug = the course has its own page.
export type Course = { code: string; name: string; price?: string; slug?: string; note?: string };
export const groups: { id: string; title: string; unit: string; items: Course[] }[] = [
  { id: 'iso', title: 'ISO 심사원', unit: '모듈당', items: [
    { code: 'ISO 9001', name: '품질', price: '33만원', slug: 'iso-9001' },
    { code: 'ISO 14001', name: '환경', price: '33만원' },
    { code: 'ISO 45001', name: '안전보건', price: '33만원' },
    { code: 'ISO 27001', name: '정보보호', price: '33만원' },
    { code: 'ISO 27701', name: '개인정보보호', price: '33만원' },
    { code: 'ISO 37001', name: '부패방지', price: '33만원' },
    { code: 'ISO 37301', name: '규범준수', price: '33만원' },
    { code: 'ISO 13485', name: '의료기기 품질', price: '33만원' },
    { code: 'ISO 22000', name: '식품안전', price: '33만원' },
    { code: 'ISO 22716', name: '화장품 GMP', price: '33만원' },
    { code: 'ISO 50001', name: '에너지', price: '55만원' },
  ] },
  { id: 'ai', title: 'AI 윤리·거버넌스', unit: '모듈당', items: [
    { code: 'ISO 42001', name: '인공지능 심사원', price: '55만원' },
    { code: 'AI 윤리준법', name: '컨설턴트 과정', note: '개강 준비 중' },
  ] },
  { id: 'esg', title: 'ESG·지속가능경영', unit: '모듈당', items: [
    { code: 'ISO 53001', name: '유엔 지속가능발전목표 심사원', price: '55만원' },
    { code: 'IWA 48', name: 'ESG 인증', price: '55만원' },
  ] },
  { id: 'more', title: '함께 듣는 과정', unit: '', items: [
    { code: 'ISO 19011', name: '심사기법 (필수)', price: '무료' },
    { code: 'ISO 9001', name: '컨설턴트 과정', price: '55만원' },
    { code: '심사 참관', name: '트레이닝·검증', price: '33만원' },
    { code: '내부심사원', name: '기업 일정에 맞춰 진행', note: '기업 과정' },
  ] },
];
export const label = (c: Course) => `${c.code} ${c.name}`;
