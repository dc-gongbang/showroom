/* 디코 세팅 공방 — 쇼룸 (app.js) */
(function () {
  const SR = window.SR;
  const CONCEPTS = SR.concepts;
  const TONES = SR.tones;
  const KAKAO = 'https://open.kakao.com/o/sPpOXS2i';

  const ME = { id: 'me', name: '쇼룸 체험 중', initial: '쇼', tone: 0, status: 'online', isMe: true };
  const byId = {};
  CONCEPTS.forEach((c) => { byId[c.id] = c; });

  const state = {
    concept: 'rank',
    channel: {},
    forumPost: {},
    collapsed: {},
    membersClosed: false,
    menuOpen: false,
    membersOpen: false,
    roleSel: {},
    pollMe: null,
    partyJoined: false,
    attend: false,
    music: { playing: true, pos: 72, shuffle: false, loop: false },
    reactions: {},
    solved: {},
    ticket: null,
    soundOpen: {},
    voiceMuted: false,
    voiceDeaf: false,
    screenShare: false,
    before: false,
    modal: null,
    priceTab: 'calc',
    votes: {},
    ticketForm: 'support'
  };
  let speakerSlot = 0;
  const MUSIC_DUR = 257;

  /* ---------------- 맞춤 견적 체크기 (만들어보기!) ---------------- */
  const CALC_BASE = { id: 'base', label: '기본 채널·구분선·역할·안내문', short: '기본 세팅', price: 25000 };
  const CALC_OPTS = [
    { id: 'perm', label: '권한 3중 분리', sub: '(게스트/일반/운영진)', short: '권한 3중 분리', price: 8000, core: true },
    { id: 'voice', label: 'TempVoice 자동 음성방', sub: '', short: 'TempVoice 자동 음성방', price: 6000 },
    { id: 'bots', label: '무료 봇 연동', sub: '(노래·전적·보안 등)', short: '무료 봇 연동', price: 7000, core: true },
    { id: 'ticket', label: '티켓·역할 선택 세팅', sub: '(Ticket Tool·Carl-bot)', short: '티켓·역할 선택 세팅', price: 6000, core: true },
    { id: 'invite', label: '초대 링크별 자동 역할', sub: '(용병/신입 자동 분리)', short: '초대 링크별 자동 역할', price: 5000 },
    { id: 'emoji', label: '커스텀 이모지 10~12종 제작·업로드', sub: '', short: '커스텀 이모지', price: 10000 },
    { id: 'sound', label: '사운드보드 기본 효과음', sub: '', short: '사운드보드', price: 4000 },
    { id: 'care', label: '운영진 관리 가이드 + 수정 3회 + 7일 A/S', sub: '', short: '운영진 가이드·A/S', price: 5000 }
  ];
  const CALC_CAP = 59000;
  const CALC_CC = [
    { id: 'rank', label: '랭크전' },
    { id: 'clanwar', label: '클랜전' },
    { id: 'recruit', label: '모집' },
    { id: 'promo', label: '홍보' },
    { id: 'community', label: '커뮤니티' }
  ];
  const calcOn = {};
  CALC_OPTS.forEach((o) => { calcOn[o.id] = true; });
  function isOpt(id) { return calcOn[id] !== false; }
  function fmtWon(n) { return String(n).replace(/\B(?=(\d{3})+(?!\d))/g, ',') + '원'; }
  function calcSummary() {
    let subtotal = CALC_BASE.price;
    const picked = [CALC_BASE];
    CALC_OPTS.forEach((o) => { if (isOpt(o.id)) { subtotal += o.price; picked.push(o); } });
    const capped = subtotal > CALC_CAP;
    const final = subtotal >= CALC_CAP ? CALC_CAP : subtotal;
    const same = subtotal === CALC_CAP;
    const tip = !capped && subtotal >= 49000 && isOpt('perm') && isOpt('bots') && isOpt('ticket');
    return { subtotal, final, capped, same, tip, count: picked.length - 1, picked };
  }
  function calcCopyText() {
    const s = calcSummary();
    const cc = CALC_CC.find((c) => c.id === state.concept) || CALC_CC[0];
    return '[디코 세팅 견적 요청]\n- 컨셉: ' + cc.label + '\n- 선택: ' + s.picked.map((p) => p.short).join(', ') + '\n- 예상 금액: ' + fmtWon(s.final);
  }

  const $ = (id) => document.getElementById(id);
  const appEl = $('app');
  const client = $('client');
  const rail = $('rail');
  const mobileRail = $('mobileRail');
  const sbServer = $('sbServer');
  const channelList = $('channelList');
  const sbUser = $('sbUser');
  const chatHeader = $('chatHeader');
  const chatScroll = $('chatScroll');
  const voiceStage = $('voiceStage');
  const tbTabs = $('tbTabs');
  const membersEl = $('members');
  const modalRoot = $('modalRoot');
  const toastRoot = $('toastRoot');
  const noticeRoot = $('noticeRoot');
  const kakaoFab = document.querySelector('.kakao-fab');
  const priceFab = document.querySelector('.price-fab');
  const composer = $('composer');
  const setupStrip = $('setupStrip');
  const inviteBar = $('inviteBar');

  /* ---------------- utils ---------------- */
  function esc(s) {
    return String(s == null ? '' : s).replace(/[&<>"']/g, (c) => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;' }[c]));
  }
  /* 채널 언급({{c|이름}})을 지금 컨셉의 실제 채널명(이모지·구분선 포함)으로 바꿔 준다 */
  function resolveChannelName(name, voiceOnly) {
    const cp = currentConcept();
    const norm = (s) => String(s).replace(/[\s\-_·]/g, '');
    const key = norm(name);
    if (!key) return name;
    for (const cat of cp.categories) {
      for (const ch of cat.channels) {
        if (voiceOnly ? ch.type !== 'voice' : ch.type === 'voice') continue;
        const n = norm(ch.name);
        if (n === key || n.endsWith(key)) return ch.name;
      }
    }
    return name;
  }
  /* Discord 타임스탬프 <t:UNIX:R|f|t|d> — 실시간 상대 시간으로 표시 */
  function fmtTs(ts, fmt) {
    const ms = ts * 1000;
    const d = new Date(ms);
    const ap = d.getHours() < 12 ? '오전' : '오후';
    let h = d.getHours() % 12; if (h === 0) h = 12;
    const hm = ap + ' ' + h + ':' + pad2(d.getMinutes());
    if (fmt === 't') return hm;
    if (fmt === 'd') return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일';
    if (fmt === 'f') return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일 ' + hm;
    const diff = ms - Date.now();
    const abs = Math.abs(diff);
    const suffix = diff >= 0 ? ' 후' : ' 전';
    if (abs < 45000) return '곧';
    const mins = Math.round(abs / 60000);
    if (mins < 60) return mins + '분' + suffix;
    const hrs = Math.round(abs / 3600000);
    if (hrs < 24) return hrs + '시간' + suffix;
    return Math.round(abs / 86400000) + '일' + suffix;
  }
  function tsHTML(ts, fmt) {
    const f = fmt || 'f';
    return '<span class="dts" data-ts="' + ts + '" data-fmt="' + f + '">' + fmtTs(+ts, f) + '</span>';
  }
  function hydrateTimestamps() {
    document.querySelectorAll('.dts').forEach((el) => {
      el.textContent = fmtTs(+el.dataset.ts, el.dataset.fmt || 'f');
    });
  }
  function mdCode(code, lang) {
    const isDiff = lang === 'diff';
    const lines = code.replace(/^\n+|\n+$/g, '').split('\n');
    return '<pre class="md-pre' + (isDiff ? ' diff' : '') + '"><code>' + lines.map((ln) => {
      let cls = '';
      if (isDiff && ln.charAt(0) === '+') cls = ' add';
      else if (isDiff && ln.charAt(0) === '-') cls = ' del';
      else if (isDiff && ln.charAt(0) === '@') cls = ' hunk';
      return '<span class="dl' + cls + '">' + (esc(ln) || '&nbsp;') + '</span>';
    }).join('\n') + '</code></pre>';
  }
  function inlineMd(text) {
    let t = esc(text);
    /* -# 주석(서브텍스트) */
    t = t.replace(/(^|\n)-# ([^\n]*)/g, (_, p, s) => p + '\u0000S\u0000' + s + '\u0001');
    t = t.replace(/\{\{c\|([^}]+)\}\}/g, (_, n) => '<span class="mention">#' + resolveChannelName(n, false) + '</span>');
    t = t.replace(/\{\{v\|([^}]+)\}\}/g, (_, n) => { const rn = resolveChannelName(n, true); return '<span class="mention">' + (rn.indexOf('🔊') === 0 ? rn : '🔊 ' + rn) + '</span>'; });
    t = t.replace(/\{\{u\|([^}]+)\}\}/g, (_, n) => '<span class="mention">@' + n + '</span>');
    t = t.replace(/\*\*([^*]+)\*\*/g, '<strong>$1</strong>');
    t = t.replace(/`([^`]+)`/g, '<code>$1</code>');
    t = t.replace(/&lt;t:(\d+)(?::([Rftd]))?&gt;/g, (_, ts, fmt) => tsHTML(ts, fmt));
    t = t.replace(/\n/g, '<br>');
    t = t.replace(/\u0000S\u0000/g, '<span class="md-sub">').replace(/\u0001/g, '</span>');
    return t;
  }
  function md(text) {
    const src = String(text == null ? '' : text);
    if (src.indexOf('```') < 0) return inlineMd(src);
    const out = [];
    const re = /```([a-zA-Z]*)\n?([\s\S]*?)```/g;
    let last = 0, m;
    while ((m = re.exec(src))) {
      if (m.index > last) out.push(inlineMd(src.slice(last, m.index)));
      out.push(mdCode(m[2], m[1]));
      last = re.lastIndex;
    }
    if (last < src.length) out.push(inlineMd(src.slice(last)));
    return out.join('');
  }
  function fmtTime(sec) {
    const s = Math.max(0, Math.floor(sec));
    return String(Math.floor(s / 60)).padStart(2, '0') + ':' + String(s % 60).padStart(2, '0');
  }
  function isMobile() { return window.matchMedia('(max-width: 960px)').matches; }

  /* ---------------- time (가상 데모 날짜) ---------------- */
  const DEMO_TODAY = { rank: '2026-12-27', clanwar: '2026-12-26', recruit: '2026-12-25', promo: '2026-12-24', community: '2026-12-27' };
  function pad2(n) { return (n < 10 ? '0' : '') + n; }
  function parseClock(t) {
    const mm = String(t || '').match(/(오전|오후)\s*(\d{1,2}):(\d{2})/);
    if (!mm) return { h: 20, m: 30 };
    let h = parseInt(mm[2], 10) % 12;
    if (mm[1] === '오후') h += 12;
    return { h, m: parseInt(mm[3], 10) };
  }
  function demoDate(cp, t) {
    const p = (DEMO_TODAY[cp.id] || '2026-12-21').split('-').map(Number);
    const c = parseClock(t);
    return new Date(p[0], p[1] - 1, p[2], c.h, c.m, 0);
  }
  function shiftDay(d, n) { const x = new Date(d.getTime()); x.setDate(x.getDate() + n); return x; }
  function fmtStamp(d) {
    const h24 = d.getHours();
    const ap = h24 < 12 ? '오전' : '오후';
    let h = h24 % 12; if (h === 0) h = 12;
    return d.getFullYear() + '.' + pad2(d.getMonth() + 1) + '.' + pad2(d.getDate()) + '. ' + ap + ' ' + h + ':' + pad2(d.getMinutes());
  }
  function fmtDayLabel(d) { return d.getFullYear() + '년 ' + (d.getMonth() + 1) + '월 ' + d.getDate() + '일'; }
  function dayKey(d) { return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }
  function stampFromText(cp, t) { return fmtStamp(demoDate(cp, t)); }

  function currentConcept() { return byId[state.concept]; }
  function findChannel(cp, id) {
    for (const cat of cp.categories) {
      for (const ch of cat.channels) if (ch.id === id) return ch;
    }
    return null;
  }
  /* 맞춤 견적 체크 상태가 쇼룸 채널을 실시간으로 켜고 끈다 (없는 채널은 자동으로 건너뜀) */
  function isCategoryHidden(cat) {
    if (cat.opt && !isOpt(cat.opt)) return true;
    if (!isOpt('perm') && cat.id === 'staff') return true;
    if (!isOpt('voice') && cat.id === 'personal') return true;
    return false;
  }
  function isChannelHidden(ch) {
    if (ch.opt && !isOpt(ch.opt)) return true;
    if (!isOpt('voice') && (ch.creator || ch.personal || ch.id === 'room-set')) return true;
    if (!isOpt('bots') && (ch.id === 'bot-cmd' || ch.id === 'music')) return true;
    if (!isOpt('ticket') && (ch.id === 'join-ticket' || ch.id === 'roles' || ch.id === 'ticket')) return true;
    return false;
  }
  function visibleCategories(cp) {
    const out = [];
    cp.categories.forEach((cat) => {
      if (isCategoryHidden(cat)) return;
      const channels = cat.channels.filter((ch) => !isChannelHidden(ch));
      if (!channels.length) return;
      out.push({ cat, channels });
    });
    return out;
  }
  function visibleChannels(cp) {
    const out = [];
    visibleCategories(cp).forEach((v) => { v.channels.forEach((ch) => out.push(ch)); });
    return out;
  }
  function currentChannel(cp) {
    const vis = visibleChannels(cp);
    const ch = vis.find((c) => c.id === state.channel[cp.id]);
    if (ch) return ch;
    return vis.find((c) => c.type !== 'voice') || vis[0] || cp.categories[0].channels[0];
  }
  function ensureChannel(cp) {
    const vis = visibleChannels(cp);
    if (!vis.some((c) => c.id === state.channel[cp.id])) {
      const main = cp.home ? vis.find((c) => c.id === cp.home) : null;
      const first = main || vis.find((c) => c.type === 'text') || vis[0];
      if (first) state.channel[cp.id] = first.id;
    }
  }
  function getMember(cp, id) {
    if (id === 'me') return ME;
    return cp.memberIndex[id] || { id, name: id, role: null, tone: 0, status: 'online' };
  }
  function memberColor(cp, m) {
    const r = m && cp.roleIndex[m.role];
    return (r && r.color) || '#e4e8ee';
  }
  function avHTML(m, size, opts) {
    opts = opts || {};
    const t = TONES[(m.tone == null ? 0 : m.tone) % TONES.length];
    const dot = opts.dot ? '<span class="pdot ' + esc(m.status || 'online') + '"></span>' : '';
    const bg = ' style="--t1:' + t[0] + ';--t2:' + t[1] + '"';
    if (m.photo) {
      return '<span class="av av' + size + ' av-photo"' + bg + ' aria-hidden="true"><img class="av-img" src="' + esc(m.photo) + '" alt="" loading="lazy">' + dot + '</span>';
    }
    return '<span class="av av' + size + '"' + bg + ' aria-hidden="true"><svg class="clyde" aria-hidden="true"><use href="#i-clyde"/></svg>' + dot + '</span>';
  }
  function botBadge(m) { return m.bot ? '<span class="mh-bot">봇</span>' : ''; }
  function checkSvg(cls) { return '<svg class="ic ' + (cls || '') + '"><use href="#i-check"/></svg>'; }
  function voiceSpeakers(ch) {
    const cands = (ch.speaking || []).filter((id) => (ch.members || []).indexOf(id) >= 0);
    const set = new Set();
    if (ch.quiet || !cands.length) return set;
    set.add(cands[speakerSlot % cands.length]);
    if (cands.length > 1) set.add(cands[(speakerSlot + 1) % cands.length]);
    return set;
  }
  function isSoundOpen(cp, ch) {
    if (!(ch.soundboard || []).length) return false;
    if (state.soundOpen[ch.id] !== undefined) return state.soundOpen[ch.id];
    return false;
  }
  function hasUnread(cp) {
    return cp.categories.some((cat) => cat.channels.some((ch) => ch.unread));
  }

  /* ---------------- toast ---------------- */
  function toast(msg) {
    const el = document.createElement('div');
    el.className = 'toast';
    el.textContent = msg;
    toastRoot.appendChild(el);
    while (toastRoot.children.length > 2) toastRoot.removeChild(toastRoot.firstChild);
    requestAnimationFrame(() => requestAnimationFrame(() => el.classList.add('show')));
    setTimeout(() => { el.classList.remove('show'); setTimeout(() => el.remove(), 260); }, 2400);
  }
  function previewToast(text) {
    const t = String(text || '');
    toast(t.indexOf('미리보기') === 0 ? t : '미리보기: ' + t);
  }

  /* ---------------- clipboard ---------------- */
  function copyText(text, okMsg) {
    const fallback = () => {
      try {
        const ta = document.createElement('textarea');
        ta.value = text; ta.setAttribute('readonly', '');
        ta.style.cssText = 'position:fixed;left:-9999px;top:0;opacity:0';
        document.body.appendChild(ta); ta.select();
        document.execCommand('copy'); ta.remove();
        toast(okMsg);
      } catch (e) { toast('복사가 안 되면 직접 입력해 주세요: ' + text); }
    };
    if (navigator.clipboard && window.isSecureContext) {
      navigator.clipboard.writeText(text).then(() => toast(okMsg), fallback);
    } else fallback();
  }

  /* ---------------- render: top tabs / rail ---------------- */
  function renderTabs() {
    tbTabs.innerHTML = CONCEPTS.map((cp) => (
      '<button class="tb-tab' + (cp.id === state.concept ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (cp.id === state.concept) + '" data-action="concept" data-id="' + cp.id + '">' +
      '<span class="tb-dot" style="background:' + cp.accent + '"></span>' +
      '<span class="t-full">' + esc(cp.tab) + '</span><span class="t-short">' + esc(cp.tabShort) + '</span>' +
      '</button>'
    )).join('');
  }
  function renderRail() {
    const items = CONCEPTS.map((cp) => (
      '<div class="rail-item' + (cp.id === state.concept ? ' on' : '') + (!cp.id || cp.id !== state.concept && hasUnread(cp) ? ' unread' : '') + '">' +
      '<button class="rail-icon" type="button" style="background:' + cp.iconBg + '" data-action="concept" data-id="' + cp.id + '" aria-label="' + esc(cp.tab) + ' 서버로 전환">' +
      '<svg class="ic"><use href="#g-' + cp.icon + '"/></svg></button>' +
      '<span class="rail-pill"></span>' +
      '<div class="rail-tip">' + esc(cp.tab) + '<small>' + esc(cp.serverName) + ' · ' + esc(cp.serverSub) + '</small></div>' +
      '</div>'
    )).join('');
    rail.innerHTML =
      '<div class="rail-item">' +
      '<button class="rail-icon home" type="button" data-action="home" aria-label="쇼룸 안내"><svg class="ic"><use href="#i-grid"/></svg></button>' +
      '<span class="rail-pill"></span><div class="rail-tip">디코 세팅 공방<small>이용별 쇼룸 · 5가지 컨셉</small></div></div>' +
      '<div class="rail-div"></div>' + items +
      '<div class="rail-div"></div>' +
      '<div class="rail-item"><button class="rail-add" type="button" data-action="rail-add" aria-label="서버 추가"><svg class="ic"><use href="#i-plus"/></svg></button>' +
      '<div class="rail-tip">함께 둘 서버 추가하기</div></div>';
    mobileRail.innerHTML =
      '<button class="mrail-icon mrail-dm" type="button" data-action="home" aria-label="디코 세팅 공방"><svg class="ic"><use href="#i-chat"/></svg></button>' +
      '<span class="mrail-div"></span>' +
      CONCEPTS.map((cp) => (
        '<button class="mrail-icon mrail-srv' + (cp.id === state.concept ? ' on' : '') + (cp.id !== state.concept && hasUnread(cp) ? ' unread' : '') + '" type="button" style="background:' + cp.iconBg + '" data-action="concept" data-id="' + cp.id + '" aria-label="' + esc(cp.tab) + ' 서버로 전환"><svg class="ic"><use href="#g-' + cp.icon + '"/></svg></button>'
      )).join('') +
      '<span class="mrail-div"></span>' +
      '<button class="mrail-icon mrail-add" type="button" data-action="rail-add" aria-label="서버 추가"><svg class="ic"><use href="#i-plus"/></svg></button>';
  }

  /* ---------------- render: sidebar ---------------- */
  const VC_TIMES = ['2:01:05', '0:47:12', '1:12:39', '3:08:51', '0:24:07'];
  function vcTimer(ch) {
    if (ch.vcTimer) return ch.vcTimer;
    let h = 0;
    for (let i = 0; i < ch.id.length; i++) h = (h * 31 + ch.id.charCodeAt(i)) % 997;
    return VC_TIMES[h % VC_TIMES.length];
  }
  function renderSidebar() {
    const cp = currentConcept();
    sbServer.innerHTML = '<span class="sb-server-name">' + esc(cp.serverName) + '</span><svg class="ic"><use href="#i-chev-right"/></svg>';
    const curCh = currentChannel(cp);
    const collapsed = state.collapsed[cp.id] || (state.collapsed[cp.id] = new Set());

    channelList.innerHTML = visibleCategories(cp).map(({ cat, channels }) => {
      const closed = collapsed.has(cat.id);
      const hasLock = channels.some((c) => c.locked);
      const rows = channels.map((ch) => {
        const active = curCh.id === ch.id;
        const isVoice = ch.type === 'voice';
        const liveVoice = isVoice && (ch.members || []).length > 0;
        const cls = 'ch-row' + (active ? ' on' : '') + (!active && ch.unread ? ' unread' : '') + (liveVoice ? ' voice-live' : '');
        const icon = isVoice ? 'i-volume' : 'i-hash';
        const lockIc = ch.locked ? '<svg class="ch-ic ch-lock" style="width:14px;height:14px;margin-left:2px"><use href="#i-lock"/></svg>' : '';
        let html = '<button class="' + cls + '" type="button" data-action="channel" data-id="' + ch.id + '"' + (active ? ' aria-current="true"' : '') + '>' +
          '<svg class="ch-ic"><use href="#' + icon + '"/></svg>' +
          '<span class="ch-name">' + esc(ch.name) + '</span>' + lockIc +
          (liveVoice ? '<span class="ch-timer">' + vcTimer(ch) + '</span>' : '') +
          (ch.mentions ? '<span class="ch-badge-mention">' + ch.mentions + '</span>' : '') +
          '</button>';
        if (isVoice && (ch.members || []).length) {
          const sp = voiceSpeakers(ch);
          const mids = ch.members;
          let liveId = null;
          for (const mid of mids) { if ((ch.speaking || []).indexOf(mid) >= 0) { liveId = mid; break; } }
          if (!liveId) liveId = mids[0];
          const muteId = mids.length > 1 ? mids[mids.length - 1] : null;
          html += '<div class="vc-members">' + mids.map((mid) => {
            const m = getMember(cp, mid);
            return '<button class="vc-member' + (sp.has(mid) ? ' speaking' : '') + '" type="button" data-speaking-ch="' + ch.id + '" data-speaking-mid="' + mid + '" data-action="vc-member">' +
              avHTML(m, 24) + '<span class="vc-name">' + esc(m.name) + '</span>' +
              (mid === liveId && mids.length > 1 ? '<span class="vc-live">라이브</span>' : '') +
              (mid === muteId && mid !== liveId ? '<svg class="ic vc-mute" aria-label="마이크 꺼짐"><use href="#i-mic-off"/></svg>' : '') +
              '</button>';
          }).join('') + '</div>';
        }
        return html;
      }).join('');
      return '<div class="cat' + (closed ? ' closed' : '') + '">' +
        '<button class="cat-btn" type="button" data-action="cat" data-id="' + cat.id + '" aria-expanded="' + (!closed) + '">' +
        '<svg class="ic"><use href="#i-chev-down"/></svg><span class="cat-name">' + esc(cat.name) + '</span>' +
        (hasLock ? '<span class="cat-lock"><svg class="ic"><use href="#i-lock"/></svg></span>' : '') +
        '</button>' +
        '<div class="cat-ch"' + (closed ? ' style="display:none"' : '') + '>' + rows + '</div></div>';
    }).join('');
  }

  function renderUserPanel() {
    const muted = state.voiceMuted, deaf = state.voiceDeaf;
    sbUser.innerHTML = avHTML(ME, 32, { dot: false }) +
      '<div class="sb-me"><div class="sb-me-name">' + esc(ME.name) + '</div><div class="sb-me-sub">데모 미리보기</div></div>' +
      '<button class="sb-user-btn' + (muted ? ' off' : '') + '" type="button" data-action="mic" aria-label="마이크 ' + (muted ? '음소거 해제' : '음소거') + '" title="마이크"><svg class="ic"><use href="#i-' + (muted ? 'mic-off' : 'mic') + '"/></svg></button>' +
      '<button class="sb-user-btn' + (deaf ? ' off' : '') + '" type="button" data-action="deafen" aria-label="헤드셋 ' + (deaf ? '해제' : '소리 끄기') + '" title="헤드셋"><svg class="ic"><use href="#i-' + (deaf ? 'headset-off' : 'headset') + '"/></svg></button>' +
      '<button class="sb-user-btn" type="button" data-action="settings" aria-label="사용자 설정" title="사용자 설정"><svg class="ic"><use href="#i-settings"/></svg></button>';
  }

  /* ---------------- render: header ---------------- */
  function membersVisible() {
    return isMobile() ? state.membersOpen : !state.membersClosed;
  }
  function renderHeader() {
    const cp = currentConcept();
    const ch = currentChannel(cp);
    const isVoice = ch.type === 'voice';
    const icon = isVoice ? 'i-volume' : 'i-hash';
    const badge = ch.badge ? '<span class="hd-badge' + (ch.locked ? ' lock' : '') + '">' + esc(ch.badge) + '</span>' : '';
    const online = cp.members.filter((m) => m.status !== 'offline').length;
    chatHeader.innerHTML =
      '<button class="hd-icon hd-menu" type="button" data-action="menu" aria-label="채널 목록 열기"><svg class="ic"><use href="#i-back"/></svg></button>' +
      '<svg class="ic hd-hash"><use href="#' + icon + '"/></svg>' +
      '<div class="hd-main"><div class="hd-top"><span class="hd-name">' + esc(ch.name) + '</span><svg class="ic hd-chev"><use href="#i-chev-right"/></svg></div>' +
      '<div class="hd-sub"><span class="hd-on" aria-hidden="true"></span>' + online + '명 온라인</div></div>' + badge +
      '<div class="hd-spacer"></div>' +
      '<button class="hd-icon hd-d" type="button" data-action="toast" data-toast="스레드 목록이 열립니다" aria-label="스레드"><svg class="ic"><use href="#i-thread"/></svg></button>' +
      '<button class="hd-icon hd-d" type="button" data-action="toast" data-toast="알림 설정이 열립니다" aria-label="알림"><svg class="ic"><use href="#i-bell"/></svg></button>' +
      '<button class="hd-icon hd-d" type="button" data-action="toast" data-toast="고정 메시지 목록이 열립니다" aria-label="고정 메시지"><svg class="ic"><use href="#i-pin"/></svg></button>' +
      '<div class="hd-search hd-d" data-action="toast" data-toast="검색은 데모에서 지원하지 않아요" role="button" tabindex="0"><svg class="ic"><use href="#i-search"/></svg><span>검색</span></div>' +
      '<div class="hd-div hd-d"></div>' +
      '<button class="hd-icon hd-ms" type="button" data-action="toast" data-toast="검색은 데모에서 지원하지 않아요" aria-label="검색"><svg class="ic"><use href="#i-search"/></svg></button>' +
      '<button class="hd-icon hd-members' + (membersVisible() ? ' active' : '') + '" type="button" data-action="members" aria-label="멤버 목록 ' + (membersVisible() ? '숨기기' : '보기') + '" aria-pressed="' + membersVisible() + '"><svg class="ic"><use href="#i-members"/></svg></button>' +
      '<button class="hd-icon hd-d" type="button" data-action="toast" data-toast="받은 편지함이 열립니다" aria-label="받은 편지함"><svg class="ic"><use href="#i-inbox"/></svg></button>' +
      '<button class="hd-icon hd-d" type="button" data-action="toast" data-toast="도움말이 열립니다" aria-label="도움말"><svg class="ic"><use href="#i-help"/></svg></button>';
    if (composer) composer.classList.remove('before');
    const phShort = $('compPhShort');
    if (phShort) phShort.textContent = '#' + ch.name + '에 메시지 보내기';
  }

  /* ---------------- render: members ---------------- */
  function renderMembers() {
    const cp = currentConcept();
    let html = '';
    if (!isOpt('perm')) {
      /* 권한 3중 분리 OFF — 역할 그룹핑 없이 단순한 멤버 목록 */
      html += '<div class="mf-head">멤버 <b>— ' + cp.members.length + '</b></div>';
      html += cp.members.map((m) => (
        '<div class="mf-row">' + avHTML(m, 32, { dot: true }) +
        '<div class="mf-info"><div class="mf-name" style="color:#b5bac1">' + esc(m.name) + botBadge(m) + '</div>' +
        (m.statusText ? '<div class="mf-status">' + esc(m.statusText) + '</div>' : '') +
        '</div></div>'
      )).join('');
      if (cp.offlineCount > 0) html += '<div class="mf-offline">오프라인 — ' + cp.offlineCount + '</div>';
      membersEl.innerHTML = html;
      return;
    }
    cp.roles.forEach((role) => {
      const list = cp.members.filter((m) => m.role === role.id);
      if (!list.length) return;
      html += '<div class="mf-head">' + esc(role.name) + ' <b>— ' + list.length + '</b></div>';
      html += list.map((m) => (
        '<div class="mf-row">' + avHTML(m, 32, { dot: true }) +
        '<div class="mf-info"><div class="mf-name" style="color:' + role.color + '">' + esc(m.name) + botBadge(m) + '</div>' +
        (m.statusText ? '<div class="mf-status">' + esc(m.statusText) + '</div>' : '') +
        '</div></div>'
      )).join('');
    });
    if (cp.offlineCount > 0) {
      html += '<div class="mf-offline">오프라인 — ' + cp.offlineCount + '</div>';
    }
    membersEl.innerHTML = html;
  }

  /* ---------------- render: chat ---------------- */
  function introBlock(cp, ch) {
    const isForum = ch.type === 'forum';
    const locked = ch.locked;
    const ic = locked ? 'i-lock' : (isForum ? 'i-thread' : 'i-hash');
    return '<div class="ch-intro">' +
      '<div class="ch-intro-ic' + (locked ? ' lock' : '') + '"><svg class="ic"><use href="#' + ic + '"/></svg></div>' +
      '<h2>' + esc(ch.name) + '</h2>' +
      '<p>' + esc(ch.topic || '') + '</p>' +
      '<div class="ch-intro-meta">채널을 만들었어요 · ' + esc(ch.created || '2026. 12. 21.') + '</div>' +
      (locked ? '<div class="ch-intro-perm"><svg class="ic"><use href="#i-lock"/></svg>' + esc(ch.permText || '운영진 전용 · 운영진과 클랜마스터만 볼 수 있어요') + '</div>' : '') +
      '</div>';
  }

  function renderTextChannel(cp, ch) {
    let html = '';
    if (ch.locked) {
      html += '<div class="chat-banner"><svg class="ic"><use href="#i-lock"/></svg>' + esc(ch.banner || '운영진 전용 채널입니다 — 운영진 · 클랜마스터만 볼 수 있어요.') + '</div>';
    }
    html += introBlock(cp, ch);
    if (ch.slowmode) {
      html += '<div class="ch-slow"><span class="ch-slow-ic">🐢</span><span><b>슬로우 모드 ' + esc(ch.slowmode) + '</b></span><em>한 번 보내고 다음 메시지까지 ' + esc(ch.slowmode) + ' 기다려요</em></div>';
    }
    if (ch.sticky) {
      html += '<div class="sticky-box"><div class="sticky-hd"><svg class="ic"><use href="#i-pin"/></svg><span>' + esc(ch.sticky.title || '고정된 양식') + '</span></div>' +
        '<pre class="sticky-tpl">' + esc(ch.sticky.body || '') + '</pre>' +
        (ch.sticky.note ? '<div class="sticky-ft">' + md(ch.sticky.note) + '</div>' : '') + '</div>';
    }
    if (ch.messages && ch.messages.length) {
      let prevKey = null;
      const list = ch.messages;
      html += list.map((m, i) => {
        let d = demoDate(cp, m.t);
        // 메시지가 여러 개인 채널은 첫 메시지를 전날로 두어 날짜 구분선이 바뀌는 모습을 보여 줌 (가상 데모)
        if (i === 0 && list.length >= 3) d = shiftDay(d, -1);
        const key = dayKey(d);
        let sep = '';
        if (key !== prevKey) { sep = '<div class="date-sep"><span>' + fmtDayLabel(d) + '</span></div>'; prevKey = key; }
        return sep + renderMessage(cp, ch, m, i, d);
      }).join('');
      hydrateTimestamps();
    } else {
      html += '<div class="msg-sys">아직 메시지가 없어요. 첫 메시지를 남겨 보세요.</div>';
    }
    return html;
  }

  function reactionChips(msgKey, reactions) {
    if (!reactions || !reactions.length) return '';
    return '<div class="reactions">' + reactions.map((r, i) => {
      const key = msgKey + ':' + i;
      const me = !!state.reactions[key];
      return '<button class="react' + (me ? ' me' : '') + '" type="button" data-action="react" data-key="' + key + '" aria-pressed="' + me + '" aria-label="' + esc(r.e) + ' 반응">' +
        '<span>' + r.e + '</span><b>' + (r.n + (me ? 1 : 0)) + '</b></button>';
    }).join('') + '</div>';
  }

  function renderMessage(cp, ch, m, idx, when) {
    const msgKey = ch.id + '-' + idx;
    if (m.system) {
      return '<div class="msg-sys"><svg class="ic"><use href="#i-pin"/></svg><span>' + esc(m.c) + '</span></div>';
    }
    const a = getMember(cp, m.a);
    const color = memberColor(cp, a);
    const compact = !!m.compact;
    let html = '<div class="msg' + (compact ? ' compact' : '') + '" data-msg="' + msgKey + '">';
    html += '<div class="msg-av">' + avHTML(a, 40) + '</div><div class="msg-body">';
    if (m.reply) {
      const rp = getMember(cp, m.reply.to);
      html += '<div class="msg-reply"><span class="reply-hook"></span>' + avHTML(rp, 16) +
        '<span class="rp-name">@' + esc(rp.name) + '</span><span class="rp-snip">' + esc(m.reply.snippet) + '</span></div>';
    }
    if (!compact) {
      html += '<div class="msg-head"><span class="mh-name" style="color:' + color + '">' + esc(a.name) + '</span>' + botBadge(a) +
        '<span class="mh-time">' + esc(when ? fmtStamp(when) : stampFromText(cp, m.t)) + '</span></div>';
    }
    if (m.c) html += '<div class="msg-text">' + md(m.c) + '</div>';
    if (m.embed) html += renderEmbed(cp, m.embed, msgKey);
    if (m.attach && m.attach.length) html += renderAttachments(m.attach);
    if (m.components && m.components.length) html += renderComponents(msgKey, m.components);
    html += reactionChips(msgKey, m.reactions);
    html += '</div></div>';
    return html;
  }

  function renderAttachments(list) {
    return '<div class="att-wrap">' + list.map((a) => {
      if (a.kind === 'img') {
        return '<img class="att-img" src="' + a.src + '" alt="' + esc(a.name || '사진') + '" loading="lazy" data-action="toast" data-toast="미리보기: 이미지가 크게 열립니다">';
      }
      if (a.kind === 'video') {
        return '<div class="att-video" data-action="toast" data-toast="미리보기: \'' + esc(a.name) + '\' 동영상이 재생됩니다">' +
          '<img src="' + a.src + '" alt="" loading="lazy"><span class="vplay"><svg class="ic"><use href="#i-play"/></svg></span>' +
          '<span class="vname">' + esc(a.name || '동영상.mp4') + '</span><span class="vdur">' + esc(a.dur || '') + '</span></div>';
      }
      if (a.kind === 'file') {
        const ext = (a.ext || 'file').toLowerCase();
        return '<div class="att-file" data-action="toast" data-toast="미리보기: \'' + esc(a.name) + '\' 파일을 내려받습니다">' +
          '<span class="file-ic ' + esc(ext) + '">' + esc(ext.toUpperCase()) + '</span>' +
          '<span class="file-meta"><span class="file-name">' + esc(a.name) + '</span><span class="file-size" style="display:block">' + esc(a.size || '') + '</span></span>' +
          '<span class="file-dl"><svg class="ic"><use href="#i-download"/></svg></span></div>';
      }
      return '';
    }).join('') + '</div>';
  }

  function renderComponents(msgKey, comps) {
    return '<div class="components">' + comps.map((row) => {
      if (row.type !== 'buttons') return '';
      return '<div class="btn-row">' + row.buttons.map((b) => btnHTML(msgKey, b)).join('') + '</div>';
    }).join('') + '</div>';
  }
  function btnHTML(msgKey, b) {
    const action = b.action || 'toast';
    let label = b.label, style = b.style || 'secondary', disabled = false;
    if (action === 'party-join' && state.partyJoined) { label = '✔ 참여 완료'; style = 'secondary'; disabled = true; }
    if (action === 'attend' && state.attend) { label = '✅ 출석 완료!'; style = 'success'; disabled = true; }
    if (action === 'music') {
      if (b.cmd === 'toggle') { label = state.music.playing ? '⏸ 일시정지' : '▶ 재생'; style = 'primary'; }
      if (b.cmd === 'shuffle' && state.music.shuffle) style = 'success';
      if (b.cmd === 'loop' && state.music.loop) style = 'success';
    }
    const attrs = ['type="button"', 'class="btn ' + style + (action === 'tv' ? ' tvb' : '') + '"', 'data-action="' + action + '"'];
    if (b.toast) attrs.push('data-toast="' + esc(b.toast) + '"');
    if (b.cmd) attrs.push('data-cmd="' + b.cmd + '"');
    if (b.id) attrs.push('data-id="' + esc(b.id) + '"');
    if (b.form) attrs.push('data-form="' + esc(b.form) + '"');
    if (disabled) attrs.push('disabled');
    return '<button ' + attrs.join(' ') + '>' + esc(label) + '</button>';
  }

  /* ---------------- embeds ---------------- */
  function embedAuthorHTML(au) {
    if (!au) return '';
    let av = '';
    if (au.icon) av = '<span class="emb-author-icon">' + au.icon + '</span>';
    else if (au.tone !== undefined) av = avHTML({ name: au.name, tone: au.tone, initial: au.initial || au.name.slice(0, 1) }, 20);
    return '<div class="emb-author">' + av + '<span>' + esc(au.name) + '</span>' + (au.bot ? '<span class="mh-bot">봇</span>' : '') + '</div>';
  }
  function fieldValue(f) {
    if (f.id === 'party-count') return state.partyJoined ? '8 / 10명' : '7 / 10명';
    if (f.id === 'attend-count') return state.attend ? '11 / 14명' : '10 / 14명';
    return f.value;
  }
  function embedShell(e, bodyHTML, opts) {
    opts = opts || {};
    const footer = opts.footerText || (e.footer ? e.footer.text : '');
    return '<div class="embed' + (opts.wide ? ' wide' : '') + '" style="--ec:' + (e.color || '#5865f2') + '">' +
      '<div class="embed-main">' + bodyHTML +
      (e.image ? '<img class="emb-img" src="' + e.image + '" alt="" loading="lazy">' : '') +
      (footer ? '<div class="emb-footer">' + inlineMd(footer) + '</div>' : '') +
      '</div>' + (e.thumb ? '<img class="emb-thumb" src="' + e.thumb + '" alt="">' : '') + '</div>';
  }
  /* ---- embed: 익명 건의 찬반 투표 (PickGuard) ---- */
  function voteEmbed(e) {
    const me = state.votes[e.id] || null;
    const up = e.up + (me === 'up' ? 1 : 0);
    const down = e.down + (me === 'down' ? 1 : 0);
    const total = up + down;
    const pct = total ? Math.round(up / total * 100) : 0;
    let status = '';
    if (e.status === 'accepted') status = '<span class="vs accepted">✅ 수락 — 반영 완료</span>';
    else if (e.status === 'rejected') status = '<span class="vs rejected">⛔ 거절' + (e.reason ? ' — ' + esc(e.reason) : '') + '</span>';
    else status = '<span class="vs review">🟡 검토 중' + (e.need ? ' — 찬성 ' + e.need + '명 넘으면 수락' : '') + '</span>';
    let html = embedAuthorHTML(e.author) + '<div class="emb-title">' + md(e.title) + '</div>' + (e.desc ? '<div class="emb-desc">' + md(e.desc) + '</div>' : '');
    html += '<div class="vote-box">' +
      '<div class="vote-bar"><span class="vote-up" style="width:' + pct + '%"></span></div>' +
      '<div class="vote-meta"><span class="vote-up-c">👍 찬성 <b>' + up + '</b></span><span class="vote-dn-c">👎 반대 <b>' + down + '</b></span><span class="vote-pc">찬성률 ' + pct + '% · ' + total + '명</span></div>' +
      '<div class="vote-status">' + status + '</div></div>';
    const vbtn = (dir, label) => '<button class="btn ' + (me === dir ? 'success' : 'secondary') + '" type="button" data-action="vote" data-dir="' + dir + '" data-id="' + esc(e.id) + '">' + label + (me === dir ? ' ✓' : '') + '</button>';
    return embedShell(e, html) + '<div class="components"><div class="btn-row">' + vbtn('up', '👍 찬성') + vbtn('down', '👎 반대') + '</div></div>';
  }
  function renderEmbed(cp, e, msgKey) {
    if (e.kind === 'poll') return pollEmbed(e);
    if (e.kind === 'roles') return rolesEmbed(e);
    if (e.kind === 'music') return musicEmbed(e);
    if (e.kind === 'vote') return voteEmbed(e);
    let html = embedAuthorHTML(e.author);
    if (e.title) html += '<div class="emb-title">' + md(e.title) + '</div>';
    if (e.desc) html += '<div class="emb-desc">' + md(e.desc) + '</div>';
    if (e.fields && e.fields.length) {
      html += '<div class="emb-fields">' + e.fields.map((f) => (
        '<div class="field' + (f.inline ? ' inline' : '') + '"><div class="field-name">' + md(f.name) + '</div><div class="field-val">' + md(fieldValue(f)) + '</div></div>'
      )).join('') + '</div>';
    }
    return embedShell(e, html);
  }

  function pollEmbed(e) {
    let total = 0;
    const votes = e.options.map((o, i) => { const v = o.votes + (state.pollMe === i ? 1 : 0); total += v; return v; });
    let html = embedAuthorHTML(e.author) + '<div class="emb-title">' + md(e.title) + '</div>' + (e.desc ? '<div class="emb-desc">' + md(e.desc) + '</div>' : '');
    html += '<div class="poll">' + e.options.map((o, i) => {
      const pct = total ? Math.round(votes[i] / total * 100) : 0;
      const me = state.pollMe === i;
      return '<button class="poll-opt' + (me ? ' me' : '') + '" type="button" data-action="poll" data-i="' + i + '" aria-pressed="' + me + '">' +
        '<span class="poll-fill" style="width:' + pct + '%"></span>' +
        '<span class="poll-lbl">' + (me ? checkSvg('pcheck') : '') + esc(o.label) + '</span>' +
        '<span class="poll-cnt">' + votes[i] + '표 · ' + pct + '%</span></button>';
    }).join('') + '</div>';
    const foot = 'Carl-bot · 12월 28일 밤 12시 마감 · ' + total + '명 참여 중' + (state.pollMe !== null ? ' · 내 선택: ' + e.options[state.pollMe].label : '');
    return embedShell(e, html, { footerText: foot });
  }

  function rolesEmbed(e) {
    const cp = currentConcept();
    const sel = state.roleSel[cp.id] || (state.roleSel[cp.id] = new Set());
    const parts = [];
    e.groups.forEach((g) => {
      const names = g.options.filter((o) => sel.has(g.key + ':' + o.id)).map((o) => o.emoji + ' ' + o.label);
      if (names.length) parts.push(g.label.replace(/^\S+\s/, '') + ': ' + names.join(', '));
    });
    let html = embedAuthorHTML(e.author) + '<div class="emb-title">' + md(e.title) + '</div>' + (e.desc ? '<div class="emb-desc">' + md(e.desc) + '</div>' : '');
    html += '<div class="role-groups">' + e.groups.map((g) => (
      '<div class="role-group"><div class="role-label">' + esc(g.label) + '</div><div class="role-row">' +
      g.options.map((o) => {
        const key = g.key + ':' + o.id;
        const on = sel.has(key);
        return '<button class="role-btn' + (on ? ' sel' : '') + '" type="button" data-action="role" data-group="' + g.key + '" data-opt="' + o.id + '" aria-pressed="' + on + '">' +
          (on ? checkSvg('rcheck') : '') + '<span>' + o.emoji + ' ' + esc(o.label) + '</span></button>';
      }).join('') + '</div></div>'
    )).join('') + '</div>';
    html += '<div class="role-summary"><b>내 역할</b> — ' + (parts.length ? esc(parts.join(' · ')) : '아직 고른 역할이 없어요. 버튼을 눌러 보세요!') + '</div>';
    return embedShell(e, html, { wide: true });
  }

  function musicEmbed(e) {
    const m = state.music, tr = e.track;
    const pct = Math.min(100, (m.pos / tr.dur) * 100).toFixed(2);
    let html = embedAuthorHTML(e.author) + '<div class="emb-title">' + md(e.title) + '</div>';
    html += '<div class="music-track"><div class="music-title">' + esc(tr.title) + '</div><div class="music-artist">' + esc(tr.artist) + '</div></div>';
    html += '<div class="music-bar"><span class="music-time" id="musicCur">' + fmtTime(m.pos) + '</span>' +
      '<div class="music-rail"><div class="music-fill" id="musicFill" style="width:' + pct + '%"></div></div>' +
      '<span class="music-time end">' + fmtTime(tr.dur) + '</span></div>';
    html += '<div class="emb-fields">' +
      '<div class="field inline"><div class="field-name">요청자</div><div class="field-val">' + esc(e.requester) + '</div></div>' +
      '<div class="field inline"><div class="field-name">대기열</div><div class="field-val">' + esc(e.queue) + '</div></div>' +
      '<div class="field inline"><div class="field-name">상태</div><div class="field-val">' + (state.music.playing ? '▶ 재생 중' : '⏸ 일시정지됨') + '</div></div>' +
      '<div class="field inline"><div class="field-name">반복 · 셔플</div><div class="field-val">' + (state.music.loop ? '🔁 반복' : '반복 꺼짐') + ' · ' + (state.music.shuffle ? '🔀 셔플' : '순서대로') + '</div></div>' +
      '</div>';
    return embedShell(e, html, { wide: true });
  }

  /* ---------------- forum ---------------- */
  const TAG_COLORS = {
    '질문': 'blue', '해결됨': 'green', '정보': 'gray', '추천': 'amber', '사진': 'pink', '공지': 'red', '놀거리': 'purple',
    '스나': 'blue', '라플': 'amber', '클러치': 'red',
    '승리': 'green', '패배': 'red', '대룰맵': 'purple',
    '친목': 'pink', '랭크': 'blue', '클랜전': 'amber', '성인': 'red',
    '브론즈': 'amber', '실버': 'gray', '골드': 'amber', '플래티넘': 'blue', '마스터': 'purple', '그마': 'pink', '레전드': 'red',
    '클랜': 'blue', '길드': 'purple', '서버': 'blue', '디코': 'purple', '채널': 'gray',
    '구인': 'amber', '구직': 'green', '스태프': 'pink',
    '영상': 'red', '스크린샷': 'purple', '음악': 'pink', '게임': 'blue', '일상': 'gray'
  };
  function tagHTML(tag, prefix) {
    const c = TAG_COLORS[tag] || 'gray';
    return '<span class="tag tag-' + c + '">' + (prefix || '') + esc(tag) + '</span>';
  }
  function postTags(post) {
    const solved = post.tags.indexOf('해결됨') >= 0 || !!state.solved[post.id];
    return post.tags.map((t) => (t === '질문' && solved ? '해결됨' : t));
  }
  function renderForum(cp, ch) {
    const postId = state.forumPost[cp.id];
    if (postId) {
      const post = (ch.posts || []).find((p) => p.id === postId);
      if (post) { chatScroll.innerHTML = renderPost(cp, ch, post); return; }
    }
    const isGallery = ch.view === 'gallery';
    const cards = (ch.posts || []).map((p) => {
      const m = getMember(cp, p.author);
      const rx = p.reactions && p.reactions.length ? p.reactions[0] : null;
      if (isGallery) {
        return '<button class="forum-card gcard" type="button" data-action="forum-post" data-id="' + p.id + '">' +
          '<span class="gcard-thumb">' + (p.img ? '<img src="' + p.img + '" alt="" loading="lazy">' : '<svg class="ic"><use href="#i-thread"/></svg>') + '</span>' +
          '<span class="gcard-body">' +
            '<span class="fc-title">' + esc(p.title) + '</span>' +
            '<span class="fc-snip">' + esc(p.snippet) + '</span>' +
            '<span class="fc-bottom">' + postTags(p).map((t) => tagHTML(t)).join('') + '<span class="fc-grow"></span>' +
            (rx ? '<span class="fc-stat react">' + rx.e + ' ' + rx.n + '</span>' : '') +
            '<span class="fc-stat"><svg class="ic"><use href="#i-thread"/></svg>' + p.replies.length + '</span></span>' +
          '</span>' +
          '<span class="gcard-meta">' + avHTML(m, 16) + '<span class="fc-author" style="color:' + memberColor(cp, m) + '">' + esc(m.name) + '</span><span>·</span><span>' + esc(stampFromText(cp, p.t)) + '</span></span>' +
          '</button>';
      }
      return '<button class="forum-card" type="button" data-action="forum-post" data-id="' + p.id + '">' +
        '<div class="fc-top">' + avHTML(m, 16) + '<span class="fc-author" style="color:' + memberColor(cp, m) + '">' + esc(m.name) + '</span><span>·</span><span>' + esc(stampFromText(cp, p.t)) + '</span></div>' +
        '<div class="fc-title">' + esc(p.title) + '</div>' +
        '<div class="fc-snip">' + esc(p.snippet) + '</div>' +
        '<div class="fc-bottom">' + postTags(p).map((t) => tagHTML(t)).join('') + '<span class="fc-grow"></span>' +
        (rx ? '<span class="fc-stat react">' + rx.e + ' ' + rx.n + '</span>' : '') +
        '<span class="fc-stat"><svg class="ic"><use href="#i-thread"/></svg>답글 ' + p.replies.length + '</span></div>' +
        '</button>';
    }).join('');
    chatScroll.innerHTML = introBlock(cp, ch) +
      (ch.slowmode ? '<div class="ch-slow"><span class="ch-slow-ic">🐢</span><span><b>슬로우 모드 ' + esc(ch.slowmode) + '</b></span><em>같은 글을 연달아 올릴 수 없어요</em></div>' : '') +
      '<div class="forum-head"><button class="forum-tab on" type="button">최신</button>' +
      '<button class="forum-tab" type="button" data-action="toast" data-toast="인기순 정렬 (데모)">인기</button>' +
      (isGallery ? '<span class="forum-view-tag">🖼️ 갤러리 뷰</span>' : '') +
      '<button class="forum-new" type="button" data-action="toast" data-toast="새 글 작성창이 열립니다"><svg class="ic"><use href="#i-plus"/></svg>새 글</button></div>' +
      '<div class="forum-list' + (isGallery ? ' gallery' : '') + '">' + cards + '</div>';
  }
  function renderPost(cp, ch, post) {
    const m = getMember(cp, post.author);
    const solved = post.tags.indexOf('해결됨') >= 0 || !!state.solved[post.id];
    const isQ = post.tags.indexOf('질문') >= 0;
    const tags = postTags(post).map((t) => tagHTML(t)).join('');
    const key = 'post-' + post.id;
    let html = '<div class="forum-detail">' +
      '<button class="fd-back" type="button" data-action="forum-back"><svg class="ic"><use href="#i-back"/></svg>' + esc(ch.name) + '</button>' +
      '<div class="fd-article"><div class="fd-tags">' + tags + '</div>' +
      '<div class="fd-title">' + esc(post.title) + '</div>' +
      '<div class="fd-meta">' + avHTML(m, 24) + '<span class="fd-author" style="color:' + memberColor(cp, m) + '">' + esc(m.name) + '</span><span>·</span><span>' + esc(stampFromText(cp, post.t)) + '</span></div>' +
      '<div class="fd-body">' + post.body.map((b) => '<p>' + md(b) + '</p>').join('') +
      (post.img ? '<img class="fd-img" src="' + post.img + '" alt="" loading="lazy">' : '') + '</div>' +
      reactionChips(key, post.reactions) +
      '</div>' +
      '<div class="fd-replies-head"><div class="fd-replies-title">답글 ' + post.replies.length + '개</div>' +
      (isQ ? (solved ? '<span class="fd-solvebtn done">✓ 해결됨</span>' : '<button class="fd-solvebtn success" type="button" data-action="forum-solve" data-id="' + post.id + '">✅ 해결됨으로 표시</button>') : '') +
      '</div>' +
      post.replies.map((r) => {
        const rm = getMember(cp, r.a);
        return '<div class="fd-reply">' + avHTML(rm, 32) + '<div class="fd-reply-body"><div class="fd-reply-head"><span class="fd-reply-name" style="color:' + memberColor(cp, rm) + '">' + esc(rm.name) + '</span><span class="fd-reply-time">' + esc(stampFromText(cp, r.t)) + '</span></div><div class="fd-reply-text">' + md(r.c) + '</div></div></div>';
      }).join('') +
      '</div>';
    return html;
  }

  /* ---------------- voice stage ---------------- */
  const DEFAULT_SOUNDS = ['두둥탁', '짜잔', '박수', '우와', '에헴', '띠링'];
  function renderVoice(cp, ch) {
    const list = (ch.members || []).map((id) => getMember(cp, id));
    const sp = voiceSpeakers(ch);
    const limit = ch.limit ? '정원 ' + ch.limit + '명' : '자유 입원';
    let html = '<div class="vs-center"><div class="vs-head"><div class="vs-title">' + (ch.name.indexOf('🔊') === 0 ? '' : '🔊 ') + esc(ch.name) + '</div>' +
      '<div class="vs-sub">' + list.length + '명 접속 중 · ' + esc(limit) + ' · ' + esc(ch.topic || '') + '</div></div>';
    if (!list.length) {
      html += '<div class="vs-tiles"><div class="vs-note" style="margin-top:20px">아직 아무도 없어요. 들어가면 첫 번째로 연결됩니다 (데모).</div></div>';
    } else {
      html += '<div class="vs-tiles">' + ch.members.map((id) => {
        const m = getMember(cp, id);
        const t = TONES[(m.tone || 0) % TONES.length];
        return '<div class="vs-tile' + (sp.has(id) ? ' speaking' : '') + '" data-speaking-ch="' + ch.id + '" data-speaking-mid="' + id + '">' +
          '<div class="vs-avatar" style="--t1:' + t[0] + ';--t2:' + t[1] + '">' +
          (m.photo ? '<img class="av-img" src="' + esc(m.photo) + '" alt="">' : '<svg class="clyde" aria-hidden="true"><use href="#i-clyde"/></svg>') +
          (ch.screen === id ? '<span class="vs-screen-tag">화면 공유</span>' : '') +
          (m.isMe ? '<span class="vs-screen-tag" style="background:#5865f2;top:auto;bottom:-2px;right:-6px">나</span>' : '') +
          '</div>' +
          '<div class="vs-name">' + (m.isMe ? '<svg class="ic crown"><use href="#i-crown"/></svg>' : '') +
          '<span>' + esc(m.name) + '</span>' + (ch.quiet ? '<svg class="ic"><use href="#i-mic-off"/></svg>' : '') + '</div></div>';
      }).join('') + '</div>';
    }
    html += '</div>';
    const screenIc = '<svg class="ic" style="width:14px;height:14px;vertical-align:-2px"><use href="#i-screen"/></svg>';
    let note = '상단 버튼을 눌러 마이크 · 헤드셋 · 화면 공유 · 사운드보드를 체험해 보세요 (데모)';
    if (ch.quiet) note = '🤫 마이크를 끄고 조용히 함께 공부하는 방이에요 — 말소리 없이 같이 집중해요';
    else if (state.screenShare) note = screenIc + ' 내 화면을 공유하고 있어요 (미리보기)';
    else if (ch.screen) note = screenIc + ' ' + esc(getMember(cp, ch.screen).name) + ' 님이 화면을 공유 중이에요';
    html += '<div class="vs-note">' + note + '</div>';
    html += '<div class="vs-ctrl">' +
      '<button class="vs-btn' + (state.voiceMuted ? ' off' : '') + '" type="button" data-action="vmic" aria-label="마이크" title="마이크"><svg class="ic"><use href="#i-' + (state.voiceMuted ? 'mic-off' : 'mic') + '"/></svg></button>' +
      '<button class="vs-btn' + (state.voiceDeaf ? ' off' : '') + '" type="button" data-action="vdeaf" aria-label="헤드셋" title="헤드셋"><svg class="ic"><use href="#i-' + (state.voiceDeaf ? 'headset-off' : 'headset') + '"/></svg></button>' +
      '<button class="vs-btn' + (state.screenShare ? ' active' : '') + '" type="button" data-action="vscreen" aria-label="화면 공유" title="화면 공유"><svg class="ic"><use href="#i-screen"/></svg></button>' +
      '<button class="vs-btn' + (isSoundOpen(cp, ch) ? ' active' : '') + '" type="button" data-action="vsound" aria-label="사운드보드" title="사운드보드"><svg class="ic"><use href="#i-sound"/></svg></button>' +
      '<button class="vs-btn leave" type="button" data-action="vleave"><svg class="ic"><use href="#i-hangup"/></svg>나가기</button>' +
      '</div>';
    if (isSoundOpen(cp, ch)) {
      const sounds = (ch.soundboard && ch.soundboard.length) ? ch.soundboard : DEFAULT_SOUNDS;
      html += '<div class="vs-sound"><div class="vs-sound-head"><svg class="ic"><use href="#i-sound"/></svg>사운드보드' +
        '<button class="x" type="button" data-action="vsound" aria-label="사운드보드 닫기"><svg class="ic" style="width:14px;height:14px"><use href="#i-close"/></svg></button></div>' +
        '<div class="vs-sound-grid">' + sounds.map((s) => '<button class="snd" type="button" data-action="sound" data-name="' + esc(s) + '">' + esc(s) + '</button>').join('') + '</div></div>';
    }
    voiceStage.innerHTML = html;
  }

  function applySpeaking() {
    const cp = currentConcept();
    document.querySelectorAll('[data-speaking-ch]').forEach((el) => {
      const ch = findChannel(cp, el.dataset.speakingCh);
      if (!ch) return;
      el.classList.toggle('speaking', voiceSpeakers(ch).has(el.dataset.speakingMid));
    });
  }

  function renderChat(opts) {
    opts = opts || {};
    const cp = currentConcept();
    const ch = currentChannel(cp);
    const prevTop = chatScroll.scrollTop;
    const prevVoice = voiceStage.scrollTop;
    const isVoice = ch.type === 'voice';
    if (isVoice) {
      chatScroll.classList.add('hidden');
      voiceStage.classList.remove('hidden');
      renderVoice(cp, ch);
      voiceStage.scrollTop = opts.top ? 0 : (opts.bottom ? voiceStage.scrollHeight : prevVoice);
    } else {
      voiceStage.classList.add('hidden');
      chatScroll.classList.remove('hidden');
      if (ch.type === 'forum') renderForum(cp, ch);
      else chatScroll.innerHTML = renderTextChannel(cp, ch);
      chatScroll.scrollTop = opts.top ? 0 : (opts.bottom ? chatScroll.scrollHeight : prevTop);
    }
    applySpeaking();
  }

  /* ---------------- 세팅 전/후 비교 (Before / After) ---------------- */
  const BEFORE = {
    server: '내 서버',
    categories: [
      { name: '텍스트 채널', channels: [{ id: 'b_general', name: '일반' }, { id: 'b_free', name: '자유' }, { id: 'b_noise', name: '잡담' }] },
      { name: '음성 채널', channels: [{ id: 'b_voice', name: '음성', voice: true }] }
    ],
    members: [
      { id: 'b1', name: 'ㅇㅇ', tone: 0, status: 'online' },
      { id: 'b2', name: 'guest_4821', tone: 6, status: 'idle' },
      { id: 'b3', name: '새로온사람', tone: 3, status: 'online' }
    ],
    messages: [
      { a: 'b1', t: '2026.12.14. 오후 8:02', c: '이거 초대한 거 맞음?' },
      { a: 'b2', t: '2026.12.14. 오후 8:04', c: '초대 링크가 만료됐다고 뜨는데' },
      { a: 'b1', t: '2026.12.14. 오후 8:05', c: '아 몰라 그냥 쓰자' },
      { a: 'b3', t: '2026.12.14. 오후 8:31', c: '여기 규칙 같은 거 없어요?' },
      { a: 'b1', t: '2026.12.14. 오후 8:33', c: '없음 ㅋㅋ 알아서 하셈' },
      { sys: true, c: '새로온사람 님이 서버를 떠났어요.' }
    ]
  };
  const BEFORE_MISSING = ['역할 없음', '봇 없음', '안내문 없음', '권한 정리 없음', '이모지 없음'];

  /* 체크칩과 맞춤 견적 옵션 연결 — 옵션을 끄면 태그가 붙은 체크칩이 사라진다 */
  const INVITE_LINKS = {
    rank: ['내전 링크 → @랭커', '신입 링크 → @신입'],
    clanwar: ['용병 링크 → @용병', '신입 링크 → @신입'],
    recruit: ['클랜원 모집 링크 → @구직자', '클랜장 인증 링크 → @인증 클랜장'],
    promo: ['제휴 클랜 링크 → @제휴 클랜', '홍보 인증 링크 → @홍보 인증'],
    community: ['친구 초대 링크 → @신입', '이벤트 초대 링크 → @인증 멤버']
  };
  function inviteChips(cp) { return INVITE_LINKS[cp.id] || INVITE_LINKS.rank; }
  function setupChips(cp) {
    const items = cp.structure.setup || [];
    const out = [];
    items.forEach((it) => {
      if (typeof it === 'string') { out.push(it); return; }
      if (!it.tag || it.tag === 'base' || isOpt(it.tag)) out.push(it.t);
    });
    return out.length ? out : ['기본 채널 · 역할 · 안내문'];
  }
  function channelCounts(cp) {
    const cats = cp.categories.length;
    let n = 0;
    cp.categories.forEach((c) => { n += c.channels.length; });
    return '카테고리 ' + cats + '개 · 채널 ' + n + '개';
  }
  function renderInviteBar() {
    if (!inviteBar) return;
    const cp = currentConcept();
    const show = !state.before && isOpt('invite');
    inviteBar.hidden = !show;
    if (!show) { inviteBar.innerHTML = ''; return; }
    inviteBar.innerHTML = '<span class="inv-lead"><svg class="ic"><use href="#i-invite"/></svg>초대 링크별 자동 역할</span>' +
      inviteChips(cp).map((t) => '<span class="inv-chip">' + esc(t) + '</span>').join('');
  }

  function renderSetupStrip() {
    if (!setupStrip) return;
    const cp = currentConcept();
    const b = state.before;
    const chips = b
      ? BEFORE_MISSING.map((t) => '<span class="ss-chip no"><svg class="ic"><use href="#i-close"/></svg>' + esc(t) + '</span>').join('')
      : setupChips(cp).map((t) => '<span class="ss-chip ok"><svg class="ic"><use href="#i-check"/></svg>' + esc(t) + '</span>').join('');
    setupStrip.classList.toggle('is-before', b);
    setupStrip.innerHTML =
      '<button class="ss-toggle' + (b ? ' on' : '') + '" type="button" data-action="toggle-before" aria-pressed="' + b + '">' +
        '<span class="ss-sw" aria-hidden="true"><i></i></span>' +
        '<span class="ss-toggle-lbl">' + (b ? '세팅 후 보기' : '전/후 비교') + '</span>' +
      '</button>' +
      '<span class="ss-state ' + (b ? 'before' : 'after') + '">' + (b ? '세팅 전 · 기본 서버' : '세팅 후 · ' + esc(cp.serverName)) + '</span>' +
      '<div class="ss-chips">' + chips + '</div>';
    const baBtn = $('baBtn');
    if (baBtn) {
      baBtn.classList.toggle('on', b);
      baBtn.setAttribute('aria-pressed', String(b));
      const lbl = baBtn.querySelector('.ba-label');
      if (lbl) lbl.textContent = b ? '세팅 후 보기' : '전/후 비교';
    }
    renderInviteBar();
  }

  function beforeMembers() { return [ME].concat(BEFORE.members); }

  function beforeHeader() {
    const online = beforeMembers().filter((m) => m.status !== 'offline').length;
    chatHeader.innerHTML =
      '<button class="hd-icon hd-menu" type="button" data-action="menu" aria-label="채널 목록 열기"><svg class="ic"><use href="#i-back"/></svg></button>' +
      '<svg class="ic hd-hash"><use href="#i-hash"/></svg>' +
      '<div class="hd-main"><div class="hd-top"><span class="hd-name">일반</span><svg class="ic hd-chev"><use href="#i-chev-right"/></svg></div>' +
      '<div class="hd-sub"><span class="hd-on" aria-hidden="true"></span>' + online + '명 온라인</div></div>' +
      '<div class="hd-spacer"></div>' +
      '<button class="hd-icon hd-ms" type="button" data-action="toast" data-toast="검색은 데모에서 지원하지 않아요" aria-label="검색"><svg class="ic"><use href="#i-search"/></svg></button>' +
      '<button class="hd-icon hd-members' + (membersVisible() ? ' active' : '') + '" type="button" data-action="members" aria-label="멤버 목록 ' + (membersVisible() ? '숨기기' : '보기') + '" aria-pressed="' + membersVisible() + '"><svg class="ic"><use href="#i-members"/></svg></button>';
  }

  function renderBefore() {
    const b = BEFORE;
    sbServer.innerHTML = '<span class="sb-server-name">' + esc(b.server) + '</span><svg class="ic"><use href="#i-chev-right"/></svg>';
    channelList.innerHTML = b.categories.map((cat) => (
      '<div class="cat">' +
        '<div class="cat-btn static"><svg class="ic"><use href="#i-chev-down"/></svg><span class="cat-name">' + esc(cat.name) + '</span></div>' +
        '<div class="cat-ch">' + cat.channels.map((ch) => (
          '<div class="ch-row before-row' + (ch.id === 'b_general' ? ' on' : '') + '">' +
            '<svg class="ic ch-ic"><use href="#' + (ch.voice ? 'i-volume' : 'i-hash') + '"/></svg>' +
            '<span class="ch-name">' + esc(ch.name) + '</span></div>'
        )).join('') + '</div></div>'
    )).join('');
    renderUserPanel();
    beforeHeader();
    voiceStage.classList.add('hidden');
    chatScroll.classList.remove('hidden');
    const memMap = {};
    beforeMembers().forEach((m) => { memMap[m.id] = m; });
    let html = '<div class="date-sep"><span>2026년 12월 14일</span></div>';
    html += '<div class="msg-sys plain"><svg class="ic"><use href="#i-plus"/></svg><span>ㅇㅇ 님이 서버를 만들었어요</span></div>';
    html += b.messages.map((m) => {
      if (m.sys) return '<div class="msg-sys"><svg class="ic"><use href="#i-close"/></svg><span>' + esc(m.c) + '</span></div>';
      const a = memMap[m.a];
      return '<div class="msg before-msg"><div class="msg-av">' + avHTML(a, 40) + '</div><div class="msg-body">' +
        '<div class="msg-head"><span class="mh-name" style="color:#b5bac1">' + esc(a.name) + '</span><span class="mh-time">' + esc(m.t) + '</span></div>' +
        '<div class="msg-text">' + esc(m.c) + '</div></div></div>';
    }).join('');
    chatScroll.innerHTML = html;
    chatScroll.scrollTop = 0;
    membersEl.innerHTML = '<div class="mf-head">멤버 <b>— ' + beforeMembers().length + '</b></div>' + beforeMembers().map((m) => (
      '<div class="mf-row">' + avHTML(m, 32, { dot: true }) + '<div class="mf-info"><div class="mf-name" style="color:#b5bac1">' + esc(m.name) + '</div></div></div>'
    )).join('');
    if (composer) {
      composer.classList.add('before');
      const ph = $('compPhShort');
      if (ph) ph.textContent = '메시지 보내기';
    }
  }

  /* ---------------- modal ---------------- */
  const PRICE_PLANS = [
    {
      id: 'LITE', name: 'LITE', price: '25,000',
      desc: '가볍게 정리만 하고 싶을 때',
      items: ['기본 채널 · 카테고리 · 역할 정리', '안내문 기본 세팅']
    },
    {
      id: 'STANDARD', name: 'STANDARD', price: '49,000',
      desc: '권한 분리 + 봇 + 안내문까지 한 번에',
      items: ['LITE 포함 — 채널 · 역할 정리', '권한 분리 (게스트 / 일반 / 운영진)', '핵심 봇 연동 — TempVoice · 노래·전적·보안 등 무료 공개 봇', '환영 · 규칙 · 티켓 임베드', '수정 2회']
    },
    {
      id: 'DELUXE', name: 'DELUXE', price: '59,000', rec: true,
      desc: 'STANDARD 전부 + 1만 원에 5가지 추가',
      items: ['STANDARD 전부 포함'],
      plus: {
        title: '+10,000원에 5가지 추가',
        items: ['① 커스텀 이모지 10~12종', '② 운영진 관리 가이드', '③ 봇 잡음 정리', '④ 수정 2회 → 3회', '⑤ 7일 무료 A/S']
      }
    }
  ];
  const PRICE_STEPS = [
    ['상담', '오픈카톡'],
    ['서버 제작', '당일~1일'],
    ['구경 · 수정 확인', '작업물 먼저 확인'],
    ['입금 후 권한 이전', '후불 안전거래']
  ];

  function plansHTML() {
    const plans = PRICE_PLANS.map((p) => (
      '<div class="plan' + (p.rec ? ' rec' : '') + '">' +
        (p.rec ? '<span class="plan-badge">추천</span>' : '') +
        '<div class="plan-top"><span class="plan-name">' + p.name + '</span><span class="plan-price">' + p.price + '<small>원</small></span></div>' +
        '<div class="plan-desc">' + esc(p.desc) + '</div>' +
        '<ul class="plan-list">' + p.items.map((t) => '<li>' + checkSvg('plk') + '<span>' + esc(t) + '</span></li>').join('') + '</ul>' +
        (p.plus ? '<div class="plan-plus"><b>' + esc(p.plus.title) + '</b>' + p.plus.items.map((t) => '<div>' + esc(t) + '</div>').join('') + '</div>' : '') +
        '<a class="plan-cta" href="' + KAKAO + '" target="_blank" rel="noopener" data-kakao="plan-' + p.id + '">이 플랜으로 카톡 문의 →</a>' +
      '</div>'
    )).join('');
    const steps = PRICE_STEPS.map((s, i) => (
      '<div class="pr-step"><span class="pr-num">' + (i + 1) + '</span><span class="pr-step-main">' + esc(s[0]) + '</span><span class="pr-step-sub">' + esc(s[1]) + '</span></div>' +
      (i < PRICE_STEPS.length - 1 ? '<span class="pr-arrow" aria-hidden="true">→</span>' : '')
    )).join('');
    return '<div class="pr-body">' +
      '<div class="pr-plans">' + plans + '</div>' +
      '<div class="pr-flow"><div class="pr-flow-title">진행 방식</div><div class="pr-steps">' + steps + '</div>' +
      '<div class="pr-flow-note">작업물을 먼저 눈으로 확인하고 수정까지 마친 뒤 입금 → 입금 확인 후 서버 권한을 넘겨드립니다.</div></div>' +
      '<div class="pr-note">※ 기존 검증된 무료 봇 연동 기준이며, 자체 개발 봇·서버 부스트 유료 기능은 포함되지 않습니다.</div>' +
      '</div>' +
      '<div class="pr-foot"><a class="pr-cta" href="' + KAKAO + '" target="_blank" rel="noopener" data-kakao="price"><svg class="ic"><use href="#i-chat"/></svg>카톡 1:1로 상담하기</a>' +
      '<span class="pr-foot-hint">플랜 이름만 말해 주시면 바로 시작해요</span></div>';
  }

  function calcFootHTML() {
    const s = calcSummary();
    const smart = s.capped
      ? '<div class="calc-smart deal" role="status"><svg class="ic"><use href="#i-check"/></svg><span>이 조합은 DELUXE(59,000원)가 더 저렴해 자동 적용됐어요!</span></div>'
      : (s.same
        ? '<div class="calc-smart deal" role="status"><svg class="ic"><use href="#i-check"/></svg><span>DELUXE(59,000원)와 같은 금액이에요 — DELUXE 구성으로 진행돼요</span></div>'
        : (s.tip
          ? '<div class="calc-smart tip" role="status"><svg class="ic"><use href="#i-info"/></svg><span>조금만 더하면 DELUXE(59,000원)로 전부 포함돼요</span></div>'
          : ''));
    return '<div class="calc-smart-slot">' + smart + '</div>' +
      '<div class="calc-sum-row"><div class="calc-sum-l">' +
        '<div class="calc-sum-top"><span class="calc-count">' + s.count + '개 선택됨</span><span class="calc-amount-lbl">예상 금액</span></div>' +
        '<div class="calc-amount-row">' +
          (s.capped ? '<s class="calc-was">' + fmtWon(s.subtotal) + '</s>' : '') +
          '<b class="calc-now">' + fmtWon(s.final) + '</b>' +
          (s.capped ? '<span class="calc-disc">DELUXE 자동 할인 적용</span>' : '') +
        '</div>' +
      '</div>' +
      '<div class="calc-btns">' +
        '<button class="calc-copy" type="button" data-action="calc-copy"><svg class="ic"><use href="#i-copy"/></svg>견적 복사</button>' +
        '<a class="calc-kakao" href="' + KAKAO + '" target="_blank" rel="noopener" data-action="calc-kakao" data-kakao="calc"><svg class="ic"><use href="#i-chat"/></svg>카톡 보내기 →</a>' +
      '</div></div>' +
      '<div class="calc-meta">' +
        '<button class="calc-view" type="button" data-action="calc-view">쇼룸에서 결과 보기 →</button>' +
        '<div class="calc-note">※ 기존 검증된 무료 봇 연동 기준이며, 자체 개발 봇·서버 부스트 유료 기능은 포함되지 않습니다.</div>' +
      '</div>';
  }

  function calcHTML() {
    const ccs = CALC_CC.map((c) => {
      const real = byId[c.id] || {};
      const on = state.concept === c.id;
      return '<button class="calc-cc' + (on ? ' on' : '') + '" type="button" data-action="calc-concept" data-id="' + c.id + '" aria-pressed="' + on + '">' +
        '<span class="cc-dot" style="background:' + (real.accent || '#888') + '"></span>' + esc(c.label) + '</button>';
    }).join('');
    const opts = CALC_OPTS.map((o) => {
      const on = isOpt(o.id);
      const full = o.label + (o.sub ? ' ' + o.sub : '');
      return '<label class="calc-item' + (on ? ' on' : '') + '">' +
        '<input type="checkbox" data-calc="' + o.id + '"' + (on ? ' checked' : '') + ' aria-label="' + esc(full) + '">' +
        '<span class="calc-box" aria-hidden="true">' + checkSvg() + '</span>' +
        '<span class="calc-name">' + esc(o.label) + (o.sub ? ' <em>' + esc(o.sub) + '</em>' : '') + '</span>' +
        '<span class="calc-plus">+' + fmtWon(o.price) + '</span>' +
      '</label>';
    }).join('');
    return '<div class="pr-body calc-body">' +
      '<div class="calc-top"><div class="calc-label">1. 컨셉 선택 <em>지금 보고 있는 컨셉이 자동 선택돼요</em></div><div class="calc-concepts" role="group" aria-label="컨셉 선택">' + ccs + '</div></div>' +
      '<div class="calc-opts"><div class="calc-label">2. 필요한 항목만 체크하세요 <em>체크하는 대로 쇼룸에 바로 반영</em></div>' +
      '<div class="calc-base"><span class="calc-fix">' + checkSvg() + '기본 포함</span><span class="calc-txt">' + esc(CALC_BASE.label) + '<small>체크 고정 · 해제할 수 없어요</small></span><span class="calc-price">' + fmtWon(CALC_BASE.price) + '</span></div>' +
      '<div class="calc-list" role="group" aria-label="추가 옵션">' + opts + '</div></div>' +
      '</div>' +
      '<div class="pr-foot calc-foot">' + calcFootHTML() + '</div>';
  }

  function priceHTML() {
    const tab = state.priceTab === 'plans' ? 'plans' : 'calc';
    const sub = tab === 'plans' ? '정찰제 3단계 · 상담은 오픈카톡 1:1' : '체크하는 대로 쇼룸에 바로 반영돼요';
    return '<div class="modal-ov" data-ov="1">' +
      '<div class="price-card ' + (tab === 'calc' ? 'is-calc' : 'is-plans') + '" role="dialog" aria-modal="true" aria-label="가격 · 작업 범위 안내">' +
      '<div class="pr-head"><div class="pr-head-top">' +
      '<div class="pr-logo"><svg class="ic"><use href="#i-tag"/></svg></div>' +
      '<div><div class="pr-title">가격 · 작업 범위 안내</div><div class="pr-sub">' + sub + '</div></div>' +
      '</div><button class="pr-close" type="button" data-action="close-modal" aria-label="닫기"><svg class="ic"><use href="#i-close"/></svg></button></div>' +
      '<div class="pr-tabs" role="tablist" aria-label="가격 안내 탭">' +
        '<button class="pr-tab' + (tab === 'calc' ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (tab === 'calc') + '" data-action="price-tab" data-tab="calc">만들어보기!</button>' +
        '<button class="pr-tab' + (tab === 'plans' ? ' on' : '') + '" type="button" role="tab" aria-selected="' + (tab === 'plans') + '" data-action="price-tab" data-tab="plans">정찰제 3단계</button>' +
      '</div>' +
      (tab === 'calc' ? calcHTML() : plansHTML()) +
      '</div></div>';
  }

  function structureHTML(cp) {
    const s = cp.structure;
    return '<div class="modal-ov" data-ov="1">' +
      '<div class="str-card" role="dialog" aria-modal="true" aria-label="' + esc(cp.tab) + ' 핵심 구조">' +
      '<div class="str-head"><div class="str-head-top">' +
      '<div class="rail-icon" style="background:' + cp.iconBg + '"><svg class="ic"><use href="#g-' + cp.icon + '"/></svg></div>' +
      '<div><div class="str-title">' + esc(cp.tab) + '</div><div class="str-sub">' + esc(cp.serverName) + ' · 이 컨셉 핵심 구조</div></div>' +
      '</div><button class="str-close" type="button" data-action="close-modal" aria-label="닫기"><svg class="ic"><use href="#i-close"/></svg></button></div>' +
      '<div class="str-body">' +
      '<div class="str-facts">' +
      '<div class="str-fact"><span>적합한 인원</span><b>' + esc(s.size) + '</b></div>' +
      '<div class="str-fact"><span>이용 키워드</span><b>' + esc(s.keyword) + '</b></div>' +
      '<div class="str-fact"><span>채널 구성</span><b>' + esc(channelCounts(cp)) + '</b></div>' +
      '</div>' +
      '<div class="str-setup">' + setupChips(cp).map((t) => '<span class="str-setup-chip">' + checkSvg() + '<span>' + esc(t) + '</span></span>').join('') + '</div>' +
      (isOpt('invite') ? '<div class="str-inv"><span class="str-inv-lead"><svg class="ic"><use href="#i-invite"/></svg>초대 링크별 자동 역할</span>' + inviteChips(cp).map((t) => '<span class="str-inv-chip">' + esc(t) + '</span>').join('') + '</div>' : '') +
      '<div class="str-sec"><h3>역할 단계 <em>위에서부터 권한이 달라요</em></h3><div class="str-roles">' +
      s.roles.map((r) => '<div class="str-role" style="--rc:' + r.color + '"><span class="str-role-dot"></span><div style="min-width:0"><div class="str-role-n">' + esc(r.name) + '</div><div class="str-role-d">' + esc(r.desc) + '</div></div></div>').join('') +
      '</div></div>' +
      '<div class="str-sec"><h3>공개 / 비공개 구조</h3><div class="str-zones">' +
      s.zones.map((z) => '<div class="str-zone' + (z.tone === 'lock' ? ' lock' : '') + '"><span class="zi">' + z.icon + '</span><div><div class="zl">' + esc(z.label) + '</div><div class="zd">' + esc(z.desc) + '</div></div></div>').join('') +
      '</div></div>' +
      '<div class="str-sec"><h3>추천 봇</h3><div class="str-bots">' +
      s.bots.map((b) => '<div class="str-bot"><span class="str-bot-ic" style="background:' + b.color + '">' + esc(b.name.slice(0, 1)) + '</span><div style="min-width:0"><div class="str-bot-n">' + esc(b.name) + '</div><div class="str-bot-d">' + esc(b.desc) + '</div></div></div>').join('') +
      '</div></div>' +
      '<div class="str-sec"><h3>핵심 포인트</h3><ul class="str-points">' +
      s.points.map((p) => '<li><svg class="ic"><use href="#i-check"/></svg><span>' + esc(p) + '</span></li>').join('') +
      '</ul></div>' +
      '</div>' +
      '<div class="str-foot">' +
      '<div class="str-hint">복붙할 필요 없이 <b>컨셉 이름만</b> 말씀해 주세요 (예: 랭크전클랜 / 모집서버) — 카톡에 <b>' + esc(cp.tab) + '</b> 라고 보내시면 바로 시작돼요.</div>' +
      '<div class="str-cta-row">' +
      '<button class="str-copy" type="button" data-action="copy-concept"><svg class="ic"><use href="#i-copy"/></svg>컨셉 이름 복사</button>' +
      '<a class="str-cta" href="' + KAKAO + '" target="_blank" rel="noopener"><svg class="ic"><use href="#i-chat"/></svg>이 구조 그대로 맞춤 제작 문의하기 (카톡 1:1)</a>' +
      '</div></div>' +
      '</div></div>';
  }

  /* ---------------- 티켓 신청서(모달 폼) 정의 ---------------- */
  const TICKET_FORMS = {
    apply: {
      title: '📝 클랜전 가입 신청서', sub: '4칸만 채우면 운영진만 볼 수 있는 비공개 티켓이 열려요.',
      bot: { name: 'Ticket Tool', tone: 5, initial: 'T' }, botColor: '#f0b232',
      channel: '📝ㅣ신청-0412', openTitle: '✅ 가입 신청서가 접수됐어요', openDesc: '운영진이 확인하는 대로 답장드려요. 보통 10분 ~ 1시간 안에 연락드립니다.',
      submit: '신청서 제출',
      fields: [
        { k: 'nick', label: '닉네임', ph: '게임 닉네임 (예: 밤의전설)', req: true, max: 20 },
        { k: 'pos', label: '포지션', ph: '예: 스나 / 라플 / 클러치', req: true, max: 30 },
        { k: 'book', label: '병영수첩', ph: '없으면 "없음"이라고 적어 주세요', req: true, max: 60 },
        { k: 'time', label: '접속시간', ph: '예: 평일 저녁 9시~12시 · 주말 상시', req: true, max: 60 }
      ]
    },
    merc: {
      title: '🛡️ 용병 신청서', sub: '클랜전 · 스크림 용병으로 참여할 정보를 적어 주세요.',
      bot: { name: 'Ticket Tool', tone: 5, initial: 'T' }, botColor: '#a78bfa',
      channel: '🛡️ㅣ용병-0413', openTitle: '✅ 용병 신청이 접수됐어요', openDesc: '운영진이 경기 일정과 함께 확인해서 답장드려요.',
      submit: '용병 신청',
      fields: [
        { k: 'nick', label: '닉네임', ph: '게임 닉네임', req: true, max: 20 },
        { k: 'pos', label: '포지션', ph: '예: 스나 / 라플', req: true, max: 30 },
        { k: 'time', label: '가능한 시간', ph: '예: 토·일 저녁 8시 이후', req: true, max: 60 }
      ]
    },
    verify: {
      title: '✅ 클랜장 인증 신청서', sub: '클랜 정보를 적으면 운영진이 확인 후 @인증 클랜장 배지를 드려요.',
      bot: { name: 'Ticket Tool', tone: 5, initial: 'T' }, botColor: '#2dd4bf',
      channel: '✅ㅣ인증-0414', openTitle: '✅ 클랜장 인증 신청이 접수됐어요', openDesc: '운영진 확인 후 @인증 클랜장 역할과 배지가 지급됩니다.',
      submit: '인증 신청',
      fields: [
        { k: 'clan', label: '클랜명', ph: '예: 달빛 기사단', req: true, max: 30 },
        { k: 'nick', label: '클랜장 닉네임', ph: '예: 밤의전설', req: true, max: 20 },
        { k: 'intro', label: '클랜 소개', ph: '한 줄 소개 (예: 주 3회 내전 · 20대 후반 친목)', req: true, max: 80 },
        { k: 'size', label: '현재 인원', ph: '예: 42명', req: true, max: 20 }
      ]
    },
    partner: {
      title: '🤝 제휴 신청서', sub: '제휴 조건을 적어 주시면 운영진이 순서대로 답장합니다.',
      bot: { name: 'Ticket Tool', tone: 5, initial: 'T' }, botColor: '#a78bfa',
      channel: '🤝ㅣ제휴-0415', openTitle: '✅ 제휴 문의가 접수됐어요', openDesc: '운영진이 확인 후 1~6시간 안에 답장드려요.',
      submit: '제휴 신청',
      fields: [
        { k: 'server', label: '서버명', ph: '예: 홍보 광장', req: true, max: 30 },
        { k: 'owner', label: '담당자', ph: '담당자 닉네임', req: true, max: 20 },
        { k: 'size', label: '서버 인원', ph: '예: 320명', req: true, max: 20 },
        { k: 'plan', label: '제휴 제안', ph: '예: 양쪽 홍보 채널 상단 고정 1주', req: true, max: 80 }
      ]
    },
    support: {
      title: '🎫 티켓 만들기', sub: '문의 내용을 적으면 운영진만 볼 수 있는 비공개 채널이 만들어져요.',
      bot: { name: 'Ticket Tool', tone: 5, initial: 'T' }, botColor: '#5865f2',
      channel: '🎫ㅣ티켓-0412', openTitle: '✅ 티켓이 열렸어요', openDesc: '운영진이 확인하는 대로 답장드려요.',
      submit: '제출',
      fields: [
        { k: 'subject', label: '제목', ph: '예: 역할이 안 바뀌어요', req: true, max: 60, area: false },
        { k: 'body', label: '내용', ph: '어떤 문제인지 자세히 적어 주세요.', req: true, max: 400, area: true }
      ]
    }
  };
  function ticketHTML(formId) {
    const f = TICKET_FORMS[formId] || TICKET_FORMS.support;
    const body = f.fields.map((fld) => {
      const id = 'tk_' + fld.k;
      const input = fld.area
        ? '<textarea class="tk-area" id="' + id + '" data-tk="' + fld.k + '" maxlength="' + (fld.max || 200) + '" placeholder="' + esc(fld.ph || '') + '"></textarea>'
        : '<input class="tk-input" id="' + id + '" data-tk="' + fld.k + '" type="text" maxlength="' + (fld.max || 60) + '" placeholder="' + esc(fld.ph || '') + '" autocomplete="off">';
      return '<div class="tk-field"><label class="tk-label" for="' + id + '">' + esc(fld.label) + (fld.req ? '<i>*</i>' : '') + '</label>' + input + '</div>';
    }).join('');
    return '<div class="modal-ov" data-ov="1">' +
      '<div class="tk-modal" role="dialog" aria-modal="true" aria-label="' + esc(f.title) + '">' +
      '<div class="tk-head"><div class="tk-title">' + esc(f.title) + '</div><div class="tk-sub">' + esc(f.sub) + '</div></div>' +
      '<button class="tk-close" type="button" data-action="close-modal" aria-label="닫기"><svg class="ic"><use href="#i-close"/></svg></button>' +
      '<div class="tk-body">' + body + '</div>' +
      '<div class="tk-foot"><button class="btn secondary" type="button" data-action="close-modal">취소</button><button class="btn primary" type="button" data-action="ticket-submit">' + esc(f.submit || '제출') + '</button></div>' +
      '</div></div>';
  }

  function renderModal() {
    document.body.classList.toggle('modal-open', !!state.modal);
    if (!state.modal) { modalRoot.classList.remove('open'); modalRoot.innerHTML = ''; return; }
    if (state.modal === 'structure') modalRoot.innerHTML = structureHTML(currentConcept());
    else if (state.modal === 'price') modalRoot.innerHTML = priceHTML();
    else if (state.modal === 'ticket') modalRoot.innerHTML = ticketHTML(state.ticketForm);
    modalRoot.classList.add('open');
    if (state.modal === 'ticket') {
      const inp = modalRoot.querySelector('.tk-body input, .tk-body textarea');
      if (inp) setTimeout(() => inp.focus(), 30);
    }
  }
  function closeModal() {
    if (!state.modal) return;
    state.modal = null;
    renderModal();
  }

  /* ---------------- 맞춤 견적 ↔ 쇼룸 실시간 반영 ---------------- */
  function applyCalcLive() {
    const cp = currentConcept();
    const prev = state.channel[cp.id];
    ensureChannel(cp);
    const moved = state.channel[cp.id] !== prev;
    if (state.before) { renderSetupStrip(); return; }
    renderSetupStrip();
    renderSidebar();
    renderMembers();
    renderHeader();
    renderChat({ top: moved });
  }
  function updateCalcUI() {
    const foot = modalRoot.querySelector('.calc-foot');
    if (foot) foot.innerHTML = calcFootHTML();
  }

  /* ---------------- 진입 안내 모달 ---------------- */
  function setBackgroundInert(on) {
    [appEl, kakaoFab, priceFab].forEach((el) => {
      if (!el) return;
      if (on) el.setAttribute('inert', ''); else el.removeAttribute('inert');
    });
    document.body.classList.toggle('notice-open', on);
  }
  function closeNotice() {
    if (!noticeRoot || !noticeRoot.classList.contains('open')) return;
    noticeRoot.classList.remove('open');
    setBackgroundInert(false);
  }

  /* ---------------- drawers ---------------- */
  function applyDrawer() {
    client.classList.toggle('menu-open', state.menuOpen);
    client.classList.toggle('members-open', state.membersOpen);
    client.classList.toggle('members-closed', state.membersClosed);
  }
  function closeDrawers() {
    state.menuOpen = false; state.membersOpen = false;
    applyDrawer();
  }

  /* ---------------- full render ---------------- */
  function renderAll(opts) {
    ensureChannel(currentConcept());
    applyDrawer();
    renderTabs();
    renderRail();
    renderSetupStrip();
    if (state.before) { renderBefore(); return; }
    renderSidebar();
    renderUserPanel();
    renderHeader();
    renderMembers();
    renderChat(opts || { top: true });
  }
  function refreshChat(keep) {
    const st = chatScroll.scrollTop, vs = voiceStage.scrollTop;
    renderHeader();
    if (keep === false) { renderChat({ top: true }); return; }
    renderChat({});
    chatScroll.scrollTop = st;
    voiceStage.scrollTop = vs;
  }

  /* ---------------- actions ---------------- */
  function switchConcept(id) {
    if (!byId[id]) return;
    if (state.concept === id) { closeDrawers(); return; }
    state.concept = id;
    state.voiceMuted = false; state.voiceDeaf = false; state.screenShare = false;
    ensureChannel(currentConcept());
    closeDrawers();
    renderAll({ top: true });
  }

  function selectChannel(id) {
    const cp = currentConcept();
    const ch = findChannel(cp, id);
    if (!ch) return;
    state.channel[cp.id] = id;
    state.forumPost[cp.id] = null;
    state.screenShare = false;
    closeDrawers();
    renderSidebar();
    renderHeader();
    renderChat({ top: ch.type === 'voice' ? false : true });
    if (ch.type === 'voice') voiceStage.scrollTop = 0;
  }

  function toggleCat(catId) {
    const cp = currentConcept();
    const set = state.collapsed[cp.id] || (state.collapsed[cp.id] = new Set());
    if (set.has(catId)) set.delete(catId); else set.add(catId);
    renderSidebar();
  }

  function handlePersonalRoom(cp, creatorCh) {
    // TempVoice: creator 채널 입장 → 내 전용 방 생성
    const cat = cp.categories.find((c) => c.channels.indexOf(creatorCh) >= 0);
    let room = cat.channels.find((c) => c.personal);
    if (!room) {
      room = {
        id: 'v_myroom', type: 'voice', personal: true, name: '쇼룸의 방',
        badge: '🔒 내 방', topic: 'TempVoice로 만든 개인 음성방 · 아무도 없으면 자동 삭제',
        limit: null, members: ['me'], speaking: [], owner: 'me', created: '오늘',
        soundboard: ['두둥탁', '짜잔', '박수', '우와', '에헴', '띠링']
      };
      cat.channels.push(room);
      toast('미리보기: TempVoice가 \'쇼룸의 방\'을 만들었어요');
    } else {
      toast('미리보기: 내 방 \'쇼룸의 방\'으로 입장합니다');
    }
    selectChannel(room.id);
  }

  function submitTicket() {
    const formId = state.ticketForm || 'support';
    const f = TICKET_FORMS[formId] || TICKET_FORMS.support;
    const vals = {};
    let firstBad = null;
    f.fields.forEach((fld) => {
      const el = modalRoot.querySelector('[data-tk="' + fld.k + '"]');
      const v = el ? el.value.trim() : '';
      vals[fld.k] = v;
      if (fld.req && !v && !firstBad) firstBad = { el, label: fld.label };
    });
    if (firstBad) {
      toast(firstBad.label + '을(를) 입력해 주세요');
      if (firstBad.el) firstBad.el.focus();
      return;
    }
    const cp = currentConcept();
    const seqs = cp._ticketSeq || (cp._ticketSeq = {});
    const n = seqs[formId] = (seqs[formId] || 0) + 1;
    const staff = cp.categories.find((c) => c.id === 'staff') || cp.categories[cp.categories.length - 1];
    const vis = visibleCategories(cp);
    const target = (staff && !isCategoryHidden(staff)) ? staff : (vis.length ? vis[0].cat : staff);
    const owner = cp.members.find((m) => ['admin', 'cm', 'op', 'mod'].indexOf(m.role) >= 0);
    const embFields = f.fields.map((fld) => ({ name: fld.label, value: vals[fld.k] || '—', inline: true }));
    embFields.push({ name: '문의자', value: ME.name, inline: true });
    embFields.push({ name: '담당', value: owner ? owner.name + ' (운영진)' : '운영진', inline: true });
    const ch = {
      id: 'ticket-' + formId + '-' + n, type: 'text', name: f.channel + (n > 1 ? ' (' + n + ')' : ''), badge: '🔒 비공개 티켓', locked: true, created: '오늘',
      topic: '비공개 티켓 — 문의자와 운영진만 볼 수 있어요',
      banner: '비공개 티켓 채널입니다 — 문의자와 운영진만 볼 수 있어요.',
      permText: '비공개 티켓 · 문의자와 운영진만 볼 수 있어요',
      messages: [
        {
          a: 'bot_ticket', t: '방금',
          embed: {
            color: f.botColor || '#57f287', author: { name: f.bot.name, bot: true, tone: f.bot.tone, initial: f.bot.initial },
            title: f.openTitle || '✅ 티켓이 열렸어요',
            desc: f.openDesc + '\n-# 이 채널은 문의자와 운영진만 볼 수 있어요.',
            fields: embFields,
            footer: { text: 'Ticket Tool · 해결되면 아래 버튼으로 닫아 주세요' }
          },
          components: [{ type: 'buttons', buttons: [{ label: '🔒 티켓 닫기', style: 'danger', toast: '티켓을 닫는 중입니다 (데모)' }] }]
        },
        { a: owner ? owner.id : cp.members[0].id, t: '방금', c: '접수 확인했습니다! 확인하는 대로 바로 답장드릴게요 :)' }
      ]
    };
    target.channels.push(ch);
    state.ticket = vals;
    state.modal = null;
    renderModal();
    closeDrawers();
    state.channel[cp.id] = ch.id;
    renderAll({ top: true });
    const sc = chatScroll;
    sc.scrollTop = sc.scrollHeight;
    const shown = visibleCategories(cp).some((v) => v.channels.indexOf(ch) >= 0);
    toast(shown ? '미리보기: 비공개 티켓 채널이 만들어졌어요' : '미리보기: 접수됐어요 — 운영진 전용 카테고리를 켜면 티켓이 보여요');
  }

  document.addEventListener('click', (ev) => {
    const el = ev.target.closest('[data-action]');
    if (!el) return;
    const action = el.dataset.action;
    const cp = currentConcept();

    if (action === 'notice-confirm') { closeNotice(); return; }
    if (action === 'concept') { switchConcept(el.dataset.id); return; }
    if (action === 'channel') {
      const ch = findChannel(cp, el.dataset.id);
      if (!ch) return;
      if (ch.creator) { handlePersonalRoom(cp, ch); return; }
      selectChannel(ch.id);
      return;
    }
    if (action === 'cat') { toggleCat(el.dataset.id); return; }
    if (action === 'menu') {
      state.menuOpen = !state.menuOpen;
      if (state.menuOpen) state.membersOpen = false;
      applyDrawer();
      return;
    }
    if (action === 'members') {
      if (isMobile()) {
        state.membersOpen = !state.membersOpen;
        if (state.membersOpen) state.menuOpen = false;
      } else {
        state.membersClosed = !state.membersClosed;
      }
      applyDrawer();
      if (state.before) beforeHeader(); else renderHeader();
      return;
    }
    if (action === 'scrim') { closeDrawers(); return; }
    if (action === 'toggle-before') { state.before = !state.before; closeDrawers(); renderAll({ top: true }); return; }
    if (action === 'open-price') { state.priceTab = 'calc'; state.modal = 'price'; renderModal(); return; }
    if (action === 'price-tab') { state.priceTab = el.dataset.tab === 'plans' ? 'plans' : 'calc'; renderModal(); return; }
    if (action === 'calc-concept') {
      const cid = el.dataset.id;
      if (byId[cid] && state.concept !== cid) {
        state.concept = cid;
        ensureChannel(currentConcept());
        renderAll({ top: true });
      }
      renderModal();
      return;
    }
    if (action === 'calc-copy') { copyText(calcCopyText(), '복사됐어요! 카톡에 붙여넣기만 하세요'); return; }
    if (action === 'calc-kakao') { copyText(calcCopyText(), '복사됐어요! 카톡에 붙여넣기만 하세요'); return; }
    if (action === 'calc-view') { state.modal = null; renderModal(); toast('바뀐 쇼룸에 바로 반영됐어요'); return; }
    if (action === 'structure') { state.modal = 'structure'; renderModal(); return; }
    if (action === 'close-modal') { closeModal(); return; }
    if (action === 'copy-concept') {
      const txt = cp.tab + ' 컨셉으로 문의드려요';
      copyText(txt, '\'' + cp.structure.keyword + '\' 컨셉 문구가 복사됐어요 — 카톡에 붙여 넣어 주세요');
      return;
    }
    if (action === 'toast' || action === 'tv') { previewToast(el.dataset.toast); return; }

    if (action === 'role') {
      const sel = state.roleSel[cp.id] || (state.roleSel[cp.id] = new Set());
      const key = el.dataset.group + ':' + el.dataset.opt;
      if (sel.has(key)) sel.delete(key); else sel.add(key);
      refreshChat();
      return;
    }
    if (action === 'poll') {
      const i = parseInt(el.dataset.i, 10);
      if (state.pollMe === i) { state.pollMe = null; toast('투표를 취소했어요 (데모)'); }
      else { state.pollMe = i; toast('투표 완료! (데모) — 다시 누르면 바꿀 수 있어요'); }
      refreshChat();
      return;
    }
    if (action === 'vote') {
      const id = el.dataset.id, dir = el.dataset.dir;
      if (!id) return;
      if (state.votes[id] === dir) { delete state.votes[id]; toast('찬반 투표를 취소했어요 (데모)'); }
      else { state.votes[id] = dir; toast(dir === 'up' ? '👍 찬성에 투표했어요 (데모)' : '👎 반대에 투표했어요 (데모)'); }
      refreshChat();
      return;
    }
    if (action === 'party-join') {
      if (state.partyJoined) return;
      state.partyJoined = true;
      refreshChat();
      toast('참여 완료! 인원이 8 / 10명으로 바뀌었어요 (데모)');
      return;
    }
    if (action === 'attend') {
      if (state.attend) return;
      state.attend = true;
      refreshChat();
      toast('출석 완료! 오늘 11번째 · 연속 4일 (데모)');
      return;
    }
    if (action === 'music') {
      const cmd = el.dataset.cmd;
      if (cmd === 'toggle') { state.music.playing = !state.music.playing; toast(state.music.playing ? '미리보기: 노래를 다시 재생합니다' : '미리보기: 노래를 일시정지했습니다'); refreshChat(); }
      else if (cmd === 'shuffle') { state.music.shuffle = !state.music.shuffle; toast(state.music.shuffle ? '미리보기: 셔플 켜짐' : '미리보기: 셔플 꺼짐'); refreshChat(); }
      else if (cmd === 'loop') { state.music.loop = !state.music.loop; toast(state.music.loop ? '미리보기: 한 곡 반복 켜짐' : '미리보기: 반복 꺼짐'); refreshChat(); }
      else if (cmd === 'next') { state.music.pos = 0; toast('미리보기: 다음 곡 \'여행\'으로 넘어갑니다'); refreshChat(); }
      else if (cmd === 'prev') { state.music.pos = 0; toast('미리보기: 이전 곡으로 돌아갑니다'); refreshChat(); }
      return;
    }
    if (action === 'react') {
      const key = el.dataset.key;
      if (state.reactions[key]) delete state.reactions[key]; else state.reactions[key] = true;
      refreshChat();
      return;
    }
    if (action === 'ticket-open') { state.ticketForm = el.dataset.form || 'support'; state.modal = 'ticket'; renderModal(); return; }
    if (action === 'ticket-submit') { submitTicket(); return; }
    if (action === 'forum-post') {
      state.forumPost[cp.id] = el.dataset.id;
      renderChat({ top: true });
      return;
    }
    if (action === 'forum-back') {
      state.forumPost[cp.id] = null;
      renderChat({ top: false });
      return;
    }
    if (action === 'forum-solve') {
      state.solved[el.dataset.id] = true;
      refreshChat();
      toast('해결됨으로 표시했어요 — 태그가 \'질문\'에서 \'해결됨\'으로 바뀝니다 (데모)');
      return;
    }

    if (action === 'mic') {
      state.voiceMuted = !state.voiceMuted;
      renderUserPanel();
      toast(state.voiceMuted ? '마이크가 음소거되었습니다 (데모)' : '마이크가 켜졌습니다 (데모)');
      const ch = currentChannel(cp);
      if (ch.type === 'voice') refreshChat();
      return;
    }
    if (action === 'deafen') {
      state.voiceDeaf = !state.voiceDeaf;
      if (state.voiceDeaf) state.voiceMuted = true;
      renderUserPanel();
      toast(state.voiceDeaf ? '헤드셋 소리를 껐습니다 (데모)' : '헤드셋 소리를 켰습니다 (데모)');
      const ch = currentChannel(cp);
      if (ch.type === 'voice') refreshChat();
      return;
    }
    if (action === 'vmic') {
      state.voiceMuted = !state.voiceMuted;
      renderUserPanel(); refreshChat();
      toast(state.voiceMuted ? '마이크가 음소거되었습니다 (데모)' : '마이크가 켜졌습니다 (데모)');
      return;
    }
    if (action === 'vdeaf') {
      state.voiceDeaf = !state.voiceDeaf;
      if (state.voiceDeaf) state.voiceMuted = true;
      renderUserPanel(); refreshChat();
      toast(state.voiceDeaf ? '헤드셋 소리를 껐습니다 (데모)' : '헤드셋 소리를 켰습니다 (데모)');
      return;
    }
    if (action === 'vscreen') {
      state.screenShare = !state.screenShare;
      refreshChat();
      toast(state.screenShare ? '미리보기: 화면 공유를 시작했습니다' : '미리보기: 화면 공유를 중지했습니다');
      return;
    }
    if (action === 'vsound') {
      const ch = currentChannel(cp);
      const now = isSoundOpen(cp, ch);
      if (!ch.soundboard) ch.soundboard = DEFAULT_SOUNDS.slice();
      state.soundOpen[ch.id] = !now;
      refreshChat();
      return;
    }
    if (action === 'sound') {
      const name = el.dataset.name;
      el.classList.add('hit');
      setTimeout(() => el.classList.remove('hit'), 260);
      toast('미리보기: 사운드보드 \'' + name + '\' 재생');
      return;
    }
    if (action === 'vleave') {
      const first = cp.categories[0].channels.find((c) => c.type === 'text') || cp.categories[0].channels[0];
      state.screenShare = false;
      state.channel[cp.id] = first.id;
      closeDrawers();
      renderSidebar(); renderHeader(); renderChat({ top: true });
      toast('음성방에서 나왔어요 (데모)');
      return;
    }
    if (action === 'vc-member') {
      const ch = findChannel(cp, el.dataset.speakingCh);
      if (ch) selectChannel(ch.id);
      return;
    }
    if (action === 'attach') { toast('미리보기: 파일 첨부 창이 열립니다'); return; }
    if (action === 'settings') { toast('미리보기: 사용자 설정 창이 열립니다'); return; }
    if (action === 'rail-add') { toast('미리보기: 새 서버 만들기 창이 열립니다'); return; }
    if (action === 'home') { toast('왼쪽 서버 아이콘에서 5가지 컨셉을 바꿔 볼 수 있어요'); return; }
  });

  modalRoot.addEventListener('click', (ev) => {
    if (ev.target && ev.target.dataset && ev.target.dataset.ov === '1') closeModal();
  });

  /* 맞춤 견적 체크박스 — 체크 상태를 쇼룸에 즉시 반영 */
  document.addEventListener('change', (ev) => {
    const input = ev.target && ev.target.closest ? ev.target.closest('input[data-calc]') : null;
    if (!input) return;
    calcOn[input.dataset.calc] = input.checked;
    const item = input.closest('.calc-item');
    if (item) item.classList.toggle('on', input.checked);
    applyCalcLive();
    updateCalcUI();
  });

  document.addEventListener('keydown', (ev) => {
    if (ev.key === 'Escape') { closeModal(); closeDrawers(); }
    if ((ev.key === 'Enter' || ev.key === ' ') && ev.target && ev.target.dataset && ev.target.dataset.action === 'toast') {
      ev.preventDefault(); ev.target.click();
    }
  });

  /* ---------------- timers ---------------- */
  setInterval(() => {
    if (!state.music.playing) return;
    state.music.pos = (state.music.pos + 1) % MUSIC_DUR;
    const fill = document.getElementById('musicFill');
    const cur = document.getElementById('musicCur');
    if (fill && cur) {
      fill.style.width = ((state.music.pos / MUSIC_DUR) * 100).toFixed(2) + '%';
      cur.textContent = fmtTime(state.music.pos);
    }
  }, 1000);

  setInterval(() => {
    speakerSlot++;
    applySpeaking();
  }, 2600);

  /* Discord 타임스탬프 실시간 갱신 (30초) */
  setInterval(hydrateTimestamps, 30000);

  /* ---------------- init ---------------- */
  /* 일부 멤버만 사진 아바타 사용 (나머지는 Discord 기본 Clyde 아바타) */
  const AV_PHOTOS = {
    rank: { cheongram: 'assets/img/cat.jpg', byeolha: 'assets/img/sunset.jpg', noeul: 'assets/img/night.jpg', danho: 'assets/img/coffee.jpg' },
    clanwar: { ilse: 'assets/img/cat.jpg', baekjeon: 'assets/img/coffee.jpg', jeokto: 'assets/img/gaming.jpg', pungun: 'assets/img/night.jpg' },
    recruit: { gaon: 'assets/img/desk.jpg', narae: 'assets/img/laptop.jpg', sbbyeol: 'assets/img/books.jpg', yeoul: 'assets/img/sunset.jpg' },
    promo: { lapis: 'assets/img/night.jpg', bora: 'assets/img/coffee.jpg', sori: 'assets/img/gaming.jpg', pureun: 'assets/img/sunset.jpg' },
    community: { goeun: 'assets/img/sunset.jpg', dasom: 'assets/img/books.jpg', harin: 'assets/img/cat.jpg', chorok: 'assets/img/coffee.jpg' }
  };
  CONCEPTS.forEach((cp) => {
    cp.memberIndex = {};
    cp.members.forEach((m) => { cp.memberIndex[m.id] = m; });
    const ph = AV_PHOTOS[cp.id] || {};
    Object.keys(ph).forEach((id) => { if (cp.memberIndex[id]) cp.memberIndex[id].photo = ph[id]; });
    cp.roleIndex = {};
    cp.roles.forEach((r) => { cp.roleIndex[r.id] = r; });
    ensureChannel(cp);
    state.collapsed[cp.id] = new Set();
  });
  state.concept = CONCEPTS[0].id;
  renderAll({ top: true });
  if (noticeRoot) {
    noticeRoot.classList.add('open');
    setBackgroundInert(true);
    const card = noticeRoot.querySelector('.notice-card');
    if (card) setTimeout(() => card.focus({ preventScroll: true }), 50);
  }
})();
