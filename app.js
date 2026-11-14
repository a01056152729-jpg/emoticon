'use strict';

/* ════════════════════════════════════════════
   도전모티 · EmoRing
   작가 '도전하는 50' 심영란의 이모티콘 스튜디오
   ════════════════════════════════════════════ */

const $ = (s, r = document) => r.querySelector(s);
const esc = (s) => String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
const KRW = (n) => Number(n).toLocaleString('ko-KR');

const CREATOR_URL = 'https://ogqmarket.naver.com/creators/%EB%8F%84%EC%A0%84%ED%95%98%EB%8A%9450';
const MARKET_URL = (id) => 'https://ogqmarket.naver.com/artworks/sticker/detail?artworkId=' + id;
const BLOG_URL = 'https://blog.naver.com/yinglan222';
const MAIL = 'yinglan222@naver.com';

/* 실제 네이버 OGQ 승인작 8종 (2026-11-14 확인) */
const WORKS = [
  {
    id: '65fed4f601784', title: '수능 대박 나자! 연필의 응원', tag: '응원',
    price: 1500, kinds: '스티커 24종', thumb: 'assets/works/65fed4f601784_thumb.png',
    previews: ['assets/works/65fed4f601784_p1.png', 'assets/works/65fed4f601784_p2.png'],
    desc: '"한 문제만 더!"부터 "수고했어, 오늘도"까지. 귀여운 연필이의 수능 응원 스티커 24종이에요. 공부하다 꾸벅 졸 때, 시험 전날 마음을 다잡을 때, 수험생에게 따뜻한 응원을 전할 때 써 보세요.'
  },
  {
    id: '65ebedaa003af', title: '리뷰하는 병아리의 블로그 생활', tag: '일상',
    price: 1500, kinds: '스티커', thumb: 'assets/works/65ebedaa003af_thumb.png',
    previews: ['assets/works/65ebedaa003af_p1.png', 'assets/works/65ebedaa003af_p2.png'],
    desc: '귀여운 노란 병아리와 함께하는 즐거운 블로그 생활. 재돈내산 상품 리뷰부터 맛집 후기, 꿀팁 공유와 이웃 소통까지 블로그에서 자주 쓰는 문구를 담았어요.'
  },
  {
    id: '65fbec812bc35', title: '빼빼로 부엉이의 달콤한 선물', tag: '계절',
    price: 1500, kinds: '스티커 24종', thumb: 'assets/works/65fbec812bc35_thumb.png',
    previews: ['assets/works/65fbec812bc35_p1.png', 'assets/works/65fbec812bc35_p2.png'],
    desc: '"빼빼로 받아!" 동글동글한 부엉이가 리본으로 묶은 빼빼로를 건네요. "네 생각 났어", "고마워", "오늘도 수고했어"처럼 마음을 전하는 말 24가지를 담았어요.'
  },
  {
    id: '65e1a7b1e2146', title: '초록 댕댕이의 다정한 하루', tag: '일상',
    price: 1500, kinds: '스티커', thumb: 'assets/works/65e1a7b1e2146_thumb.png',
    previews: ['assets/works/65e1a7b1e2146_p1.png', 'assets/works/65e1a7b1e2146_p2.png'],
    desc: '인사부터 응원, 감사, 사랑까지. 초록옷 댕댕이의 귀여운 표정과 다정한 말로 일상의 마음을 전해 보세요.'
  },
  {
    id: '65e5aae79eaeb', title: '마음을 전하는 병아리의 감사와 축하', tag: '감사·축하',
    price: 1500, kinds: '스티커', thumb: 'assets/works/65e5aae79eaeb_thumb.png',
    previews: ['assets/works/65e5aae79eaeb_p1.png', 'assets/works/65e5aae79eaeb_p2.png'],
    desc: '고마운 순간에도, 함께 축하하고 싶은 날에도 노란 병아리가 감사와 축하, 따뜻한 응원을 전해요. 소중한 사람들과 다정한 마음을 나눠요.'
  },
  {
    id: '65e45da33c580', title: '쵸코토끼의 설레는 크리스마스', tag: '계절',
    price: 1500, kinds: '스티커', thumb: 'assets/works/65e45da33c580_thumb.png',
    previews: ['assets/works/65e45da33c580_p1.png', 'assets/works/65e45da33c580_p2.png'],
    desc: '귀염뽀짝 쵸코토끼가 크리스마스를 맞아 돌아왔어요. 설레는 선물 교환부터 눈싸움, 트리 꾸미기, 따뜻한 겨울 인사까지 담았어요.'
  },
  {
    id: '65c5ee29fe458', title: '웃다가 냥 쓰러짐', tag: '리액션',
    price: 1500, kinds: '스티커', thumb: 'assets/works/65c5ee29fe458_thumb.png',
    previews: ['assets/works/65c5ee29fe458_p1.png', 'assets/works/65c5ee29fe458_p2.png'],
    desc: '웃기고 황당하고 빵 터지는 순간마다 등장하는 엉뚱한 냥이. ㅋㅋ부터 폭소, 당황까지 일상 대화에 찰떡인 웃음 리액션 스티커예요.'
  },
  {
    id: '645fd9087b11e', title: '초코 토끼의 데일리 감정 스티커', tag: '일상',
    price: 2500, kinds: '움직이는 스티커', thumb: 'assets/works/645fd9087b11e_thumb.png',
    previews: [],
    desc: '초코 토끼의 다양한 감정을 담은 움직이는 스티커예요. 기쁨, 응원, 당황처럼 대화에서 자주 쓰는 마음을 귀엽게 표현했어요.'
  }
];

const TAGS = ['전체', '일상', '응원', '감사·축하', '계절', '리액션'];
const SOON = [
  { id: 'soon-1', title: '새 작품 09' },
  { id: 'soon-2', title: '새 작품 10' }
];

const KEY = 'dojeonmoti-v2';
let db;
try { db = JSON.parse(localStorage.getItem(KEY)); } catch (e) { db = null; }
db = db && typeof db === 'object' ? db : {};
db.members = Array.isArray(db.members) ? db.members : [];
db.posts = Array.isArray(db.posts) ? db.posts : [];
db.notices = Array.isArray(db.notices) ? db.notices : [];

let session = null;
try { session = JSON.parse(sessionStorage.getItem(KEY)); } catch (e) { session = null; }

let filter = '전체';
let adminTab = 'overview';

const save = () => {
  try { localStorage.setItem(KEY, JSON.stringify(db)); return true; }
  catch (e) { toast('이 브라우저에서 저장 공간을 쓸 수 없어요. 설정을 확인해 주세요.'); return false; }
};
const uid = () => (crypto.randomUUID ? crypto.randomUUID() : 'id-' + Date.now().toString(36) + Math.random().toString(36).slice(2));
const today = () => new Date().toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });

function toast(msg) {
  const t = $('#toast');
  t.textContent = msg;
  t.classList.add('show');
  clearTimeout(toast.timer);
  toast.timer = setTimeout(() => t.classList.remove('show'), 3200);
}
function openModal(html) {
  $('#modalbody').innerHTML = html;
  const d = $('#modal');
  if (d.showModal) d.showModal(); else d.setAttribute('open', '');
}
function closeModal() {
  const d = $('#modal');
  if (d.open && d.close) d.close(); else d.removeAttribute('open');
}

/* ── 조각들 ───────────────────────────── */
const head = (title, lead, crumb) => `
  <div class="wrap pagehead">
    ${crumb ? `<p class="breadcrumb">${esc(crumb)}</p>` : ''}
    <span class="eyebrow">Dojeonmoti Studio</span>
    <h1>${title}</h1>
    <p class="lead">${lead}</p>
  </div>`;

function workCard(w) {
  return `<button class="wcard" data-work="${esc(w.id)}" aria-label="${esc(w.title)} 자세히 보기">
    <div class="pic"><span class="badge live">판매 중</span><img src="${esc(w.thumb)}" alt="${esc(w.title)} 스티커 미리보기" loading="lazy" width="240" height="240"></div>
    <h3>${esc(w.title)}</h3>
    <p class="meta">${KRW(w.price)}원 · ${esc(w.kinds)}</p>
  </button>`;
}
function soonCard(s, i) {
  return `<div class="wcard soon">
    <div class="pic"><span class="badge soon" style="position:absolute;right:12px;top:12px">출시 예정</span><span class="glyph" aria-hidden="true">✦</span><span class="ph">심사 중</span></div>
    <h3>${esc(s.title)}</h3>
    <p class="meta">승인되면 이 자리에서 만나요</p>
  </div>`;
}
function worksGrid(list, withSoon) {
  const items = list.map(workCard).join('');
  const soon = withSoon ? SOON.map(soonCard).join('') : '';
  if (!items && !soon) return `<div class="empty"><div class="glyph">✦</div><h3>해당하는 작품이 아직 없어요.</h3><p>다른 분류를 눌러 보세요.</p></div>`;
  return `<div class="cardgrid">${items}${soon}</div>`;
}
function filtersBar() {
  return `<div class="filters" role="group" aria-label="작품 분류">${TAGS.map((t) =>
    `<button data-filter="${esc(t)}" class="${t === filter ? 'active' : ''}" aria-pressed="${t === filter}">${esc(t)}</button>`).join('')}</div>`;
}

/* ── 홈 ───────────────────────────────── */
function viewHome() {
  const byId = (id) => WORKS.find((w) => w.id === id);
  const a = byId('65e1a7b1e2146'), b = byId('65e5aae79eaeb'), c = byId('65e45da33c580');
  return `
  <section class="hero">
    <div class="wrap">
      <div class="hero-copy">
        <span class="eyebrow">Little steps, warm hearts</span>
        <h1>당신의 하루에,<br><em>작은 웃음</em> 하나.</h1>
        <p class="lead">말로 다 전하지 못한 마음을 귀여운 표정으로 담아냅니다.<br>
        이모티콘 작가 ‘도전하는 50’ 심영란의 다정한 작업실, 도전모티입니다.</p>
        <div class="hero-actions">
          <a class="btn arrow" href="#collection">작품 둘러보기</a>
          <a class="btn-line" href="#brand">브랜드 이모티콘 보기</a>
        </div>
        <p class="hero-note"><span class="heart" aria-hidden="true">♥</span> 네이버 OGQ 승인작 8종 · 판매 중</p>
      </div>
      <div class="hero-art">
        <span class="blob" aria-hidden="true"></span>
        <span class="ring" aria-hidden="true"></span>
        <span class="tag">도전하는 50</span>
        <span class="spark" aria-hidden="true">✧</span>
        <figure class="sticker-card s1"><img src="${esc(a.thumb)}" alt="초록 댕댕이의 다정한 하루 스티커" width="240" height="240"></figure>
        <figure class="sticker-card s2"><img src="${esc(b.thumb)}" alt="마음을 전하는 병아리의 감사와 축하 스티커" width="240" height="240"></figure>
        <figure class="sticker-card s3"><img src="${esc(c.thumb)}" alt="쵸코토끼의 설레는 크리스마스 스티커" width="240" height="240"></figure>
      </div>
    </div>
    <div class="wrap"><div class="scroll-cue" aria-hidden="true"><span>scroll to explore</span><i></i></div></div>
  </section>

  <div class="quick">
    <div class="wrap">
      <a href="#collection"><span class="ico" aria-hidden="true">✦</span><span>작품관<span class="sub">승인작 8종</span></span></a>
      <a href="#brand"><span class="ico" aria-hidden="true">✎</span><span>브랜드 이모티콘<span class="sub">맞춤 제작</span></span></a>
      <a href="#about"><span class="ico" aria-hidden="true">☀</span><span>작가 소개<span class="sub">도전하는 50</span></span></a>
      <a href="#studio"><span class="ico" aria-hidden="true">♡</span><span>스튜디오<span class="sub">작업 이야기</span></span></a>
    </div>
  </div>

  <section class="sec">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <span class="eyebrow">Selected works</span>
          <h2 style="margin-top:14px">이모티콘 진열장</h2>
          <p class="lead">네이버 OGQ에서 승인받은 8종을 한자리에 모았어요.<br>카드를 누르면 미리보기와 구매처로 이어집니다.</p>
        </div>
        <a class="tlink" href="#collection">작품관 전체 보기</a>
      </div>
      ${worksGrid(WORKS, true)}
    </div>
  </section>

  <section class="sec grey">
    <div class="wrap">
      <div class="sec-head">
        <div>
          <span class="eyebrow">Let's create together</span>
          <h2 style="margin-top:14px">귀여운 상상, 함께 그려요.</h2>
          <p class="lead">나만의 캐릭터를 만드는 즐거움부터, 브랜드의 마음을 전하는 일까지.</p>
        </div>
      </div>
      <div class="panelgrid">
        <article class="panel peach">
          <span class="num">01 / Brand emoticon</span>
          <h3>우리 브랜드에도<br>다정한 표정을.</h3>
          <p>가게·기업·기관의 캐릭터 이모티콘부터 블로그·SNS에서 쓸 스티커까지, 브랜드의 말투를 그림으로 옮깁니다.</p>
          <a class="tlink" href="#brand">브랜드 이모티콘 알아보기</a>
          <span class="glyph-line" aria-hidden="true">✧</span>
          <span class="glyph" aria-hidden="true"><svg width="96" height="66" viewBox="0 0 96 66" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><circle cx="29" cy="25" r="2.6" fill="currentColor" stroke="none"/><circle cx="67" cy="25" r="2.6" fill="currentColor" stroke="none"/><path d="M27 39c5 9 13 13 21 13s16-4 21-13"/></svg></span>
        </article>
        <article class="panel sage">
          <span class="num">02 / Character</span>
          <h3>캐릭터에<br>표정을 더하는 일.</h3>
          <p>이미 있는 캐릭터의 표정을 늘리거나, 새 캐릭터를 함께 만듭니다. 쓰는 자리와 말투부터 듣고 시작해요.</p>
          <a class="tlink" href="#contact">캐릭터 제작 문의하기</a>
          <span class="glyph-line" aria-hidden="true">✎</span>
          <span class="glyph" aria-hidden="true"><svg width="74" height="74" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linejoin="round"><path d="M14 66l4-16 38-38 12 12-38 38-16 4z"/><path d="M52 16l12 12"/></svg></span>
        </article>
        <article class="panel plain">
          <span class="num">03 / Collaboration</span>
          <h3>좋은 일엔<br>함께하고 싶습니다.</h3>
          <p>굿즈·콘텐츠 협업, 작품 사용, 인터뷰 제안 모두 환영합니다. 작은 제안도 편하게 보내 주세요.</p>
          <a class="tlink" href="#contact">협업 문의하기</a>
          <span class="glyph-line" aria-hidden="true">♡</span>
          <span class="glyph" aria-hidden="true"><svg width="72" height="72" viewBox="0 0 80 80" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round"><path d="M40 64S12 47 12 29c0-8 6-13 13-13 6 0 11 4 15 10 4-6 9-10 15-10 7 0 13 5 13 13 0 18-28 35-28 35z"/></svg></span>
        </article>
      </div>
    </div>
  </section>

  <section class="sec">
    <div class="wrap">
      <span class="eyebrow">How it is made</span>
      <h2 style="margin-top:14px">한 장의 표정이 되기까지</h2>
      <p class="lead" style="margin-top:12px">잘 그려서가 아니라, 포기하지 않고 다시 다듬어서 완성되는 그림입니다.</p>
      <div class="steps">
        <div class="step"><span class="no">Step 01</span><h4>마음 찾기</h4><p>오늘 가장 많이 쓰는 말, 가장 자주 짓는 표정을 먼저 적어 둡니다.</p></div>
        <div class="step"><span class="no">Step 02</span><h4>AI와 그리기</h4><p>전하고 싶은 마음을 말로 풀어 설명하고, 마음에 드는 표정이 나올 때까지 다시 부탁합니다.</p></div>
        <div class="step"><span class="no">Step 03</span><h4>다듬기</h4><p>작은 화면에서도 잘 보이도록 선과 색을 정리하고, 어색한 곳은 손봅니다.</p></div>
        <div class="step"><span class="no">Step 04</span><h4>세상에 내놓기</h4><p>OGQ 심사를 거쳐 승인되면, 누군가의 대화 속으로 들어갑니다.</p></div>
      </div>
    </div>
  </section>

  <section class="sec grey">
    <div class="wrap author">
      <div class="portrait"><img src="assets/works/645fd9087b11e_thumb.png" alt="꽃을 든 초코 토끼 캐릭터" width="240" height="240"></div>
      <div>
        <span class="eyebrow">The person behind</span>
        <h2>안녕하세요,<br>마음을 담는 심영란입니다.</h2>
        <p>현장에서 손으로 일해 온 50대입니다. 컴퓨터도 낯설고, 그림을 손으로 그려 본 적도 거의 없었어요.</p>
        <p>대신 AI에게 마음을 설명하는 법을 익혔습니다. 손으로 직접 그린 것은 아니지만, 포기하지 않고 여덟 개의 작품을 세상에 내놓았습니다.</p>
        <a class="tlink" href="#about">작가 이야기 더 보기</a>
      </div>
    </div>
  </section>

  <section class="sec-tight">
    <div class="wrap band">
      <a class="band-card" href="#lounge">
        <div><h3>팬 소통방</h3><p>응원 한마디, 새 작품 아이디어를 나눠요.</p></div>
        <span class="tlink" style="border:0">들어가기</span>
      </a>
      <a class="band-card" href="#notices">
        <div><h3>공지·이벤트</h3><p>새 작품 소식과 소소한 이벤트를 전해요.</p></div>
        <span class="tlink" style="border:0">보기</span>
      </a>
    </div>
  </section>

  <section class="contact">
    <div class="wrap">
      <div>
        <span class="eyebrow">A hello is a lovely start</span>
        <h2>우리, 재미있는 일을<br>함께 만들어볼까요?</h2>
        <p>브랜드 이모티콘 제작, 캐릭터 표정 작업, 그 밖의 협업 제안 모두 환영합니다. 편하게 인사 남겨 주세요.</p>
        <a class="btn arrow" href="mailto:${MAIL}?subject=%EB%8F%84%EC%A0%84%EB%AA%A8%ED%8B%B0%20%ED%98%91%EC%97%85%20%EB%AC%B8%EC%9D%98">도전모티에게 이야기 보내기</a>
      </div>
      <div class="mailcard">
        <p class="to">To. 도전모티 ♡</p>
        <a href="mailto:${MAIL}">${MAIL}</a>
        <a href="tel:01056152729">010-5615-2729</a>
        <p class="where">대구에서 만들고 있습니다 · 평일 저녁 8시 이후 회신</p>
        <span class="stamp" aria-hidden="true">♡</span>
      </div>
    </div>
  </section>`;
}

/* ── 작품관 ───────────────────────────── */
function viewCollection() {
  const list = filter === '전체' ? WORKS : WORKS.filter((w) => w.tag === filter);
  return head('작품관', '메신저 속 작은 표정들이 일상의 즐거움이 됩니다.<br>마음에 드는 작품을 눌러 미리보기와 구매처를 확인해 보세요.', '홈 · 작품관') + `
  <div class="wrap sec-tight" style="padding-top:26px">
    ${filtersBar()}
    ${worksGrid(list, filter === '전체')}
    <p class="note plain" style="margin-top:32px">모든 작품은 네이버 OGQ 마켓에서 승인받아 판매 중입니다. 구매와 선물은 OGQ 마켓에서 이루어지며, 카드의 <strong>‘OGQ에서 보기’</strong>를 누르면 새 창으로 열립니다. 미리보기 이미지는 OGQ 마켓에 공개된 작품 이미지입니다.</p>
  </div>`;
}

/* ── 브랜드 이모티콘 ─────────────────── */
function viewBrand() {
  return head('브랜드 이모티콘', '브랜드의 말투와 표정을 그림으로 옮깁니다.<br>작은 가게부터 기관까지, 함께 이야기하며 캐릭터를 만듭니다.', '홈 · 브랜드 이모티콘') + `
  <div class="wrap sec-tight">
    <div class="prose">
      <p>도전모티는 ‘사람처럼 말하는 캐릭터’를 그립니다. 정해진 틀에 브랜드를 끼워 넣기보다, 자주 쓰는 인사와 말투를 먼저 듣고 그 말에 어울리는 표정을 찾아갑니다.</p>
    </div>
    <div class="tilegrid">
      <article class="tile"><div class="ico" aria-hidden="true">◡̈</div><h4>브랜드 캐릭터 이모티콘</h4><p>가게·기업·기관의 캐릭터로 인사·감사·안내에 쓰는 이모티콘 세트를 그립니다.</p></article>
      <article class="tile"><div class="ico" aria-hidden="true">✎</div><h4>블로그·SNS 스티커</h4><p>매일 쓰는 블로그와 인스타그램에 어울리는 손글씨·리액션 스티커를 만듭니다.</p></article>
      <article class="tile"><div class="ico" aria-hidden="true">✧</div><h4>굿즈용 일러스트</h4><p>키링·머그컵·스티커팩에 쓸 캐릭터 이미지를 인쇄 규격에 맞춰 준비합니다.</p></article>
    </div>

    <div class="sec-tight">
      <h2 style="margin-bottom:18px">이렇게 진행해요</h2>
      <div class="timeline">
        <div class="tl-row"><div class="t">01</div><div><h4>이야기 나누기</h4><p>브랜드 소개, 자주 쓰는 말투, 좋아하는 색을 듣습니다. 참고 이미지가 있으면 함께 봐요.</p></div></div>
        <div class="tl-row"><div class="t">02</div><div><h4>캐릭터 시안</h4><p>표정 2~3가지를 먼저 그려 방향을 맞춥니다. 마음에 드는 방향을 고르시면 됩니다.</p></div></div>
        <div class="tl-row"><div class="t">03</div><div><h4>전체 세트 제작</h4><p>정한 캐릭터로 필요한 표정과 문구를 채웁니다. 수정은 두 번까지 함께 다듬어요.</p></div></div>
        <div class="tl-row"><div class="t">04</div><div><h4>납품과 등록</h4><p>사용하실 크기와 형식으로 전달드립니다. OGQ 등록이 필요하면 절차도 안내해 드려요.</p></div></div>
      </div>
      <p class="note" style="margin-top:28px">제작 기간과 비용은 캐릭터 수와 표정 개수에 따라 달라서, 상담 후 정확히 안내드립니다. 아래 연락처로 편하게 문의해 주세요.<br><a class="tlink" href="mailto:${MAIL}?subject=%EB%B8%8C%EB%9E%9C%EB%93%9C%20%EC%9D%B4%EB%AA%A8%ED%8B%B0%EC%BD%98%20%EB%AC%B8%EC%9D%98" style="margin-top:14px">이메일로 문의하기</a></p>
    </div>
  </div>`;
}

/* ── 스튜디오 ─────────────────────────── */
function viewStudio() {
  return head('스튜디오', '아이디어가 한 장의 표정이 되기까지의 기록.<br>그림을 만드는 사람의 마음과 시간을 담았습니다.', '홈 · 스튜디오') + `
  <div class="wrap sec-tight">
    <div class="prose">
      <p>도전모티의 작업실은 크지 않습니다. 낮에는 현장에서 일하고, 저녁에 컴퓨터 앞에 앉습니다. 그림을 손으로 그리는 대신, 오늘 마음에 남은 말을 하나 골라 AI에게 설명하는 일부터 시작합니다.</p>
      <p>잘 그리는 사람이 아니라, 포기하지 않고 계속 설명하는 사람이 되려 합니다. 그렇게 만든 그림이 지금은 여덟 개의 이모티콘이 되었습니다.</p>
    </div>
    <div class="steps" style="margin-top:46px">
      <div class="step"><span class="no">Step 01</span><h4>마음 찾기</h4><p>오늘 가장 많이 쓴 말을 적어 둡니다. “고마워”, “수고했어” 같은 말이 대부분이에요.</p></div>
      <div class="step"><span class="no">Step 02</span><h4>AI와 그리기</h4><p>원하는 표정을 말로 설명하고, 마음에 들 때까지 다시 그려 달라고 부탁합니다. 열 번 스무 번 고치는 일이 흔합니다.</p></div>
      <div class="step"><span class="no">Step 03</span><h4>다듬기</h4><p>작은 화면에서도 보이도록 선을 정리하고, 색을 두세 가지로 줄입니다.</p></div>      <div class="step"><span class="no">Step 04</span><h4>세상에 내놓기</h4><p>심사를 거쳐 승인되면 누군가의 대화 속으로 들어갑니다. 그게 가장 신나는 순간이에요.</p></div>
    </div>

    <div class="sec-tight">
      <h2>요즘의 기록</h2>
      <p class="lead" style="margin-top:12px">작업 과정과 새 소식은 네이버 블로그 ‘50 인생리셋’에 차곡차곡 쌓고 있습니다.</p>
      <div class="split2" style="margin-top:28px">
        <a class="band-card" href="${BLOG_URL}" target="_blank" rel="noopener noreferrer">
          <div><h3>블로그 ‘50 인생리셋’</h3><p>건강 이야기와 함께, 그림을 배우며 겪은 일을 적어요.</p></div>
          <span class="tlink" style="border:0">보러 가기</span>
        </a>
        <a class="band-card" href="${CREATOR_URL}" target="_blank" rel="noopener noreferrer">
          <div><h3>OGQ 크리에이터 ‘도전하는50’</h3><p>승인작 8종과 새로 심사 중인 작품을 볼 수 있어요.</p></div>
          <span class="tlink" style="border:0">보러 가기</span>
        </a>
      </div>
    </div>
  </div>`;
}

/* ── 작가 소개 ────────────────────────── */
function viewAbout() {
  return head('작가 소개', '도전하는 50, 심영란.<br>컴퓨터도 낯설던 50대 현장직이 AI의 손을 빌려 여덟 개의 작품을 세상에 내놓았습니다.', '홈 · 작가 소개') + `
  <div class="wrap sec-tight">
    <div class="author">
      <div class="portrait"><img src="assets/works/65c5ee29fe458_thumb.png" alt="웃고 있는 고양이 캐릭터" width="240" height="240"></div>
      <div>
        <h2 style="margin-top:0">손으로 그린 그림은 아니지만,<br>포기하지 않고 만든 여덟 개.</h2>
        <blockquote class="about-quote">손으로 직접 그린 것은 아니지만, 컴퓨터도 잘 모르고 낯설었던 50대 현장직이 AI의 도움을 받아 포기하지 않고 여덟 개의 작품을 세상에 내놓았습니다.</blockquote>
        <p>현장에서 손으로 일하며 살아온 시간이 길었습니다. 컴퓨터는 늘 어려웠고 영어는 더 어려웠어요. 그런 제가 AI를 배우고 이모티콘을 만들게 된 건 2025년의 일입니다.</p>
        <p>그림을 그리는 대신, AI에게 마음을 설명하는 법을 익혔습니다. “이런 말을 전하고 싶다”는 마음을 여러 문장으로 풀어 쓰고, 마음에 드는 표정이 나올 때까지 다시 만들고 다듬었습니다. 잘 그려서가 아니라 멈추지 않아서 여덟 개가 된 것입니다.</p>
        <p>지금은 같은 어려움을 겪는 분들께 이 경험을 나누고 싶습니다. “나도 할 수 있다”는 말은 해 본 사람이 해야 힘이 있으니까요.</p>
      </div>
    </div>

    <div class="sec-tight">
      <h2>작은 이력</h2>
      <dl class="kv" style="margin-top:18px;max-width:640px">
        <dt>활동명</dt><dd>도전하는 50 (심영란)</dd>
        <dt>활동</dt><dd>네이버 OGQ 이모티콘 작가 · 승인작 8종 판매 중</dd>
        <dt>자격</dt><dd>이모티콘 1급, AI 강사 자격</dd>
        <dt>작업 방식</dt><dd>AI 이미지 도구로 그리고, 문장과 표정을 직접 다듬습니다</dd>
        <dt>채널</dt><dd><a href="${BLOG_URL}" target="_blank" rel="noopener noreferrer" style="color:var(--olive)">블로그 ‘50 인생리셋’</a> · <a href="${CREATOR_URL}" target="_blank" rel="noopener noreferrer" style="color:var(--olive)">OGQ 마켓 ‘도전하는50’</a></dd>
      </dl>
      <p class="note plain" style="margin-top:26px">판매량이나 수상 기록처럼 확인되지 않은 내용은 적지 않았습니다. 작품과 활동은 OGQ 마켓에서 직접 확인하실 수 있어요.</p>
      <div style="margin-top:28px"><a class="btn arrow" href="mailto:${MAIL}?subject=%EC%9E%91%EA%B0%80%20%EB%AC%B8%EC%9D%98">작가에게 이야기 보내기</a></div>
    </div>
  </div>`;
}

/* ── 굿즈 ─────────────────────────────── */
function viewShop(kind) {
  const title = kind === 'characters' ? '캐릭터별 굿즈' : '굿즈';
  return head(title, '좋아하는 캐릭터를 일상에서도 만나고 싶은 마음, 잘 알고 있어요.<br>지금은 굿즈를 준비하고 있습니다.', '홈 · 굿즈') + `
  <div class="wrap sec-tight">
    <div class="empty">
      <div class="glyph" aria-hidden="true">☕</div>
      <h3>굿즈를 준비하고 있어요.</h3>
      <p>머그컵, 키링, 스티커팩처럼 손에 쥘 수 있는 캐릭터를 만들 계획입니다.<br>가격과 배송 정보가 확정되면 이곳에서 바로 만나보실 수 있어요.</p>
      <div style="margin-top:24px;display:flex;gap:12px;justify-content:center;flex-wrap:wrap">
        <a class="btn-line" href="#collection">이모티콘 먼저 보기</a>
        <a class="btn-line" href="mailto:${MAIL}?subject=%EA%B5%BF%EC%A6%88%20%EB%AC%B8%EC%9D%98">굿즈 문의하기</a>
      </div>
    </div>
    <div class="sec-tight">
      <h2>이런 굿즈를 준비하고 있어요</h2>
      <div class="tilegrid">
        <article class="tile"><div class="ico" aria-hidden="true">☕</div><h4>머그컵</h4><p>아침마다 마주하는 캐릭터. 준비 중입니다.</p></article>
        <article class="tile"><div class="ico" aria-hidden="true">✧</div><h4>아크릴 키링</h4><p>가방에 달고 다니는 작은 친구. 준비 중입니다.</p></article>
        <article class="tile"><div class="ico" aria-hidden="true">✎</div><h4>스티커팩</h4><p>다이어리와 노트에 붙이는 손글씨 스티커. 준비 중입니다.</p></article>
      </div>
      <p class="note plain" style="margin-top:26px">아직 판매 중인 굿즈는 없습니다. 실제 상품이 준비되면 사진·가격·배송 안내와 함께 이 페이지에서 안내드립니다.</p>
    </div>
  </div>`;
}

/* ── 소통방 / 공지 ────────────────────── */
function viewLounge() {
  const posts = db.posts.filter((p) => !p.hidden);
  const list = posts.length
    ? posts.map((p) => `<article class="post">
        <span class="badge">${esc(p.category)}</span>
        <h3>${esc(p.title)}</h3>
        <p class="who">${esc(p.author)} · ${esc(p.date)}</p>
        <p>${esc(p.body)}</p>
        <div class="acts">
          <button data-like="${esc(p.id)}">♡ 응원 ${p.likes || 0}</button>
          ${session && session.id === p.uid ? `<button data-delete="${esc(p.id)}">삭제</button>` : ''}
        </div>
      </article>`).join('')
    : `<div class="empty"><div class="glyph" aria-hidden="true">♡</div><h3>첫 번째 마음을 기다리고 있어요.</h3><p>아직 남겨진 글이 없어요. 응원 한마디 남겨 주세요.</p></div>`;

  return head('팬 소통방', '작은 응원 한마디가 다음 작품의 힘이 됩니다.<br>하고 싶은 말, 좋았던 작품, 아이디어 모두 환영해요.', '홈 · 소통방') + `
  <div class="wrap sec-tight" style="padding-top:20px">
    <p class="note">이 게시판은 체험용으로 이 브라우저에만 저장됩니다. 전화번호·주소 같은 개인정보는 적지 말아 주세요.</p>
    <div class="board-head">
      <p class="muted small">${posts.length}개의 마음</p>
      ${session ? '<button class="btn sm" data-action="post">마음 남기기 +</button>' : '<a class="btn sm" href="#login">로그인하고 글 쓰기</a>'}
    </div>
    ${list}
  </div>`;
}

function viewNotices() {
  const list = db.notices.length
    ? db.notices.map((n) => `<article class="post"><span class="badge">공지</span><h3>${esc(n.title)}</h3><p class="who">${esc(n.date)}</p><p>${esc(n.body)}</p></article>`).join('')
    : `<div class="empty"><div class="glyph" aria-hidden="true">✦</div><h3>아직 등록된 소식이 없어요.</h3><p>새 작품 소식이 생기면 가장 먼저 이곳에 올립니다.</p></div>`;
  return head('공지·이벤트', '새 작품 소식과 소소한 이벤트를 전해 드립니다.', '홈 · 공지·이벤트') + `
  <div class="wrap sec-tight" style="padding-top:20px">${list}</div>`;
}

/* ── 문의 ─────────────────────────────── */
function viewContact() {
  return head('연락하기', '브랜드 이모티콘, 캐릭터 제작, 협업 제안 무엇이든 좋아요.<br>편하게 인사 남겨 주시면 확인 후 회신드립니다.', '홈 · 연락하기') + `
  <div class="wrap sec-tight">
    <div class="split2" style="align-items:start">
      <div class="prose">
        <h3 style="margin-top:0">이렇게 보내주세요</h3>
        <p>① 어떤 일로 연락하셨는지 (브랜드 이모티콘 · 캐릭터 · 굿즈 · 협업 · 기타)<br>
        ② 원하시는 일정과 장소<br>
        ③ 참고 이미지나 자료가 있다면 함께</p>
        <dl class="kv" style="margin-top:22px">
          <dt>이메일</dt><dd><a href="mailto:${MAIL}" style="color:var(--olive)">${MAIL}</a></dd>
          <dt>전화</dt><dd><a href="tel:01056152729" style="color:var(--olive)">010-5615-2729</a></dd>
          <dt>회신</dt><dd>평일 저녁 8시 이후 · 주말은 오전 중</dd>
          <dt>지역</dt><dd>대구 (그 외 지역은 일정에 따라 상의)</dd>
        </dl>
      </div>
      <div class="panel peach" style="min-height:auto">
        <span class="num">Say hello</span>
        <h3>메일 한 통이면<br>충분해요.</h3>
        <p>전화가 어려우시면 메일로 편하게 보내 주세요. 하루 안에 꼭 답장드립니다.</p>
        <a class="tlink" href="mailto:${MAIL}?subject=%EB%8F%84%EC%A0%84%EB%AA%A8%ED%8B%B0%20%EB%AC%B8%EC%9D%98">${MAIL}</a>
      </div>
    </div>
    <p class="note plain" style="margin-top:34px">이 페이지에는 문의 접수 서버가 연결되어 있지 않습니다. 위 이메일·전화로 직접 연락해 주세요.</p>
  </div>`;
}

/* ── 로그인 / 회원가입 ────────────────── */
function viewAuth(signup) {
  return head(
    signup ? '반가워요, 함께해요.' : '다시 만나서 반가워요.',
    signup ? '도전모티 팬으로 마음을 나눠 주세요.' : '내 계정으로 소통방에 들어옵니다.',
    '홈 · ' + (signup ? '회원가입' : '로그인')
  ) + `
  <div class="wrap sec-tight">
    <div class="narrow">
      <p class="note">이 계정은 체험용으로 이 브라우저에만 저장됩니다. 실제로 쓰시는 비밀번호 대신 시험용 비밀번호를 넣어 주세요.</p>
      <form id="authform" class="form" data-signup="${signup}" style="margin-top:24px">
        ${signup ? '<label>닉네임<input name="name" required maxlength="20" autocomplete="nickname" placeholder="소통방에 보일 이름"></label>' : ''}
        <label>이메일<input name="email" type="email" required autocomplete="username" maxlength="100" placeholder="test@example.com"></label>
        <label>비밀번호<input name="password" type="password" minlength="8" maxlength="128" required autocomplete="${signup ? 'new-password' : 'current-password'}" placeholder="8자 이상"></label>
        ${signup ? '<label>비밀번호 확인<input name="confirm" type="password" minlength="8" required autocomplete="new-password"></label><label class="row-check"><input type="checkbox" name="agree" required> 체험용 데이터가 이 브라우저에 저장되는 것에 동의합니다.</label>' : ''}
        <p class="error" id="autherror" role="alert"></p>
        <button class="btn" type="submit">${signup ? '회원가입' : '로그인'}</button>
      </form>
      <p class="under">${signup ? '이미 계정이 있으신가요? <a href="#login">로그인</a>' : '처음 오셨나요? <a href="#signup">회원가입</a>'}</p>
    </div>
  </div>`;
}

/* ── 관리자 ───────────────────────────── */
function viewAdmin() {
  return head('관리자 체험', '이 화면은 체험용이며 실제 서버 권한·결제·모니터링과 연결되어 있지 않습니다.', '홈 · 관리자') + `
  <div class="wrap sec-tight" style="padding-top:18px">
    <div class="admin">
      <aside class="sidebar">
        <h3 style="font-size:16px;margin:6px 0 12px">도전모티 관리실</h3>
        ${[['overview', '대시보드'], ['members', '회원 관리'], ['posts', '커뮤니티'], ['notices', '공지 관리'], ['works', '작품 목록'], ['settings', '서비스 설정']]
      .map(([id, t]) => `<button data-tab="${id}" class="${adminTab === id ? 'active' : ''}">${t}</button>`).join('')}
        <a href="#home">← 홈페이지로</a>
      </aside>
      <section>${adminBody()}</section>
    </div>
  </div>`;
}

function adminBody() {
  if (adminTab === 'overview') {
    const publicPosts = db.posts.filter((p) => !p.hidden).length;
    return `<div class="sec-head" style="margin-bottom:18px">
        <h2 style="font-size:24px">대시보드</h2>
        <select id="period2" class="small" aria-label="조회 기간"><option value="7">최근 7일</option><option value="30">최근 30일</option></select>
      </div>
      <div class="stats">
        <div class="stat"><span>체험 회원</span><strong>${db.members.length}</strong></div>
        <div class="stat"><span>등록 작품</span><strong>${WORKS.length}</strong></div>
        <div class="stat"><span>팬 게시글</span><strong>${publicPosts}</strong></div>
        <div class="stat"><span>실제 매출</span><strong>미연결</strong></div>
      </div>
      <div class="split2" style="margin-top:22px">
        <div class="tile"><h4 style="font-size:16px">체험 회원 가입 추이</h4><div id="chart"></div></div>
        <div class="tile">
          <h4 style="font-size:16px">연결 상태</h4>
          <p style="margin-top:8px">회원 인증 <span class="badge">체험</span></p>
          <p>Firebase <span class="badge">미연결</span></p>
          <p>결제 서비스 <span class="badge">미연결</span></p>
          <p>서비스 모니터링 <span class="badge">미연결</span></p>
        </div>
      </div>
      <div class="tile" style="margin-top:22px">
        <h4 style="font-size:16px">공개 전 확인할 일</h4>
        <ul class="list-dot">
          <li>실제 도메인과 호스팅 연결</li>
          <li>회원 인증·관리자 권한을 서버에서 검증 (Firebase 등)</li>
          <li>굿즈 판매 시 사업자 정보·교환·배송 안내 확정</li>
        </ul>
      </div>`;
  }
  if (adminTab === 'members') {
    return `<h2 style="font-size:24px;margin-bottom:16px">회원 관리</h2>
      <div class="tablewrap"><table>
        <thead><tr><th>닉네임</th><th>이메일</th><th>가입일</th></tr></thead>
        <tbody>${db.members.map((m) => `<tr><td>${esc(m.name)}</td><td>${esc(String(m.email).replace(/^(.{2}).*(@.*)$/, '$1***$2'))}</td><td>${esc(m.date)}</td></tr>`).join('')
        || '<tr><td colspan="3">등록된 회원이 없습니다.</td></tr>'}</tbody>
      </table></div>`;
  }
  if (adminTab === 'posts') {
    return `<h2 style="font-size:24px;margin-bottom:16px">커뮤니티 관리</h2>
      ${db.posts.map((p) => `<div class="listrow"><div><strong>${esc(p.title)}</strong><p>${esc(p.author)} · ${p.hidden ? '숨김' : '공개'}</p></div>
        <button data-hide="${esc(p.id)}">${p.hidden ? '다시 공개' : '숨기기'}</button></div>`).join('') || '<p class="muted">게시글이 없습니다.</p>'}`;
  }
  if (adminTab === 'notices') {
    return `<h2 style="font-size:24px;margin-bottom:16px">공지 관리</h2>
      <button class="btn sm" data-action="notice" style="margin-bottom:18px">공지 작성 +</button>
      ${db.notices.map((n) => `<div class="listrow"><div><strong>${esc(n.title)}</strong><p>${esc(n.date)}</p></div>
        <button data-remove-notice="${esc(n.id)}">삭제</button></div>`).join('')}
      ${db.notices.length ? '' : '<p class="muted">등록된 공지가 없습니다. 새 작품 소식을 남겨 보세요.</p>'}`;
  }
  if (adminTab === 'works') {
    return `<h2 style="font-size:24px;margin-bottom:8px">작품 목록</h2>
      <p class="muted small" style="margin-bottom:18px">사이트의 작품 정보는 네이버 OGQ의 실제 승인작 8종으로 고정되어 있습니다. 여기서는 상태만 확인할 수 있어요.</p>
      <div class="tablewrap"><table>
        <thead><tr><th>작품명</th><th>분류</th><th>가격</th><th>상태</th><th>판매처</th></tr></thead>
        <tbody>${WORKS.map((w) => `<tr><td>${esc(w.title)}</td><td>${esc(w.tag)}</td><td>${KRW(w.price)}원</td><td>판매 중</td>
          <td><a href="${MARKET_URL(w.id)}" target="_blank" rel="noopener noreferrer" style="color:var(--olive)">OGQ ↗</a></td></tr>`).join('')}</tbody>
      </table></div>`;
  }
  return `<h2 style="font-size:24px;margin-bottom:16px">서비스 설정</h2>
    <div class="tile">
      <h4 style="font-size:16px">Firebase 연결 준비</h4>
      <p style="margin-top:8px">실제 회원 인증과 관리자 권한을 쓰려면 Firebase 웹 앱 설정과 서버 측 권한 검증이 필요합니다. 이 체험 화면에는 어떤 비밀키도 들어 있지 않습니다.</p>
      <p class="muted small" style="margin-top:10px">참고 문서: references/Firebase_MCP(1).md</p>
      <button class="btn sm" data-action="export" style="margin-top:16px">체험 콘텐츠 JSON 내보내기</button>
    </div>`;
}

function drawChart(days = 7) {
  const box = $('#chart');
  if (!box) return;
  const n = days === 7 ? 7 : 6;
  const counts = [];
  for (let i = 0; i < n; i++) {
    const d = new Date();
    d.setDate(d.getDate() - ((n - 1 - i) * (days === 7 ? 1 : 5)));
    const key = d.toLocaleDateString('sv-SE', { timeZone: 'Asia/Seoul' });
    const count = days === 7
      ? db.members.filter((m) => m.date === key).length
      : db.members.filter((m) => Math.abs(new Date(m.date) - d) < 5 * 86400000).length;
    counts.push([key.slice(5), count]);
  }
  const max = Math.max(1, ...counts.map((c) => c[1]));
  box.innerHTML = `<div class="chart">${counts.map((c) => `<div class="bar" style="height:${Math.max(3, (c[1] / max) * 110)}px" title="${c[0]}: ${c[1]}명"><span>${c[0]}</span></div>`).join('')}</div>
    <p class="small muted" style="margin-top:8px">${days}일 기준 · 체험 가입 기록</p>`;
}

/* ── 라우팅 ───────────────────────────── */
const TITLES = {
  home: '도전모티 · 작은 도전, 다정한 하루', collection: '작품관 · 도전모티', brand: '브랜드 이모티콘 · 도전모티',
  class: '도전모티 · 작은 도전, 다정한 하루', studio: '스튜디오 · 도전모티', about: '작가 소개 · 도전모티', shop: '굿즈 · 도전모티',
  lounge: '팬 소통방 · 도전모티', notices: '공지·이벤트 · 도전모티', contact: '연락하기 · 도전모티',
  login: '로그인 · 도전모티', signup: '회원가입 · 도전모티', admin: '관리자 · 도전모티',
  privacy: '개인정보 안내 · 도전모티', terms: '이용 안내 · 도전모티'
};

function render() {
  let route = (location.hash || '#home').slice(1) || 'home';
  if (route.indexOf('?') > -1) route = route.split('?')[0];
  let content;
  switch (route) {
    case 'home': content = viewHome(); break;
    case 'collection': content = viewCollection(); break;
    case 'brand': content = viewBrand(); break;
    case 'class': content = viewHome(); break;
    case 'studio': content = viewStudio(); break;
    case 'about': case 'interview': content = viewAbout(); break;
    case 'shop': case 'goods': content = viewShop('goods'); break;
    case 'characters': content = viewShop('characters'); break;
    case 'lounge': content = viewLounge(); break;
    case 'notices': content = viewNotices(); break;
    case 'contact': content = viewContact(); break;
    case 'login': content = viewAuth(false); break;
    case 'signup': content = viewAuth(true); break;
    case 'admin': content = viewAdmin(); break;
    case 'privacy': content = viewLegal('privacy'); break;
    case 'terms': content = viewLegal('terms'); break;
    default: content = viewNotFound();
  }
  $('#main').innerHTML = content;
  document.title = TITLES[route] || '도전모티';
  $('#nav').classList.remove('open');
  $('#menu').setAttribute('aria-expanded', 'false');
  document.querySelectorAll('#nav a').forEach((a) => {
    const r = a.dataset.route;
    a.classList.toggle('active', r === route || (route === 'interview' && r === 'studio'));
  });
  renderAccount();
  if (route === 'admin' && adminTab === 'overview') drawChart(7);
  window.scrollTo({ top: 0, behavior: 'auto' });
}

function viewLegal(kind) {
  const isPrivacy = kind === 'privacy';
  return head(isPrivacy ? '개인정보 안내' : '이용 안내', '이 사이트는 작품을 소개하는 정적 웹사이트입니다.', '홈 · ' + (isPrivacy ? '개인정보 안내' : '이용 안내')) + `
  <div class="wrap sec-tight">
    <div class="prose">
      ${isPrivacy ? `
        <h3 style="margin-top:0">소통방 체험 기능</h3>
        <p>소통방의 글과 회원가입 정보(닉네임·이메일·비밀번호 검증값)는 사용하시는 브라우저 안에만 저장되며 외부 서버로 전송되지 않습니다. 브라우저의 사이트 데이터를 지우면 함께 삭제됩니다.</p>
        <p>비밀번호는 원문을 저장하지 않고, 무작위 값(salt)과 함께 변환한 검증값만 저장합니다. 다만 브라우저 저장소는 사용자가 바꿀 수 있어 실제 서비스용 인증 수단이 아닙니다. <strong>실제로 쓰시는 비밀번호는 입력하지 마세요.</strong></p>
        <h3>관리자 화면</h3>
        <p>관리자 체험 화면은 누구나 열 수 있는 시험용 화면입니다. 실제 회원 정보나 결제 정보를 넣지 마세요.</p>
        <h3>외부 링크</h3>
        <p>작품 구매는 네이버 OGQ 마켓에서 이루어지며, 해당 서비스의 약관과 개인정보 처리방침이 적용됩니다.</p>
        <h3>문의</h3>
        <p>사이트와 관련한 문의는 <a href="mailto:${MAIL}" style="color:var(--olive)">${MAIL}</a>로 주세요.</p>`
      : `
        <h3 style="margin-top:0">사이트 이용</h3>
        <p>이 사이트는 이모티콘 작가 ‘도전하는 50’의 작품과 활동을 소개합니다. 작품 구매와 선물은 네이버 OGQ 마켓에서 이루어집니다.</p>
        <h3>저작권</h3>
        <p>도전모티의 캐릭터와 이미지, 글은 작가 심영란에게 있습니다. 허락 없이 복제·배포·상업적 사용을 할 수 없습니다. 소개 목적으로 인용하실 때는 출처를 함께 밝혀 주세요.</p>
        <h3>체험 기능</h3>
        <p>회원가입과 소통방은 이 브라우저에서만 동작하는 체험용 기능입니다. 굿즈 판매·결제·배송 기능은 아직 연결되어 있지 않습니다.</p>
        <h3>문의</h3>
        <p>협업·제작 문의는 <a href="mailto:${MAIL}" style="color:var(--olive)">${MAIL}</a> 또는 <a href="tel:01056152729" style="color:var(--olive)">010-5615-2729</a>로 주세요.</p>`}
    </div>
  </div>`;
}

function viewNotFound() {
  return head('페이지를 찾을 수 없어요.', '주소를 다시 확인해 주세요.', '홈 · 404') + `
  <div class="wrap sec-tight"><a class="btn" href="#home">홈으로 돌아가기</a></div>`;
}

/* ── 계정 표시 ────────────────────────── */
function renderAccount() {
  const box = $('#account');
  if (!box) return;
  box.innerHTML = session
    ? `<span class="small muted">${esc(session.name)}님</span> <button class="linkbtn" data-action="logout">로그아웃</button>`
    : `<a class="ghost-link" href="#login" style="border:0">로그인</a>`;
}

/* ── 모달들 ───────────────────────────── */
function modalWork(w) {
  openModal(`
    <span class="badge live">판매 중 · 네이버 OGQ</span>
    <h2 id="modaltitle">${esc(w.title)}</h2>
    <p class="price">${KRW(w.price)}원 <span class="muted small" style="font-family:var(--sans)">· ${esc(w.kinds)}</span></p>
    <p style="margin-top:14px">${esc(w.desc)}</p>
    ${w.previews.length ? `<div class="modal-pics">${w.previews.map((p, i) => `<img src="${esc(p)}" alt="${esc(w.title)} 미리보기 ${i + 1}" loading="lazy">`).join('')}</div>` : `<div class="modal-pics" style="grid-template-columns:1fr"><img src="${esc(w.thumb)}" alt="${esc(w.title)} 미리보기" loading="lazy"></div>`}
    <p class="small muted">구매와 선물은 네이버 OGQ 마켓에서 이루어집니다. 아래 버튼을 누르면 새 창에서 열립니다.</p>
    <p style="margin-top:18px"><a class="btn arrow" href="${MARKET_URL(w.id)}" target="_blank" rel="noopener noreferrer">OGQ에서 보기</a>
    <a class="btn-line" href="#contact" data-close="1" style="margin-left:8px">문의하기</a></p>
  `);
}

function modalCompose(type) {
  const isNotice = type === 'notice';
  openModal(`
    <h2 id="modaltitle">${isNotice ? '공지 작성' : '마음 남기기'}</h2>
    <form class="form" id="editor" data-type="${isNotice ? 'notice' : 'post'}" style="margin-top:16px">
      <label>제목<input name="title" required maxlength="80"></label>
      <label>내용<textarea name="body" required maxlength="3000"></textarea></label>
      ${isNotice ? '' : `<label>분류<select name="category"><option>응원</option><option>아이디어</option><option>사용 후기</option></select></label>`}
      <button class="btn" type="submit">저장하기</button>
    </form>
  `);
}

/* ── 인증 ─────────────────────────────── */
async function digest(password, salt) {
  if (!crypto.subtle) throw new Error('로그인 체험은 http://localhost 같은 서버에서 열어야 동작합니다. index.html을 더블클릭해 여셨다면 README의 실행 방법을 확인해 주세요.');
  const key = await crypto.subtle.importKey('raw', new TextEncoder().encode(password), 'PBKDF2', false, ['deriveBits']);
  const bits = await crypto.subtle.deriveBits({ name: 'PBKDF2', salt: new TextEncoder().encode(salt), iterations: 100000, hash: 'SHA-256' }, key, 256);
  return Array.from(new Uint8Array(bits), (v) => v.toString(16).padStart(2, '0')).join('');
}

/* ── 이벤트 ───────────────────────────── */
document.addEventListener('submit', async (e) => {
  if (e.target.id === 'authform') {
    e.preventDefault();
    const f = new FormData(e.target);
    const email = String(f.get('email')).trim().toLowerCase();
    const password = String(f.get('password'));
    const signup = e.target.dataset.signup === 'true';
    const error = $('#autherror');
    const btn = e.target.querySelector('button');
    error.textContent = '';
    btn.disabled = true;
    try {
      if (signup) {
        if (password !== f.get('confirm')) throw new Error('비밀번호가 서로 달라요.');
        if (db.members.some((m) => m.email === email)) throw new Error('이미 가입한 이메일이에요.');
        const name = String(f.get('name')).trim();
        if (!name) throw new Error('닉네임을 입력해 주세요.');
        const salt = uid();
        const hash = await digest(password, salt);
        const member = { id: uid(), name, email, salt, hash, date: today() };
        db.members.push(member);
        if (!save()) { db.members.pop(); throw new Error('계정을 저장하지 못했어요.'); }
        session = { id: member.id, name: member.name };
      } else {
        const m = db.members.find((x) => x.email === email);
        if (!m || m.hash !== await digest(password, m.salt)) throw new Error('이메일 또는 비밀번호를 확인해 주세요.');
        session = { id: m.id, name: m.name };
      }
      sessionStorage.setItem(KEY, JSON.stringify(session));
      location.hash = '#lounge';
      toast(signup ? '회원가입이 끝났어요. 반가워요!' : '로그인되었습니다.');
    } catch (err) {
      error.textContent = err.message;
    } finally {
      btn.disabled = false;
    }
    return;
  }

  if (e.target.id === 'editor') {
    e.preventDefault();
    const f = new FormData(e.target);
    const type = e.target.dataset.type;
    const title = String(f.get('title')).trim();
    const body = String(f.get('body')).trim();
    if (!title || !body) { toast('제목과 내용을 모두 적어 주세요.'); return; }
    if (type === 'post') {
      if (!session) { toast('로그인이 필요해요.'); return; }
      db.posts.unshift({ id: uid(), uid: session.id, author: session.name, title, body, category: f.get('category'), date: today(), likes: 0 });
    } else {
      db.notices.unshift({ id: uid(), title, body, date: today() });
    }
    if (save()) { closeModal(); render(); toast('저장했어요.'); }
  }
});

document.addEventListener('click', (e) => {
  const b = e.target.closest('button, a');
  if (!b) return;
  const d = b.dataset;

  if (d.close) closeModal();

  if (b.id === 'menu') {
    const open = $('#nav').classList.toggle('open');
    $('#menu').setAttribute('aria-expanded', String(open));
    return;
  }
  if (d.action === 'logout') {
    session = null;
    sessionStorage.removeItem(KEY);
    render();
    toast('로그아웃되었습니다.');
    return;
  }
  if (d.filter) {
    filter = d.filter;
    render();
    return;
  }
  if (d.work) {
    const w = WORKS.find((x) => x.id === d.work);
    if (w) modalWork(w);
    return;
  }
  if (d.tab) { adminTab = d.tab; render(); return; }
  if (d.action === 'post') { modalCompose('post'); return; }
  if (d.action === 'notice') { modalCompose('notice'); return; }
  if (d.removeNotice) {
    if (confirm('이 공지를 지울까요?')) {
      db.notices = db.notices.filter((n) => n.id !== d.removeNotice);
      save(); render();
    }
    return;
  }
  if (d.hide) {
    const p = db.posts.find((x) => x.id === d.hide);
    if (p) { p.hidden = !p.hidden; save(); render(); }
    return;
  }
  if (d.delete && session) {
    if (confirm('내 글을 지울까요?')) {
      db.posts = db.posts.filter((p) => !(p.id === d.delete && p.uid === session.id));
      save(); render();
    }
    return;
  }
  if (d.like) {
    if (!session) { toast('로그인하고 응원을 남길 수 있어요.'); return; }
    const p = db.posts.find((x) => x.id === d.like);
    if (!p) return;
    p.likedBy = p.likedBy || [];
    if (p.likedBy.includes(session.id)) { toast('이미 응원을 남겼어요.'); return; }
    p.likedBy.push(session.id);
    p.likes = p.likedBy.length;
    save(); render();
    return;
  }
  if (d.action === 'export') {
    const data = { works: WORKS, notices: db.notices };
    const url = URL.createObjectURL(new Blob([JSON.stringify(data, null, 2)], { type: 'application/json' }));
    const a = document.createElement('a');
    a.href = url;
    a.download = 'Dojeonmoti-contents.json';
    a.click();
    setTimeout(() => URL.revokeObjectURL(url), 1000);
  }
});

document.addEventListener('change', (e) => {
  if (e.target.id === 'period2') drawChart(Number(e.target.value));
});

$('#close').addEventListener('click', closeModal);
$('#modal').addEventListener('click', (e) => { if (e.target.id === 'modal') closeModal(); });
window.addEventListener('hashchange', render);
document.addEventListener('keydown', (e) => {
  if (e.key === 'Escape') { const n = $('#nav'); if (n.classList.contains('open')) { n.classList.remove('open'); $('#menu').setAttribute('aria-expanded', 'false'); } }
});

render();
