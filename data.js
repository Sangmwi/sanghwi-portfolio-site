/**
 * 사이드 프로젝트 레지스트리 — 여기 객체 하나 추가하면 index의 그리드에 자동 렌더된다.
 * 피처드 3개(유니로드·하이로그·커리어마이징)는 프로젝트마다 레이아웃이 달라 index.html에 수제 작성.
 *
 * link: 배포 URL 또는 GitHub. 없으면 카드가 링크 없이 렌더된다.
 */
const SIDE_PROJECTS = [
  {
    name: '루티너스',
    modal: 'm-routiners',
    year: '2025.12 ~',
    desc: '군 장병 대상 피트니스·웰니스 플랫폼. GPT tool-calling으로 루틴·식단을 생성하고, 웹앱을 WebView 브리지로 감싼 모바일 앱까지 만들었습니다.',
    stack: 'Next.js 16 · Expo · Supabase · OpenAI',
    link: '',
  },
  {
    name: 'HiFE',
    modal: 'm-hife',
    year: '2026.08 ~',
    desc: 'AI 프론트엔드 면접 코칭 앱. 루브릭 평가·오답노트·음성 면접·이력서 기반 질문까지 혼자 만들고 있습니다.',
    stack: 'Expo · Firebase · OpenAI Realtime',
    link: '',
  },
  {
    name: 'JUST AGENCY',
    modal: 'm-justagency',
    year: '2026.07',
    desc: '크리에이터 에이전시 웹사이트. 3개 언어(ko/en/zh) i18n을 포함해 설계부터 배포까지 진행했습니다.',
    stack: 'Next.js · Tailwind v4 · Vercel',
    link: 'https://just-agency.com',
  },
  {
    name: '멍로드',
    modal: 'm-mungroad',
    year: '2025.09 ~ 11',
    desc: '반려견 산책 모임 서비스 (코드잇 부트캠프 팀 프로젝트). 인증 방식 결정이 늦어지는 동안 팀이 멈추지 않도록 공용 customFetch 구조를 제안하고 전담 구현했습니다.',
    stack: 'React · 현업 백엔드·디자이너 협업',
    link: 'https://meong-road-demo.vercel.app',
  },
  {
    name: 'SK하이닉스 산학 프로젝트',
    modal: 'm-skhynix',
    year: '2025.01 ~ 09',
    desc: '구내식당 식수 예측·메뉴 추천 AI. 12개 모델 중 3개를 직접 튜닝했고, 파일럿에서 식수 오차율 5.2%→3.9% 감소를 확인했습니다.',
    stack: 'Python · ML · 관리자 페이지',
    link: '',
  },
];
