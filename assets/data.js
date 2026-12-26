/* 디코 세팅 공방 — 쇼룸 데모 데이터 v4 (랭크전클랜 · 클랜전클랜 · 모집서버 · 홍보서버 · 커뮤니티)
   모든 인물·서버·메시지·초대코드는 가상의 예시이며, 실제 무료 봇·디스코드 내장 기능 기준입니다. */
(function () {
  const TONES = [
    ['#5865f2', '#7b86ff'],
    ['#eb459e', '#ff82c0'],
    ['#23a55a', '#5fe08e'],
    ['#f0b232', '#ffd166'],
    ['#e67e22', '#ffab5c'],
    ['#9b59b6', '#c78cf0'],
    ['#1abc9c', '#5eead4'],
    ['#ed4245', '#ff7d7d'],
    ['#3ba55c', '#8ef0a8'],
    ['#4e9cf5', '#93c5ff'],
    ['#7688f2', '#a5b4fc'],
    ['#d97706', '#fbbf24']
  ];

  const M = (id, name, role, tone, status, extra) => Object.assign({ id, name, role, tone, status }, extra || {});

  /* ---------- TempVoice 15버튼 패널 ---------- */
  const TV_ITEMS = [
    ['✏️ 이름 변경', '방 이름 변경창이 열립니다'],
    ['👥 인원 제한', '인원 제한 설정창이 열립니다'],
    ['🔢 인원수 변경', '방 인원수 변경창이 열립니다'],
    ['🔒 방 잠금', '방 잠금 설정이 적용됩니다'],
    ['🔓 잠금 해제', '방 잠금이 해제됩니다'],
    ['👑 소유자 이전', '소유자 이전 창이 열립니다'],
    ['✉️ 초대하기', '초대할 멤버 선택창이 열립니다'],
    ['🚫 차단하기', '차단할 멤버 선택창이 열립니다'],
    ['🎚️ 음질 설정', '음질 설정창이 열립니다'],
    ['📝 상태 메시지', '상태 메시지 입력창이 열립니다'],
    ['📍 지역 설정', '음성 지역 설정창이 열립니다'],
    ['🔔 알림 설정', '알림 설정창이 열립니다'],
    ['🧹 빈방 정리', '빈 방 정리가 실행됩니다'],
    ['🗑️ 방 삭제', '방 삭제 확인창이 열립니다'],
    ['🔄 새로고침', '방 설정이 새로고침됩니다']
  ];
  function tvComponents() {
    const rows = [];
    for (let i = 0; i < TV_ITEMS.length; i += 5) {
      rows.push({
        type: 'buttons',
        buttons: TV_ITEMS.slice(i, i + 5).map((b) => ({ label: b[0], style: 'secondary', action: 'tv', toast: b[1] }))
      });
    }
    return rows;
  }
  function tvPanel(desc, note) {
    return {
      color: '#23a55a',
      author: { name: 'TempVoice', bot: true, tone: 2, initial: 'T' },
      title: '🎛️ TempVoice 방 설정 패널',
      desc,
      fields: note ? [{ name: '사용 순서', value: note }] : [],
      footer: { text: 'TempVoice · 버튼을 눌러 보면 미리보기 안내가 뜹니다 (데모)' }
    };
  }

  /* ---------- 운영 로그 6스레드 (운영진 전용) ---------- */
  function logThreads(rows, footerText) {
    return {
      color: '#ed4245',
      author: { name: '운영 로그', icon: '🧵' },
      title: '🧵 운영 로그 스레드 (6개)',
      desc: '자동으로 스레드가 열려 기록돼요. 스레드는 **운영진만** 열람할 수 있습니다.',
      fields: rows.map((r, i) => ({ name: r[0], value: r[1], inline: i < 6 })),
      footer: { text: footerText || '운영 로그 · 운영진만 볼 수 있는 채널' }
    };
  }
  /* ---------- ServerStats 현황판 (📊 통계) ---------- */
  function statsEmbed(fields, note) {
    return {
      color: '#4e9cf5',
      author: { name: 'ServerStats', bot: true, tone: 9, initial: 'S' },
      title: '📊 서버 현황',
      fields: fields.map((f, i) => ({ name: f[0], value: f[1], inline: i < 4 })),
      footer: { text: note || 'ServerStats · 5분마다 자동 갱신' }
    };
  }

  /* =========================================================
     1. 랭크전클랜  (탭: 랭크전 / 파란 포인트)
     ========================================================= */
  const rank = {
    id: 'rank',
    home: 'welcome',
    tab: '랭크전클랜',
    tabShort: '랭크전',
    serverName: '티어업 클랜',
    serverSub: '솔랭 · 파랭 · 내전 성장형 클랜',
    icon: 'rank',
    iconBg: 'linear-gradient(140deg, #10275e 0%, #2f6fe0 55%, #8bb8ff 100%)',
    accent: '#4e9cf5',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'cm', name: '클랜마스터', color: '#f0b232' },
      { id: 'op', name: '운영진', color: '#f23f43' },
      { id: 'mem', name: '랭커', color: '#4e9cf5' },
      { id: 'new', name: '신입', color: '#3ba55c' },
      { id: 'guest', name: '게스트', color: '#e67e22' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('cheongram', '청람', 'cm', 3, 'online', { statusText: '오늘 솔랭 10판 각' }),
      M('danho', '단호', 'op', 7, 'online', { statusText: '내전 팀짜기 준비 중' }),
      M('byeolha', '별하', 'op', 6, 'online', { statusText: '신입 온보딩 안내 중' }),
      M('morae', '모래', 'op', 4, 'dnd', { statusText: '내전 진행 중' }),
      M('yuwol', '유월', 'mem', 0, 'online'),
      M('sandeul', '산들', 'mem', 1, 'online'),
      M('noeul', '노을', 'mem', 5, 'idle', { statusText: '게임 중' }),
      M('iseul', '이슬', 'mem', 1, 'online'),
      M('dodam', '도담', 'mem', 3, 'online'),
      M('haedeun', '해든', 'mem', 4, 'online'),
      M('raon', '라온', 'mem', 2, 'online'),
      M('gyeoul', '겨울', 'mem', 8, 'idle'),
      M('haram', '하람', 'new', 9, 'online'),
      M('sodam', '소담', 'new', 5, 'online'),
      M('guest1', '손님', 'guest', 4, 'online'),
      M('guest2', '지나가던', 'guest', 9, 'idle'),
      M('bot_seyo', '세요', 'bot', 0, 'online', { bot: true, initial: '세' }),
      M('bot_temp', 'TempVoice', 'bot', 2, 'online', { bot: true, initial: 'T' }),
      M('bot_pick', '픽가드', 'bot', 7, 'online', { bot: true, initial: '픽' }),
      M('bot_stats', 'ServerStats', 'bot', 9, 'online', { bot: true, initial: 'S' })
    ],
    offlineCount: 9,
    categories: [
      {
        id: 'stats', name: '│──【 📊 서버 현황 】──│', channels: [
          {
            id: 'stats', type: 'text', name: '📊ㅣ전체-인원 48 · 통화-중 5', badge: '🌐 누구나 보기', created: '2026. 12. 25.',
            topic: 'ServerStats 자동 갱신 — 전체 인원 · 통화 중 · 오늘 가입',
            messages: [
              {
                a: 'bot_stats', t: '오늘 오후 8:00',
                embed: statsEmbed([
                  ['👥 전체 인원', '**48명**'],
                  ['🔊 통화 중', '**5명**'],
                  ['🆕 오늘 가입', '1명'],
                  ['⚔️ 이번 주 내전', '3회']
                ], 'ServerStats · 5분마다 자동 갱신 · 채널 이름 숫자도 함께 바뀌어요'),
                reactions: [{ e: '📊', n: 2 }]
              },
              { a: 'bot_stats', t: '오늘 오후 8:05', c: '📊 통계가 갱신됐어요 — 전체 인원 48명 · 통화 중 5명' }
            ]
          }
        ]
      },
      {
        id: 'info', name: '│──【 📌 시작하기 】──│', channels: [
          {
            id: 'welcome', type: 'text', name: '🎉ㅣ환영-안내', badge: '🌐 누구나 보기', created: '2026. 12. 25.',
            topic: '티어업 클랜 첫 방문 안내 · 서버 가이드 + 온보딩 질문 미리보기',
            messages: [
              {
                a: 'cheongram', t: '오늘 오후 6:40',
                embed: {
                  color: '#4e9cf5', author: { name: '티어업 클랜 · 운영진', icon: '🎯' },
                  title: '티어업 클랜에 오신 걸 환영해요',
                  desc: '솔랭·파랭·내전으로 **티어를 올려 가는** 성장형 클랜이에요.\n아래 3가지만 하면 바로 합류 준비 끝!',
                  fields: [
                    { name: '1️⃣ 서버 가이드', value: '{{c|공지·규칙}} → {{c|하이라이트-클립}} → {{c|내전-모집}} 순서로 읽어 보세요.\n2분이면 충분해요.' },
                    { name: '2️⃣ 온보딩 질문 3개에 답하기', value: '서버에 들어오면 나오는 **온보딩 질문**에 답하면 역할과 채널이 자동으로 열려요.\n질문 미리보기는 아래 메시지에 있어요 👇' },
                    { name: '3️⃣ 오늘 내전 참가하기', value: '매일 밤 9시 내전 5:5 — {{c|내전-모집}}에서 ✅만 누르면 돼요.' },
                    { name: '🧩 이 서버에 세팅된 것', value: '역할 3중 권한 잠금 · TempVoice 자동 음성방 · 세요 전적·팀짜기 · 픽가드 건의함 · ServerStats 현황판 · 포럼 갤러리 클립' }
                  ],
                  footer: { text: '티어업 클랜 · 2026. 12. 25. 기준' }
                },
                reactions: [{ e: '👋', n: 14 }, { e: '🎯', n: 9 }]
              },
              { system: true, c: '청람 님이 이 메시지를 고정했습니다.' },
              {
                a: 'danho', t: '오늘 오후 6:44',
                embed: {
                  color: '#5865f2', author: { name: '티어업 클랜 · 온보딩', icon: '🧭' },
                  title: '🧭 온보딩 질문 미리보기 (3문항)',
                  desc: '새 멤버가 서버에 들어오면 아래 질문에 답하게 됩니다.\n지금은 미리보기라 버튼을 눌러 보기만 해도 돼요.',
                  fields: [
                    { name: 'Q1. 어떻게 오셨어요?', value: '솔랭 · 파랭 / 내전 / 구경' },
                    { name: 'Q2. 주로 접속하는 시간대는?', value: '저녁 6~10시 / 밤 10시~새벽 / 주말 위주' },
                    { name: 'Q3. 관심 있는 포지션은?', value: '스나 / 라플 / 클러치 / 올라운드' }
                  ],
                  footer: { text: '온보딩 질문 · 답하면 역할과 채널이 자동으로 열려요 (데모)' }
                },
                components: [
                  { type: 'buttons', buttons: [
                    { label: '🎯 솔랭·파랭', style: 'primary', toast: '온보딩 답변: 솔랭·파랭 — 랭크 채널이 열려요 (데모)' },
                    { label: '⚔️ 내전', style: 'secondary', toast: '온보딩 답변: 내전 — 내전 알림 역할이 붙어요 (데모)' },
                    { label: '👀 구경', style: 'secondary', toast: '온보딩 답변: 구경 — 공개 채널만 보여요 (데모)' }
                  ] },
                  { type: 'buttons', buttons: [
                    { label: '🌙 저녁 6~10시', style: 'secondary', toast: '온보딩 답변: 저녁 시간대 — 저녁 내전 알림 (데모)' },
                    { label: '🌃 밤 10시~새벽', style: 'secondary', toast: '온보딩 답변: 심야 시간대 — 심야 내전 알림 (데모)' },
                    { label: '📅 주말 위주', style: 'secondary', toast: '온보딩 답변: 주말 시간대 — 주말 내전 알림 (데모)' }
                  ] },
                  { type: 'buttons', buttons: [
                    { label: '🔭 스나', style: 'secondary', toast: '온보딩 답변: 스나 — @스나 역할 (데모)' },
                    { label: '💥 라플', style: 'secondary', toast: '온보딩 답변: 라플 — @라플 역할 (데모)' },
                    { label: '🤝 클러치', style: 'secondary', toast: '온보딩 답변: 클러치 — @클러치 역할 (데모)' },
                    { label: '🌐 올라운드', style: 'secondary', toast: '온보딩 답변: 올라운드 — @올라운드 역할 (데모)' }
                  ] }
                ]
              },
              { a: 'haram', t: '오늘 오후 7:22', c: '방금 왔는데 내전 처음이에요! 해도 되나요?', reactions: [{ e: '👋', n: 4 }] },
              { a: 'byeolha', t: '오늘 오후 7:23', c: '{{u|하람}} 당연하죠! {{c|내전-모집}}에 ✅ 누르고 {{v|내전 대기실}}에 오시면 돼요' }
            ]
          },
          {
            id: 'notice', type: 'text', name: '📢ㅣ공지·규칙', badge: '🌐 누구나 보기', created: '2026. 12. 25.',
            topic: '클랜 공지 + 규칙 개정 (바뀐 규칙은 초록/빨강 표시)',
            messages: [
              {
                a: 'cheongram', t: '오늘 오후 7:00',
                embed: {
                  color: '#4e9cf5', author: { name: '클랜마스터 청람', tone: 3 },
                  title: '📢 12월 5주차 공지 + 규칙 개정 안내',
                  desc: '연말 내전 일정과 **규칙 개정**을 알려드려요.\n바뀐 부분은 **초록(+)**, 지운 부분은 **빨강(−)**으로 표시했어요.\n-# 마지막 개정: 2026. 12. 25. · 문의는 운영진 DM이나 건의함으로',
                  fields: [
                    { name: '🗓️ 이번 주 일정', value: '· **금 21:00** 내전 5:5 ({{c|내전-모집}})\n· **토 20:00** 랭커 교류전\n· **일 21:00** 시즌 보상 정산' },
                    { name: '📝 규칙 개정 (12. 25. 적용)', value: '```diff\n- 규칙 위반은 경고 없이 바로 추방\n- 랭크 점수 3000 이상만 가입 가능\n- 내전 불참 2회면 자동 탈퇴\n+ 위반 1차 경고 → 2차 24시간 음소거 → 3차 추방\n+ 랭크 점수 제한 없음 · 주 1회 내전 참석만 지켜 주세요\n+ 불참은 전날까지 미리 말하면 횟수에서 빠집니다\n```' },
                    { name: '📌 꼭 지켜 주세요', value: '· 마이크 욕설 · 비하 금지 (픽가드 자동 기록)\n· 내전 중 이탈 금지 — 시작 전 접속 확인\n· 광고 · 타 서버 홍보 금지' }
                  ],
                  footer: { text: '클랜마스터 청람 · 2026. 12. 25. 개정' }
                },
                reactions: [{ e: '✅', n: 17 }, { e: '📌', n: 5 }]
              },
              { system: true, c: '청람 님이 이 메시지를 고정했습니다.' },
              { a: 'danho', t: '오늘 오후 7:04', c: '이번 주 금요일 내전은 연말이라 저녁 9시에 딱 한 번만 돌립니다!' },
              { a: 'yuwol', t: '오늘 오후 7:06', c: '규칙 바뀐 거 좋네요 ㅋㅋ 주 1회면 부담 없어요', reactions: [{ e: '👍', n: 3 }] },
              { a: 'iseul', t: '오늘 오후 7:08', c: '신입도 금요일 내전 바로 들어갈 수 있는 거죠?' },
              { a: 'byeolha', t: '오늘 오후 7:09', c: '넹 9시까지 {{v|내전 대기실}}에만 오시면 돼요' }
            ]
          }
        ]
      },
      {
        id: 'play', name: '│──【 🔥 활동 】──│', channels: [
          {
            id: 'highlight', type: 'forum', view: 'gallery', name: '🔥ㅣ하이라이트-클립', badge: '👥 랭커', created: '2026. 12. 25.', unread: true,
            topic: '포럼 갤러리 뷰 — 스나 · 라플 · 클러치 명장면 모음',
            posts: [
              {
                id: 'r1', title: '스나 1:3 클러치 — 오늘 최고의 한 판', tags: ['스나', '클러치'], author: 'noeul', t: '오늘 오후 8:40',
                snippet: '마지막 3명 남았는데 교전 각을 못 잡길래 반대로 돌았더니 다 잡았어요.',
                body: [
                  '마지막 3명 남았는데 다들 한 방향만 보고 있더라고요. 반대로 크게 돌아서 각을 만들었더니 연달아 잡혔습니다.',
                  '이 클립 보시고 각 잡는 타이밍 댓글로 공유해 주세요 🔭'
                ],
                img: 'assets/img/gaming.jpg',
                reactions: [{ e: '🔥', n: 12 }, { e: '👏', n: 5 }],
                replies: [
                  { a: 'danho', t: '오늘 오후 8:44', c: '마지막 한 명은 진짜 아슬아슬했네요 ㅋㅋ' },
                  { a: 'dodam', t: '오늘 오후 8:46', c: '이거 내전에서도 똑같이 써먹어야겠다' }
                ]
              },
              {
                id: 'r2', title: '라플 연사 한 탄창으로 4킬', tags: ['라플'], author: 'sandeul', t: '오늘 오후 8:12',
                snippet: '탄 관리만 잘하면 라플도 충분히 쓸 만하네요. 감도는 그대로입니다.',
                body: [
                  '라플로 4킬 뽑았어요. 한 탄창 안에 끝내려고 붙는 각을 최대한 좁혔습니다.',
                  '요즘 라플 쓰시는 분들 감도 어떻게 두시나요?'
                ],
                img: 'assets/img/arcade.jpg',
                reactions: [{ e: '💥', n: 9 }, { e: '😮', n: 3 }],
                replies: [
                  { a: 'iseul', t: '오늘 오후 8:15', c: '탄 관리 진짜 깔끔하네요' }
                ]
              },
              {
                id: 'r3', title: '내전 5:5 마지막 라운드 클러치', tags: ['클러치', '스나'], author: 'dodam', t: '오늘 오후 7:30',
                snippet: '2:4로 밀리던 마지막 라운드, 남은 둘이서 뒤집었습니다.',
                body: [
                  '2:4로 밀리던 마지막 라운드에서 남은 둘이서 뒤집었어요.',
                  '팀원들이 브리핑해 준 각이 딱 맞아떨어졌습니다.'
                ],
                img: 'assets/img/night.jpg',
                reactions: [{ e: '🔥', n: 7 }, { e: '🏆', n: 4 }],
                replies: [
                  { a: 'cheongram', t: '오늘 오후 7:34', c: '이 라운드가 오늘의 명장면이에요 👏' }
                ]
              },
              {
                id: 'r4', title: '에임 감도 바꾸고 3판 연속 1위', tags: ['스나', '라플'], author: 'iseul', t: '오늘 오후 6:55',
                snippet: '어제 조언해 주신 대로 감도를 낮췄더니 바로 결과가 나왔어요.',
                body: [
                  '어제 내전에서 조언해 주신 대로 감도를 조금 낮췄어요.',
                  '3판 연속 1위라 기분 좋습니다 ㅋㅋ'
                ],
                img: 'assets/img/sunset.jpg',
                reactions: [{ e: '👍', n: 6 }, { e: '🎯', n: 3 }],
                replies: [
                  { a: 'yuwol', t: '오늘 오후 6:58', c: '감도 몇으로 바꾸셨어요? 저도 해볼래요' }
                ]
              },
              {
                id: 'r5', title: '동점 상황 1초 남기고 터진 클러치', tags: ['클러치'], author: 'yuwol', t: '오늘 오후 6:20',
                snippet: '정말 1초 남기고 마지막 한 명 잡았습니다. 손은 떨렸어요.',
                body: [
                  '동점 상황에서 시간이 1초 남았을 때 마지막 한 명을 잡았어요.',
                  '내전에서 이런 장면 나오면 바로 클립 올려 주세요!'
                ],
                img: 'assets/img/gaming.jpg',
                reactions: [{ e: '🤯', n: 5 }],
                replies: [
                  { a: 'noeul', t: '오늘 오후 6:24', c: '시간 보면서 쏘는 거 진짜 어려운데 대단' }
                ]
              }
            ]
          },
          {
            id: 'match', type: 'text', name: '⚔️ㅣ내전-모집', badge: '👥 랭커', created: '2026. 12. 25.', unread: true, mentions: 2,
            topic: '매일 밤 9시 내전 5:5 · 참가 신청은 고정 양식으로',
            sticky: {
              title: '고정된 양식 — 내전 참가 신청',
              body: '📋 [내전 참가 신청 양식]\n· 날짜 / 시간 : 오늘 21:00 (5:5)\n· 참여 닉네임 : (예: 노을)\n· 주 포지션 : 스나 / 라플 / 클러치\n· 팀 배정 : 랜덤 (세요 팀짜기)\n\n👉 아래 ✅ 를 누르면 참가 완료!',
              note: '양식만 깔끔하게 쓰고 잡담은 내전 시작 후 음성방에서 나눠요.'
            },
            messages: [
              {
                a: 'danho', t: '오늘 오후 8:42',
                embed: {
                  color: '#e67e22', author: { name: '내전 관리 · 단호', icon: '⚔️' },
                  title: '🌙 오늘 밤 9시 내전 5:5 — 3자리 남았어요',
                  desc: '아래 **참가하기**를 누르면 명단에 올라가고, 시작 전에 {{v|내전 대기실}}에 모여 주세요.\n시작까지 **<t:1798372800:R>**',
                  fields: [
                    { name: '일시', value: '<t:1798372800:f>', inline: true },
                    { name: '시작까지', value: '**<t:1798372800:R>**', inline: true },
                    { name: '인원', value: '7 / 10명', inline: true, id: 'party-count' },
                    { name: '방식', value: '세요 랜덤 팀짜기 · 랜덤 맵', inline: true },
                    { name: '팀 방', value: '{{v|블루팀 5}} / {{v|레드팀 5}} (9시 정각 공개)', inline: true }
                  ],
                  footer: { text: '참가하기를 누르면 명단에 올라가요 · 내전 시작 <t:1798372800:R>' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '⚔️ 참가하기', style: 'primary', action: 'party-join' },
                  { label: '👥 명단 보기', style: 'secondary', toast: '참가 명단: 청람 · 단호 · 별하 · 모래 · 유월 · 산들 · 노을 (7명)' }
                ] }],
                reactions: [{ e: '⚔️', n: 7 }]
              },
              { a: 'yuwol', t: '오늘 오후 8:44', c: '저 9시 5분쯤 들어가도 되나요?' },
              { a: 'danho', t: '오늘 오후 8:45', c: '넵 그 정도는 OK요. 9시 10분까지 자리 비면 다음 분께 넘어갑니다' },
              { a: 'gyeoul', t: '오늘 오후 8:47', c: '오늘은 스나로 갑니다 🔭', reactions: [{ e: '👍', n: 2 }] }
            ]
          },
          {
            id: 'bot-cmd', type: 'text', opt: 'bots', name: '🤖ㅣ봇-명령어', badge: '🌐 누구나 보기', created: '2026. 12. 25.',
            topic: '세요 — 전적 조회 · 팀짜기 · 대룰맵 · 티어',
            messages: [
              {
                a: 'bot_seyo', t: '오늘 오후 6:30', c: '안녕하세요! **세요**입니다. 채팅창에 아래 명령어를 그대로 쳐 보세요.',
                embed: {
                  color: '#5865f2', author: { name: '세요', bot: true, tone: 0, initial: '세' },
                  title: '세요 명령어',
                  desc: '**`세요 전적 닉네임`** — 최근 5판 전적 요약\n**`세요 팀짜기 10`** — 참여자 랜덤 5:5 팀 분배\n**`세요 대룰맵`** — 맵 · 모드 랜덤 추첨\n**`세요 티어 닉네임`** — 현재 랭크 티어 조회',
                  footer: { text: '세요 · 운영진이 등록한 명령어' }
                }
              },
              {
                a: 'bot_seyo', compact: true, t: '오늘 오후 6:31',
                embed: {
                  color: '#4e9cf5', author: { name: '세요 전적 조회 결과', bot: true, tone: 0, initial: '세' },
                  title: '🌙 노을님의 최근 전적',
                  fields: [
                    { name: '최근 5판', value: '승 · 승 · 패 · 승 · 승', inline: true },
                    { name: '평균 킬', value: '16.4', inline: true },
                    { name: 'K/D', value: '2.05', inline: true },
                    { name: '승률 (최근 20판)', value: '**68%**', inline: true }
                  ],
                  footer: { text: '세요 · 방금' }
                },
                reactions: [{ e: '🔥', n: 4 }]
              },
              {
                a: 'bot_seyo', t: '오늘 오후 8:50',
                embed: {
                  color: '#5865f2', author: { name: '세요', bot: true, tone: 0, initial: '세' },
                  title: '🎲 팀짜기 결과 (5 : 5)',
                  desc: '**블루팀** — 청람, 유월, 산들, 도담, 하람\n**레드팀** — 단호, 별하, 모래, 노을, 이슬',
                  footer: { text: '세요 · `세요 팀짜기 10` 으로 다시 뽑기' }
                }
              },
              { a: 'dodam', t: '오늘 오후 8:51', c: '팀짜기 결과가 매번 공평하네요 ㅋㅋ' }
            ]
          }
        ]
      },
      {
        id: 'voice', name: '│──【 🔊 음성 채널 】──│', channels: [
          { id: 'v_wait', type: 'voice', name: '🔊ㅣ내전 대기실', badge: '👥 랭커', topic: '내전 시작 전 대기 · 9시 정각에 팀 방으로 이동', limit: 10, members: ['sandeul', 'gyeoul', 'haram'], speaking: ['sandeul'], created: '2026. 12. 25.' },
          { id: 'v_blue', type: 'voice', name: '🔵ㅣ블루팀 5', badge: '👥 랭커', topic: '블루팀 전용 · 정원 5명', limit: 5, members: ['cheongram', 'byeolha', 'yuwol', 'dodam', 'haedeun'], speaking: ['byeolha', 'dodam'], created: '2026. 12. 25.' },
          { id: 'v_red', type: 'voice', name: '🔴ㅣ레드팀 5', badge: '👥 랭커', topic: '레드팀 전용 · 정원 5명', limit: 5, members: ['danho', 'morae', 'noeul', 'iseul', 'raon'], speaking: ['danho', 'noeul'], created: '2026. 12. 25.' }
        ]
      },
      {
        id: 'personal', name: '│──【 🎛️ 개인 음성방 】──│', channels: [
          {
            id: 'room-set', type: 'text', name: '🎛️ㅣ방-설정', badge: '👥 랭커', created: '2026. 12. 25.',
            topic: '방을 만든 뒤 여기서 설정하세요 (TempVoice 버튼 15개)',
            messages: [
              {
                a: 'bot_temp', t: '오늘 오후 6:00',
                embed: tvPanel(
                  '**내가 만든 음성방**의 설정을 여기서 바꿀 수 있어요.\n방 이름 · 인원수 · 잠금부터 소유자 이전까지 — 버튼은 **방 소유자**에게만 보입니다.\n\n아래 버튼 15개는 방을 막 만들었을 때 모든 소유자에게 같은 순서로 보여요.',
                  '1. {{v|방-만들기}}에 입장\n2. 아래 버튼으로 방 설정\n3. 방에 아무도 없으면 자동으로 삭제'
                ),
                components: tvComponents()
              },
              { a: 'sandeul', t: '오늘 오후 6:04', c: '연습 방 하나 만들어서 스나만 연습할 때 씁니다 ㅋㅋ', reactions: [{ e: '👍', n: 2 }] }
            ]
          },
          { id: 'v_create', type: 'voice', creator: true, name: '➕ㅣ방-만들기', topic: '입장하면 내 전용 음성방이 만들어져요' }
        ]
      },
      {
        id: 'staff', name: '│──【 🔒 운영진 전용 】──│', channels: [
          {
            id: 'suggest', type: 'text', name: '📮ㅣ건의함', badge: '🔒 운영진 전용', locked: true, created: '2026. 12. 25.',
            topic: 'PickGuard 익명 건의 — 👍 찬성 / 👎 반대로 운영진이 결정해요',
            banner: '운영진 전용 채널입니다 — 운영진 · 클랜마스터만 볼 수 있어요.',
            permText: '운영진 전용 — 접수된 건의의 찬반 투표와 처리 결과를 확인해요',
            messages: [
              {
                a: 'bot_pick', t: '오늘 오후 7:20',
                embed: {
                  kind: 'vote', id: 'rank-vote-1', color: '#ed4245',
                  author: { name: 'PickGuard', bot: true, tone: 7, initial: '픽' },
                  title: '💡 건의 #24 — 내전 시작 시간 30분 앞당기기',
                  desc: '9시 시작이면 끝이 늦어서 다음 날 피곤해요. **8시 30분**으로 앞당기면 어떨까요?',
                  up: 11, down: 3, status: 'accepted',
                  footer: { text: 'PickGuard · 익명 건의 #24 · 상태: 수락 · 12. 24. 반영' }
                }
              },
              {
                a: 'bot_pick', t: '오늘 오후 7:24',
                embed: {
                  kind: 'vote', id: 'rank-vote-2', color: '#ed4245',
                  author: { name: 'PickGuard', bot: true, tone: 7, initial: '픽' },
                  title: '💡 건의 #25 — 파랭 전용 채널 추가',
                  desc: '파랭만 모여서 팀 짜는 채널이 따로 있으면 좋겠어요.',
                  up: 4, down: 6, status: 'rejected', reason: '인원이 적어 랭크 채널 하나로 통합',
                  footer: { text: 'PickGuard · 익명 건의 #25 · 상태: 거절' }
                }
              },
              {
                a: 'bot_pick', t: '오늘 오후 7:28',
                embed: {
                  kind: 'vote', id: 'rank-vote-3', color: '#ed4245',
                  author: { name: 'PickGuard', bot: true, tone: 7, initial: '픽' },
                  title: '💡 건의 #26 — 주말 낮 내전 추가 개설',
                  desc: '주말 오후 2시에 가볍게 내전 한 판 더 돌리면 좋겠습니다.',
                  up: 6, down: 2, status: 'review', need: 10,
                  footer: { text: 'PickGuard · 익명 건의 #26 · 상태: 검토 중' }
                }
              },
              { a: 'danho', t: '오늘 오후 7:40', c: '24번은 이번 주 금요일부터 8시 30분으로 적용해요' }
            ]
          },
          {
            id: 'logs', type: 'text', name: '📋ㅣ운영-로그', badge: '🔒 운영진 전용', locked: true, created: '2026. 12. 25.',
            topic: '가입 · 제재 · 내전 결과 · 수정 요청 기록 — 스레드 6개',
            banner: '운영진 전용 채널입니다 — 운영진 · 클랜마스터만 볼 수 있어요.',
            permText: '운영진 전용 — 운영진 · 클랜마스터만 볼 수 있어요',
            messages: [
              {
                a: 'cheongram', t: '오늘 오후 7:50',
                embed: logThreads([
                  ['🧾 제재-기록', '4건 · 최근: 도배 1차 경고'],
                  ['🎫 가입-신청', '3건 · 최근: 하람 (승인)'],
                  ['⚔️ 내전-결과', '7건 · 최근: 12.26 블루 3 : 2 레드'],
                  ['🛠️ 수정-요청', '2건 · 최근: 내전 채널명 변경'],
                  ['💡 건의-처리', '3건 · 최근: #24 수락'],
                  ['🔔 신고-확인', '1건 · 최근: 욕설 신고 처리 완료']
                ], '운영 로그 · 운영진 4명만 볼 수 있는 채널')
              },
              { a: 'danho', t: '오늘 오후 7:55', c: '금요일 내전 결과는 결과 스레드에 올려 둘게요' },
              { a: 'cheongram', t: '오늘 오후 7:58', c: '하람 님 가입 승인 완료 — 신입 → 랭커 승급은 1주일 뒤에 확인하죠' }
            ]
          }
        ]
      }
    ],
    structure: {
      size: '30~80명', fit: '솔랭 · 파랭 · 내전으로 티어를 올리는 성장형 클랜', keyword: '랭크전클랜',
      channels: '',
      setup: [
        { t: '역할 3중 권한 분리', tag: 'perm' },
        { t: 'TempVoice 자동 음성방', tag: 'voice' },
        { t: '세요 전적 · 팀짜기 · 대룰맵', tag: 'bots' },
        { t: '초대 링크별 자동 역할', tag: 'invite' },
        { t: '커스텀 이모지 12종', tag: 'emoji' },
        { t: '운영진 관리 가이드 · 7일 A/S', tag: 'care' }
      ],
      roles: [
        { name: '클랜마스터', color: '#f0b232', desc: '1명 · 서버 소유자' },
        { name: '운영진', color: '#f23f43', desc: '공지 · 내전 운영 · 제재' },
        { name: '랭커', color: '#4e9cf5', desc: '클랜원 · 내전 · 클립 열람' },
        { name: '신입', color: '#3ba55c', desc: '가입 직후 · 온보딩 진행 중' },
        { name: '게스트', color: '#e67e22', desc: '공개 구역만 열람' },
        { name: '봇', color: '#949ba4', desc: '세요 · TempVoice · 픽가드 · ServerStats' }
      ],
      zones: [
        { icon: '🌐', label: '누구나 공개', tone: 'open', desc: '📊ㅣ전체-인원 48 · 통화-중 5 · 🎉ㅣ환영-안내 · 📢ㅣ공지·규칙' },
        { icon: '🔓', label: '랭커 공개', tone: 'open', desc: '🔥ㅣ하이라이트-클립 · ⚔️ㅣ내전-모집 · 🤖ㅣ봇-명령어 · 🔊ㅣ내전 대기실 · 🔵ㅣ블루팀 5 · 🔴ㅣ레드팀 5 · 🎛️ㅣ방-설정' },
        { icon: '🔒', label: '운영진 비공개', tone: 'lock', desc: '📮ㅣ건의함 · 📋ㅣ운영-로그 — 운영진 · 클랜마스터만 보입니다' }
      ],
      bots: [
        { name: '세요', color: '#5865f2', desc: '전적 조회 · 팀짜기 · 대룰맵 · 티어' },
        { name: 'TempVoice', color: '#23a55a', desc: '개인 음성방 자동 생성 · 15버튼 설정 패널' },
        { name: '픽가드 (PickGuard)', color: '#ed4245', desc: '익명 건의함 찬반 투표 · 제재 자동 기록' },
        { name: 'ServerStats', color: '#4e9cf5', desc: '전체 인원 · 통화 중 현황 자동 갱신' }
      ],
      points: [
        '스나 / 라플 / 클러치 태그가 붙는 포럼 갤러리 클립 보관함',
        '스티키 양식 + 실시간 카운트다운으로 매일 밤 내전 모집',
        '블루팀 · 레드팀 5인 전용 방 + TempVoice 자유 음성방'
      ]
    }
  };

  /* =========================================================
     2. 클랜전클랜  (탭: 클랜전 / 붉은·오렌지 포인트)
     ========================================================= */
  const clanwar = {
    id: 'clanwar',
    home: 'welcome',
    tab: '클랜전클랜',
    tabShort: '클랜전',
    serverName: '대룰 전장',
    serverSub: '클랜전 · 스크림 · 대룰맵 특화 클랜',
    icon: 'swords',
    iconBg: 'linear-gradient(140deg, #5a1a10 0%, #d9482a 55%, #ffa066 100%)',
    accent: '#ff7a45',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'cm', name: '클랜장', color: '#f0b232' },
      { id: 'op', name: '운영진', color: '#f23f43' },
      { id: 'main', name: '주전', color: '#ff7a45' },
      { id: 'sub', name: '예비', color: '#4e9cf5' },
      { id: 'merc', name: '용병', color: '#a78bfa' },
      { id: 'new', name: '신입', color: '#3ba55c' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('ilse', '일세', 'cm', 0, 'online', { statusText: '다음 클랜전 준비 중' }),
      M('gangcheol', '강철', 'op', 7, 'online', { statusText: '용병 모집 확인 중' }),
      M('baekjeon', '백전', 'op', 4, 'online'),
      M('jeokto', '적토', 'main', 8, 'online', { statusText: '전술 브리핑 작성 중' }),
      M('cheongryong', '청룡', 'main', 2, 'online'),
      M('hyeonmu', '현무', 'main', 5, 'online'),
      M('jujak', '주작', 'main', 6, 'online'),
      M('pungun', '풍운', 'main', 1, 'online'),
      M('noemyeong', '뇌명', 'main', 3, 'online'),
      M('girin', '기린', 'sub', 9, 'idle'),
      M('haechi', '해치', 'sub', 4, 'online'),
      M('merc1', '표류', 'merc', 5, 'online'),
      M('merc2', '나그네', 'merc', 9, 'online'),
      M('new1', '새벽달', 'new', 2, 'online'),
      M('new2', '첫발', 'new', 6, 'online'),
      M('bot_ticket', 'Ticket Tool', 'bot', 5, 'online', { bot: true, initial: 'T' }),
      M('bot_temp', 'TempVoice', 'bot', 2, 'online', { bot: true, initial: 'T' }),
      M('bot_pick', '픽가드', 'bot', 7, 'online', { bot: true, initial: '픽' }),
      M('bot_stats', 'ServerStats', 'bot', 9, 'online', { bot: true, initial: 'S' })
    ],
    offlineCount: 5,
    categories: [
      {
        id: 'stats', name: '│──【 📊 서버 현황 】──│', channels: [
          {
            id: 'stats', type: 'text', name: '📊ㅣ전체-인원 64 · 통화-중 6', badge: '🌐 누구나 보기', created: '2026. 12. 24.',
            topic: 'ServerStats 자동 갱신 — 전체 인원 · 통화 중 · 클랜전 전적',
            messages: [
              {
                a: 'bot_stats', t: '오늘 오후 8:00',
                embed: statsEmbed([
                  ['👥 전체 인원', '**64명**'],
                  ['🔊 통화 중', '**6명**'],
                  ['🏆 클랜전 전적', '12승 4패'],
                  ['🎯 다음 클랜전', '<t:1798974000:R>']
                ], 'ServerStats · 5분마다 자동 갱신 · 전적은 결과 게시판과 연동'),
                reactions: [{ e: '📊', n: 2 }]
              }
            ]
          }
        ]
      },
      {
        id: 'info', name: '│──【 📌 가입·안내 】──│', channels: [
          {
            id: 'welcome', type: 'text', name: '🎉ㅣ환영-안내', badge: '🌐 누구나 보기', created: '2026. 12. 24.',
            topic: '대룰 전장 첫 방문 안내 · 클랜전 클랜 소개',
            messages: [
              {
                a: 'ilse', t: '오늘 오후 6:30',
                embed: {
                  color: '#ff7a45', author: { name: '대룰 전장 · 운영진', icon: '⚔️' },
                  title: '대룰 전장에 오신 걸 환영합니다',
                  desc: '클랜전 · 스크림 · 대룰맵을 전문으로 돌리는 **경쟁 클랜**이에요.\n가입 신청서는 4칸이면 끝나요.',
                  fields: [
                    { name: '1️⃣ 가입 규칙 확인', value: '{{c|가입-규칙}}에서 조건을 확인해 주세요.' },
                    { name: '2️⃣ 가입 신청서 작성', value: '{{c|가입-티켓}}에서 **신청서 모달**을 열어 4칸만 채우면 돼요.' },
                    { name: '3️⃣ 클랜전 일정 확인', value: '{{c|클랜전-일정}}에 다음 경기와 **실시간 카운트다운**이 있어요.' },
                    { name: '🧩 이 서버에 세팅된 것', value: '역할 3중 권한 분리 · 가입·용병 신청서 티켓 · 클랜전 일정 카운트다운 · 결과 포럼 · 전술 브리핑 비공개 · TempVoice 연습방' }
                  ],
                  footer: { text: '대룰 전장 · 2026. 12. 24. 기준' }
                },
                reactions: [{ e: '👋', n: 11 }, { e: '⚔️', n: 8 }]
              },
              { a: 'gangcheol', t: '오늘 오후 6:34', c: '용병으로 잠깐 참여하시는 분들은 {{c|용병-대기실}}에 한 줄만 남겨 주세요!' }
            ]
          },
          {
            id: 'join-rule', type: 'text', name: '📜ㅣ가입-규칙', badge: '🌐 누구나 보기', created: '2026. 12. 24.',
            topic: '클랜전 클랜 가입 조건 · 개정 전/후 비교',
            messages: [
              {
                a: 'ilse', t: '오늘 오후 6:20',
                embed: {
                  color: '#ff7a45', author: { name: '대룰 전장 · 운영진', icon: '📜' },
                  title: '📜 가입 규칙 (12. 24. 개정)',
                  desc: '바뀐 규칙은 **초록(+)**, 지운 규칙은 **빨강(−)**으로 표시했어요.\n-# 개정 사유: 연말 시험 기간 반영 · 문의는 가입-티켓으로',
                  fields: [
                    { name: '개정 전 → 개정 후', value: '```diff\n- 병영수첩 인증 필수 — 없으면 가입 불가\n- 주 3회 이상 클랜전 참석 필수\n- 용병은 운영진 추천이 있어야 신청 가능\n+ 병영수첩은 선택 — 없어도 스크림 참가 가능\n+ 주 1회 이상 참석 + 클랜전 전날 참석 투표만 지켜 주세요\n+ 용병은 누구나 신청 — 클랜전 당일 18시까지 모집\n```' },
                    { name: '기본 조건', value: '· 만 15세 이상 · 마이크 사용 가능\n· 클랜전 전날 **참석 투표**에 꼭 답해 주세요' },
                    { name: '활동 기준', value: '· 주 1회 이상 클랜전 · 스크림 참석\n· 2주 이상 무단 미접속 시 운영진 확인 후 정리' },
                    { name: '가입 방법', value: '{{c|가입-티켓}}에서 **가입 신청서 작성** → 운영진이 24시간 안에 확인' }
                  ],
                  footer: { text: '운영진 · 2026. 12. 24. 기준' }
                },
                reactions: [{ e: '📌', n: 5 }]
              },
              { a: 'baekjeon', t: '오늘 오후 6:26', c: '병영수첩 없어도 된다니까 신청하시는 분들이 확 늘었네요' }
            ]
          },
          {
            id: 'join-ticket', type: 'text', name: '🎟️ㅣ가입-티켓', badge: '🌐 누구나 보기', created: '2026. 12. 24.',
            topic: '가입 신청서 모달 → 운영진만 볼 수 있는 비공개 티켓',
            messages: [
              {
                a: 'ilse', t: '오늘 오후 6:10',
                embed: {
                  color: '#f0b232', author: { name: '대룰 전장 · 운영진', icon: '🎟️' },
                  title: '🎟️ 클랜전 가입 신청서',
                  desc: '아래 **가입 신청서 작성** 버튼을 누르면 모달이 열립니다.\n**4칸**만 채우면 운영진만 볼 수 있는 비공개 티켓이 자동으로 열려요.',
                  fields: [
                    { name: '작성 항목', value: '닉네임 · 포지션 · 병영수첩 · 접속시간', inline: true },
                    { name: '처리', value: '확인 후 24시간 안에 @주전 · @예비 지급', inline: true },
                    { name: '열리는 곳', value: '운영진만 보는 비공개 티켓 채널', inline: true }
                  ],
                  footer: { text: 'Ticket Tool · 모달 신청서 → 비공개 티켓 채널 자동 생성 (데모)' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '📝 가입 신청서 작성', style: 'primary', action: 'ticket-open', form: 'apply' },
                  { label: '📜 가입 규칙 먼저 보기', style: 'secondary', action: 'channel', id: 'join-rule' }
                ] }]
              },
              { a: 'gangcheol', t: '오늘 오후 6:12', c: '신청서 쓰면 보통 10분 안에 답장드려요!' }
            ]
          }
        ]
      },
      {
        id: 'battle', name: '│──【 ⚔️ 클랜전 】──│', channels: [
          {
            id: 'schedule', type: 'text', name: '⚔️ㅣ클랜전-일정', badge: '👥 클랜전', created: '2026. 12. 24.', unread: true, mentions: 1,
            topic: '클랜전 · 스크림 일정 — 시작까지 실시간 카운트다운',
            messages: [
              {
                a: 'ilse', t: '오늘 오후 8:10',
                embed: {
                  color: '#ff7a45', author: { name: '대룰 전장 · 클랜전 일정', icon: '⚔️' },
                  title: '⚔️ 1월 첫 클랜전 — vs 달빛 기사단',
                  desc: '대룰맵 **3판 2선승** · 출전 명단은 전날 저녁에 확정돼요.\n시작까지 **<t:1798974000:R>**',
                  fields: [
                    { name: '일시', value: '<t:1798974000:f>', inline: false },
                    { name: '시작까지', value: '**<t:1798974000:R>**', inline: true },
                    { name: '상대', value: '달빛 기사단 (스크림 3승 1패)', inline: true },
                    { name: '형식', value: '대룰맵 · 3판 2선승', inline: true },
                    { name: '출전 명단', value: '주전 6명 + 예비 2명', inline: true },
                    { name: '집결', value: '{{v|전술회의실}} · 경기 20분 전', inline: true }
                  ],
                  footer: { text: '참석 여부는 아래 버튼으로 · 경기 시작 <t:1798974000:R>' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '✅ 참석 가능', style: 'success', toast: '참석 투표 완료! 전날 밤까지 받아요 (데모)' },
                  { label: '❌ 불참', style: 'danger', toast: '불참으로 표시했어요 — 대체 인원을 운영진이 정해요 (데모)' },
                  { label: '📋 출전 명단 보기', style: 'secondary', toast: '출전 명단: 적토 · 청룡 · 현무 · 주작 · 풍운 · 뇌명 + 예비 기린 · 해치' }
                ] }],
                reactions: [{ e: '⚔️', n: 12 }, { e: '✅', n: 8 }]
              },
              {
                a: 'ilse', t: '오늘 오후 8:14',
                embed: {
                  color: '#e67e22', author: { name: '대룰 전장 · 스크림 일정', icon: '📅' },
                  title: '📅 이번 주 스크림 일정',
                  fields: [
                    { name: '화요일 21:00', value: '스크림 5판 · **<t:1798545600:R>**', inline: true },
                    { name: '목요일 21:00', value: '대룰맵 연습 · **<t:1798632000:R>**', inline: true },
                    { name: '일요일 20:00', value: '클랜전 vs 달빛 기사단 · **<t:1798974000:R>**', inline: true }
                  ],
                  footer: { text: '일정은 바뀔 수 있어요 · 변경되면 이 채널에 공지' }
                }
              },
              { a: 'jeokto', t: '오늘 오후 8:20', c: '이번 상대는 스크림을 많이 돌려서 대룰맵 준비 꼭 해야 합니다' },
              { a: 'pungun', t: '오늘 오후 8:22', c: '1번 맵은 제가 브리핑할게요. {{c|전술-브리핑}}에 정리합니다' }
            ]
          },
          {
            id: 'results', type: 'forum', name: '🏆ㅣ클랜전-결과', badge: '👥 클랜전', created: '2026. 12. 24.',
            topic: '클랜전 · 스크림 결과 기록 — 태그 승리 / 패배 / 대룰맵',
            posts: [
              {
                id: 'cw1', title: 'vs 유성 클랜 — 3 : 1 승리', tags: ['승리', '대룰맵'], author: 'ilse', t: '오늘 오후 7:40',
                snippet: '1맵을 내줬지만 2~4맵 대룰맵을 다 잡았습니다. 적토님 클러치가 컸어요.',
                body: ['1맵은 상대 피지선이라 아쉽게 내줬고, 2~4맵 대룰맵을 모두 잡았습니다.', '특히 3맵에서 적토님의 1:2 클러치가 경기 흐름을 바꿨어요. 다음 경기도 이 흐름 그대로 갑시다!'],
                reactions: [{ e: '🏆', n: 10 }, { e: '🔥', n: 5 }],
                replies: [{ a: 'jeokto', t: '오늘 오후 7:44', c: '2맵 각이 좋아서 편하게 쐈습니다' }]
              },
              {
                id: 'cw2', title: 'vs 새벽별 — 1 : 3 패배', tags: ['패배'], author: 'gangcheol', t: '오늘 오후 6:10',
                snippet: '스크림에서 1:3으로 졌습니다. 대룰맵 밴픽에서 밀린 게 컸어요.',
                body: ['스크림 5판 중 1판만 가져왔습니다.', '대룰맵 밴픽에서 상대를 못 막은 게 컸어요. 다음엔 1·2픽을 먼저 고정하는 연습을 해야겠습니다.'],
                reactions: [{ e: '💪', n: 6 }],
                replies: [{ a: 'baekjeon', t: '오늘 오후 6:14', c: '밴픽만 고치면 다음엔 이길 수 있어요' }]
              },
              {
                id: 'cw3', title: '스크림 5판 — 4승 1패 기록', tags: ['승리'], author: 'ilse', t: '오늘 오후 5:30',
                snippet: '어제 스크림 5판 4승 1패. A팀·B팀 모두 좋은 모습 보여줬습니다.',
                body: ['어제 스크림 5판 4승 1패로 마무리했어요.', 'A팀은 초반 교전이, B팀은 후반 운영이 좋았습니다.'],
                reactions: [{ e: '🎉', n: 9 }],
                replies: []
              },
              {
                id: 'cw4', title: '1월 대룰맵 정리 (밴픽 순서 포함)', tags: ['대룰맵'], author: 'jeokto', t: '오늘 오후 4:50',
                snippet: '다음 달 자주 나오는 대룰맵 5개와 우리 픽 순서를 정리했습니다.',
                body: ['대룰맵 5개와 우리 픽 순서를 정리했어요.', '1픽은 항상 우리 피지선, 2픽은 중앙 거점으로 고정합시다. 자세한 브리핑은 전술 채널에 올릴게요.'],
                reactions: [{ e: '📌', n: 4 }],
                replies: []
              }
            ]
          },
          {
            id: 'merc', type: 'text', name: '🛡️ㅣ용병-대기실', badge: '🌐 누구나 보기', created: '2026. 12. 24.',
            topic: '클랜전 · 스크림에 잠깐 합류할 용병 모집 · 대기',
            messages: [
              {
                a: 'gangcheol', t: '오늘 오후 7:00',
                embed: {
                  color: '#a78bfa', author: { name: '대룰 전장 · 용병 모집', icon: '🛡️' },
                  title: '🛡️ 용병 대기실 — 이번 클랜전 2자리',
                  desc: '이번 클랜전에 함께할 **용병 2자리**를 모집합니다.\n**용병 신청**을 누르면 신청서 모달이 열려요.',
                  fields: [
                    { name: '모집 인원', value: '2명', inline: true },
                    { name: '조건', value: '마이크 필수 · 대룰맵 경험자 우대', inline: true },
                    { name: '혜택', value: '승리 시 @용병 역할 유지 + 다음 클랜전 우선 초대', inline: true }
                  ],
                  footer: { text: '용병 링크로 들어오면 @용병 역할이 자동으로 붙어요 (데모)' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '🛡️ 용병 신청', style: 'primary', action: 'ticket-open', form: 'merc' },
                  { label: '📅 가능 시간 보기', style: 'secondary', toast: '용병 가능 시간: 평일 21시 이후 · 주말 상시 (데모)' }
                ] }]
              },
              { a: 'merc1', t: '오늘 오후 7:08', c: '오늘 저녁 가능합니다! 스나 됩니다' },
              { a: 'baekjeon', t: '오늘 오후 7:09', c: '환영해요! 경기 전까지 {{v|용병-음성방}}으로 와 주세요' },
              { a: 'merc2', t: '오늘 오후 7:12', c: '저도 주말 일요일 가능해요', reactions: [{ e: '👍', n: 2 }] }
            ]
          },
          {
            id: 'tactics', type: 'text', name: '🧠ㅣ전술-브리핑', badge: '🔒 주전 전용', locked: true, created: '2026. 12. 24.',
            topic: '클랜전 전술 · 대룰맵 브리핑 — 주전 · 운영진만 열람',
            banner: '주전 · 운영진 전용 채널입니다 — 예비 · 용병은 볼 수 없어요.',
            permText: '주전 · 운영진 전용 — 예비 · 용병은 볼 수 없어요',
            messages: [
              {
                a: 'jeokto', t: '오늘 오후 8:30',
                embed: {
                  color: '#ff7a45', author: { name: '전술 브리핑 · 적토', icon: '🧠' },
                  title: '🧠 vs 달빛 기사단 — 대룰맵 3판 브리핑',
                  fields: [
                    { name: '1번 맵 (우리 피지선)', value: '· A·B팀 **분리 진입** — A팀은 왼쪽 언덕, B팀은 중앙\n· 첫 30초는 스킬 아끼고 교전 각만 확인' },
                    { name: '2번 맵 (상대 피지선)', value: '· 초반 러시 1회로 상대 진영 확인 후 **역습**\n· 적토가 첫 픽을 따면 바로 밀어붙이기' },
                    { name: '3번 맵 (중앙 거점)', value: '· 거점 선점 후 **시간 끌기** — 2:0으로 끝내기\n· 뇌명 · 주작은 뒤쪽 각 담당' }
                  ],
                  footer: { text: '전술은 경기 전날 23시까지 수정 · 주전 전원 확인 필수' }
                },
                reactions: [{ e: '🧠', n: 6 }]
              },
              {
                a: 'ilse', t: '오늘 오후 8:36',
                embed: {
                  color: '#ed4245', author: { name: '전술 변경 사항', icon: '✏️' },
                  title: '✏️ 2번 맵 브리핑 수정 (12. 26.)',
                  fields: [
                    { name: '수정 내용', value: '```diff\n- 2번 맵은 A팀만 진입하고 B팀은 대기\n+ 2번 맵은 A·B팀 동시에 양쪽에서 진입\n- 초반 러시는 하지 않음\n+ 초반 러시 1회로 상대 진영 확인 후 역습\n```' }
                  ],
                  footer: { text: '일세 · 경기 전날 23시 이전까지 수정 가능' }
                }
              },
              { a: 'cheongryong', t: '오늘 오후 8:40', c: '2번 맵 수정 확인했습니다' }
            ]
          }
        ]
      },
      {
        id: 'voice', name: '│──【 🔊 음성 채널 】──│', channels: [
          { id: 'v_meet', type: 'voice', name: '🔊ㅣ전술회의실', badge: '👥 주전', topic: '클랜전 전날 전술 회의 · 경기 20분 전 집결', limit: 8, members: ['ilse', 'baekjeon'], speaking: ['ilse'], created: '2026. 12. 24.' },
          { id: 'v_teamA', type: 'voice', name: '🔊ㅣA팀', badge: '👥 주전', topic: 'A팀 전용 · 대룰맵 A안 담당', limit: 5, members: ['jeokto', 'cheongryong', 'hyeonmu', 'jujak', 'pungun'], speaking: ['jeokto', 'hyeonmu'], created: '2026. 12. 24.' },
          { id: 'v_teamB', type: 'voice', name: '🔊ㅣB팀', badge: '👥 주전', topic: 'B팀 전용 · 대룰맵 B안 담당', limit: 5, members: ['gangcheol', 'noemyeong', 'girin', 'haechi', 'new1'], speaking: ['gangcheol', 'noemyeong'], created: '2026. 12. 24.' },
          { id: 'v_merc', type: 'voice', name: '🔊ㅣ용병-음성방', badge: '🛡️ 용병', topic: '용병 대기 · 경기 시작 전 합류', limit: 4, members: ['merc1', 'merc2'], speaking: ['merc1'], created: '2026. 12. 24.' }
        ]
      },
      {
        id: 'personal', name: '│──【 🎛️ 개인 음성방 】──│', channels: [
          {
            id: 'room-set', type: 'text', name: '🎛️ㅣ방-설정', badge: '👥 클랜전', created: '2026. 12. 24.',
            topic: '연습방을 만든 뒤 여기서 설정하세요 (TempVoice 버튼 15개)',
            messages: [
              {
                a: 'bot_temp', t: '오늘 오후 6:00',
                embed: tvPanel(
                  '**내가 만든 연습방**의 설정을 여기서 바꿀 수 있어요.\n방 이름 · 인원수 · 잠금부터 소유자 이전까지 — 버튼은 **방 소유자**에게만 보입니다.',
                  '1. {{v|방-만들기}}에 입장\n2. 아래 버튼으로 방 설정\n3. 방에 아무도 없으면 자동으로 삭제'
                ),
                components: tvComponents()
              },
              { a: 'girin', t: '오늘 오후 6:05', c: '예비 선수들끼리 연습할 때 이 방 씁니다', reactions: [{ e: '👍', n: 2 }] }
            ]
          },
          { id: 'v_create', type: 'voice', creator: true, name: '➕ㅣ방-만들기', topic: '입장하면 내 연습방이 만들어져요' }
        ]
      },
      {
        id: 'staff', name: '│──【 🔒 운영진 전용 】──│', channels: [
          {
            id: 'logs', type: 'text', name: '📋ㅣ운영-로그', badge: '🔒 운영진 전용', locked: true, created: '2026. 12. 24.',
            topic: '가입 신청 · 용병 등록 · 클랜전 결과 · 제재 기록 — 스레드 6개',
            banner: '운영진 전용 채널입니다 — 클랜장 · 운영진만 볼 수 있어요.',
            permText: '운영진 전용 — 클랜장 · 운영진만 볼 수 있어요',
            messages: [
              {
                a: 'ilse', t: '오늘 오후 7:30',
                embed: logThreads([
                  ['🎫 가입-신청', '5건 · 최근: 새벽달 (주전 승인)'],
                  ['🛡️ 용병-등록', '2건 · 최근: 표류 (스나)'],
                  ['🏆 클랜전-결과', '6건 · 최근: vs 유성 3 : 1 승'],
                  ['🧾 제재-기록', '1건 · 최근: 채팅 도배 경고'],
                  ['🧠 전술-수정', '2건 · 최근: 2번 맵 브리핑 변경'],
                  ['🤝 제휴-문의', '1건 · 최근: 달빛 기사단 리매치']
                ], '운영 로그 · 클랜장 · 운영진 3명만 볼 수 있는 채널')
              },
              { a: 'gangcheol', t: '오늘 오후 7:34', c: '표류 님 용병 등록 완료 — 일요일 경기 출전 가능해요' },
              { a: 'ilse', t: '오늘 오후 7:36', c: '새벽달 님은 이번 주 스크림 한 번 보고 주전 확정하죠' }
            ]
          }
        ]
      }
    ],
    structure: {
      size: '30~100명', fit: '클랜전 · 스크림 · 대룰맵을 돌리는 경쟁 클랜', keyword: '클랜전클랜',
      channels: '',
      setup: [
        { t: '역할 3중 권한 분리', tag: 'perm' },
        { t: 'TempVoice 자동 음성방', tag: 'voice' },
        { t: '🎟️ 가입 · 용병 신청서 티켓', tag: 'ticket' },
        { t: '초대 링크별 자동 역할', tag: 'invite' },
        { t: '커스텀 이모지 12종', tag: 'emoji' },
        { t: '운영진 관리 가이드 · 7일 A/S', tag: 'care' }
      ],
      roles: [
        { name: '클랜장', color: '#f0b232', desc: '1명 · 서버 소유자 · 일정 확정' },
        { name: '운영진', color: '#f23f43', desc: '용병 · 제재 · 제휴 담당' },
        { name: '주전', color: '#ff7a45', desc: '클랜전 출전 · 전술 브리핑 열람' },
        { name: '예비', color: '#4e9cf5', desc: '교체 출전 · 커뮤니티 채널 이용' },
        { name: '용병', color: '#a78bfa', desc: '용병 링크로 입장 · 용병 대기실 이용' },
        { name: '신입', color: '#3ba55c', desc: '가입 직후 · 안내 전용' },
        { name: '봇', color: '#949ba4', desc: 'Ticket Tool · TempVoice · 픽가드 · ServerStats' }
      ],
      zones: [
        { icon: '🌐', label: '누구나 공개', tone: 'open', desc: '📊ㅣ전체-인원 64 · 통화-중 6 · 🎉ㅣ환영-안내 · 📜ㅣ가입-규칙 · 🎟️ㅣ가입-티켓 · 🛡️ㅣ용병-대기실' },
        { icon: '🔓', label: '클랜 공개', tone: 'open', desc: '⚔️ㅣ클랜전-일정 · 🏆ㅣ클랜전-결과 · 🔊ㅣ전술회의실 · 🔊ㅣA팀 · 🔊ㅣB팀 · 🔊ㅣ용병-음성방 · 🎛️ㅣ방-설정' },
        { icon: '🔒', label: '주전 · 운영진 비공개', tone: 'lock', desc: '🧠ㅣ전술-브리핑 · 📋ㅣ운영-로그 — 주전 · 운영진만 보입니다' }
      ],
      bots: [
        { name: 'Ticket Tool', color: '#9b59b6', desc: '가입 · 용병 신청서 모달 → 비공개 티켓' },
        { name: 'TempVoice', color: '#23a55a', desc: '개인 연습방 자동 생성 · 15버튼 설정 패널' },
        { name: '픽가드 (PickGuard)', color: '#ed4245', desc: '제재 로그 자동 기록 · 권한 보호' },
        { name: 'ServerStats', color: '#4e9cf5', desc: '전체 인원 · 통화 중 · 클랜전 전적 현황' }
      ],
      points: [
        '가입 신청서 모달 → 운영진 전용 비공개 티켓으로 자동 접수',
        '클랜전 일정 실시간 카운트다운 + 참석 투표 버튼',
        '전술 브리핑은 주전 · 운영진만 보이는 비공개 채널',
        '용병 링크 → @용병 / 신입 링크 → @신입 자동 역할'
      ]
    }
  };

  /* =========================================================
     3. 모집서버  (탭: 모집 / 민트·청록 포인트)
     ========================================================= */
  const recruit = {
    id: 'recruit',
    home: 'guide',
    tab: '모집서버',
    tabShort: '모집',
    serverName: '구인 광장',
    serverSub: '클랜원 · 파티 · 용병 · 스크림 구인/구직',
    icon: 'recruit',
    iconBg: 'linear-gradient(140deg, #073b3a 0%, #0f9d8f 55%, #7ff0e0 100%)',
    accent: '#2dd4bf',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'admin', name: '총관리자', color: '#f0b232' },
      { id: 'master', name: '인증 클랜장', color: '#2dd4bf' },
      { id: 'mod', name: '운영진', color: '#f23f43' },
      { id: 'mem', name: '클랜원', color: '#4e9cf5' },
      { id: 'guest', name: '구직자', color: '#e67e22' },
      { id: 'new', name: '신입', color: '#3ba55c' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('gaon', '가온', 'admin', 2, 'online', { statusText: '신고 접수 확인 중' }),
      M('narae', '나래', 'mod', 5, 'online', { statusText: '인증 티켓 확인 중' }),
      M('sbbyeol', '새벽별', 'master', 7, 'online', { statusText: '클랜원 모집 글 작성 중' }),
      M('hanseom', '한섬', 'master', 0, 'online'),
      M('baram', '바람', 'master', 4, 'idle'),
      M('yeoul', '여울', 'mem', 1, 'online'),
      M('bitna', '빛나', 'mem', 3, 'online'),
      M('daon', '다온', 'mem', 9, 'online'),
      M('sion', '시온', 'mem', 6, 'online'),
      M('hayul', '하율', 'mem', 8, 'online'),
      M('yuha', '유하', 'mem', 2, 'online'),
      M('juha', '주하', 'mem', 5, 'online'),
      M('yerin', '예린', 'guest', 3, 'online'),
      M('doyun', '도윤', 'guest', 4, 'online'),
      M('choi', '초이', 'new', 1, 'online'),
      M('bot_ticket', 'Ticket Tool', 'bot', 5, 'online', { bot: true, initial: 'T' }),
      M('bot_temp', 'TempVoice', 'bot', 2, 'online', { bot: true, initial: 'T' }),
      M('bot_stats', 'ServerStats', 'bot', 9, 'online', { bot: true, initial: 'S' })
    ],
    offlineCount: 22,
    categories: [
      {
        id: 'stats', name: '│──【 📊 서버 현황 】──│', channels: [
          {
            id: 'stats', type: 'text', name: '📊ㅣ전체-인원 186 · 통화-중 3', badge: '🌐 누구나 보기', created: '2026. 12. 23.',
            topic: 'ServerStats 자동 갱신 — 전체 인원 · 통화 중 · 오늘 등록된 모집 글',
            messages: [
              {
                a: 'bot_stats', t: '오늘 오후 8:00',
                embed: statsEmbed([
                  ['👥 전체 인원', '**186명**'],
                  ['🔊 통화 중', '**3명**'],
                  ['📝 오늘 모집 글', '12건'],
                  ['✅ 인증 클랜장', '9명']
                ], 'ServerStats · 5분마다 자동 갱신'),
                reactions: [{ e: '📊', n: 2 }]
              }
            ]
          }
        ]
      },
      {
        id: 'guide', name: '│──【 📌 안내 】──│', channels: [
          {
            id: 'guide', type: 'text', name: '📖ㅣ이용-안내', badge: '🌐 누구나 보기', created: '2026. 12. 23.',
            topic: '구인 광장 이용 안내 — 3가지만 지키면 바로 이용할 수 있어요',
            messages: [
              {
                a: 'gaon', t: '오늘 오후 6:00',
                embed: {
                  color: '#2dd4bf', author: { name: '구인 광장 운영진', icon: '📖' },
                  title: '📖 구인 광장 이용 안내',
                  desc: '클랜원 · 파티 · 용병 · 스크림을 **구하거나 구직하는** 곳이에요.\n아래 3가지만 지키면 바로 이용할 수 있어요.',
                  fields: [
                    { name: '① 모집 글은 게시판에', value: '클랜원 → {{c|클랜원-모집}}\n파티 → {{c|파티-구인}}\n용병 → {{c|용병-모집}}' },
                    { name: '② 인증 배지를 받으면 눈에 띄어요', value: '{{c|인증-티켓}}에서 클랜장 인증을 받으면 **@인증 클랜장** 역할과 배지가 붙어요.' },
                    { name: '③ 사기 · 도배는 바로 제재', value: '{{c|필독-규칙}}을 꼭 읽어 주세요. AutoMod가 자동으로 감지합니다.' },
                    { name: '📌 바로가기', value: '아래 버튼으로 게시판 · 인증 신청으로 바로 이동해요.' }
                  ],
                  footer: { text: '구인 광장 운영진 · 2026. 12. 23. 기준' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '🧭 클랜원 모집', style: 'primary', action: 'channel', id: 'clan-recruit' },
                  { label: '🛡️ 용병 모집', style: 'secondary', action: 'channel', id: 'merc-recruit' },
                  { label: '✅ 클랜장 인증', style: 'secondary', action: 'channel', id: 'ticket' }
                ] }],
                reactions: [{ e: '📖', n: 8 }]
              },
              { a: 'narae', t: '오늘 오후 6:04', c: '모르는 건 {{c|인증-티켓}}으로 물어봐 주세요!' }
            ]
          },
          {
            id: 'rule', type: 'text', name: '📌ㅣ필독-규칙', badge: '🌐 누구나 보기', created: '2026. 12. 23.',
            topic: '사기 · 도배 금지 규칙 + AutoMod 자동 차단',
            messages: [
              {
                a: 'gaon', t: '오늘 오후 6:10',
                embed: {
                  color: '#2dd4bf', author: { name: '구인 광장 운영진', icon: '📌' },
                  title: '📌 필독 규칙 — 사기 · 도배 금지',
                  desc: '모집 글을 쓰기 전에 아래 표를 꼭 확인해 주세요.\n바뀐 규칙은 **초록(+)**, 지운 규칙은 **빨강(−)**으로 표시됩니다.\n-# 신고는 증거 스크린샷과 함께 {{c|신고-로그}} 티켓으로 접수해 주세요',
                  fields: [
                    { name: '개정 전 → 개정 후', value: '```diff\n- 모집 글 본문에 디스코드 초대 링크 첨부 가능\n- 같은 글 하루 3회까지 게시 가능\n- 사기 신고는 DM으로만 접수\n+ 모집 글 본문 초대 링크 금지 — 관심 있으면 DM으로\n+ 같은 글은 6시간에 1회 · 하루 최대 2회\n+ 사기 신고는 티켓으로 접수 (증거 스크린샷 필수)\n```' },
                    { name: '🚫 사기 · 도배 금지', value: '· 선입금 · 계정 거래 · 대리 작업 유도 금지\n· 한 채널에 같은 글 연속 3회 이상 도배 금지\n· 타인 비방 · 저격 금지' },
                    { name: '🤖 AutoMod 자동 차단', value: '· 5초 안에 5연속 메시지 → 자동 삭제 + 10분 음소거\n· 대문자 70% 이상 → 자동 삭제\n· @everyone · @here 멘션 → 차단\n· 욕설 사전 단어 → 삭제 + 로그 기록' }
                  ],
                  footer: { text: 'AutoMod · 운영진 나래 · 2026. 12. 23. 개정' }
                },
                reactions: [{ e: '📌', n: 14 }, { e: '✅', n: 9 }]
              },
              { a: 'narae', t: '오늘 오후 6:14', c: '사기 제보는 꼭 스크린샷과 같이 보내 주세요! 바로 처리해 드려요' }
            ]
          }
        ]
      },
      {
        id: 'boards', name: '│──【 🧭 구인 게시판 】──│', channels: [
          {
            id: 'clan-recruit', type: 'forum', name: '🧭ㅣ클랜원-모집', badge: '🌐 누구나 보기', created: '2026. 12. 23.', unread: true,
            topic: '클랜원 모집 게시판 — 태그: 친목 / 랭크 / 클랜전 / 성인',
            posts: [
              {
                id: 'rc1', title: '[친목] 20대 후반~30대 친목 클랜원 3명 모셔요', tags: ['친목', '성인'], author: 'sbbyeol', t: '오늘 오후 7:50',
                snippet: '주 2회 저녁에 모여서 가볍게 게임하고 수다 떠는 클랜입니다. 마이크만 있으면 OK!',
                body: ['주 2회 저녁 9시에 모여서 가볍게 게임하고 수다 떠는 친목 클랜이에요.', '나이대는 20대 후반~30대 위주이고, 티어 상관없이 편하게 노실 분 3명 모십니다. **마이크와 매너**만 있으면 돼요!'],
                reactions: [{ e: '👍', n: 7 }],
                replies: [
                  { a: 'yerin', t: '오늘 오후 7:55', c: '혹시 가입 절차가 어떻게 되나요?' },
                  { a: 'sbbyeol', t: '오늘 오후 7:57', c: '댓글로 인사 한 줄 남겨 주시면 DM으로 안내드려요!' }
                ]
              },
              {
                id: 'rc2', title: '[랭크] 랭크전 집중! 주 3회 내전 클랜원 구합니다', tags: ['랭크'], author: 'hanseom', t: '오늘 오후 7:20',
                snippet: '주 3회 내전 5:5 · 팀짜기 봇 사용 · 승강전 인원 부족한 분들 환영합니다.',
                body: ['랭크전 위주로 도는 클랜이에요.', '주 3회 내전 5:5를 돌리고, 티어는 상관없지만 **랭크전을 좋아하시는 분**이면 좋아요. 팀짜기 봇 세팅돼 있습니다.'],
                reactions: [{ e: '🎯', n: 5 }],
                replies: [
                  { a: 'doyun', t: '오늘 오후 7:26', c: '저 저녁 9시 이후로 가능한데 괜찮을까요?' }
                ]
              },
              {
                id: 'rc3', title: '[클랜전] 클랜전 나갈 주전 2명 · 예비 1명 구함', tags: ['클랜전'], author: 'baram', t: '오늘 오후 6:40',
                snippet: '다음 달 클랜전 리그 참가 예정입니다. 스크림 같이 돌리실 분 구해요.',
                body: ['다음 달 클랜전 리그에 참가할 예정이에요.', '주전 2명과 예비 1명을 모집합니다. 스크림은 주 2회 돌리고 있고, 대룰맵 경험이 있으시면 좋아요.'],
                reactions: [{ e: '⚔️', n: 4 }],
                replies: []
              },
              {
                id: 'rc4', title: '[친목/랭크] 신입 환영 클랜 — 마이크만 있으면 OK', tags: ['친목', '랭크'], author: 'sbbyeol', t: '오늘 오후 5:55',
                snippet: '티어 무관하게 같이 성장할 클랜원 모집합니다. 이번 주말에 한 번 모여요.',
                body: ['티어 상관없이 같이 성장해 갈 클랜원을 모집해요.', '이번 주말 저녁에 첫 모임 한 번 하려고 합니다. 편하게 댓글로 인사 남겨 주세요!'],
                reactions: [{ e: '👋', n: 3 }],
                replies: []
              }
            ]
          },
          {
            id: 'party-find', type: 'text', slowmode: '30초', name: '🎯ㅣ파티-구인', badge: '🌐 누구나 보기', created: '2026. 12. 23.',
            topic: '파티 · 스크림 구인 — 슬로우 모드 30초 · 고정 양식으로 글 작성',
            sticky: {
              title: '고정된 양식 — 파티 구인 글',
              body: '🎯 [파티 구인 양식]\n· 게임 / 모드 : (예: 랭크 5:5)\n· 인원 : 3 / 5명\n· 시간 : 오늘 밤 9시~\n· 조건 : 마이크 필수 · 티어 무관\n· 문의 : 댓글 또는 DM',
              note: '이 채널은 슬로우 모드 **30초**가 걸려 있어요 — 같은 글을 연달아 올릴 수 없어요.'
            },
            messages: [
              { a: 'juha', t: '오늘 오후 8:20', c: '🎯 [랭크 5:5] 3/5 · 오늘 밤 9시~12시 · 마이크 필수 · 티어 무관\n2명만 오시면 바로 시작해요!', reactions: [{ e: '🎯', n: 4 }] },
              { a: 'daon', t: '오늘 오후 8:22', c: '저 갈게요! 9시에 맞춰 들어갈게요', reply: { to: 'juha', snippet: '랭크 5:5 3/5 · 오늘 밤 9시~12시' } },
              { a: 'bitna', t: '오늘 오후 8:25', c: '🛡️ [스크림] 4/5 · 오늘 10시 · 예비 1명 구해요' },
              { a: 'choi', t: '오늘 오후 8:30', c: '혹시 초보도 들어갈 수 있나요?' },
              { a: 'juha', t: '오늘 오후 8:31', c: '넵 티어 무관이에요! 편하게 오세요 🙂' }
            ]
          },
          {
            id: 'merc-recruit', type: 'forum', name: '🛡️ㅣ용병-모집', badge: '🌐 누구나 보기', created: '2026. 12. 23.',
            topic: '용병 모집 게시판 — 티어 태그로 원하는 실력대를 골라 보세요',
            posts: [
              {
                id: 'mc1', title: '오늘 밤 스크림 용병 2명 구합니다', tags: ['마스터', '그마'], author: 'baram', t: '오늘 오후 7:40',
                snippet: '오늘 10시 스크림 · 스나 1명, 라플 1명 구해요. 마이크 필수.',
                body: ['오늘 밤 10시 스크림에 용병 2명 구합니다.', '스나 1명, 라플 1명이면 좋겠고 마이크는 꼭 필요해요. 판당 사례는 운영진이 DM으로 안내드려요.'],
                reactions: [{ e: '🛡️', n: 5 }],
                replies: [{ a: 'doyun', t: '오늘 오후 7:45', c: '라플 가능합니다! 몇 시까지 들어가면 돼요?' }]
              },
              {
                id: 'mc2', title: '주말 클랜전 용병 한 분 모십니다', tags: ['골드', '마스터'], author: 'hanseom', t: '오늘 오후 7:05',
                snippet: '일요일 저녁 8시 클랜전 · 예비 1명 구해요. 초보도 환영!',
                body: ['일요일 저녁 8시 클랜전에 예비 1명 구합니다.', '티어는 크게 안 보고 같이 호흡 맞춰 볼 분이면 돼요.'],
                reactions: [{ e: '👍', n: 2 }],
                replies: []
              },
              {
                id: 'mc3', title: '랭크 파티 용병 3명 구해요 (5판 기준)', tags: ['실버', '골드'], author: 'juha', t: '오늘 오후 6:20',
                snippet: '가볍게 랭크 5판 같이 돌 용병 구합니다. 분위기 편한 팀이에요.',
                body: ['가볍게 랭크 5판 같이 도실 용병 3명 구해요.', '분위기 편하고 서로 욕 안 하는 팀입니다 🙂'],
                reactions: [{ e: '🎯', n: 3 }],
                replies: []
              },
              {
                id: 'mc4', title: '스크림 대타 급구! 오늘 9시', tags: ['레전드'], author: 'sbbyeol', t: '오늘 오후 5:50',
                snippet: '오늘 9시 스크림 한 자리 급하게 비었습니다. 바로 가능하신 분!',
                body: ['오늘 9시 스크림 한 자리가 급하게 비었어요.', '바로 들어오실 수 있는 분이면 좋고, 클랜 상관없이 도와주세요!'],
                reactions: [{ e: '🚨', n: 4 }],
                replies: []
              }
            ]
          }
        ]
      },
      {
        id: 'verify', name: '│──【 ✅ 클랜장 인증 】──│', channels: [
          {
            id: 'ticket', type: 'text', name: '✅ㅣ인증-티켓', badge: '🌐 누구나 보기', created: '2026. 12. 23.',
            topic: '검증된 클랜장 인증 — 신청서 모달 → 운영진 확인 → @인증 클랜장 배지',
            messages: [
              {
                a: 'gaon', t: '오늘 오후 6:30',
                embed: {
                  color: '#2dd4bf', author: { name: '구인 광장 · 인증 센터', icon: '✅' },
                  title: '✅ 검증된 클랜장 인증',
                  desc: '클랜을 운영 중이라면 **클랜장 인증**을 받아 보세요.\n인증되면 **@인증 클랜장** 역할과 프로필 배지가 붙고, 모집 글이 상단에 노출돼요.',
                  fields: [
                    { name: '인증 혜택', value: '· @인증 클랜장 역할 + 배지\n· 모집 글 상단 고정 노출\n· 인증 마크가 붙은 모집 글 작성', inline: true },
                    { name: '필요한 것', value: '· 클랜명 · 클랜장 닉네임\n· 클랜 소개 · 현재 인원', inline: true },
                    { name: '처리 시간', value: '보통 1시간 ~ 하루 안', inline: true }
                  ],
                  footer: { text: 'Ticket Tool · 버튼을 누르면 신청서 모달이 열립니다 (데모)' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '✅ 클랜장 인증 신청', style: 'primary', action: 'ticket-open', form: 'verify' },
                  { label: '📖 인증 안내 보기', style: 'secondary', toast: '인증 안내 문서가 열립니다' }
                ] }],
                reactions: [{ e: '✅', n: 6 }]
              },
              { a: 'narae', t: '오늘 오후 6:34', c: '인증 신청 전에 클랜 소개 한 줄만 준비해 오시면 빨라요!' }
            ]
          }
        ]
      },
      {
        id: 'voice', name: '│──【 🔊 음성 채널 】──│', channels: [
          { id: 'v_interview', type: 'voice', name: '🎤ㅣ면접·테스트실', badge: '🌐 누구나 보기', topic: '1:1 면접 · 테스트 전용 (2명 정원) · 대기자는 다른 곳에서 기다려 주세요', limit: 2, members: ['narae', 'yeoul'], speaking: ['narae'], created: '2026. 12. 23.' }
        ]
      },
      {
        id: 'personal', name: '│──【 🎛️ 파티 음성방 】──│', channels: [
          {
            id: 'room-set', type: 'text', name: '🎛️ㅣ방-설정', badge: '🌐 누구나 보기', created: '2026. 12. 23.',
            topic: '파티방을 만든 뒤 여기서 설정하세요 (TempVoice 버튼 15개)',
            messages: [
              {
                a: 'bot_temp', t: '오늘 오후 6:00',
                embed: tvPanel(
                  '**내가 만든 파티방**의 설정을 여기서 바꿀 수 있어요.\n방 이름 · 인원수 · 잠금부터 소유자 이전까지 — 버튼은 **방 소유자**에게만 보입니다.',
                  '1. {{v|파티방-자동생성}}에 입장\n2. 아래 버튼으로 방 설정\n3. 방에 아무도 없으면 자동으로 삭제'
                ),
                components: tvComponents()
              },
              { a: 'yuha', t: '오늘 오후 6:03', c: '파티 모이면 여기서 방 이름 바꿔서 쓰면 돼요' }
            ]
          },
          { id: 'v_create', type: 'voice', creator: true, name: '➕ㅣ파티방-자동생성', topic: '입장하면 파티용 음성방이 자동으로 만들어져요' }
        ]
      },
      {
        id: 'staff', name: '│──【 🔒 운영진 】──│', channels: [
          {
            id: 'report-log', type: 'text', name: '📋ㅣ신고-로그', badge: '🔒 운영진 전용', locked: true, created: '2026. 12. 23.',
            topic: '신고 · 인증 · 제재 기록 — 운영진만 열람',
            banner: '운영진 전용 채널입니다 — 총관리자 · 운영진만 볼 수 있어요.',
            permText: '운영진 전용 — 총관리자 · 운영진만 볼 수 있어요',
            messages: [
              {
                a: 'gaon', t: '오늘 오후 7:10',
                embed: logThreads([
                  ['🚨 신고-접수 #12', '사기 의심 신고 · 증거 확인 중'],
                  ['✅ 인증-심사 #31', '클랜장 인증 · 승인 대기'],
                  ['🧾 제재-기록', '도배 10분 음소거 2건'],
                  ['🛡️ 사기-제보', '선입금 유도 · 접수 완료'],
                  ['📝 글-수정요청', '모집 글 링크 수정 요청 1건'],
                  ['🤝 제휴-문의', '클랜 제휴 문의 1건']
                ], '운영 로그 · 총관리자 · 운영진 2명만 볼 수 있는 채널')
              },
              { a: 'narae', t: '오늘 오후 7:16', c: '신고 #12는 증거 스크린샷 확인했고, 상대방에게 소명 요청했습니다' },
              { a: 'gaon', t: '오늘 오후 7:18', c: '확인! 문제없으면 내일 오전까지 처리하고 공지에 올려요' }
            ]
          }
        ]
      }
    ],
    structure: {
      size: '100~500명', fit: '클랜원 · 파티 · 용병 · 스크림 구인/구직', keyword: '모집서버',
      channels: '',
      setup: [
        { t: '역할 3중 권한 분리', tag: 'perm' },
        { t: 'TempVoice 파티방 자동생성', tag: 'voice' },
        { t: '✅ 인증 티켓 · 클랜장 배지', tag: 'ticket' },
        { t: '초대 링크별 자동 역할', tag: 'invite' },
        { t: '커스텀 이모지 12종', tag: 'emoji' },
        { t: '운영진 관리 가이드 · 7일 A/S', tag: 'care' }
      ],
      roles: [
        { name: '총관리자', color: '#f0b232', desc: '1명 · 서버 전체 관리' },
        { name: '인증 클랜장', color: '#2dd4bf', desc: '인증 배지 · 모집 글 상단 노출' },
        { name: '운영진', color: '#f23f43', desc: '신고 처리 · 인증 심사' },
        { name: '클랜원', color: '#4e9cf5', desc: '게시판 이용 · 파티 참여' },
        { name: '구직자', color: '#e67e22', desc: '모집 글 열람 · 댓글 작성' },
        { name: '신입', color: '#3ba55c', desc: '가입 직후 · 안내 전용' },
        { name: '봇', color: '#949ba4', desc: 'Ticket Tool · TempVoice · ServerStats' }
      ],
      zones: [
        { icon: '🌐', label: '누구나 공개', tone: 'open', desc: '📊ㅣ전체-인원 186 · 통화-중 3 · 📖ㅣ이용-안내 · 📌ㅣ필독-규칙 · 🧭ㅣ클랜원-모집 · 🎯ㅣ파티-구인 · 🛡️ㅣ용병-모집 · ✅ㅣ인증-티켓' },
        { icon: '🔊', label: '음성', tone: 'open', desc: '🎤ㅣ면접·테스트실 (2명) · 🎛️ㅣ방-설정 · ➕ㅣ파티방-자동생성' },
        { icon: '🔒', label: '운영진 비공개', tone: 'lock', desc: '📋ㅣ신고-로그 — 총관리자 · 운영진만 보입니다' }
      ],
      bots: [
        { name: 'ServerStats', color: '#4e9cf5', desc: '전체 인원 · 통화 중 · 오늘 모집 글 현황' },
        { name: 'Ticket Tool', color: '#9b59b6', desc: '클랜장 인증 신청서 모달 → 비공개 티켓' },
        { name: 'TempVoice', color: '#23a55a', desc: '파티방 자동 생성 · 15버튼 설정 패널' },
        { name: 'AutoMod (디스코드 내장)', color: '#ed4245', desc: '도배 · 대문자 · 멘션 · 욕설 자동 차단' }
      ],
      points: [
        '클랜원 · 파티 · 용병 게시판 분리 + 태그(친목/랭크/클랜전/성인 · 티어)',
        '스티키 양식 · 슬로우 모드로 깔끔한 구인 글',
        '클랜장 인증 티켓 → @인증 클랜장 배지 · 모집 글 상단 노출'
      ]
    }
  };

  /* =========================================================
     4. 홍보서버  (탭: 홍보 / 보라·바이올렛 포인트)
     ========================================================= */
  const promo = {
    id: 'promo',
    home: 'guide',
    tab: '홍보서버',
    tabShort: '홍보',
    serverName: '홍보 광장',
    serverSub: '클랜 · 서버 · 디코 · 채널 홍보 & 제휴',
    icon: 'promo',
    iconBg: 'linear-gradient(140deg, #2e1657 0%, #7c3aed 55%, #c9b8ff 100%)',
    accent: '#a78bfa',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'admin', name: '총관리자', color: '#f0b232' },
      { id: 'op', name: '운영진', color: '#f23f43' },
      { id: 'ad', name: '홍보 인증', color: '#a78bfa' },
      { id: 'partner', name: '제휴 클랜', color: '#2dd4bf' },
      { id: 'mem', name: '멤버', color: '#4e9cf5' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('lapis', '라피스', 'admin', 0, 'online', { statusText: '공지 작성 중' }),
      M('bora', '보라', 'op', 5, 'online', { statusText: '홍보 글 심사 중' }),
      M('aria', '아리아', 'op', 2, 'online'),
      M('sori', '소리', 'ad', 1, 'online'),
      M('banjjak', '반짝', 'ad', 6, 'online'),
      M('mundeuk', '문득', 'ad', 3, 'online'),
      M('pureun', '푸른', 'partner', 4, 'online'),
      M('danbi', '단비', 'partner', 8, 'online'),
      M('harusari', '하루살이', 'mem', 9, 'online'),
      M('goyo', '고요', 'mem', 7, 'idle'),
      M('mohae', '모해', 'mem', 5, 'online'),
      M('hanabi', '하나비', 'mem', 3, 'online'),
      M('yeoreum', '여름', 'mem', 2, 'online'),
      M('bot_ticket', 'Ticket Tool', 'bot', 5, 'online', { bot: true, initial: 'T' }),
      M('bot_carl', 'Carl-bot', 'bot', 0, 'online', { bot: true, initial: 'C' }),
      M('bot_webhook', '홍보 광장 공지', 'bot', 5, 'online', { bot: true, initial: '웹' }),
      M('bot_stats', 'ServerStats', 'bot', 9, 'online', { bot: true, initial: 'S' })
    ],
    offlineCount: 34,
    categories: [
      {
        id: 'stats', name: '│──【 📊 서버 현황 】──│', channels: [
          {
            id: 'stats', type: 'text', name: '📊ㅣ전체-인원 312 · 통화-중 2', badge: '🌐 누구나 보기', created: '2026. 12. 22.',
            topic: 'ServerStats 자동 갱신 — 전체 인원 · 통화 중 · 오늘 홍보 글',
            messages: [
              {
                a: 'bot_stats', t: '오늘 오후 8:00',
                embed: statsEmbed([
                  ['👥 전체 인원', '**312명**'],
                  ['🔊 통화 중', '**2명**'],
                  ['📣 오늘 홍보 글', '18건'],
                  ['🤝 제휴 클랜', '6곳']
                ], 'ServerStats · 5분마다 자동 갱신'),
                reactions: [{ e: '📊', n: 2 }]
              }
            ]
          }
        ]
      },
      {
        id: 'guide', name: '│──【 📌 홍보 안내 】──│', channels: [
          {
            id: 'guide', type: 'text', name: '📖ㅣ홍보-가이드', badge: '🌐 누구나 보기', created: '2026. 12. 22.',
            topic: '홍보 광장 이용 가이드 — 홍보 글 양식 · 쿨타임 · 제휴',
            messages: [
              {
                a: 'lapis', t: '오늘 오후 5:40',
                embed: {
                  color: '#a78bfa', author: { name: '홍보 광장 운영진', icon: '📖' },
                  title: '📖 홍보 광장 이용 가이드',
                  desc: '클랜 · 서버 · 디스코드 · 채널을 **홍보하고 제휴를 맺는** 곳이에요.\n아래 순서만 지키면 바로 홍보할 수 있어요.',
                  fields: [
                    { name: '① 홍보 글 올리기', value: '{{c|클랜-홍보}} · {{c|서버-홍보}} · {{c|구인·구직-홍보}} 게시판에 글 작성\n제목 앞에 태그(클랜/길드/서버 등)를 꼭 붙여 주세요.' },
                    { name: '② 쿨타임 지키기', value: '같은 홍보 글은 **6시간**에 1번만 올릴 수 있어요. (AutoMod 자동 안내)' },
                    { name: '③ 제휴 맺기', value: '{{c|제휴-문의}}에서 제휴 신청서를 보내면 운영진이 순서대로 답장합니다.' },
                    { name: '📌 홍보 글 체크리스트', value: '제목 · 한 줄 소개 · 인원 · 분위기 · 이미지 2장 이내 · 초대 링크' }
                  ],
                  footer: { text: '홍보 광장 운영진 · 2026. 12. 22. 기준' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '📣 클랜 홍보 보기', style: 'primary', action: 'channel', id: 'clan-promo' },
                  { label: '🤝 제휴 문의', style: 'secondary', action: 'channel', id: 'ticket' },
                  { label: '📋 홍보 양식 복사', style: 'secondary', toast: '홍보 글 양식이 복사되었어요 (데모)' }
                ] }],
                reactions: [{ e: '📖', n: 11 }]
              },
              { a: 'bora', t: '오늘 오후 5:44', c: '태그는 꼭 붙여 주세요! 태그가 없으면 운영진이 수정 요청을 드려요' }
            ]
          },
          {
            id: 'rule', type: 'text', name: '📜ㅣ홍보-규칙', badge: '🌐 누구나 보기', created: '2026. 12. 22.',
            topic: '쿨타임 · 무단 DM 차단 규칙 + AutoMod 외부 링크 규칙',
            messages: [
              {
                a: 'lapis', t: '오늘 오후 5:30',
                embed: {
                  color: '#a78bfa', author: { name: '홍보 광장 운영진', icon: '📜' },
                  title: '📜 홍보 규칙 — 쿨타임 · 무단 DM 차단',
                  desc: '홍보 글을 올리기 전에 꼭 확인해 주세요.\n바뀐 부분은 **초록(+)**, 지운 부분은 **빨강(−)**으로 표시됩니다.\n-# 마지막 개정: 2026. 12. 22. · 자동 감지는 AutoMod(디스코드 내장)가 처리합니다',
                  fields: [
                    { name: '개정 전 → 개정 후', value: '```diff\n- 모든 채널에서 외부 링크 자유롭게 게시\n- 홍보 글은 하루 1회까지\n- 무단 DM 홍보는 경고 1회 후 차단\n+ 홍보 게시판에서만 외부 링크 허용 — 다른 채널은 AutoMod가 자동 삭제\n+ 같은 홍보 글은 6시간에 1회 · 같은 주소는 12시간에 1회\n+ 무단 DM 홍보는 경고 없이 7일 차단 · 재발 시 영구 차단\n```' },
                    { name: '🤖 AutoMod 외부 링크 규칙', value: '· 허용 채널: 클랜-홍보 · 서버-홍보 · 구인·구직-홍보\n· 그 외 채널의 링크 → 자동 삭제 + 작성자에게 안내 DM\n· 단축 링크(bit.ly 등) → 검토 대기 → 운영진 승인 후 복구\n· @everyone 멘션 · 대문자 70% 이상 → 자동 차단' },
                    { name: '🚫 무단 DM · 도배', value: '· 서버 멤버에게 홍보 DM 발송 금지\n· 같은 내용 3회 연속 게시 → 10분 음소거\n· 사기 · 불법 사이트 홍보 → 즉시 차단 + 제보' }
                  ],
                  footer: { text: '운영진 보라 · 2026. 12. 22. 개정' }
                },
                reactions: [{ e: '📌', n: 16 }, { e: '✅', n: 12 }]
              },
              { a: 'aria', t: '오늘 오후 5:36', c: '다른 채널에 링크 올리면 AutoMod가 바로 지워요 — 홍보 게시판에만 올려 주세요!' }
            ]
          }
        ]
      },
      {
        id: 'board', name: '│──【 📣 홍보 게시판 】──│', channels: [
          {
            id: 'clan-promo', type: 'forum', view: 'gallery', slowmode: '60초', name: '📣ㅣ클랜-홍보', badge: '🌐 누구나 보기', created: '2026. 12. 22.', unread: true,
            topic: '클랜 · 길드 홍보 — 갤러리 뷰 · 같은 글은 6시간에 1회',
            posts: [
              {
                id: 'pr1', title: '[클랜] 주 3회 내전 · 랭크전 중심 클랜원 모집', tags: ['클랜', '길드'], author: 'sori', t: '오늘 오후 7:30',
                snippet: '저녁 9시 내전 · 티어 무관 · 마이크만 있으면 환영합니다. 분위기 편한 클랜이에요.',
                body: ['저녁 9시에 내전 도는 랭크전 중심 클랜이에요.', '티어는 상관없고 마이크만 있으면 환영합니다. 분위기 편하고 서로 욕 안 하는 클랜입니다.'],
                img: 'assets/img/gaming.jpg',
                reactions: [{ e: '🔥', n: 8 }],
                replies: [{ a: 'harusari', t: '오늘 오후 7:35', c: '가입 방법 알려 주실 수 있나요?' }]
              },
              {
                id: 'pr2', title: '[길드] 클랜전 리그 참가 길드 신입·예비 모집', tags: ['길드'], author: 'banjjak', t: '오늘 오후 6:50',
                snippet: '다음 달 클랜전 리그 참가 예정 · 스크림 주 2회 · 대룰맵 경험자 우대',
                body: ['다음 달 클랜전 리그에 참가할 길드입니다.', '스크림 주 2회 돌리고 있고 대룰맵 경험자면 좋아요. 신입·예비 모두 환영!'],
                img: 'assets/img/arcade.jpg',
                reactions: [{ e: '⚔️', n: 5 }],
                replies: []
              },
              {
                id: 'pr3', title: '[클랜] 친목 위주 소규모 클랜 — 20대 후반~30대', tags: ['클랜'], author: 'mundeuk', t: '오늘 오후 5:20',
                snippet: '주 2회 가볍게 모여서 게임하고 수다 떠는 클랜입니다. 소수 정예로 갑니다.',
                body: ['소수 정예 친목 클랜이에요.', '주 2회 저녁에 모여서 가볍게 놀고 수다 떱니다. 편하게 오세요.'],
                img: 'assets/img/night.jpg',
                reactions: [{ e: '👋', n: 4 }],
                replies: []
              },
              {
                id: 'pr4', title: '[길드] 신입 환영 · 초보자도 같이 성장해요', tags: ['길드', '클랜'], author: 'sori', t: '오늘 오후 4:10',
                snippet: '티어 무관 · 주말 저녁 모임 · 처음 하시는 분도 편하게 오세요.',
                body: ['처음 시작하신 분들도 편하게 오실 수 있는 길드예요.', '주말 저녁에 모이고, 티어는 전혀 안 봅니다.'],
                img: 'assets/img/sunset.jpg',
                reactions: [{ e: '👍', n: 3 }],
                replies: []
              }
            ]
          },
          {
            id: 'server-promo', type: 'forum', name: '🏠ㅣ서버-홍보', badge: '🌐 누구나 보기', created: '2026. 12. 22.',
            topic: '디스코드 서버 · 채널 홍보 — 태그: 서버 / 디코 / 채널 / 성인',
            posts: [
              {
                id: 'ps1', title: '[서버] 친목 + 게임 종합 커뮤니티 신규 멤버 모집', tags: ['서버'], author: 'harusari', t: '오늘 오후 7:10',
                snippet: '게임 · 수다 · 이벤트 다 있는 종합 커뮤니티입니다. 오픈 1주일 차예요.',
                body: ['게임·수다·이벤트가 다 있는 종합 커뮤니티예요.', '오픈한 지 1주일 된 새 서버라 첫 멤버분들을 편하게 모시고 있습니다.'],
                reactions: [{ e: '🏠', n: 4 }],
                replies: []
              },
              {
                id: 'ps2', title: '[디코] 스터디 · 작업 크루 신규 멤버 5명', tags: ['디코'], author: 'goyo', t: '오늘 오후 6:30',
                snippet: '매일 인증하고 조용히 같이 공부하는 크루입니다. 마이크 없이 참여 가능.',
                body: ['매일 인증하고 조용히 같이 공부하는 스터디 크루예요.', '마이크 없이도 참여할 수 있어요.'],
                reactions: [{ e: '📚', n: 3 }],
                replies: []
              },
              {
                id: 'ps3', title: '[채널] 음악 추천 · 플레이리스트 공유 채널', tags: ['채널'], author: 'mohae', t: '오늘 오후 5:50',
                snippet: '매일 한 곡씩 추천하고 같이 플레이리스트 만들어요.',
                body: ['매일 한 곡씩 추천하는 음악 채널이에요.', '장르 상관없이 편하게 추천해 주세요.'],
                reactions: [{ e: '🎵', n: 2 }],
                replies: []
              },
              {
                id: 'ps4', title: '[성인] 20대 후반~30대 직장인 수다방', tags: ['성인', '서버'], author: 'yeoreum', t: '오늘 오후 4:40',
                snippet: '퇴근 후에 편하게 수다 떠는 방입니다. 성인 인증 후 입장 가능해요.',
                body: ['퇴근 후에 편하게 수다 떠는 성인 인증 방이에요.', '20대 후반~30대 직장인 위주입니다.'],
                reactions: [{ e: '☕', n: 2 }],
                replies: []
              }
            ]
          },
          {
            id: 'job-promo', type: 'forum', name: '💼ㅣ구인·구직-홍보', badge: '🌐 누구나 보기', created: '2026. 12. 22.',
            topic: '스태프 · 운영진 · 팀원 구인/구직 홍보 게시판',
            posts: [
              {
                id: 'pj1', title: '[구인] 신규 서버 운영진 2명 구합니다', tags: ['구인'], author: 'hanabi', t: '오늘 오후 6:20',
                snippet: '신규 서버 오픈 준비 중 · 경험 없어도 배우실 의지만 있으면 OK',
                body: ['신규 서버를 오픈 준비 중이고 운영진 2명을 구해요.', '경험이 없어도 배우실 의지만 있으면 충분합니다.'],
                reactions: [{ e: '💼', n: 3 }],
                replies: []
              },
              {
                id: 'pj2', title: '[구직] 운영진 · 이벤트 기획 경력 있어요', tags: ['구직'], author: 'yeoreum', t: '오늘 오후 5:10',
                snippet: '여러 커뮤니티 운영 경험 있습니다. 활동 시간은 저녁 위주예요.',
                body: ['여러 커뮤니티에서 운영진을 맡아 본 경험이 있어요.', '저녁 시간대에 활동 가능합니다.'],
                reactions: [{ e: '👀', n: 2 }],
                replies: []
              },
              {
                id: 'pj3', title: '[구인] 클랜전 팀 운영할 스태프 모집', tags: ['구인'], author: 'banjjak', t: '오늘 오후 4:30',
                snippet: '클랜전 팀 일정 관리 · 참석 투표 관리를 도와주실 분!',
                body: ['클랜전 팀 일정 관리와 참석 투표 관리를 도와주실 스태프를 모집해요.'],
                reactions: [{ e: '📋', n: 1 }],
                replies: []
              }
            ]
          },
          {
            id: 'ticket', type: 'text', name: '🤝ㅣ제휴-문의', badge: '🌐 누구나 보기', created: '2026. 12. 22.',
            topic: '서버 제휴 · 상호 홍보 문의 — 버튼을 누르면 제휴 신청서 모달이 열려요',
            messages: [
              {
                a: 'bora', t: '오늘 오후 6:00',
                embed: {
                  color: '#a78bfa', author: { name: '홍보 광장 · 제휴 담당', icon: '🤝' },
                  title: '🤝 제휴 문의',
                  desc: '서버 제휴 · 상호 홍보를 원하시면 아래 **제휴 신청서 작성**을 눌러 주세요.\n운영진만 볼 수 있는 비공개 티켓에서 이어서 이야기해요.',
                  fields: [
                    { name: '제휴 조건', value: '· 양쪽 홍보 채널에 서로 상단 고정 1주\n· 인원 100명 이상 · 활동 채널 5개 이상', inline: true },
                    { name: '작성 항목', value: '서버명 · 담당자 · 서버 인원 · 제휴 제안', inline: true },
                    { name: '처리 시간', value: '보통 1~6시간 이내', inline: true }
                  ],
                  footer: { text: 'Ticket Tool · 모달 → 비공개 티켓 채널 (데모)' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '🤝 제휴 신청서 작성', style: 'primary', action: 'ticket-open', form: 'partner' },
                  { label: '📖 제휴 조건 보기', style: 'secondary', toast: '제휴 조건 문서가 열립니다' }
                ] }],
                reactions: [{ e: '🤝', n: 3 }]
              },
              { a: 'bora', t: '오늘 오후 6:04', c: '제휴 문의는 보통 1시간 안에 답장드려요!' }
            ]
          },
          {
            id: 'notice', type: 'text', name: '📢ㅣ공지·업데이트', badge: '🌐 누구나 보기', created: '2026. 12. 22.',
            topic: '공지 · 업데이트 — 공식 웹훅 임베드',
            messages: [
              {
                a: 'bot_webhook', t: '오늘 오후 6:40',
                embed: {
                  color: '#a78bfa', author: { name: '홍보 광장 · 공지', bot: true, tone: 5, initial: '웹' },
                  title: '📢 12월 4주차 업데이트 — 홍보 게시판 개편',
                  desc: '홍보 게시판이 **갤러리 뷰**로 바뀌었어요. 썸네일로 한눈에 보고 클릭해서 자세히 볼 수 있어요.\n-# 자세한 이용 방법은 {{c|홍보-가이드}}에 있어요',
                  fields: [
                    { name: '🆕 새로워진 것', value: '· 클랜-홍보 게시판 **갤러리 뷰** (썸네일 카드)\n· 같은 글 6시간 쿨타임 자동 안내\n· 제휴 문의 티켓 자동 접수' },
                    { name: '📅 일정', value: '12. 29 (화) 20:00 · 연말 제휴 클랜 교류전 — **<t:1798545600:R>**' },
                    { name: '⚠️ 변경', value: '서버-홍보 게시판 태그 정리 — 기존 태그는 자동 이관' }
                  ],
                  footer: { text: 'Webhook · 공지 채널 전용 · 2026. 12. 22.' }
                },
                reactions: [{ e: '📢', n: 9 }, { e: '🔥', n: 5 }]
              },
              {
                a: 'bot_webhook', compact: true, t: '오늘 오후 6:42',
                embed: {
                  color: '#e67e22', author: { name: '홍보 광장 · 공지', bot: true, tone: 5, initial: '웹' },
                  title: '🔧 점검 안내 — 12. 30 (수) 새벽 3~4시',
                  desc: '서버 점검 동안 채널이 잠시 조용해질 수 있어요. 점검 후 자동으로 복구됩니다.',
                  footer: { text: 'Webhook · 공지 채널 전용' }
                }
              },
              { a: 'bora', t: '오늘 오후 6:45', c: '웹훅으로 공지 올라오면 알림이 자동으로 가요' }
            ]
          }
        ]
      },
      {
        id: 'voice', name: '│──【 🔊 음성 채널 】──│', channels: [
          { id: 'v_call', type: 'voice', name: '🔊ㅣ운영·제휴 통화', badge: '👥 운영진', topic: '운영 회의 · 제휴 통화용 — 이 서버는 보통 음성방 1개만 열어 둬요', limit: 6, members: ['lapis', 'bora'], speaking: ['lapis'], created: '2026. 12. 22.' }
        ]
      },
      {
        id: 'staff', name: '│──【 🔒 운영진 】──│', channels: [
          {
            id: 'security-log', type: 'text', name: '🛡️ㅣ스팸·보안-로그', badge: '🔒 운영진 전용', locked: true, created: '2026. 12. 22.',
            topic: '스팸 · 무단 DM · 외부 링크 차단 기록 — 운영진만 열람',
            banner: '운영진 전용 채널입니다 — 총관리자 · 운영진만 볼 수 있어요.',
            permText: '운영진 전용 — 총관리자 · 운영진만 볼 수 있어요',
            messages: [
              {
                a: 'lapis', t: '오늘 오후 7:00',
                embed: logThreads([
                  ['📨 무단-DM-제보', '3건 · 최근: 7일 차단 적용'],
                  ['🔗 외부-링크-차단', '14건 · 최근: AutoMod 자동 삭제'],
                  ['⏱️ 쿨타임-위반', '2건 · 최근: 6시간 안내 발송'],
                  ['🔍 단축링크-검토', '2건 · 최근: 운영진 승인 후 복구'],
                  ['🚨 사기-제보', '1건 · 최근: 제보 접수 · 확인 중'],
                  ['🤝 제휴-정리', '1건 · 최근: 제휴 클랜 상단 고정 갱신']
                ], '보안 로그 · 총관리자 · 운영진 3명만 볼 수 있는 채널')
              },
              { a: 'aria', t: '오늘 오후 7:05', c: '무단 DM 제보 3건은 모두 제재 완료했어요. 증거 스크린샷은 스레드에 있어요' },
              { a: 'bora', t: '오늘 오후 7:08', c: '외부 링크 14건은 전부 AutoMod 자동 삭제 — 반복 대상은 1명뿐이라 모니터링 중입니다' }
            ]
          }
        ]
      }
    ],
    structure: {
      size: '200~1,000명', fit: '클랜 · 서버 홍보 및 제휴가 목적인 채널', keyword: '홍보서버',
      channels: '',
      setup: [
        { t: '역할 3중 권한 분리', tag: 'perm' },
        { t: '🤝 제휴 · 홍보 인증 티켓', tag: 'ticket' },
        { t: '초대 링크별 자동 역할', tag: 'invite' },
        { t: '커스텀 이모지 12종', tag: 'emoji' },
        { t: '운영진 관리 가이드 · 7일 A/S', tag: 'care' }
      ],
      roles: [
        { name: '총관리자', color: '#f0b232', desc: '1명 · 서버 소유자' },
        { name: '운영진', color: '#f23f43', desc: '홍보 글 심사 · 제휴 응대 · 보안 로그' },
        { name: '홍보 인증', color: '#a78bfa', desc: '홍보 글 작성 권한 · 갤러리 뷰 노출' },
        { name: '제휴 클랜', color: '#2dd4bf', desc: '제휴 문의 링크로 입장 · 제휴 클랜 전용' },
        { name: '멤버', color: '#4e9cf5', desc: '홍보 글 열람 · 댓글' },
        { name: '봇', color: '#949ba4', desc: 'Ticket Tool · Carl-bot · ServerStats · 공지 웹훅' }
      ],
      zones: [
        { icon: '🌐', label: '누구나 공개', tone: 'open', desc: '📊ㅣ전체-인원 312 · 통화-중 2 · 📖ㅣ홍보-가이드 · 📜ㅣ홍보-규칙 · 📢ㅣ공지·업데이트' },
        { icon: '📣', label: '홍보 게시판', tone: 'open', desc: '📣ㅣ클랜-홍보 (갤러리 뷰) · 🏠ㅣ서버-홍보 · 💼ㅣ구인·구직-홍보 · 🤝ㅣ제휴-문의' },
        { icon: '🔒', label: '운영진 비공개', tone: 'lock', desc: '🛡️ㅣ스팸·보안-로그 — 총관리자 · 운영진만 보입니다' }
      ],
      bots: [
        { name: 'ServerStats', color: '#4e9cf5', desc: '전체 인원 · 통화 중 · 오늘 홍보 글 현황' },
        { name: 'Ticket Tool', color: '#9b59b6', desc: '제휴 신청서 모달 → 비공개 티켓' },
        { name: 'AutoMod (디스코드 내장)', color: '#ed4245', desc: '외부 링크 · 멘션 · 도배 자동 차단' },
        { name: '공지 웹훅 (디스코드 내장)', color: '#a78bfa', desc: '공지 · 업데이트 공식 임베드 발송' }
      ],
      points: [
        '클랜 · 서버 · 구인구직 홍보 게시판 분리 (갤러리 뷰 + 태그)',
        '쿨타임 · 무단 DM 차단 규칙을 diff 표로 한눈에',
        '제휴 문의 모달 → 비공개 티켓으로 접수',
        '음성방 1개만 — 텍스트 중심 홍보 서버'
      ]
    }
  };

  /* =========================================================
     5. 커뮤니티  (탭: 커뮤니티 / 그린·에메랄드 포인트)
     ========================================================= */
  const community = {
    id: 'community',
    home: 'guide',
    tab: '커뮤니티',
    tabShort: '커뮤니티',
    serverName: '모임숲',
    serverSub: '종합 게임 · 친목 대형 커뮤니티',
    icon: 'community',
    iconBg: 'linear-gradient(140deg, #063f2f 0%, #0f9d63 55%, #86efc0 100%)',
    accent: '#34d399',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'admin', name: '총괄 관리자', color: '#f0b232' },
      { id: 'op', name: '운영진', color: '#f23f43' },
      { id: 'mem', name: '인증 멤버', color: '#34d399' },
      { id: 'user', name: '멤버', color: '#4e9cf5' },
      { id: 'new', name: '신입', color: '#e67e22' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('goeun', '고은', 'admin', 2, 'online', { statusText: '연말 이벤트 공지 준비 중' }),
      M('dasom', '다솜', 'op', 5, 'online', { statusText: '건의함 확인 중' }),
      M('haeoreum', '해오름', 'op', 1, 'online'),
      M('harin', '하린', 'mem', 0, 'online'),
      M('sanha', '산하', 'mem', 3, 'online'),
      M('nuribom', '누리봄', 'mem', 4, 'online'),
      M('yeoulbit', '여울빛', 'mem', 6, 'online'),
      M('chorok', '초록', 'mem', 7, 'online'),
      M('danpungip', '단풍잎', 'mem', 8, 'idle'),
      M('byeolbam', '별밤', 'mem', 9, 'online'),
      M('mujigae', '무지개', 'mem', 2, 'online'),
      M('happi', '해피', 'mem', 1, 'online'),
      M('hobang', '호빵', 'mem', 4, 'online'),
      M('gamgyul', '감귤', 'mem', 5, 'online'),
      M('cheonnun', '첫눈', 'new', 3, 'online'),
      M('saebom', '새봄', 'new', 6, 'online'),
      M('bot_carl', 'Carl-bot', 'bot', 0, 'online', { bot: true, initial: 'C' }),
      M('bot_mee6', 'MEE6', 'bot', 6, 'online', { bot: true, initial: 'M' }),
      M('bot_flavi', 'FlaviBot', 'bot', 5, 'online', { bot: true, initial: 'F' }),
      M('bot_temp', 'TempVoice', 'bot', 2, 'online', { bot: true, initial: 'T' }),
      M('bot_pick', '픽가드', 'bot', 7, 'online', { bot: true, initial: '픽' }),
      M('bot_star', 'Starboard', 'bot', 3, 'online', { bot: true, initial: 'S' }),
      M('bot_stats', 'ServerStats', 'bot', 9, 'online', { bot: true, initial: 'S' })
    ],
    offlineCount: 380,
    categories: [
      {
        id: 'stats', name: '│──【 📊 서버 현황 】──│', channels: [
          {
            id: 'stats', type: 'text', name: '📊ㅣ전체-인원 412 · 통화-중 9', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: 'ServerStats 자동 갱신 — 전체 인원 · 통화 중 · 오늘 가입',
            messages: [
              {
                a: 'bot_stats', t: '오늘 오후 8:00',
                embed: statsEmbed([
                  ['👥 전체 인원', '**412명**'],
                  ['🔊 통화 중', '**9명**'],
                  ['🆕 오늘 가입', '7명'],
                  ['🏆 이번 주 인기글', '3건']
                ], 'ServerStats · 5분마다 자동 갱신'),
                reactions: [{ e: '📊', n: 2 }]
              }
            ]
          }
        ]
      },
      {
        id: 'guide', name: '│──【 📌 시작하기 】──│', channels: [
          {
            id: 'guide', type: 'text', name: '📖ㅣ서버-가이드', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: '모임숲 서버 가이드 · 새 멤버 할 일 4가지 + 온보딩 질문',
            messages: [
              {
                a: 'goeun', t: '오늘 오후 6:00',
                embed: {
                  color: '#34d399', author: { name: '모임숲 운영진', icon: '🌳' },
                  title: '모임숲에 오신 걸 환영해요',
                  desc: '게임 · 친목 · 일상이 다 모이는 **대형 커뮤니티**예요.\n**새 멤버 할 일 4가지**만 하면 바로 적응 끝!',
                  fields: [
                    { name: '✅ 새 멤버 할 일 4가지', value: '☑️ ① 서버 가이드 읽기 (지금 이 채널)\n⬜ ② 온보딩 질문에 답하기\n⬜ ③ {{c|역할-선택}}에서 게임 역할 고르기\n⬜ ④ {{c|자유채팅}}에 인사 남기기' },
                    { name: '🧩 이 서버에 세팅된 것', value: '역할 선택 버튼 · 익명 건의함 · 명예의 전당 · XP 레벨업 · 음악 플레이어 · TempVoice · 포럼 갤러리' }
                  ],
                  footer: { text: '모임숲 운영진 · 2026. 12. 26.' }
                },
                reactions: [{ e: '👋', n: 42 }, { e: '✅', n: 31 }, { e: '🌳', n: 18 }]
              },
              { system: true, c: '고은 님이 이 메시지를 고정했습니다.' },
              {
                a: 'dasom', t: '오늘 오후 6:05',
                embed: {
                  color: '#5865f2', author: { name: '모임숲 · 온보딩', icon: '🧭' },
                  title: '🧭 온보딩 질문 미리보기 (3문항)',
                  desc: '서버에 처음 들어오면 아래 질문에 답하게 돼요.\n답하면 역할과 채널이 자동으로 열립니다. (데모에서는 버튼 미리보기)',
                  fields: [
                    { name: 'Q1. 어떤 활동을 하러 오셨어요?', value: '게임 파티 / 친목 수다 / 클립 · 미디어 구경 / 이벤트' },
                    { name: 'Q2. 주로 노는 시간대는?', value: '낮 / 저녁 / 심야 / 주말' },
                    { name: 'Q3. 어떤 게임을 하나요?', value: 'FPS / RPG / 캐주얼 / 모바일 / 구경만' }
                  ],
                  footer: { text: '온보딩 질문 · 아무 때나 다시 답할 수 있어요 (데모)' }
                },
                components: [
                  { type: 'buttons', buttons: [
                    { label: '🎮 게임 파티', style: 'primary', toast: '온보딩 답변: 게임 파티 — 파티 알림이 켜져요 (데모)' },
                    { label: '💬 친목 수다', style: 'secondary', toast: '온보딩 답변: 친목 수다 — 수다 채널이 열려요 (데모)' },
                    { label: '🖼️ 클립 구경', style: 'secondary', toast: '온보딩 답변: 클립 구경 — 미디어 채널이 열려요 (데모)' },
                    { label: '🎉 이벤트', style: 'secondary', toast: '온보딩 답변: 이벤트 — 이벤트 알림이 켜져요 (데모)' }
                  ] },
                  { type: 'buttons', buttons: [
                    { label: '☀️ 낮', style: 'secondary', toast: '온보딩 답변: 낮 시간대 (데모)' },
                    { label: '🌆 저녁', style: 'secondary', toast: '온보딩 답변: 저녁 시간대 (데모)' },
                    { label: '🌙 심야', style: 'secondary', toast: '온보딩 답변: 심야 시간대 (데모)' },
                    { label: '📅 주말', style: 'secondary', toast: '온보딩 답변: 주말 시간대 (데모)' }
                  ] },
                  { type: 'buttons', buttons: [
                    { label: '🔫 FPS', style: 'secondary', toast: '온보딩 답변: FPS 게임 (데모)' },
                    { label: '🧙 RPG', style: 'secondary', toast: '온보딩 답변: RPG 게임 (데모)' },
                    { label: '🎲 캐주얼', style: 'secondary', toast: '온보딩 답변: 캐주얼 게임 (데모)' },
                    { label: '📱 모바일', style: 'secondary', toast: '온보딩 답변: 모바일 게임 (데모)' }
                  ] }
                ]
              },
              { a: 'cheonnun', t: '오늘 오후 6:20', c: '방금 가입했어요! 잘 부탁드립니다 🙇', reactions: [{ e: '👋', n: 5 }] },
              { a: 'dasom', t: '오늘 오후 6:21', c: '{{u|첫눈}} 환영해요~ {{c|역할-선택}}부터 가면 알림 맞춰서 받아요!' }
            ]
          },
          {
            id: 'notice', type: 'text', name: '📢ㅣ공지·규칙', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: '서버 공지 + 규칙 개정 — 바뀐 규칙은 초록/빨강 표시',
            messages: [
              {
                a: 'goeun', t: '오늘 오후 6:40',
                embed: {
                  color: '#34d399', author: { name: '총괄 관리자 고은', tone: 2 },
                  title: '📢 12월 마지막 주 공지 + 규칙 개정',
                  desc: '연말 이벤트 일정과 **규칙 개정**을 알려드려요.\n바뀐 부분은 **초록(+)**, 지운 부분은 **빨강(−)**으로 표시했어요.\n-# 마지막 개정: 2026. 12. 26. · 위반 시 운영진이 단계별로 조치합니다',
                  fields: [
                    { name: '🎉 연말 이벤트 일정', value: '· **12. 30 (수) 21:00** — 연말 시상식 · 명예의 전당 발표 (<t:1798632000:R>)\n· **12. 31 (목) 23:00** — 카운트다운 파티 ({{v|라운지}})\n· **1. 3 (일) 20:00** — 신년 내전 (<t:1798974000:R>)' },
                    { name: '📝 규칙 개정 (12. 26. 적용)', value: '```diff\n- 광고 글은 모든 채널에 자유롭게 게시\n- 주 2회 이상 접속하지 않으면 자동 추방\n- 건의는 운영진 DM으로만 받음\n+ 광고는 홍보 채널 1곳에서만 · 홍보는 1주에 1회\n+ 30일 이상 미접속만 정리 대상 (사유 있으면 보존)\n+ 건의는 익명 건의함에서 익명으로 · 👍/👎 투표로 결정\n```' },
                    { name: '⚠️ 꼭 지켜 주세요', value: '· 서로 존중 · 욕설 · 비하 · 성적 발언 금지\n· 개인정보 · 타인 사진 무단 게시 금지\n· 사기 · 계정 거래 · 불법 링크 금지' }
                  ],
                  footer: { text: '총괄 관리자 고은 · 2026. 12. 26. 개정' }
                },
                reactions: [{ e: '✅', n: 64 }, { e: '📌', n: 22 }]
              },
              { system: true, c: '고은 님이 이 메시지를 고정했습니다.' },
              { a: 'haeoreum', t: '오늘 오후 6:44', c: '연말 시상식은 올해 인기글에 뽑힌 분들 시상도 같이 해요!' }
            ]
          }
        ]
      },
      {
        id: 'hangout', name: '│──【 💬 소통 】──│', channels: [
          {
            id: 'roles', type: 'text', name: '🎭ㅣ역할-선택', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: '게임 · 포지션 · 알림 역할을 눌러서 선택하세요 (언제든 변경 가능)',
            messages: [
              {
                a: 'bot_carl', t: '오늘 오후 6:10',
                embed: {
                  kind: 'roles', id: 'community-roles', color: '#5865f2',
                  author: { name: 'Carl-bot', bot: true, tone: 0, initial: 'C' },
                  title: '🎭 역할을 골라 보세요',
                  desc: '원하는 역할을 **눌러서** 선택하세요. 다시 누르면 해제됩니다.\n고른 역할은 바로 아래 **내 역할** 줄에 반영돼요.',
                  groups: [
                    { key: 'game', label: '🎮 게임', options: [
                      { id: 'fps', label: 'FPS 게임', emoji: '🔫' },
                      { id: 'rpg', label: 'RPG', emoji: '🧙' },
                      { id: 'steam', label: '스팀 게임', emoji: '🧩' },
                      { id: 'mobile', label: '모바일 게임', emoji: '📱' },
                      { id: 'casual', label: '캐주얼', emoji: '🎲' }
                    ] },
                    { key: 'pos', label: '🕹️ 포지션', options: [
                      { id: 'tank', label: '탱커 · 서포터', emoji: '🛡️' },
                      { id: 'dps', label: '딜러', emoji: '⚔️' },
                      { id: 'heal', label: '힐러', emoji: '➕' },
                      { id: 'all', label: '올라운더', emoji: '🌐' }
                    ] },
                    { key: 'noti', label: '🔔 알림', options: [
                      { id: 'nparty', label: '파티 알림', emoji: '📣' },
                      { id: 'nevent', label: '이벤트 알림', emoji: '🎁' },
                      { id: 'nmusic', label: '음악 알림', emoji: '🎵' }
                    ] }
                  ],
                  footer: { text: 'Carl-bot · 역할 선택 (Self-role)' }
                }
              },
              { a: 'goeun', t: '오늘 오후 6:12', c: '게임 역할을 고르면 그 게임 파티 글이 올라올 때 알림이 가요!' }
            ]
          },
          {
            id: 'chat', type: 'text', name: '💬ㅣ자유채팅', badge: '🌐 누구나 보기', created: '2026. 12. 26.', unread: true,
            topic: '게임 얘기부터 일상까지 아무거나',
            messages: [
              { a: 'sanha', t: '오늘 오후 8:10', c: '다들 연말 계획 뭐 있어요?' },
              { a: 'nuribom', t: '오늘 오후 8:11', c: '저는 친구들이랑 보드게임 카페!' },
              { a: 'chorok', t: '오늘 오후 8:11', c: '집에서 게임...', reactions: [{ e: '😂', n: 3 }] },
              { a: 'yeoulbit', t: '오늘 오후 8:12', c: '연말 시상식 기대된다ㅋㅋ 올해 인기글 누가 뽑힐까' },
              { a: 'byeolbam', t: '오늘 오후 8:14', c: '명예의 전당에 올라간 글 보셨어요? 반응 진짜 좋더라' },
              { a: 'hobang', t: '오늘 오후 8:15', c: '다음 주에 새 이벤트도 있대요!' },
              { a: 'gamgyul', t: '오늘 오후 8:17', c: '오늘 처음 오신 분들 환영해요 👋', reactions: [{ e: '👋', n: 4 }] },
              { a: 'happi', t: '오늘 오후 8:19', c: '라운지에 아직 사람 많이 있네요, 저도 들어가야지' },
              { a: 'mujigae', t: '오늘 오후 8:22', c: '누구 한 판 하실 분?', reply: { to: 'chorok', snippet: '집에서 게임...' } },
              { a: 'danpungip', t: '오늘 오후 8:24', c: '저요저요 ㅋㅋㅋ' }
            ]
          },
          {
            id: 'media', type: 'forum', view: 'gallery', name: '🖼️ㅣ미디어·클립', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: '포럼 갤러리 뷰 — 게임 클립 · 스크린샷 · 일상 사진',
            posts: [
              {
                id: 'cm1', title: '어제 새벽 4시에 찍은 노을 사진', tags: ['스크린샷', '일상'], author: 'mujigae', t: '오늘 오후 7:50',
                snippet: '잠이 안 와서 창문 열었는데 하늘이 너무 예뻤어요.',
                body: ['잠이 안 와서 창문을 열었는데 하늘이 너무 예뻤어요.', '보정 없이 찍었습니다.'],
                img: 'assets/img/sunset.jpg',
                reactions: [{ e: '🌇', n: 14 }, { e: '😍', n: 6 }],
                replies: [{ a: 'harin', t: '오늘 오후 7:54', c: '와 이거 진짜 이쁘다' }]
              },
              {
                id: 'cm2', title: '오늘의 명장면 — 1:3 클러치 클립', tags: ['영상', '게임'], author: 'sanha', t: '오늘 오후 7:20',
                snippet: '마지막 3명 남았는데 각이 너무 잘 나와서 그대로 뽑았습니다.',
                body: ['마지막 3명 남았는데 각이 너무 잘 나와서 그대로 뽑았어요.', '소리 켜고 보시는 걸 추천합니다!'],
                img: 'assets/img/gaming.jpg',
                reactions: [{ e: '🔥', n: 11 }, { e: '🤯', n: 4 }],
                replies: []
              },
              {
                id: 'cm3', title: '오늘 아침 커피 원두 추천', tags: ['일상'], author: 'chorok', t: '오늘 오후 6:40',
                snippet: '산미 적은 원두 찾으시는 분들께 추천해요.',
                body: ['산미가 적고 고소한 원두를 찾다가 괜찮은 걸 찾았어요.', '아침에 한 잔 하기 좋습니다.'],
                img: 'assets/img/coffee.jpg',
                reactions: [{ e: '☕', n: 7 }],
                replies: []
              },
              {
                id: 'cm4', title: '고양이 자랑합니다', tags: ['일상'], author: 'happi', t: '오늘 오후 6:10',
                snippet: '오늘 잠자는 모습이 너무 귀여워서 찍었어요.',
                body: ['오늘 잠자는 모습이 너무 귀여워서 한 장 찍었어요.'],
                img: 'assets/img/cat.jpg',
                reactions: [{ e: '🐱', n: 19 }, { e: '❤️', n: 8 }],
                replies: []
              },
              {
                id: 'cm5', title: '이번 주 음악 추천 3곡', tags: ['음악'], author: 'byeolbam', t: '오늘 오후 5:30',
                snippet: '밤에 듣기 좋은 잔잔한 곡들로 골라 봤어요.',
                body: ['밤에 듣기 좋은 잔잔한 곡 3곡을 골라 봤어요.', '댓글로 추천해 주셔도 좋아요!'],
                img: 'assets/img/night.jpg',
                reactions: [{ e: '🎵', n: 8 }],
                replies: []
              }
            ]
          }
        ]
      },
      {
        id: 'special', name: '│──【 🌟 특별 코너 】──│', channels: [
          {
            id: 'suggest', type: 'text', name: '🕊️ㅣ익명-건의함', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: 'PickGuard 익명 건의 — 👍 찬성 / 👎 반대로 투표하고 수락 · 거절 상태를 확인해요',
            messages: [
              {
                a: 'bot_pick', t: '오늘 오후 6:50',
                embed: {
                  kind: 'vote', id: 'com-vote-1', color: '#ed4245',
                  author: { name: 'PickGuard', bot: true, tone: 7, initial: '픽' },
                  title: '💡 익명 건의 #18 — 새벽 시간대에도 어울리는 음악 채널 추가',
                  desc: '새벽 시간대에는 라운지가 조용해서 음악 채널이 따로 있었으면 좋겠어요.',
                  up: 24, down: 3, status: 'accepted',
                  footer: { text: 'PickGuard · 익명 건의 #18 · 상태: 수락 · 12. 25. 반영' }
                }
              },
              {
                a: 'bot_pick', t: '오늘 오후 6:54',
                embed: {
                  kind: 'vote', id: 'com-vote-2', color: '#ed4245',
                  author: { name: 'PickGuard', bot: true, tone: 7, initial: '픽' },
                  title: '💡 익명 건의 #19 — 채널마다 규칙을 따로 만들자',
                  desc: '채널이 많아서 규칙을 채널마다 따로 두면 좋겠습니다.',
                  up: 2, down: 14, status: 'rejected', reason: '공지·규칙 하나로 통일하는 게 관리하기 편해요',
                  footer: { text: 'PickGuard · 익명 건의 #19 · 상태: 거절' }
                }
              },
              {
                a: 'bot_pick', t: '오늘 오후 6:58',
                embed: {
                  kind: 'vote', id: 'com-vote-3', color: '#ed4245',
                  author: { name: 'PickGuard', bot: true, tone: 7, initial: '픽' },
                  title: '💡 익명 건의 #20 — 주말 게임대회 정기 개최',
                  desc: '매달 마지막 주말에 작은 게임대회를 열면 좋겠어요. 상품은 참여자끼리 나눠요.',
                  up: 9, down: 1, status: 'review', need: 15,
                  footer: { text: 'PickGuard · 익명 건의 #20 · 상태: 검토 중' }
                }
              },
              { a: 'dasom', t: '오늘 오후 7:05', c: '18번은 다음 업데이트에 바로 반영했어요! 좋은 의견 감사합니다 🙏' }
            ]
          },
          {
            id: 'hall', type: 'text', name: '🏆ㅣ명예의-전당', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: 'Starboard — ⭐ 5개 이상 받은 인기글만 자동으로 박제돼요',
            messages: [
              {
                a: 'bot_star', t: '오늘 오후 7:10',
                embed: {
                  color: '#f0b232', author: { name: 'Starboard', bot: true, tone: 3, initial: 'S' },
                  title: '⭐ 인기글 박제 — 오늘의 명예의 전당',
                  desc: '> 셀프 소개 한 줄 남기고 가실 분?\n> 3시간 만에 ⭐ 24개를 받은 글입니다.',
                  fields: [
                    { name: '원본 채널', value: '{{c|자유채팅}}', inline: true },
                    { name: '작성자', value: '{{u|무지개}}', inline: true },
                    { name: '⭐ 별 개수', value: '**24개**', inline: true },
                    { name: '반응', value: '😂 8 · 👍 6 · 🔥 5' }
                  ],
                  footer: { text: 'Starboard · ⭐ 5개 이상 받은 글만 자동 박제 · 원본으로 이동' }
                },
                reactions: [{ e: '⭐', n: 24 }]
              },
              {
                a: 'bot_star', t: '오늘 오후 6:20',
                embed: {
                  color: '#f0b232', author: { name: 'Starboard', bot: true, tone: 3, initial: 'S' },
                  title: '⭐ 인기글 박제 — 주말 등반 사진',
                  desc: '> 주말에 다녀온 등산로에서 찍은 사진입니다.\n> ⭐ 17개를 받아 명예의 전당에 올라왔어요.',
                  fields: [
                    { name: '원본 채널', value: '{{c|미디어·클립}}', inline: true },
                    { name: '작성자', value: '{{u|하린}}', inline: true },
                    { name: '⭐ 별 개수', value: '**17개**', inline: true }
                  ],
                  image: 'assets/img/sunset.jpg',
                  footer: { text: 'Starboard · ⭐ 5개 이상 받은 글만 자동 박제' }
                },
                reactions: [{ e: '⭐', n: 17 }]
              },
              { a: 'goeun', t: '오늘 오후 7:14', c: '인기글에 올라가면 여기 자주 나타나요 ㅋㅋ 다들 도전해 보세요!' }
            ]
          },
          {
            id: 'bot-cmd', type: 'text', opt: 'bots', name: '🤖ㅣ봇-명령어', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: 'MEE6 XP 레벨업 · FlaviBot 음악 명령어',
            messages: [
              {
                a: 'bot_mee6', t: '오늘 오후 6:30',
                embed: {
                  color: '#5865f2', author: { name: 'MEE6', bot: true, tone: 6, initial: 'M' },
                  title: '📈 MEE6 레벨 · XP 명령어',
                  desc: '**`!레벨`** — 내 레벨 · XP 카드 보기\n**`!랭킹`** — 서버 XP 순위\n**`!보상`** — 레벨 보상 역할 확인',
                  footer: { text: 'MEE6 · 채팅만 해도 XP가 쌓여요' }
                }
              },
              {
                a: 'bot_mee6', compact: true, t: '오늘 오후 6:31',
                embed: {
                  color: '#5865f2', author: { name: 'MEE6 · 레벨 카드', bot: true, tone: 6, initial: 'M' },
                  title: '🏅 레벨 카드 — 하린',
                  fields: [
                    { name: '레벨', value: '**24**', inline: true },
                    { name: 'XP', value: '12,480 / 15,000', inline: true },
                    { name: '서버 순위', value: '7위', inline: true },
                    { name: '다음 보상', value: 'Lv.25 · @인증 멤버', inline: true }
                  ],
                  footer: { text: 'MEE6 · 어제 XP 340 획득' }
                },
                reactions: [{ e: '🏅', n: 3 }]
              },
              {
                a: 'bot_flavi', t: '오늘 오후 8:30',
                embed: {
                  kind: 'music', id: 'community-music', color: '#9b59b6',
                  author: { name: 'FlaviBot', bot: true, tone: 5, initial: 'F' },
                  title: '🎵 지금 재생 중',
                  track: { title: '여행', artist: '볼빨간사춘기', dur: 257 },
                  requester: '초록',
                  queue: '2곡 — 밤편지 · 좋은 날',
                  footer: { text: 'FlaviBot · 🔊 라운지에서 재생 중' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '⏮', style: 'secondary', action: 'music', cmd: 'prev' },
                  { label: '⏸ 일시정지', style: 'primary', action: 'music', cmd: 'toggle', id: 'music-toggle' },
                  { label: '⏭', style: 'secondary', action: 'music', cmd: 'next' },
                  { label: '🔀', style: 'secondary', action: 'music', cmd: 'shuffle', id: 'music-shuffle' },
                  { label: '🔁', style: 'secondary', action: 'music', cmd: 'loop', id: 'music-loop' }
                ] }]
              },
              { a: 'bot_flavi', t: '오늘 오후 8:31', c: '곡 제목만 치면 바로 재생돼요 — `!스킵` · `!대기열` · `!정지` 명령도 돼요.' }
            ]
          }
        ]
      },
      {
        id: 'voice', name: '│──【 🔊 음성 채널 】──│', channels: [
          { id: 'v_lounge', type: 'voice', name: '🔊ㅣ라운지', badge: '🌐 누구나 보기', topic: '친목 라운지 · 누구나 입장 · 사운드보드', limit: 15, members: ['goeun', 'dasom', 'harin', 'sanha', 'chorok', 'byeolbam'], speaking: ['goeun', 'harin'], created: '2026. 12. 26.', soundboard: ['두둥탁', '짜잔', '박수', '우와', '에헴', '띠링'] },
          { id: 'v_game', type: 'voice', name: '🔊ㅣ게임방', badge: '🌐 누구나 보기', topic: '같이 게임할 사람 모이는 방 · 파티원 모집', limit: 10, members: ['nuribom', 'yeoulbit', 'mujigae', 'happi'], speaking: ['nuribom', 'happi'], created: '2026. 12. 26.', soundboard: ['두둥탁', '짜잔', '박수', '우와'] }
        ]
      },
      {
        id: 'personal', name: '│──【 🎛️ 개인 음성방 】──│', channels: [
          {
            id: 'room-set', type: 'text', name: '🎛️ㅣ방-설정', badge: '🌐 누구나 보기', created: '2026. 12. 26.',
            topic: '개인 방을 만든 뒤 여기서 설정하세요 (TempVoice 버튼 15개)',
            messages: [
              {
                a: 'bot_temp', t: '오늘 오후 6:00',
                embed: tvPanel(
                  '**내가 만든 개인 방**의 설정을 여기서 바꿀 수 있어요.\n방 이름 · 인원수 · 잠금부터 소유자 이전까지 — 버튼은 **방 소유자**에게만 보입니다.',
                  '1. {{v|방-만들기}}에 입장\n2. 아래 버튼으로 방 설정\n3. 방에 아무도 없으면 자동으로 삭제'
                ),
                components: tvComponents()
              },
              { a: 'hobang', t: '오늘 오후 6:04', c: '라운지가 붐빌 때 방 만들고 들어가면 편해요', reactions: [{ e: '👍', n: 2 }] }
            ]
          },
          { id: 'v_create', type: 'voice', creator: true, name: '➕ㅣ방-만들기', topic: '입장하면 내 전용 음성방이 만들어져요' }
        ]
      },
      {
        id: 'staff', name: '│──【 🔒 운영진 】──│', channels: [
          {
            id: 'logs', type: 'text', name: '📋ㅣ운영-로그', badge: '🔒 운영진 전용', locked: true, created: '2026. 12. 26.',
            topic: '신고 · 제재 · 건의 처리 · 이벤트 기록 — 스레드 6개',
            banner: '운영진 전용 채널입니다 — 총괄 관리자 · 운영진만 볼 수 있어요.',
            permText: '운영진 전용 — 총괄 관리자 · 운영진만 볼 수 있어요',
            messages: [
              {
                a: 'goeun', t: '오늘 오후 7:30',
                embed: logThreads([
                  ['🧾 제재-기록', '5건 · 최근: 욕설 1차 경고'],
                  ['🚨 신고-접수', '8건 · 최근: 광고 글 삭제'],
                  ['🕊️ 건의-처리', '3건 · 최근: #18 수락 반영'],
                  ['🏆 명예의-전당', '3건 · 최근: 주말 등반 사진 박제'],
                  ['🎉 이벤트-진행', '2건 · 최근: 연말 시상식 준비'],
                  ['👋 신입-환영', '7건 · 최근: 첫눈 · 새봄']
                ], '운영 로그 · 총괄 관리자 · 운영진 3명만 볼 수 있는 채널')
              },
              { a: 'dasom', t: '오늘 오후 7:34', c: '건의 #20은 다음 주 회의 안건에 올려 둘게요' },
              { a: 'haeoreum', t: '오늘 오후 7:36', c: '연말 시상식 상품은 운영비에서 처리했습니다!' }
            ]
          }
        ]
      }
    ],
    structure: {
      size: '300~3,000명', fit: '종합 게임 · 친목 · 대형 커뮤니티', keyword: '커뮤니티',
      channels: '',
      setup: [
        { t: '역할 3중 권한 분리', tag: 'perm' },
        { t: 'TempVoice 자동 음성방', tag: 'voice' },
        { t: 'MEE6 XP 레벨업 · FlaviBot 음악', tag: 'bots' },
        { t: '역할 선택 버튼 (Carl-bot)', tag: 'ticket' },
        { t: '초대 링크별 자동 역할', tag: 'invite' },
        { t: '커스텀 이모지 12종', tag: 'emoji' },
        { t: '운영진 관리 가이드 · 7일 A/S', tag: 'care' }
      ],
      roles: [
        { name: '총괄 관리자', color: '#f0b232', desc: '1명 · 서버 전체 관리' },
        { name: '운영진', color: '#f23f43', desc: '신고 · 제재 · 건의 처리' },
        { name: '인증 멤버', color: '#34d399', desc: '역할 선택 완료 · 이벤트 참여' },
        { name: '멤버', color: '#4e9cf5', desc: '자유채팅 · 미디어 · 음성방 이용' },
        { name: '신입', color: '#e67e22', desc: '가입 직후 · 온보딩 전' },
        { name: '봇', color: '#949ba4', desc: 'Carl-bot · MEE6 · FlaviBot · TempVoice · 픽가드 · Starboard · ServerStats' }
      ],
      zones: [
        { icon: '🌐', label: '누구나 공개', tone: 'open', desc: '📊ㅣ전체-인원 412 · 통화-중 9 · 📖ㅣ서버-가이드 · 📢ㅣ공지·규칙 · 🎭ㅣ역할-선택 · 💬ㅣ자유채팅 · 🖼️ㅣ미디어·클립' },
        { icon: '🌟', label: '특별 코너', tone: 'open', desc: '🕊️ㅣ익명-건의함 · 🏆ㅣ명예의-전당 · 🤖ㅣ봇-명령어 · 🔊ㅣ라운지 · 🔊ㅣ게임방 · 🎛️ㅣ방-설정' },
        { icon: '🔒', label: '운영진 비공개', tone: 'lock', desc: '📋ㅣ운영-로그 — 총괄 관리자 · 운영진만 보입니다' }
      ],
      bots: [
        { name: 'Carl-bot', color: '#5865f2', desc: '역할 선택 버튼 (Self-role) · 로그' },
        { name: 'MEE6', color: '#4e9cf5', desc: 'XP 레벨업 · 랭킹 · 레벨 보상 역할' },
        { name: 'FlaviBot', color: '#9b59b6', desc: '음악 플레이어 · 대기열 · 스킵' },
        { name: 'TempVoice', color: '#23a55a', desc: '개인 음성방 자동 생성 · 15버튼 설정 패널' },
        { name: '픽가드 (PickGuard)', color: '#ed4245', desc: '익명 건의함 · 찬반 투표 · 제재 로그' },
        { name: 'Starboard', color: '#f0b232', desc: '⭐ 5개 이상 받은 인기글 자동 박제' },
        { name: 'ServerStats', color: '#4e9cf5', desc: '전체 인원 · 통화 중 현황 자동 갱신' }
      ],
      points: [
        '온보딩 질문 + 새 멤버 할 일 4개 체크리스트',
        '게임 · 포지션 · 알림 역할 선택 버튼(인터랙티브)',
        '익명 건의함(👍/👎 찬반 투표 · 수락/거절 상태) + 명예의 전당 Starboard',
        'MEE6 XP 레벨업 · FlaviBot 음악 플레이어 · TempVoice 라운지'
      ]
    }
  };

  window.SR = { tones: TONES, concepts: [rank, clanwar, recruit, promo, community] };
})();
