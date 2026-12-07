/**
 * GSAP 모션 레이어 — 동기 있는 연출만 (DESIGN.md §5).
 * ① 히어로 등장 시퀀스  ② 연대기 선 드로잉(스크럽)  ③ 인용구 구절 순차 리빌  ④ 모달 지표 카운트업
 * 기본 등장 리빌(IntersectionObserver)은 main.js 유지 — GSAP은 위 4곳만 담당.
 */
(() => {
  if (typeof gsap === 'undefined') return;                               // CDN 실패 시 정적 폴백
  if (matchMedia('(prefers-reduced-motion: reduce)').matches) return;    // 모션 최소화 존중
  gsap.registerPlugin(ScrollTrigger);

  const EASE = 'power3.out';

  // ── ① 히어로 시퀀스 — 타이핑(헤드라인) → 서브 → 버튼 → 인물. PPT 등장처럼 순차.
  const h1 = document.getElementById('hero-h1');
  const fig = document.querySelector('.hero-figure');
  if (h1 && fig) {
    // 글자 단위로 감싼다 (em·br 구조 보존)
    const wrap = (node) => {
      if (node.nodeType === 3) {
        const frag = document.createDocumentFragment();
        for (const ch of node.textContent) {
          const s = document.createElement('span');
          s.className = 'ch'; s.textContent = ch;
          if (ch === ' ') s.style.whiteSpace = 'pre';
          frag.appendChild(s);
        }
        node.replaceWith(frag);
      } else if (node.nodeType === 1 && node.tagName !== 'BR') {
        [...node.childNodes].forEach(wrap);
      }
    };
    [...h1.childNodes].forEach(wrap);
    const chars = h1.querySelectorAll('.ch');

    const sub = document.querySelector('.hero-sub');
    const ctas = document.querySelectorAll('.hero-ctas .btn');
    const img = fig.querySelector('img');

    gsap.set(chars, { opacity: 0 });
    gsap.set([sub, ...ctas], { opacity: 0, y: 18 });
    gsap.set(img, { opacity: 0, y: 56 });

    // 웹폰트가 확정된 뒤 시작 — 스왑으로 인한 줄바꿈 변화가 애니메이션 중 일어나지 않게
    const start = () => {
      const tl = gsap.timeline({ defaults: { ease: EASE } });
      tl.to(chars, { opacity: 1, duration: 0.02, stagger: 0.045, ease: 'none' })   // 타이핑
        .to(sub, { opacity: 1, y: 0, duration: 0.6 }, '+=0.15')
        .to(ctas, { opacity: 1, y: 0, duration: 0.5, stagger: 0.12 }, '-=0.3')
        .to(img, { opacity: 1, y: 0, duration: 1.0 }, '-=0.5');
    };
    (document.fonts?.ready || Promise.resolve()).then(start);
  }

  // ── ② 연대기 선 — 스크롤에 따라 첫 마커에서 마지막 마커까지 그려진다
  const track = document.querySelector('.journey-track');
  if (track) {
    gsap.fromTo(track, { '--draw': 0 }, {
      '--draw': 1, ease: 'none',
      scrollTrigger: { trigger: track, start: 'top 92%', end: 'top 45%', scrub: 0.6 },   // 보이기 시작 → 화면 중간에서 완주
    });
  }

  // ── ③ 인용구 — 서사 순서대로 구절이 떠오른다 (등장 1회)
  const lines = gsap.utils.toArray('.jq-line');
  if (lines.length) {
    gsap.from(lines, {
      y: 22, opacity: 0, duration: 0.7, ease: EASE, stagger: 0.22,
      scrollTrigger: { trigger: '.journey-quote', start: 'top 82%', once: true },
    });
  }

  // ── ④ 모달 지표 — 열릴 때 순수 숫자만 카운트업 (텍스트 지표는 그대로)
  const countable = (s) => /^[\d,]+$/.test(s.trim());
  document.querySelectorAll('dialog.pm').forEach((dlg) => {
    let played = false;
    dlg.addEventListener('pm-open', () => {
      if (played) return; played = true;
      dlg.querySelectorAll('.stat b').forEach((el) => {
        const raw = el.textContent;
        if (!countable(raw)) return;
        const target = parseInt(raw.replace(/,/g, ''), 10);
        const obj = { n: 0 };
        gsap.to(obj, {
          n: target, duration: 0.9, ease: 'power2.out', delay: 0.15,
          onUpdate: () => { el.textContent = Math.round(obj.n).toLocaleString(); },
          onComplete: () => { el.textContent = raw; },
        });
      });
    });
  });
})();
