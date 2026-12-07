/* 테마 토글 + 스킬 렌더 + 사이드 프로젝트 렌더 + 모달 + 등장 리빌 */

// ── 테마 토글 (localStorage 'theme': light | dark) ──
const toggleBtn = document.getElementById('theme-toggle');
if (toggleBtn) {
  toggleBtn.addEventListener('click', () => {
    const sysDark = matchMedia('(prefers-color-scheme: dark)').matches;
    const cur = document.documentElement.dataset.theme || (sysDark ? 'dark' : 'light');
    const next = cur === 'dark' ? 'light' : 'dark';
    document.documentElement.dataset.theme = next;
    try { localStorage.setItem('theme', next); } catch (e) {}
  });
}

// ── 스킬 렌더 — 이력서 기재 스택만. 아이콘: Simple Icons CDN ──
// slug 없는 항목은 텍스트만. darkFix: 원색이 어두워 다크에서 흰색 벌이 필요한 로고.
const SKILLS = [
  { group: '언어', items: [
    { name: 'TypeScript', slug: 'typescript', hot: true },
    { name: 'JavaScript', slug: 'javascript', hot: true },
    { name: 'Python', slug: 'python' },
  ]},
  { group: '프레임워크 · UI', items: [
    { name: 'React', slug: 'react', hot: true },
    { name: 'Next.js', slug: 'nextdotjs', hot: true, darkFix: true },
    { name: 'Tailwind CSS', slug: 'tailwindcss' },
    { name: 'shadcn/ui', slug: 'shadcnui', darkFix: true },
  ]},
  { group: '상태 · 데이터', items: [
    { name: 'TanStack Query', slug: 'reactquery' },
    { name: 'Zustand', icon: 'https://api.iconify.design/devicon/zustand.svg' },
    { name: 'Zod', slug: 'zod' },
    { name: 'Firebase', slug: 'firebase' },
  ]},
  { group: '테스트', items: [
    { name: 'Jest', slug: 'jest' },
    { name: 'React Testing Library', slug: 'testinglibrary' },
    { name: 'Vitest', slug: 'vitest' },
    { name: 'Playwright', icon: 'https://svgl.app/library/playwright.svg' },
  ]},
  { group: 'AI', items: [
    { name: 'Anthropic API', slug: 'anthropic', darkFix: true },
    { name: 'OpenAI API', icon: 'https://svgl.app/library/openai.svg', iconDark: 'https://svgl.app/library/openai_dark.svg' },
    { name: 'CLOVA OCR', slug: 'naver' },   /* CLOVA 전용 로고 미배포 — 네이버 브랜드 로고 사용 */
  ]},
  { group: '협업', items: [
    { name: 'GitHub', slug: 'github', darkFix: true },
    { name: 'Figma', slug: 'figma' },
    { name: 'Notion', slug: 'notion', darkFix: true },
  ]},
];

const skillsRoot = document.getElementById('skills-root');
if (skillsRoot) {
  for (const g of SKILLS) {
    const row = document.createElement('div');
    row.className = 'skill-row reveal';
    const chips = g.items.map((it) => {
      let icon = '';
      const light = it.icon || (it.slug && `https://cdn.simpleicons.org/${it.slug}`);
      if (light) {
        const dark = it.iconDark || (it.darkFix ? `https://cdn.simpleicons.org/${it.slug}/f5f5f4` : light);
        icon = `<img class="light-only" src="${light}" alt="" loading="lazy" /><img class="dark-only" src="${dark}" alt="" loading="lazy" />`;
      }
      return `<span class="chip${it.hot ? ' hot' : ''}">${icon}${it.name}</span>`;
    }).join('');
    row.innerHTML = `<h3>${g.group}</h3><div class="chips">${chips}</div>`;
    skillsRoot.appendChild(row);
  }
}

// ── 사이드 프로젝트 그리드 (data.js) ──────────────
const grid = document.getElementById('side-grid');
if (grid && typeof SIDE_PROJECTS !== 'undefined') {
  for (const p of SIDE_PROJECTS) {
    const el = document.createElement(p.modal ? 'button' : p.link ? 'a' : 'div');
    if (!p.modal && p.link) { el.href = p.link; el.target = '_blank'; el.rel = 'noopener'; }
    if (p.modal) el.dataset.modal = p.modal;
    el.className = 'side-item reveal';
    el.innerHTML = `
      <span class="side-year">${p.year}</span>
      <h3>${p.name}</h3>
      <p class="side-desc">${p.desc}</p>
      <p class="side-stack mono">${p.stack}</p>`;
    grid.appendChild(el);
  }
}

// ── 프로젝트 상세 모달 (native <dialog>) ──────────
document.querySelectorAll('[data-modal]').forEach((btn) => {
  btn.addEventListener('click', () => {
    const dlg = document.getElementById(btn.dataset.modal);
    if (dlg) {
      dlg.showModal(); document.body.style.overflow = 'hidden';
      dlg.dispatchEvent(new Event('pm-open'));
      dlg.querySelectorAll('.gallery').forEach((g) => g._sync?.());   // 폭 확정 후 카운터 재계산
    }
  });
});
document.querySelectorAll('dialog.pm').forEach((dlg) => {
  dlg.querySelector('[data-close]')?.addEventListener('click', () => dlg.close());
  dlg.addEventListener('close', () => { document.body.style.overflow = ''; });
  // 백드롭 클릭으로 닫기 — dialog 자신이 이벤트 타깃일 때만
  dlg.addEventListener('click', (e) => { if (e.target === dlg) dlg.close(); });
});

// ── 캡처 캐러셀 — 좌우 버튼 + n/m 카운터 (아이템 1개면 네비 생략) ──
document.querySelectorAll('.gallery').forEach((gal) => {
  const items = gal.querySelectorAll('.g-item');
  if (items.length < 2) return;
  const nav = document.createElement('div');
  nav.className = 'gallery-nav';
  nav.innerHTML = `<span class="g-count"></span>
    <button type="button" data-dir="-1" aria-label="이전 화면">←</button>
    <button type="button" data-dir="1" aria-label="다음 화면">→</button>`;
  gal.after(nav);
  const count = nav.querySelector('.g-count');
  const [prev, next] = nav.querySelectorAll('button');
  // 페이지 단위 — 세로 컷 2열이라 아이템 수가 아니라 뷰포트 페이지 수로 센다
  const pages = () => (gal.clientWidth ? Math.max(1, Math.round(gal.scrollWidth / gal.clientWidth)) : 1);
  const idx = () => (gal.clientWidth ? Math.round(gal.scrollLeft / gal.clientWidth) : 0);   // 닫힌 모달(폭 0) 가드
  const sync = () => {
    const p = pages(), i = Math.min(idx(), p - 1);
    count.textContent = `${i + 1} / ${p}`;
    prev.disabled = i === 0;
    next.disabled = i >= p - 1;
  };
  nav.querySelectorAll('button').forEach((b) =>
    b.addEventListener('click', () =>
      gal.scrollBy({ left: Number(b.dataset.dir) * gal.clientWidth, behavior: 'smooth' })));
  gal.addEventListener('scroll', sync, { passive: true });
  gal._sync = sync;                                  // 모달 열릴 때 재계산용
  sync();
});

// ── 라이트박스 — 갤러리 컷 클릭 → 전체화면, 좌우 탐색 ──
const lb = document.getElementById('lightbox');
if (lb) {
  const lbImg = document.getElementById('lb-img');
  const lbCap = document.getElementById('lb-cap');
  const lbCount = document.getElementById('lb-count');
  const [lbPrev, lbNext] = lb.querySelectorAll('.lb-nav');
  let set = [];   // { src, caption }
  let cur = 0;
  const show = (i) => {
    cur = Math.max(0, Math.min(i, set.length - 1));
    lbImg.src = set[cur].src;
    lbCap.innerHTML = set[cur].caption;
    lbCount.textContent = `${cur + 1} / ${set.length}`;
    lbPrev.disabled = cur === 0;
    lbNext.disabled = cur === set.length - 1;
  };
  document.querySelectorAll('.gallery').forEach((gal) => {
    gal.addEventListener('click', (e) => {
      const img = e.target.closest('.g-item img');
      if (!img) return;
      const items = [...gal.querySelectorAll('.g-item')];
      set = items.map((it) => ({
        src: it.querySelector('img').src,
        caption: it.querySelector('figcaption')?.innerHTML || '',
      }));
      lb.showModal();
      show(items.indexOf(img.closest('.g-item')));
    });
  });
  lb.querySelectorAll('.lb-nav').forEach((b) =>
    b.addEventListener('click', () => show(cur + Number(b.dataset.lbDir))));
  lb.querySelector('[data-lb-close]').addEventListener('click', () => lb.close());
  lb.addEventListener('click', (e) => { if (e.target === lb) lb.close(); });
  lb.addEventListener('keydown', (e) => {
    if (e.key === 'ArrowLeft') show(cur - 1);
    if (e.key === 'ArrowRight') show(cur + 1);
  });
}

// ── 등장 리빌 — IntersectionObserver, 1회 ─────────
const reduce = matchMedia('(prefers-reduced-motion: reduce)').matches;
const targets = document.querySelectorAll('.reveal');
if (reduce || !('IntersectionObserver' in window)) {
  targets.forEach((t) => t.classList.add('in'));
} else {
  const io = new IntersectionObserver(
    (entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add('in'); io.unobserve(e.target); }
    }),
    { threshold: 0.15 }
  );
  targets.forEach((t) => io.observe(t));
}

// 갤러리 이미지 로드 완료 표시 — 스켈레톤 펄스 종료
document.querySelectorAll('.g-item img').forEach((img) => {
  const done = () => img.classList.add('is-loaded');
  if (img.complete && img.naturalWidth) done(); else { img.addEventListener('load', done, { once: true }); img.addEventListener('error', done, { once: true }); }
});
