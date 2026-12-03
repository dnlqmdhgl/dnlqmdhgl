const DUTIES = {
  economy: {
    title: '경제정책 총괄·조정',
    subtitle: '대한민국 경제의 방향을 설계하고, 물가·일자리·민생 안정을 이끕니다.',
    badge: '거시경제 · 민생안정',
    points: [
      {
        title: '경제정책방향 수립',
        desc: '매년 반기별 경제정책방향을 발표하고, 내수·수출·투자 등 거시경제 흐름을 종합 관리합니다.'
      },
      {
        title: '물가 및 민생경제 안정',
        desc: '농축수산물, 에너지, 생필품 등 국민 생활과 밀접한 물가 변동을 점검하고 범정부 안정 대책을 추진합니다.'
      },
      {
        title: '미래 성장동력 확충',
        desc: '인구구조 변화, 디지털·그린 전환에 대응해 신산업 육성과 노동·규제 혁신을 지원합니다.'
      }
    ]
  },
  budget: {
    title: '국가예산 편성·집행 관리',
    subtitle: '국민의 세금이 꼭 필요한 곳에 쓰이도록 나라살림을 설계하고 관리합니다.',
    badge: '나라살림 · 성과관리',
    points: [
      {
        title: '예산안 편성 및 조정',
        desc: '각 부처의 예산 요구를 심사하여 복지, 교육, 국방, R&D 등 국가 우선순위에 따라 재원을 배분합니다.'
      },
      {
        title: '국민참여예산 운영',
        desc: '국민이 직접 제안한 생활 밀착형 사업을 심사·투표하여 실제 정부 예산안에 반영합니다.'
      },
      {
        title: '재정건전성 및 성과관리',
        desc: '예산이 낭비 없이 집행되는지 점검하고, 재정사업 평가를 통해 지출 효율을 높입니다.'
      }
    ]
  },
  tax: {
    title: '조세정책 및 세제 개편',
    subtitle: '공정하고 합리적인 세제를 통해 민생 부담을 덜고 경제 활력을 높입니다.',
    badge: '공정과세 · 민생지원',
    points: [
      {
        title: '연간 세법개정안 마련',
        desc: '소득세, 법인세, 부가가치세 등 주요 세목의 개편안을 수립하여 조세 형평성과 효율성을 높입니다.'
      },
      {
        title: '서민·중산층 세 부담 완화',
        desc: '근로·자녀장려금, 주거·교육·의료비 세액공제 등 실생활과 맞닿은 세제 혜택을 확대합니다.'
      },
      {
        title: '미래 투자 세제 지원',
        desc: '반도체·AI 등 국가전략기술 투자와 연구개발(R&D)에 대한 세액공제를 강화합니다.'
      }
    ]
  },
  treasury: {
    title: '국고·국채 및 공공기관 관리',
    subtitle: '국가 재산과 채무를 안정적으로 관리하고 공공기관의 혁신을 추진합니다.',
    badge: '국고관리 · 공공혁신',
    points: [
      {
        title: '국고금 및 국유재산 관리',
        desc: '국가의 현금 흐름과 토지·건물 등 국유재산을 투명하고 효율적으로 관리·활용합니다.'
      },
      {
        title: '국채 발행 및 채무 관리',
        desc: '국채 시장을 안정적으로 운영하고, 국가채무가 적정 수준에서 관리되도록 점검합니다.'
      },
      {
        title: '공공기관 경영평가·혁신',
        desc: '공공기관의 경영 실적을 평가하고 대국민 서비스 품질과 재무 건전성을 높입니다.'
      }
    ]
  },
  global: {
    title: '대외경제 및 국제금융 협력',
    subtitle: '급변하는 글로벌 경제 환경 속에서 외환시장을 안정시키고 국제 협력을 주도합니다.',
    badge: '외환안정 · 글로벌협력',
    points: [
      {
        title: '외환시장 및 대외건전성 관리',
        desc: '환율 변동성과 글로벌 자본 흐름을 모니터링하여 대외 신인도와 외환시장을 안정시킵니다.'
      },
      {
        title: '국제기구 및 다자협력',
        desc: 'G20, IMF, OECD, 세계은행 등 주요 국제기구와의 협력을 통해 글로벌 경제 의제에 참여합니다.'
      },
      {
        title: '대외경제협력기금(EDCF)',
        desc: '개발도상국의 경제 발전을 지원하고, 우리 기업의 해외 진출과 경제 협력을 뒷받침합니다.'
      }
    ]
  }
};

const BUDGET_DATA = [
  {
    id: 'welfare',
    name: '보건·복지·고용',
    share: 36,
    desc: '기초생활보장, 노인·아동·장애인 지원, 건강보험, 고용안전망 등 국민 삶의 기본을 지키는 분야입니다.',
    examples: ['기초연금 및 생계급여 지원', '청년·중장년 일자리 및 직업훈련', '출산·보육 및 의료 안전망 강화']
  },
  {
    id: 'education',
    name: '교육',
    share: 15,
    desc: '유아·초중등 교육과 대학 경쟁력 강화, 평생교육 지원에 쓰이는 미래 인재 양성 예산입니다.',
    examples: ['지방교육재정교부금 지원', '국가장학금 및 대학 혁신 지원', '디지털·AI 교육 환경 구축']
  },
  {
    id: 'defense',
    name: '국방',
    share: 9,
    desc: '국가 안보와 국민의 안전을 지키기 위한 방위력 개선 및 장병 복무 여건 개선에 사용됩니다.',
    examples: ['첨단 무기체계 및 방위력 개선', '장병 급여·주거 등 복무 여건 향상', '사이버·우주 안보 역량 강화']
  },
  {
    id: 'rnd',
    name: 'R&D · 산업·에너지',
    share: 9,
    desc: '대한민국의 미래 먹거리를 만드는 과학기술 연구개발과 중소·벤처기업, 에너지 전환을 지원합니다.',
    examples: ['반도체·AI·바이오 등 전략기술 R&D', '소상공인·중소기업 금융 및 판로 지원', '친환경·에너지 안보 인프라 구축']
  },
  {
    id: 'soc',
    name: '사회간접자본(SOC) · 지역',
    share: 8,
    desc: '철도·도로·공항 등 교통망 확충과 지역 균형발전을 위한 인프라 투자에 쓰입니다.',
    examples: ['광역교통망 및 철도·도로 건설', '노후 기반시설 안전 보강', '지역 맞춤형 균형발전 사업']
  }
];

const YEARLY_BUDGETS = {
  '2026': {
    total: '약 700조 원대 (안)',
    theme: '민생 회복 · AI·첨단산업 도약 · 저출생 대응',
    ministries: [
      { name: '기획재정부', amount: '약 25조 원', desc: '물가·민생안정 예비비, 소상공인 금융지원, 대외경제협력기금' },
      { name: '보건복지부', amount: '약 128조 원', desc: '생계급여 인상, 노인·장애인 돌봄 및 필수의료·출산 지원' },
      { name: '과학기술정보통신부', amount: '약 20조 원', desc: 'AI·반도체·양자 등 국가전략기술 선도형 R&D 투자' },
      { name: '국방부', amount: '약 63조 원', desc: '한국형 3축 체계 전력 보강 및 장병 복무 여건 개선' },
      { name: '산업통상자원부', amount: '약 12조 원', desc: '첨단산업 공급망 안정, 원전·신재생 에너지 인프라 확충' },
      { name: '국토교통부', amount: '약 61조 원', desc: 'GTX 등 광역교통망 확충 및 서민·청년 주거 안정 지원' }
    ]
  },
  '2025': {
    total: '673.3조 원 (정부안)',
    theme: '약자복지 강화 · 경제활력 · 선도형 R&D',
    ministries: [
      { name: '기획재정부', amount: '약 24조 원', desc: '소상공인 채무조정·경영부담 완화, 온누리상품권 확대' },
      { name: '보건복지부', amount: '약 125.5조 원', desc: '기준중위소득 역대 최대 인상, 기초연금·아동수당 지원' },
      { name: '교육부', amount: '약 104.9조 원', desc: '늘봄학교 전국 확대, 국가장학금 및 지역혁신중심 대학지원' },
      { name: '과학기술정보통신부', amount: '약 19.0조 원', desc: '29.7조 원 규모 R&D 투자 및 AI·바이오 핵심 인재 양성' },
      { name: '고용노동부', amount: '약 35.3조 원', desc: '청년 일경험·취업지원, 육아휴직 급여 및 모성보호 강화' },
      { name: '국방부', amount: '약 61.6조 원', desc: '첨단 전력 증강 및 초급간부·장병 처우 개선' }
    ]
  },
  '2024': {
    total: '656.6조 원',
    theme: '건전재정 기조 · 약자복지 · 미래준비',
    ministries: [
      { name: '기획재정부', amount: '약 23조 원', desc: '건전재정 관리, 수출·투자 활성화 및 물가안정 지원' },
      { name: '보건복지부', amount: '약 122.4조 원', desc: '기초생활보장 생계급여 인상, 취약계층 맞춤형 복지' },
      { name: '산업통상자원부', amount: '약 11.5조 원', desc: '원전·방산 수출 지원, 반도체 메가클러스터 기반 조성' },
      { name: '국방부', amount: '약 59.4조 원', desc: '병 봉급 인상(병장 기준 125만 원) 및 방위력 개선' },
      { name: '환경부', amount: '약 14.4조 원', desc: '치수·홍수 예방 인프라 보강 및 녹색산업 육성' },
      { name: '국토교통부', amount: '약 60.9조 원', desc: '신생아 특례대출 등 주거지원 및 교통망 확충' }
    ]
  },
  '2023': {
    total: '638.7조 원',
    theme: '건전재정 전환 · 민생·물가 안정',
    ministries: [
      { name: '기획재정부', desc: '물가안정·에너지 바우처 지원 및 재정건전성 제고' },
      { name: '보건복지부', desc: '부모급여 도입, 취약계층 긴급복지 및 의료안전망 강화' },
      { name: '국토교통부', desc: '청년·서민 공공분양 확대 및 전세사기 피해 지원' },
      { name: '고용노동부', desc: '맞춤형 고용서비스 및 산업재해 예방 지원' },
      { name: '국방부', desc: '한국형 3축 체계 구축 및 장병 의식주 개선' },
      { name: '농림축산식품부', desc: '농축수산물 할인 지원 및 식량안보 강화' }
    ]
  },
  '2022': {
    total: '607.7조 원',
    theme: '코로나19 일상회복 · 한국판 뉴딜 2.0',
    ministries: [
      { name: '중소벤처기업부', desc: '소상공인 손실보상 및 방역지원금·경영회복 지원' },
      { name: '보건복지부', desc: '코로나19 방역·백신 및 기초연금·돌봄 확대' },
      { name: '과학기술정보통신부', desc: '디지털 뉴딜, AI·데이터·메타버스 산업 육성' },
      { name: '환경부', desc: '2050 탄소중립 이행 및 그린 뉴딜 인프라 투자' }
    ]
  },
  '2021': {
    total: '558.0조 원',
    theme: '코로나19 극복 · 한국판 뉴딜 본격화',
    ministries: [
      { name: '고용노동부', desc: '국민취업지원제도 시행 및 고용유지지원금 확대' },
      { name: '보건복지부', desc: '감염병 대응체계 구축 및 기초생활보장 부양의무자 완화' },
      { name: '중소벤처기업부', desc: '소상공인 버팀목자금 및 비대면·온라인 판로 지원' },
      { name: '과학기술정보통신부', desc: '데이터 댐, 5G·AI 융합 등 디지털 뉴딜 추진' }
    ]
  },
  '2020': {
    total: '512.3조 원',
    theme: '혁신적 포용국가 · 경기보강 · 코로나 대응',
    ministries: [
      { name: '보건복지부', desc: '기초연금·장애인연금 인상 및 감염병 대응' },
      { name: '산업통상자원부', desc: '소재·부품·장비(소부장) 자립화 및 R&D 집중 투자' },
      { name: '고용노동부', desc: '청년·신중년 일자리 및 실업급여 보장성 강화' },
      { name: '국토교통부', desc: '생활SOC 확충 및 노후 기반시설 안전 투자' }
    ]
  },
  '2019': {
    total: '469.6조 원',
    theme: '일자리 창출 · 혁신성장 · 포용적 복지',
    ministries: [
      { name: '고용노동부', desc: '일자리 안정자금, 청년내일채움공제 및 구직급여 확대' },
      { name: '보건복지부', desc: '아동수당 보편 지급 및 치매국가책임제 확대' },
      { name: '과학기술정보통신부', desc: '데이터·AI·수소경제 등 3대 전략투자 확대' },
      { name: '국토교통부', desc: '지역밀착형 생활SOC 및 광역교통망 개선' }
    ]
  },
  '2018': {
    total: '428.8조 원',
    theme: '사람 중심 경제 · 일자리·소득주도 성장',
    ministries: [
      { name: '고용노동부', desc: '일자리 안정자금 신설 및 최저임금 인상 연착륙 지원' },
      { name: '보건복지부', desc: '아동수당 도입, 기초연금 인상 및 건강보험 보장성 강화' },
      { name: '교육부', desc: '누리과정 전액 국고 지원 및 고교 무상교육 기반 마련' },
      { name: '국방부', desc: '장병 봉급 대폭 인상 및 방위력 개선' }
    ]
  },
  '2017': {
    total: '400.5조 원',
    theme: '일자리 창출 · 경제활력 · 민생안정',
    ministries: [
      { name: '고용노동부', desc: '청년·여성·중장년 맞춤형 일자리 및 직업훈련 지원' },
      { name: '보건복지부', desc: '맞춤형 기초생활보장 및 저출산 대응 지원' },
      { name: '미래창조과학부', desc: '4차 산업혁명 대응 R&D 및 지능정보기술 육성' },
      { name: '국방부', desc: '북핵·미사일 대응 전력 보강 및 장병 복지 향상' }
    ]
  },
  '2016': {
    total: '386.4조 원',
    theme: '청년일자리 · 문화융성 · 경제혁신',
    ministries: [
      { name: '고용노동부', desc: '청년 일자리 대책(청년취업아카데미·인턴제 등) 확대' },
      { name: '문화체육관광부', desc: '문화창조융합벨트 구축 및 관광·콘텐츠 산업 육성' },
      { name: '보건복지부', desc: '4대 중증질환 건강보험 보장성 강화 및 보육 지원' },
      { name: '국토교통부', desc: '행복주택 공급 확대 및 뉴스테이 주거지원' }
    ]
  },
  '2015': {
    total: '375.4조 원',
    theme: '경제활성화 · 안전사회 · 민생안정',
    ministries: [
      { name: '국민안전처', desc: '재난안전 예방 및 현장 대응 장비·인력 보강' },
      { name: '보건복지부', desc: '기초연금 지급 확대 및 맞춤형 복지급여 개편' },
      { name: '산업통상자원부', desc: '창조경제혁신센터 연계 지역산업·수출 지원' },
      { name: '교육부', desc: '국가장학금 확대 및 자유학기제 지원' }
    ]
  },
  '2014': {
    total: '355.8조 원',
    theme: '창조경제 · 일자리 · 맞춤형 복지',
    ministries: [
      { name: '미래창조과학부', desc: '창조경제 기반 조성 및 ICT·과학기술 R&D 투자' },
      { name: '보건복지부', desc: '기초연금 도입 및 0~5세 무상보육 지원' },
      { name: '고용노동부', desc: '시간선택제 일자리 및 고용률 70% 로드맵 추진' },
      { name: '국방부', desc: '킬체인·KAMD 등 핵심 방위력 증강' }
    ]
  },
  '2013': {
    total: '342.0조 원',
    theme: '민생안정 · 일자리 · 경제체질 개선',
    ministries: [
      { name: '보건복지부', desc: '4대 중증질환 보장 및 무상보육·기초생활 지원' },
      { name: '교육부', desc: '반값등록금(국가장학금) 확대 및 공교육 강화' },
      { name: '중소기업청', desc: '소상공인·전통시장 활성화 및 중소기업 R&D 지원' },
      { name: '국방부', desc: '군 복무여건 개선 및 핵심 전력 보강' }
    ]
  },
  '2012': {
    total: '325.4조 원',
    theme: '일자리 · 서민생활 안정 · 재정건전성',
    ministries: [
      { name: '고용노동부', desc: '청년·고령자 일자리 및 사회적기업 육성' },
      { name: '교육과학기술부', desc: '국가장학금 신설 및 만 5세 누리과정 도입' },
      { name: '보건복지부', desc: '취약계층 의료·돌봄 및 저출산·고령화 대응' },
      { name: '국토해양부', desc: '보금자리주택 공급 및 광역교통망 확충' }
    ]
  },
  '2011': {
    total: '309.1조 원',
    theme: '서민희망 · 녹색성장 · 미래대비',
    ministries: [
      { name: '보건복지부', desc: '희망키움통장 등 탈빈곤 지원 및 보육료 지원 확대' },
      { name: '지식경제부', desc: '신재생에너지·그린카 등 녹색기술 R&D 투자' },
      { name: '고용노동부', desc: '내일배움카드 등 직업능력개발 및 취업성공패키지' },
      { name: '국방부', desc: '국방개혁 추진 및 천안함·연평도 후속 전력 보강' }
    ]
  },
  '2010': {
    total: '292.8조 원',
    theme: '일자리 창출 · 서민생활 안정 · 녹색성장',
    ministries: [
      { name: '국토해양부', desc: '4대강 살리기 사업 및 광역경제권 SOC 투자' },
      { name: '보건복지가족부', desc: '긴급복지 및 노인장기요양보험·보육 지원' },
      { name: '교육과학기술부', desc: '기초원천 R&D 확대 및 학자금 대출(ICL) 도입' },
      { name: '노동부', desc: '희망근로 및 청년인턴 등 일자리 창출 지원' }
    ]
  },
  '2009': {
    total: '284.5조 원',
    theme: '글로벌 금융위기 극복 · 경기활성화',
    ministries: [
      { name: '기획재정부', desc: '금융위기 대응 재정조기집행 및 중소기업 유동성 지원' },
      { name: '국토해양부', desc: '녹색뉴딜·SOC 조기 투자를 통한 내수 진작' },
      { name: '노동부', desc: '고용유지지원금 및 실업급여·희망근로 확대' },
      { name: '보건복지가족부', desc: '저소득층 한시생계지원 및 기초노령연금 확대' }
    ]
  },
  '2008': {
    total: '257.2조 원',
    theme: '기획재정부 출범 · 성장잠재력 확충 · 서민지원',
    ministries: [
      { name: '기획재정부', desc: '기획예산처·재정경제부 통합 출범 및 재정 효율화' },
      { name: '보건복지가족부', desc: '기초노령연금 시행 및 노인장기요양보험 도입' },
      { name: '교육과학기술부', desc: 'R&D 투자 확대 및 저소득층 교육복지 지원' },
      { name: '국토해양부', desc: '국가기간교통망 및 지역균형 인프라 투자' }
    ]
  }
};

function renderYearlyBudget(year) {
  const data = YEARLY_BUDGETS[year];
  const panel = document.getElementById('yearlyBudgetPanel');
  if (!data || !panel) return;

  panel.innerHTML = `
    <div class="yearly-summary">
      <span class="yearly-total">${year}년 총지출: ${data.total}</span>
      <span class="yearly-theme">핵심 기조: ${data.theme}</span>
    </div>
    <div class="ministry-budget-grid">
      ${data.ministries
        .map(
          (m) => `
          <div class="ministry-budget-item">
            <div class="ministry-budget-head">
              <strong>${m.name}</strong>
              <span class="ministry-amount">${m.amount || '주요 배정'}</span>
            </div>
            <p>${m.desc}</p>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderDuty(key) {
  const duty = DUTIES[key];
  const panel = document.getElementById('dutyPanel');
  if (!duty || !panel) return;

  panel.innerHTML = `
    <div class="duty-panel-header">
      <div>
        <h3>${duty.title}</h3>
        <p>${duty.subtitle}</p>
      </div>
      <span class="duty-badge">${duty.badge}</span>
    </div>
    <div class="duty-points">
      ${duty.points
        .map(
          (pt) => `
          <div class="duty-point">
            <h4>${pt.title}</h4>
            <p>${pt.desc}</p>
          </div>
        `
        )
        .join('')}
    </div>
  `;
}

function renderBudget(activeId) {
  const barsEl = document.getElementById('budgetBars');
  const detailEl = document.getElementById('budgetDetail');
  if (!barsEl || !detailEl) return;

  barsEl.innerHTML = BUDGET_DATA.map(
    (item) => `
      <button type="button" class="budget-item ${item.id === activeId ? 'active' : ''}" data-budget="${item.id}">
        <div class="budget-item-top">
          <span>${item.name}</span>
          <span>약 ${item.share}%</span>
        </div>
        <div class="budget-track">
          <div class="budget-fill" style="width: ${Math.min(item.share * 2.4, 100)}%"></div>
        </div>
      </button>
    `
  ).join('');

  const selected = BUDGET_DATA.find((b) => b.id === activeId) || BUDGET_DATA[0];
  detailEl.innerHTML = `
    <span class="budget-share">전체 지출 비중 약 ${selected.share}%</span>
    <h3>${selected.name}</h3>
    <p>${selected.desc}</p>
    <ul class="budget-examples">
      ${selected.examples.map((ex) => `<li>${ex}</li>`).join('')}
    </ul>
  `;

  barsEl.querySelectorAll('.budget-item').forEach((btn) => {
    btn.addEventListener('click', () => renderBudget(btn.dataset.budget));
  });
}

function handleSearch(query) {
  const q = query.trim().toLowerCase();
  const feedback = document.getElementById('searchFeedback');
  const cards = document.querySelectorAll('.policy-card');

  cards.forEach((card) => card.classList.remove('highlight'));

  if (!q) {
    feedback.textContent = '';
    return;
  }

  let matchedCount = 0;
  let firstMatch = null;

  cards.forEach((card) => {
    const text = (card.textContent + ' ' + (card.dataset.keywords || '')).toLowerCase();
    if (text.includes(q)) {
      card.classList.add('highlight');
      matchedCount += 1;
      if (!firstMatch) firstMatch = card;
    }
  });

  if (matchedCount > 0) {
    feedback.textContent = `'${query}' 관련 주요 정책 ${matchedCount}건을 찾았습니다.`;
    firstMatch.scrollIntoView({ behavior: 'smooth', block: 'center' });
  } else {
    feedback.textContent = `'${query}'에 대한 직접 일치 항목이 없습니다. 상단 주요 업무 탭에서 확인해 보세요.`;
  }
}

const MINISTRY_CONTACTS = {
  '기획재정부': { tel: '044-215-2114', email: 'moef@korea.kr' },
  '교육부': { tel: '02-6222-6060', email: 'moe@korea.kr' },
  '과학기술정보통신부': { tel: '044-202-4114', email: 'msit@korea.kr' },
  '외교부': { tel: '02-2100-2114', email: 'mofa@korea.kr' },
  '통일부': { tel: '02-2100-5700', email: 'unikorea@korea.kr' },
  '법무부': { tel: '02-2110-3000', email: 'moj@korea.kr' },
  '국방부': { tel: '02-748-1111', email: 'mnd@korea.kr' },
  '행정안전부': { tel: '044-205-1114', email: 'mois@korea.kr' },
  '문화체육관광부': { tel: '044-203-2000', email: 'mcst@korea.kr' },
  '농림축산식품부': { tel: '044-201-1114', email: 'mafra@korea.kr' },
  '산업통상자원부': { tel: '044-203-4000', email: 'motie@korea.kr' },
  '보건복지부': { tel: '044-202-2000', email: 'mohw@korea.kr' },
  '환경부': { tel: '044-201-6000', email: 'me@korea.kr' },
  '고용노동부': { tel: '044-202-7000', email: 'moel@korea.kr' },
  '여성가족부': { tel: '02-2100-6000', email: 'mogef@korea.kr' },
  '국토교통부': { tel: '044-201-3000', email: 'molit@korea.kr' },
  '해양수산부': { tel: '044-200-5000', email: 'mof@korea.kr' },
  '중소벤처기업부': { tel: '044-204-7000', email: 'mss@korea.kr' }
};

function updateMinistryContact(ministry) {
  const info = MINISTRY_CONTACTS[ministry] || MINISTRY_CONTACTS['기획재정부'];
  const telEl = document.getElementById('ministryTel');
  const emailEl = document.getElementById('ministryEmail');
  if (telEl) telEl.textContent = info.tel;
  if (emailEl) emailEl.textContent = info.email;
}

function showToastNotification(title, message) {
  const container = document.getElementById('toastContainer');
  if (container) {
    const toast = document.createElement('div');
    toast.className = 'toast';
    toast.innerHTML = `<strong>🔔 ${title}</strong><span>${message}</span>`;
    container.appendChild(toast);
    setTimeout(() => toast.remove(), 5000);
  }

  if ('Notification' in window) {
    if (Notification.permission === 'granted') {
      new Notification(title, { body: message });
    } else if (Notification.permission !== 'denied') {
      Notification.requestPermission().then((perm) => {
        if (perm === 'granted') {
          new Notification(title, { body: message });
        }
      });
    }
  }
}

function renderLiveMetrics() {
  const grid = document.getElementById('liveMetricsGrid');
  const timeEl = document.getElementById('liveSyncTime');
  if (!grid || !timeEl) return;

  const now = new Date();
  const timeStr = now.toLocaleTimeString('ko-KR', { hour12: false });
  timeEl.textContent = `마지막 업데이트 ${timeStr}`;

  const jitter = () => (Math.random() * 0.4).toFixed(1);
  const metrics = [
    { label: '2026년 재정 집행률', value: `${(84.2 + Number(jitter())).toFixed(1)}%`, note: '실시간 국고 집행 연동' },
    { label: '민생·물가안정 지원 집행', value: `${(91.5 + Number(jitter())).toFixed(1)}%`, note: '농축수산물·에너지 바우처' },
    { label: '국가전략기술 R&D 집행', value: `${(88.0 + Number(jitter())).toFixed(1)}%`, note: 'AI·반도체·바이오 분야' },
    { label: '국민참여예산 반영 사업', value: `${72 + Math.floor(Math.random() * 3)}건`, note: '부처별 검토·추진 중' }
  ];

  grid.innerHTML = metrics
    .map(
      (m) => `
      <div class="live-metric-card">
        <span>${m.label}</span>
        <strong>${m.value}</strong>
        <small>● ${m.note}</small>
      </div>
    `
    )
    .join('');
}

document.addEventListener('DOMContentLoaded', () => {
  // Initial renders
  renderDuty('economy');
  renderBudget('welfare');
  renderYearlyBudget('2026');
  renderLiveMetrics();
  setInterval(renderLiveMetrics, 15000);

  const refreshLiveBtn = document.getElementById('refreshLiveBtn');
  if (refreshLiveBtn) {
    refreshLiveBtn.addEventListener('click', renderLiveMetrics);
  }

  // Year select
  const yearSelect = document.getElementById('yearSelect');
  if (yearSelect) {
    yearSelect.addEventListener('change', (e) => {
      renderYearlyBudget(e.target.value);
    });
  }

  // Duty tabs
  document.querySelectorAll('.duty-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.duty-tab').forEach((t) => {
        t.classList.remove('active');
        t.setAttribute('aria-selected', 'false');
      });
      tab.classList.add('active');
      tab.setAttribute('aria-selected', 'true');
      renderDuty(tab.dataset.duty);
    });
  });

  // Search form & quick tags
  const searchForm = document.getElementById('policySearchForm');
  const searchInput = document.getElementById('policySearchInput');
  searchForm.addEventListener('submit', (e) => {
    e.preventDefault();
    handleSearch(searchInput.value);
  });

  document.querySelectorAll('.tag-btn').forEach((btn) => {
    btn.addEventListener('click', () => {
      searchInput.value = btn.dataset.query;
      handleSearch(btn.dataset.query);
    });
  });

  // Ministry contact auto-update
  const ministrySelect = document.getElementById('proposalMinistry');
  if (ministrySelect) {
    updateMinistryContact(ministrySelect.value);
    ministrySelect.addEventListener('change', (e) => {
      updateMinistryContact(e.target.value);
    });
  }

  // Proposal / Civil Petition form
  const proposalForm = document.getElementById('proposalForm');
  const proposalResult = document.getElementById('proposalResult');
  const petitionHistory = document.getElementById('petitionHistory');
  const petitionList = document.getElementById('petitionList');
  let activePetitionFilter = 'all';

  const applyPetitionFilter = () => {
    if (!petitionList) return;
    let doneCount = 0;
    petitionList.querySelectorAll('.petition-item').forEach((item) => {
      const state = item.dataset.state || 'pending';
      if (state === 'done') doneCount += 1;
      const show =
        activePetitionFilter === 'all' ||
        (activePetitionFilter === 'pending' && state === 'pending') ||
        (activePetitionFilter === 'done' && state === 'done');
      item.style.display = show ? '' : 'none';
    });
    const doneBadge = document.getElementById('doneCountBadge');
    if (doneBadge) {
      doneBadge.innerHTML = `처리완료 <strong>${doneCount}</strong>건`;
    }
  };

  document.querySelectorAll('.petition-filter-tab').forEach((tab) => {
    tab.addEventListener('click', () => {
      document.querySelectorAll('.petition-filter-tab').forEach((t) => t.classList.remove('active'));
      tab.classList.add('active');
      activePetitionFilter = tab.dataset.filter;
      applyPetitionFilter();
    });
  });

  proposalForm.addEventListener('submit', (e) => {
    e.preventDefault();
    const ministry = document.getElementById('proposalMinistry').value;
    const name = document.getElementById('proposalName').value.trim();
    const contact = document.getElementById('proposalContact').value.trim();
    const category = document.getElementById('proposalCategory').value;
    const title = document.getElementById('proposalTitle').value.trim();
    const receiptNo = 'GOV-2026-' + String(Math.floor(1000 + Math.random() * 9000));

    proposalResult.textContent = `[접수번호 ${receiptNo}] ${name}님의 [${ministry} · ${category}] "${title}" 민원·의견이 정상 접수되었습니다.`;
    showToastNotification(
      `${ministry} 민원·의견 접수 완료 (${receiptNo})`,
      `${name}님의 [${category}] "${title}" 접수가 완료되었습니다.`
    );

    if (petitionHistory && petitionList) {
      petitionHistory.hidden = false;
      const content = document.getElementById('proposalContent').value.trim();
      const li = document.createElement('li');
      li.className = 'petition-item';
      li.dataset.state = 'pending';
      li.innerHTML = `
        <div class="petition-info">
          <div class="petition-meta">
            <strong>${receiptNo}</strong> · [${ministry} / ${category}] <strong>${title}</strong>
            <span class="petition-status pending">(접수대기)</span>
          </div>
          <div class="petition-applicant">신청인: <strong>${name}</strong> (${contact})</div>
          <p class="petition-content">${content}</p>
        </div>
        <div class="petition-review">
          <div class="petition-assignee-row">
            <select class="petition-dept-select" aria-label="관련 부처 선택">
              ${Object.keys(MINISTRY_CONTACTS)
                .map((m) => `<option value="${m}" ${m === ministry ? 'selected' : ''}>${m}</option>`)
                .join('')}
            </select>
            <input type="text" class="petition-officer-input" placeholder="담당자 성명 (예: 김OO 주무관)" />
            <input type="text" class="petition-tel-input" value="${(MINISTRY_CONTACTS[ministry] || MINISTRY_CONTACTS['기획재정부']).tel}" placeholder="담당자 전화번호" />
          </div>
          <select class="petition-reply-select" aria-label="처리 사유 선택">
            <option value="">처리 사유 선택 (또는 아래 직접 입력)</option>
            <option value="관련 부서로 접수 이관하여 확인 후 알려드리겠습니다.">관련 부서로 접수 이관하여 확인 후 알려드리겠습니다.</option>
            <option value="검토 결과 타당하여 승인 처리되었습니다.">검토 결과 타당하여 승인 처리되었습니다.</option>
            <option value="검토 결과 현행 기준상 불승인 처리되었습니다.">검토 결과 현행 기준상 불승인 처리되었습니다.</option>
          </select>
          <input type="text" class="petition-reply-input" placeholder="처리 사유 또는 민원 답변 내용을 입력하세요 (국민신문고 답변)" />
          <div class="petition-actions">
            <button type="button" class="btn-approve">승인</button>
            <button type="button" class="btn-reject">불승인</button>
          </div>
        </div>
        <div class="petition-reply-saved" hidden></div>
      `;

      const statusEl = li.querySelector('.petition-status');
      const deptSelect = li.querySelector('.petition-dept-select');
      const officerInput = li.querySelector('.petition-officer-input');
      const telInput = li.querySelector('.petition-tel-input');
      const replySelect = li.querySelector('.petition-reply-select');
      const replyInput = li.querySelector('.petition-reply-input');
      const replySaved = li.querySelector('.petition-reply-saved');
      const approveBtn = li.querySelector('.btn-approve');
      const rejectBtn = li.querySelector('.btn-reject');

      deptSelect.addEventListener('change', () => {
        const info = MINISTRY_CONTACTS[deptSelect.value];
        if (info) telInput.value = info.tel;
      });

      replySelect.addEventListener('change', () => {
        if (replySelect.value) {
          replyInput.value = replySelect.value;
        }
      });

      const handleDecision = (isApproved) => {
        const dept = deptSelect.value;
        const officer = officerInput.value.trim() || '담당 주무관';
        const tel = telInput.value.trim() || (MINISTRY_CONTACTS[dept] ? MINISTRY_CONTACTS[dept].tel : '044-215-2114');
        const replyText = replyInput.value.trim() || (isApproved ? '검토 결과 타당하여 승인 처리되었습니다.' : '검토 결과 현행 기준상 불승인 처리되었습니다.');
        statusEl.textContent = isApproved ? '(승인완료)' : '(불승인)';
        statusEl.className = `petition-status ${isApproved ? 'approved' : 'rejected'}`;
        approveBtn.disabled = true;
        rejectBtn.disabled = true;
        deptSelect.disabled = true;
        officerInput.disabled = true;
        telInput.disabled = true;
        replySelect.disabled = true;
        replyInput.disabled = true;
        replySaved.hidden = false;
        replySaved.innerHTML = `<strong>처리 답변 (${dept} · ${officer} · ☎ ${tel}):</strong> ${replyText}`;
        li.dataset.state = 'done';
        applyPetitionFilter();
        showToastNotification(
          `민원 ${isApproved ? '승인' : '불승인'} (${receiptNo})`,
          `[${dept} / ${officer}] "${title}" — ${replyText}`
        );
      };

      approveBtn.addEventListener('click', () => handleDecision(true));
      rejectBtn.addEventListener('click', () => handleDecision(false));

      petitionList.prepend(li);
      applyPetitionFilter();
    }

    proposalForm.reset();
  });

  // FAQ accordion
  document.querySelectorAll('.faq-question').forEach((btn) => {
    btn.addEventListener('click', () => {
      const expanded = btn.getAttribute('aria-expanded') === 'true';
      const answer = btn.nextElementSibling;
      const icon = btn.querySelector('.faq-icon');
      btn.setAttribute('aria-expanded', String(!expanded));
      answer.hidden = expanded;
      icon.textContent = expanded ? '+' : '−';
    });
  });

  // Mobile menu
  const mobileBtn = document.getElementById('mobileMenuBtn');
  const mobileNav = document.getElementById('mobileNav');
  mobileBtn.addEventListener('click', () => {
    const isOpen = !mobileNav.hidden;
    mobileNav.hidden = isOpen;
    mobileBtn.setAttribute('aria-expanded', String(!isOpen));
  });
});
