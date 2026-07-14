/**
 * WisdomWave — app.js
 * 반응형 CRUD 명언 생성기 (Vanilla JS + LocalStorage)
 *
 * 기능:
 *  - 기본 명언 20개 내장 (Math.random 무작위 출력)
 *  - LocalStorage 기반 사용자 명언 CRUD
 *  - LocalStorage 기반 즐겨찾기
 *  - 클립보드 복사 (Clipboard API)
 *  - 외부 공유 (Web Share API + fallback)
 *  - 다크모드 토글 (시스템 선호 + 수동)
 *  - 키보드 단독 조작 (Space/Enter/N/C/F/S)
 *  - 입력 유효성 검사
 */

'use strict';

/* ─────────────────────────────────────────────
   1. 내장 명언 데이터셋 (20개)
───────────────────────────────────────────── */
const DEFAULT_QUOTES = [
  {
    id: 'd1',
    text: '당신이 할 수 있다고 믿든, 할 수 없다고 믿든, 당신은 옳다.',
    author: '헨리 포드',
    category: '도전',
    isDefault: true,
  },
  {
    id: 'd2',
    text: '천 리 길도 한 걸음부터.',
    author: '노자',
    category: '삶',
    isDefault: true,
  },
  {
    id: 'd3',
    text: '실패는 성공의 어머니다.',
    author: '토마스 에디슨',
    category: '성공',
    isDefault: true,
  },
  {
    id: 'd4',
    text: '지금 이 순간이 당신이 가진 전부다. 지금에 충실하라.',
    author: '에크하르트 톨레',
    category: '삶',
    isDefault: true,
  },
  {
    id: 'd5',
    text: '행복은 외부에서 오는 것이 아니라, 내 안에서 피어나는 것이다.',
    author: '달라이 라마',
    category: '행복',
    isDefault: true,
  },
  {
    id: 'd6',
    text: '고통이 없으면 얻는 것도 없다.',
    author: '벤자민 프랭클린',
    category: '도전',
    isDefault: true,
  },
  {
    id: 'd7',
    text: '인생은 자전거 타기와 같다. 균형을 잡으려면 계속 움직여야 한다.',
    author: '알베르트 아인슈타인',
    category: '삶',
    isDefault: true,
  },
  {
    id: 'd8',
    text: '가장 어두운 밤도 끝나고 태양은 떠오른다.',
    author: '빅토르 위고',
    category: '삶',
    isDefault: true,
  },
  {
    id: 'd9',
    text: '지식이 힘이다.',
    author: '프랜시스 베이컨',
    category: '지혜',
    isDefault: true,
  },
  {
    id: 'd10',
    text: '오늘 할 수 있는 일을 내일로 미루지 말라.',
    author: '벤자민 프랭클린',
    category: '성공',
    isDefault: true,
  },
  {
    id: 'd11',
    text: '상상력은 지식보다 더 중요하다.',
    author: '알베르트 아인슈타인',
    category: '창의',
    isDefault: true,
  },
  {
    id: 'd12',
    text: '나 자신을 아는 것이 모든 지혜의 시작이다.',
    author: '아리스토텔레스',
    category: '지혜',
    isDefault: true,
  },
  {
    id: 'd13',
    text: '당신이 변화를 원한다면, 당신 자신이 그 변화가 되어야 한다.',
    author: '마하트마 간디',
    category: '삶',
    isDefault: true,
  },
  {
    id: 'd14',
    text: '성공이란 열정을 잃지 않고 실패에서 실패로 나아가는 것이다.',
    author: '윈스턴 처칠',
    category: '성공',
    isDefault: true,
  },
  {
    id: 'd15',
    text: '인생에서 가장 위대한 영광은 결코 넘어지지 않는 데 있는 것이 아니라, 넘어질 때마다 일어나는 데 있다.',
    author: '넬슨 만델라',
    category: '도전',
    isDefault: true,
  },
  {
    id: 'd16',
    text: '모든 어려움에는 기회가 있다.',
    author: '알베르트 아인슈타인',
    category: '도전',
    isDefault: true,
  },
  {
    id: 'd17',
    text: '행동하지 않는 꿈은 그냥 꿈일 뿐이다.',
    author: '볼리비아 속담',
    category: '성공',
    isDefault: true,
  },
  {
    id: 'd18',
    text: '혼자 가면 빨리 갈 수 있지만, 함께 가면 멀리 갈 수 있다.',
    author: '아프리카 속담',
    category: '관계',
    isDefault: true,
  },
  {
    id: 'd19',
    text: '자신을 사랑하는 것이 평생 지속되는 로맨스의 시작이다.',
    author: '오스카 와일드',
    category: '행복',
    isDefault: true,
  },
  {
    id: 'd20',
    text: '두려워하는 것을 매일 하나씩 해보라.',
    author: '엘리너 루스벨트',
    category: '도전',
    isDefault: true,
  },
];

/* ─────────────────────────────────────────────
   2. LocalStorage 키
───────────────────────────────────────────── */
const LS_KEYS = {
  USER_QUOTES: 'wisdomwave_user_quotes',
  FAVORITES:   'wisdomwave_favorites',
  THEME:       'wisdomwave_theme',
};

/* ─────────────────────────────────────────────
   3. 앱 상태 (State)
───────────────────────────────────────────── */
const state = {
  userQuotes:     [],  // 사용자 추가 명언
  favorites:      [],  // 즐겨찾기 ID 목록
  currentQuoteId: null,
  lastQuoteId:    null,
  activeTab:      'add',
  theme:          'system', // 'system' | 'light' | 'dark'
};

/* ─────────────────────────────────────────────
   4. DOM 참조
───────────────────────────────────────────── */
const DOM = {
  quoteText:      document.getElementById('quote-text'),
  quoteAuthor:    document.getElementById('quote-author'),
  quoteCategory:  document.getElementById('quote-category'),
  quoteCard:      document.getElementById('quote-card'),
  btnNew:         document.getElementById('btn-new'),
  btnCopy:        document.getElementById('btn-copy'),
  btnShare:       document.getElementById('btn-share'),
  btnFavorite:    document.getElementById('btn-favorite'),
  btnAdd:         document.getElementById('btn-add'),
  themeToggle:    document.getElementById('theme-toggle'),
  themeIcon:      document.querySelector('#theme-toggle .theme-icon'),
  toast:          document.getElementById('toast'),
  // Share Modal
  shareModal:     document.getElementById('share-modal'),
  shareTextBox:   document.getElementById('share-text-box'),
  shareCopyBtn:   document.getElementById('share-copy-btn'),
  shareModalClose:document.getElementById('share-modal-close'),
  shareTwitter:   document.getElementById('share-twitter'),
  shareFacebook:  document.getElementById('share-facebook'),
  shareThreads:   document.getElementById('share-threads'),
  shareLine:      document.getElementById('share-line'),
  addForm:        document.getElementById('add-quote-form'),
  inputQuote:     document.getElementById('input-quote'),
  inputAuthor:    document.getElementById('input-author'),
  inputCategory:  document.getElementById('input-category'),
  quoteError:     document.getElementById('quote-error'),
  authorError:    document.getElementById('author-error'),
  charCount:      document.getElementById('quote-char-count'),
  myList:         document.getElementById('my-quotes-list'),
  favList:        document.getElementById('favorites-list'),
  myEmptyMsg:     document.getElementById('my-empty-msg'),
  favEmptyMsg:    document.getElementById('fav-empty-msg'),
  totalCount:     document.getElementById('total-count'),
  tabBtns:        document.querySelectorAll('.tab-btn'),
  tabPanels:      document.querySelectorAll('.tab-panel'),
};

/* ─────────────────────────────────────────────
   5. LocalStorage 유틸
───────────────────────────────────────────── */
function lsGet(key, fallback = []) {
  try {
    const raw = localStorage.getItem(key);
    return raw ? JSON.parse(raw) : fallback;
  } catch {
    return fallback;
  }
}

function lsSet(key, value) {
  try {
    localStorage.setItem(key, JSON.stringify(value));
    return true;
  } catch (e) {
    // Storage quota exceeded
    showToast('저장 공간이 부족합니다. 일부 명언을 삭제해 주세요.', 'error');
    return false;
  }
}

/* ─────────────────────────────────────────────
   6. 상태 초기화 (데이터 로드)
───────────────────────────────────────────── */
function initState() {
  state.userQuotes = lsGet(LS_KEYS.USER_QUOTES, []);
  state.favorites  = lsGet(LS_KEYS.FAVORITES,   []);
  state.theme      = lsGet(LS_KEYS.THEME,        'system');
}

/* ─────────────────────────────────────────────
   7. 전체 명언 풀 (기본 + 사용자)
───────────────────────────────────────────── */
function getAllQuotes() {
  return [...DEFAULT_QUOTES, ...state.userQuotes];
}

/* ─────────────────────────────────────────────
   8. 무작위 명언 선택 (연속 중복 방지)
───────────────────────────────────────────── */
function pickRandomQuote() {
  const all = getAllQuotes();
  if (all.length === 0) return null;
  if (all.length === 1) return all[0];

  let candidate;
  let attempts = 0;
  do {
    const idx = Math.floor(Math.random() * all.length);
    candidate = all[idx];
    attempts++;
  } while (candidate.id === state.lastQuoteId && attempts < 10);

  return candidate;
}

/* ─────────────────────────────────────────────
   9. 명언 표시 (UI 업데이트)
───────────────────────────────────────────── */
function displayQuote(quote) {
  if (!quote) return;

  // 텍스트 애니메이션 리셋
  DOM.quoteText.style.animation   = 'none';
  DOM.quoteCategory.style.animation = 'none';

  // Force reflow
  void DOM.quoteText.offsetWidth;

  DOM.quoteText.textContent     = quote.text;
  DOM.quoteAuthor.textContent   = `— ${quote.author}`;
  DOM.quoteCategory.textContent = `# ${quote.category}`;
  DOM.quoteCategory.setAttribute('aria-label', `카테고리: ${quote.category}`);

  DOM.quoteText.style.animation   = 'textFadeIn 0.4s ease both';
  DOM.quoteCategory.style.animation = 'textFadeIn 0.4s ease 0.1s both';

  state.currentQuoteId = quote.id;
  state.lastQuoteId    = quote.id;

  // 즐겨찾기 버튼 상태 동기화
  updateFavBtn();

  // 푸터 카운트 업데이트
  updateTotalCount();
}

/* ─────────────────────────────────────────────
   10. 새 명언 버튼
───────────────────────────────────────────── */
function handleNew() {
  // 카드 애니메이션
  DOM.quoteCard.style.animation = 'none';
  void DOM.quoteCard.offsetWidth;
  DOM.quoteCard.style.animation = 'fadeInUp 0.4s ease both';

  const q = pickRandomQuote();
  displayQuote(q);
}

/* ─────────────────────────────────────────────
   11. 클립보드 복사
───────────────────────────────────────────── */
async function handleCopy() {
  const quote  = DOM.quoteText.textContent.trim();
  const author = DOM.quoteAuthor.textContent.trim();
  const text   = `${quote}\n${author}\n— WisdomWave`;

  try {
    if (navigator.clipboard && window.isSecureContext) {
      await navigator.clipboard.writeText(text);
    } else {
      // Fallback: execCommand
      const ta = document.createElement('textarea');
      ta.value = text;
      ta.style.position = 'fixed';
      ta.style.opacity  = '0';
      document.body.appendChild(ta);
      ta.focus();
      ta.select();
      document.execCommand('copy');
      document.body.removeChild(ta);
    }
    showToast('📋 클립보드에 복사되었습니다!', 'success');
  } catch {
    showToast('복사에 실패했습니다. 직접 선택 후 복사해 주세요.', 'error');
  }
}

/* ─────────────────────────────────────────────
   12. 공유 (Share Modal + Web Share API)
───────────────────────────────────────────── */

/**
 * buildShareText — 공유용 텍스트 조합
 */
function buildShareText() {
  const quote  = DOM.quoteText.textContent.trim();
  const author = DOM.quoteAuthor.textContent.trim();
  return `${quote}\n\n${author}\n\n— WisdomWave`;
}

/**
 * openShareModal — 공유 모달 열기 및 SNS URL 세팅
 */
function openShareModal() {
  const shareText = buildShareText();
  const encodedText = encodeURIComponent(shareText);
  const pageUrl = encodeURIComponent(
    window.location.protocol === 'file:'
      ? 'https://wisdomwave.app'
      : window.location.href
  );

  // 모달 텍스트 박스 채우기
  DOM.shareTextBox.textContent = shareText;

  // SNS 딥링크 설정
  DOM.shareTwitter.href  = `https://twitter.com/intent/tweet?text=${encodedText}`;
  DOM.shareFacebook.href = `https://www.facebook.com/sharer/sharer.php?u=${pageUrl}&quote=${encodedText}`;
  DOM.shareThreads.href  = `https://www.threads.net/intent/post?text=${encodedText}`;
  DOM.shareLine.href     = `https://social-plugins.line.me/lineit/share?url=${pageUrl}&text=${encodedText}`;

  // 모달 표시
  DOM.shareModal.removeAttribute('hidden');
  document.body.style.overflow = 'hidden';

  // 포커스 트랩: 닫기 버튼으로 이동
  DOM.shareModalClose.focus();
}

/**
 * closeShareModal — 공유 모달 닫기
 */
function closeShareModal() {
  DOM.shareModal.setAttribute('hidden', '');
  document.body.style.overflow = '';
  DOM.btnShare.focus();
}

/**
 * handleShare — 공유 버튼 메인 핸들러
 *  1) 모바일 + HTTPS 환경에서는 Web Share API 시도
 *  2) 그 외 (데스크톱·file://·미지원) → 공유 모달 표시
 */
async function handleShare() {
  const shareText = buildShareText();
  const shareData = {
    title: 'WisdomWave 명언',
    text: shareText,
  };

  // Web Share API: HTTPS 또는 localhost 환경 + 브라우저 지원 시만 사용
  const isSecure = window.isSecureContext;
  const hasShareAPI =
    typeof navigator.share === 'function' &&
    isSecure &&
    // file:// 에서는 모달 우선
    window.location.protocol !== 'file:';

  if (hasShareAPI) {
    try {
      await navigator.share(shareData);
      showToast('공유되었습니다! 🎉', 'success');
      return;
    } catch (err) {
      if (err.name === 'AbortError') return; // 사용자 취소 → 아무것도 안 함
      // 기타 오류 → 모달로 폴백
    }
  }

  // 모달 공유 (범용 폴백)
  openShareModal();
}

/* ─────────────────────────────────────────────
   13. 즐겨찾기 토글
───────────────────────────────────────────── */
function handleFavoriteToggle() {
  const id = state.currentQuoteId;
  if (!id) return;

  const idx = state.favorites.indexOf(id);
  if (idx === -1) {
    state.favorites.push(id);
    showToast('⭐ 즐겨찾기에 추가되었습니다!', 'success');
  } else {
    state.favorites.splice(idx, 1);
    showToast('즐겨찾기에서 제거되었습니다.', 'info');
  }

  lsSet(LS_KEYS.FAVORITES, state.favorites);
  updateFavBtn();
  renderFavorites();
}

function updateFavBtn() {
  const isFav = state.favorites.includes(state.currentQuoteId);
  DOM.btnFavorite.setAttribute('aria-pressed', String(isFav));
  DOM.btnFavorite.classList.toggle('active', isFav);
  DOM.btnFavorite.querySelector('span').textContent = isFav ? '♥' : '♡';
  DOM.btnFavorite.setAttribute(
    'aria-label',
    isFav ? '즐겨찾기에서 제거' : '즐겨찾기에 추가'
  );
}

/* ─────────────────────────────────────────────
   14. 명언 추가 (CRUD: Create)
───────────────────────────────────────────── */
function handleAddQuote(e) {
  e.preventDefault();

  const text     = DOM.inputQuote.value.trim();
  const author   = DOM.inputAuthor.value.trim() || '익명';
  const category = DOM.inputCategory.value;

  // ── 유효성 검사 ──
  let valid = true;

  if (!text) {
    showFieldError(DOM.inputQuote, DOM.quoteError, '명언 내용을 입력해 주세요.');
    valid = false;
  } else if (text.length < 5) {
    showFieldError(DOM.inputQuote, DOM.quoteError, '명언은 최소 5자 이상 입력해 주세요.');
    valid = false;
  } else if (text.length > 300) {
    showFieldError(DOM.inputQuote, DOM.quoteError, '명언은 300자 이하로 입력해 주세요.');
    valid = false;
  } else {
    clearFieldError(DOM.inputQuote, DOM.quoteError);
  }

  if (author.length > 60) {
    showFieldError(DOM.inputAuthor, DOM.authorError, '저자 이름은 60자 이하로 입력해 주세요.');
    valid = false;
  } else {
    clearFieldError(DOM.inputAuthor, DOM.authorError);
  }

  // 중복 검사
  if (valid) {
    const isDuplicate = getAllQuotes().some(
      (q) => q.text.trim() === text && q.author.trim() === author
    );
    if (isDuplicate) {
      showFieldError(DOM.inputQuote, DOM.quoteError, '이미 등록된 명언입니다.');
      valid = false;
    }
  }

  if (!valid) return;

  // ── 저장 ──
  const newQuote = {
    id:        `u_${Date.now()}_${Math.random().toString(36).slice(2, 7)}`,
    text,
    author,
    category,
    isDefault: false,
    createdAt: new Date().toISOString(),
  };

  state.userQuotes.push(newQuote);
  if (!lsSet(LS_KEYS.USER_QUOTES, state.userQuotes)) {
    // 저장 실패 시 롤백
    state.userQuotes.pop();
    return;
  }

  // ── 성공 피드백 ──
  showToast('✅ 명언이 추가되었습니다!', 'success');
  DOM.addForm.reset();
  DOM.charCount.textContent = '0 / 300';
  DOM.charCount.className   = 'char-count';

  renderMyQuotes();
  updateTotalCount();

  // 탭을 '내 명언'으로 전환
  switchTab('my');

  // 방금 추가한 명언 표시
  displayQuote(newQuote);
}

function showFieldError(input, errorEl, msg) {
  input.classList.add('invalid');
  input.setAttribute('aria-invalid', 'true');
  errorEl.textContent = msg;
  errorEl.removeAttribute('hidden');
}

function clearFieldError(input, errorEl) {
  input.classList.remove('invalid');
  input.removeAttribute('aria-invalid');
  errorEl.textContent = '';
  errorEl.setAttribute('hidden', '');
}

/* ─────────────────────────────────────────────
   15. 명언 삭제 (CRUD: Delete)
───────────────────────────────────────────── */
function deleteUserQuote(id) {
  const idx = state.userQuotes.findIndex((q) => q.id === id);
  if (idx === -1) return;

  state.userQuotes.splice(idx, 1);
  lsSet(LS_KEYS.USER_QUOTES, state.userQuotes);

  // 즐겨찾기에도 있으면 제거
  const favIdx = state.favorites.indexOf(id);
  if (favIdx !== -1) {
    state.favorites.splice(favIdx, 1);
    lsSet(LS_KEYS.FAVORITES, state.favorites);
  }

  showToast('명언이 삭제되었습니다.', 'info');
  renderMyQuotes();
  renderFavorites();
  updateTotalCount();

  // 현재 표시 중인 명언이 삭제된 경우 새 명언으로 교체
  if (state.currentQuoteId === id) {
    handleNew();
  }
}

/* ─────────────────────────────────────────────
   16. 즐겨찾기 해제 (Favorites 탭에서)
───────────────────────────────────────────── */
function removeFavorite(id) {
  const favIdx = state.favorites.indexOf(id);
  if (favIdx === -1) return;
  state.favorites.splice(favIdx, 1);
  lsSet(LS_KEYS.FAVORITES, state.favorites);
  renderFavorites();
  if (state.currentQuoteId === id) updateFavBtn();
  showToast('즐겨찾기에서 제거되었습니다.', 'info');
}

/* ─────────────────────────────────────────────
   17. 명언 항목 DOM 생성 헬퍼
───────────────────────────────────────────── */
function createQuoteItemEl(quote, options = {}) {
  const { showDelete = false, showUnfav = false, isFav = false } = options;

  const li = document.createElement('li');
  li.className = 'quote-item';
  li.setAttribute('data-id', quote.id);

  const body = document.createElement('div');
  body.className = 'quote-item-body';

  const textEl = document.createElement('p');
  textEl.className = 'quote-item-text';
  textEl.textContent = quote.text;

  const meta = document.createElement('div');
  meta.className = 'quote-item-meta';

  const authorSpan = document.createElement('span');
  authorSpan.textContent = `— ${quote.author}`;

  const tagSpan = document.createElement('span');
  tagSpan.className   = 'quote-item-tag';
  tagSpan.textContent = quote.category;

  meta.appendChild(authorSpan);
  meta.appendChild(tagSpan);
  body.appendChild(textEl);
  body.appendChild(meta);

  const actions = document.createElement('div');
  actions.className = 'quote-item-actions';

  // 이 명언 표시 버튼
  const viewBtn = document.createElement('button');
  viewBtn.className   = 'item-btn';
  viewBtn.title       = '이 명언 표시';
  viewBtn.setAttribute('aria-label', `"${quote.text.slice(0, 20)}..." 표시하기`);
  viewBtn.textContent = '▶';
  viewBtn.addEventListener('click', () => displayQuote(quote));
  actions.appendChild(viewBtn);

  // 즐겨찾기 해제 버튼
  if (showUnfav) {
    const unfavBtn = document.createElement('button');
    unfavBtn.className = 'item-btn';
    unfavBtn.title     = '즐겨찾기 해제';
    unfavBtn.setAttribute('aria-label', '즐겨찾기 해제');
    unfavBtn.textContent = '★';
    unfavBtn.style.color = 'var(--clr-accent)';
    unfavBtn.addEventListener('click', () => removeFavorite(quote.id));
    actions.appendChild(unfavBtn);
  }

  // 삭제 버튼 (사용자 명언만)
  if (showDelete) {
    const delBtn = document.createElement('button');
    delBtn.className = 'item-btn del';
    delBtn.title     = '삭제';
    delBtn.setAttribute('aria-label', `명언 삭제: "${quote.text.slice(0, 20)}..."`);
    delBtn.textContent = '✕';
    delBtn.addEventListener('click', () => {
      li.classList.add('removing');
      li.addEventListener('transitionend', () => deleteUserQuote(quote.id), { once: true });
    });
    actions.appendChild(delBtn);
  }

  li.appendChild(body);
  li.appendChild(actions);

  return li;
}

/* ─────────────────────────────────────────────
   18. 목록 렌더링
───────────────────────────────────────────── */
function renderMyQuotes() {
  // 기존 항목 제거 (빈 메시지는 유지)
  Array.from(DOM.myList.querySelectorAll('.quote-item')).forEach((el) => el.remove());

  if (state.userQuotes.length === 0) {
    DOM.myEmptyMsg.removeAttribute('hidden');
    return;
  }
  DOM.myEmptyMsg.setAttribute('hidden', '');

  const ul = document.createDocumentFragment();
  // 최신 순 정렬
  const sorted = [...state.userQuotes].reverse();
  sorted.forEach((q) => {
    ul.appendChild(createQuoteItemEl(q, { showDelete: true }));
  });
  DOM.myList.appendChild(ul);
}

function renderFavorites() {
  Array.from(DOM.favList.querySelectorAll('.quote-item')).forEach((el) => el.remove());

  const allQuotes = getAllQuotes();
  const favQuotes = state.favorites
    .map((id) => allQuotes.find((q) => q.id === id))
    .filter(Boolean);

  if (favQuotes.length === 0) {
    DOM.favEmptyMsg.removeAttribute('hidden');
    return;
  }
  DOM.favEmptyMsg.setAttribute('hidden', '');

  const frag = document.createDocumentFragment();
  favQuotes.forEach((q) => {
    frag.appendChild(
      createQuoteItemEl(q, {
        showDelete: !q.isDefault,
        showUnfav: true,
        isFav: true,
      })
    );
  });
  DOM.favList.appendChild(frag);
}

/* ─────────────────────────────────────────────
   19. 탭 전환
───────────────────────────────────────────── */
function switchTab(tabId) {
  DOM.tabBtns.forEach((btn) => {
    const isActive = btn.id === `tab-${tabId}`;
    btn.classList.toggle('active', isActive);
    btn.setAttribute('aria-selected', String(isActive));
  });

  DOM.tabPanels.forEach((panel) => {
    const isActive = panel.id === `panel-${tabId}`;
    if (isActive) {
      panel.removeAttribute('hidden');
    } else {
      panel.setAttribute('hidden', '');
    }
  });

  state.activeTab = tabId;
}

/* ─────────────────────────────────────────────
   20. 다크모드
───────────────────────────────────────────── */
function applyTheme(theme) {
  state.theme = theme;
  lsSet(LS_KEYS.THEME, theme);

  const root = document.documentElement;
  if (theme === 'dark') {
    root.setAttribute('data-theme', 'dark');
    DOM.themeIcon.textContent = '☀️';
    DOM.themeToggle.setAttribute('aria-label', '라이트 모드로 전환');
  } else if (theme === 'light') {
    root.setAttribute('data-theme', 'light');
    DOM.themeIcon.textContent = '🌙';
    DOM.themeToggle.setAttribute('aria-label', '다크 모드로 전환');
  } else {
    // system
    root.removeAttribute('data-theme');
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    DOM.themeIcon.textContent = prefersDark ? '☀️' : '🌙';
    DOM.themeToggle.setAttribute('aria-label', prefersDark ? '라이트 모드로 전환' : '다크 모드로 전환');
  }
}

function handleThemeToggle() {
  if (state.theme === 'system') {
    const prefersDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
    applyTheme(prefersDark ? 'light' : 'dark');
  } else if (state.theme === 'dark') {
    applyTheme('light');
  } else {
    applyTheme('dark');
  }
}

/* ─────────────────────────────────────────────
   21. 토스트 알림
───────────────────────────────────────────── */
let toastTimer = null;

function showToast(msg, type = 'info') {
  if (toastTimer) clearTimeout(toastTimer);

  DOM.toast.textContent = msg;
  DOM.toast.className   = `toast ${type}`;
  DOM.toast.removeAttribute('hidden');
  // Force reflow for re-animation
  void DOM.toast.offsetWidth;
  DOM.toast.classList.add('show');

  toastTimer = setTimeout(() => {
    DOM.toast.classList.remove('show');
    DOM.toast.classList.add('hide');
    DOM.toast.addEventListener(
      'animationend',
      () => {
        DOM.toast.setAttribute('hidden', '');
        DOM.toast.classList.remove('hide');
      },
      { once: true }
    );
  }, 2800);
}

/* ─────────────────────────────────────────────
   22. 문자 수 카운터
───────────────────────────────────────────── */
function updateCharCount() {
  const len = DOM.inputQuote.value.length;
  DOM.charCount.textContent = `${len} / 300`;
  DOM.charCount.className   = 'char-count';
  if (len >= 270) DOM.charCount.classList.add('near-limit');
  if (len >= 300) DOM.charCount.classList.add('at-limit');

  // 실시간 에러 초기화
  if (len > 0 && DOM.inputQuote.classList.contains('invalid')) {
    clearFieldError(DOM.inputQuote, DOM.quoteError);
  }
}

/* ─────────────────────────────────────────────
   23. 푸터 카운트 업데이트
───────────────────────────────────────────── */
function updateTotalCount() {
  const total = getAllQuotes().length;
  DOM.totalCount.textContent = `총 ${total}개 명언`;
}

/* ─────────────────────────────────────────────
   24. 키보드 단축키
───────────────────────────────────────────── */
function handleKeyboard(e) {
  // 폼 요소에 포커스가 있을 때는 단축키 비활성화
  const active = document.activeElement;
  const isTyping = active && (
    active.tagName === 'INPUT'    ||
    active.tagName === 'TEXTAREA' ||
    active.tagName === 'SELECT'
  );
  if (isTyping) return;

  switch (e.key) {
    case ' ':
    case 'n':
    case 'N':
      e.preventDefault();
      handleNew();
      break;
    case 'c':
    case 'C':
      e.preventDefault();
      handleCopy();
      break;
    case 'f':
    case 'F':
      e.preventDefault();
      handleFavoriteToggle();
      break;
    case 's':
    case 'S':
      e.preventDefault();
      handleShare();
      break;
  }
}

/* ─────────────────────────────────────────────
   25. 이벤트 리스너 등록
───────────────────────────────────────────── */
function bindEvents() {
  // 버튼 액션
  DOM.btnNew.addEventListener('click', handleNew);
  DOM.btnCopy.addEventListener('click', handleCopy);
  DOM.btnShare.addEventListener('click', handleShare);
  DOM.btnFavorite.addEventListener('click', handleFavoriteToggle);
  DOM.themeToggle.addEventListener('click', handleThemeToggle);

  // 폼 제출
  DOM.addForm.addEventListener('submit', handleAddQuote);

  // 문자 수 카운터
  DOM.inputQuote.addEventListener('input', updateCharCount);

  // 입력 필드 실시간 에러 클리어
  DOM.inputAuthor.addEventListener('input', () => {
    if (DOM.inputAuthor.classList.contains('invalid')) {
      clearFieldError(DOM.inputAuthor, DOM.authorError);
    }
  });

  // 탭 클릭
  DOM.tabBtns.forEach((btn) => {
    btn.addEventListener('click', () => {
      const tabId = btn.id.replace('tab-', '');
      switchTab(tabId);
      // 렌더링은 탭 전환 시마다
      if (tabId === 'my')        renderMyQuotes();
      if (tabId === 'favorites') renderFavorites();
    });

    // 키보드: 좌우 화살표로 탭 이동
    btn.addEventListener('keydown', (e) => {
      const tabs = [...DOM.tabBtns];
      const idx  = tabs.indexOf(btn);
      if (e.key === 'ArrowRight') {
        e.preventDefault();
        tabs[(idx + 1) % tabs.length].focus();
        tabs[(idx + 1) % tabs.length].click();
      } else if (e.key === 'ArrowLeft') {
        e.preventDefault();
        tabs[(idx - 1 + tabs.length) % tabs.length].focus();
        tabs[(idx - 1 + tabs.length) % tabs.length].click();
      }
    });
  });

  // 키보드 글로벌 단축키
  document.addEventListener('keydown', handleKeyboard);

  // 시스템 테마 변경 감지
  window
    .matchMedia('(prefers-color-scheme: dark)')
    .addEventListener('change', () => {
      if (state.theme === 'system') applyTheme('system');
    });

  // 카드 Enter/Space 클릭 → 새 명언
  DOM.quoteCard.addEventListener('keydown', (e) => {
    if (e.key === 'Enter' || e.key === ' ') {
      e.preventDefault();
      handleNew();
    }
  });

  // ── 공유 모달 이벤트 ──────────────────────────
  // 닫기 버튼
  DOM.shareModalClose.addEventListener('click', closeShareModal);

  // 오버레이 배경 클릭 시 닫기
  DOM.shareModal.addEventListener('click', (e) => {
    if (e.target === DOM.shareModal) closeShareModal();
  });

  // Escape 키로 닫기 + 모달 열린 상태에서 Space 단축키 막기
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && !DOM.shareModal.hasAttribute('hidden')) {
      e.preventDefault();
      closeShareModal();
    }
  });

  // 모달 내부 텍스트 복사 버튼
  DOM.shareCopyBtn.addEventListener('click', async () => {
    const text = DOM.shareTextBox.textContent.trim();
    try {
      if (navigator.clipboard && window.isSecureContext) {
        await navigator.clipboard.writeText(text);
      } else {
        const ta = document.createElement('textarea');
        ta.value = text;
        ta.style.cssText = 'position:fixed;opacity:0;top:0;left:0;';
        document.body.appendChild(ta);
        ta.focus();
        ta.select();
        document.execCommand('copy');
        document.body.removeChild(ta);
      }
      // 버튼 피드백
      const original = DOM.shareCopyBtn.innerHTML;
      DOM.shareCopyBtn.innerHTML = '<span aria-hidden="true">✅</span> 복사되었습니다!';
      DOM.shareCopyBtn.disabled = true;
      setTimeout(() => {
        DOM.shareCopyBtn.innerHTML = original;
        DOM.shareCopyBtn.disabled = false;
      }, 2000);
    } catch {
      showToast('복사에 실패했습니다.', 'error');
    }
  });

  // 모달 내 포커스 트랩 (Tab 키가 모달 밖으로 나가지 않도록)
  DOM.shareModal.addEventListener('keydown', (e) => {
    if (e.key !== 'Tab') return;
    const focusable = DOM.shareModal.querySelectorAll(
      'button:not([disabled]), a[href], [tabindex]:not([tabindex="-1"])'
    );
    const first = focusable[0];
    const last  = focusable[focusable.length - 1];
    if (e.shiftKey) {
      if (document.activeElement === first) { e.preventDefault(); last.focus(); }
    } else {
      if (document.activeElement === last)  { e.preventDefault(); first.focus(); }
    }
  });
}

/* ─────────────────────────────────────────────
   26. 앱 초기화
───────────────────────────────────────────── */
function init() {
  initState();
  applyTheme(state.theme);
  bindEvents();
  renderMyQuotes();
  renderFavorites();
  updateTotalCount();

  // 첫 명언 표시
  const first = pickRandomQuote();
  displayQuote(first);
}

// DOM 준비 후 실행
if (document.readyState === 'loading') {
  document.addEventListener('DOMContentLoaded', init);
} else {
  init();
}
