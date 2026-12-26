/* 디코 세팅 공방 — 쇼룸 데모 데이터 (모든 인물·메시지는 가상의 예시입니다) */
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

  /* =========================================================
     1. 클랜 · 길드방
     ========================================================= */
  const clan = {
    id: 'clan',
    tab: '클랜 · 길드방',
    tabShort: '클랜',
    serverName: '만월 클랜',
    serverSub: '서든 · FPS 클랜',
    icon: 'shield',
    iconBg: 'linear-gradient(140deg, #1b2a5e 0%, #3b63c9 55%, #7fa6ff 100%)',
    accent: '#4e9cf5',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'cm', name: '클랜마스터', color: '#f0b232' },
      { id: 'op', name: '운영진', color: '#f23f43' },
      { id: 'mem', name: '클랜원', color: '#4e9cf5' },
      { id: 'new', name: '신입', color: '#3ba55c' },
      { id: 'guest', name: '용병/게스트', color: '#e67e22' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('hanwol', '한월', 'cm', 3, 'online', { statusText: '공지 확인 부탁드려요' }),
      M('baekho', '백호', 'op', 7, 'online', { statusText: '저녁 9시 내전 모집 중' }),
      M('seori', '서리', 'op', 6, 'online'),
      M('danpung', '단풍', 'op', 4, 'dnd', { statusText: '내전 준비 중' }),
      M('night', '야간비행', 'mem', 0, 'online'),
      M('choco', '초코비', 'mem', 1, 'online'),
      M('nightsky', '밤하늘', 'mem', 5, 'idle', { statusText: '게임 중' }),
      M('lilac', '라일락', 'mem', 1, 'online'),
      M('haesol', '해솔', 'mem', 3, 'online'),
      M('moka', '모카', 'mem', 4, 'idle'),
      M('yuja', '유자차', 'mem', 3, 'online'),
      M('dotori', '도토리', 'mem', 2, 'online'),
      M('saebyeok', '새벽', 'new', 8, 'online'),
      M('jazz', '재즈', 'new', 9, 'online'),
      M('guest1', '낯선손님', 'guest', 4, 'online'),
      M('guest2', '방랑자', 'guest', 5, 'idle'),
      M('guest3', '구름', 'guest', 9, 'online'),
      M('bot_seyo', '세요', 'bot', 0, 'online', { bot: true, initial: '세' }),
      M('bot_temp', 'TempVoice', 'bot', 2, 'online', { bot: true, initial: 'T' }),
      M('bot_pick', '픽가드', 'bot', 7, 'online', { bot: true, initial: '픽' }),
      M('bot_flavi', 'FlaviBot', 'bot', 5, 'online', { bot: true, initial: 'F' })
    ],
    offlineCount: 0,
    categories: [
      {
        id: 'info', name: '│---【★ 안내·가입 ★】---│', channels: [
          {
            id: 'welcome', type: 'text', name: '🎉ㅣ환영-안내', badge: '🌐 누구나 보기', created: '2026. 12. 21.',
            topic: '만월 클랜 첫 방문 안내 · 3단계만 따라오세요',
            messages: [
              {
                a: 'hanwol', t: '오늘 오후 7:12',
                embed: {
                  color: '#f0b232', author: { name: '만월 클랜 · 운영진', icon: '🌙' },
                  title: '만월 클랜에 오신 걸 환영해요',
                  desc: '클랜원도, 용병으로 잠깐 들르신 분도 반갑습니다.\n아래 **3단계**만 따라오시면 바로 합류 준비 끝이에요.',
                  fields: [
                    { name: '1️⃣ 인사 남기기', value: '{{c|가입-기준}}을 읽고 {{c|용병채팅방}}에 짧게 인사 남겨 주세요.' },
                    { name: '2️⃣ 플레이 스타일 알리기', value: '주로 하는 시간대(예: 저녁 9시~12시)와 주 포지션을 같이 적어 주시면 파티 잡기 편해요.' },
                    { name: '3️⃣ 음성방 들어오기', value: '{{v|용병음성방 1}}은 게스트도 자유롭게 입장할 수 있어요. 내전은 {{c|내전-모집}}에서 모집해요.' },
                    { name: '🧩 이 서버에 세팅된 것', value: '역할 3중 권한 잠금 · TempVoice 자동 음성방 · 🎟️ 가입 티켓 · 세요·픽가드·FlaviBot 연동 · 커스텀 이모지 12종' }
                  ],
                  footer: { text: '만월 클랜 · 마지막 수정 2026. 12. 21.' }
                },
                reactions: [{ e: '🌙', n: 12 }, { e: '👋', n: 9 }, { e: '🔥', n: 5 }]
              },
              { a: 'hanwol', t: '오늘 오후 7:14', c: '환영합니다! 모르는 거 있으면 편하게 물어보세요 🙂' },
              { a: 'baekho', t: '오늘 오후 7:16', c: '용병으로 오신 분들은 닉네임 뒤에 `(용병)` 붙여서 들어오시면 됩니다' },
              { a: 'saebyeok', t: '오늘 오후 7:22', c: '새벽입니다! 어제 가입했어요 잘 부탁드립니다 🙇', reactions: [{ e: '👋', n: 6 }] },
              { a: 'hanwol', t: '오늘 오후 7:24', c: '{{u|새벽}} 반가워요~ 주로 몇 시에 하세요?' }
            ]
          },
          {
            id: 'notice', type: 'text', name: '📢ㅣ공지사항', badge: '👥 클랜원', created: '2026. 12. 21.',
            topic: '클랜 공지 · 꼭 확인해 주세요',
            messages: [
              {
                a: 'hanwol', t: '오늘 오후 7:40',
                embed: {
                  color: '#4e9cf5', author: { name: '클랜마스터 한월', tone: 3 },
                  title: '📢 12월 4주차 내전 일정 안내',
                  desc: '이번 주 **내전은 금요일 오후 9시**, 토요일 오후 8시에 진행합니다.\n참여 인원은 5:5 기준으로 맞추고, 부족한 인원은 용병으로 충원해요.',
                  fields: [
                    { name: '🗓️ 일시', value: '금요일 오후 9시 · 토요일 오후 8시', inline: true },
                    { name: '🎲 방식', value: '세요 봇 랜덤 팀짜기 → 5:5', inline: true },
                    { name: '🎧 준비물', value: '디스코드 음성방 접속 (마이크 필수)', inline: true }
                  ],
                  footer: { text: '클랜마스터 한월 · 오늘 오후 7:40' }
                },
                reactions: [{ e: '✅', n: 11 }, { e: '🗓️', n: 4 }]
              },
              { system: true, c: '한월 님이 이 메시지를 고정했습니다.' },
              { a: 'baekho', t: '오늘 오후 7:44', c: '금요일 내전은 밸런스 맞춰서 팀 공개는 당일 저녁에 올릴게요' },
              { a: 'danpung', t: '오늘 오후 7:45', c: '참여 못 하시는 분은 금요일 낮까지 알려 주세요!' },
              { a: 'moka', t: '오늘 오후 7:51', c: '금요일 저는 9시 10분쯤 들어갈 수 있는데 괜찮죠?', reactions: [{ e: '👍', n: 2 }] },
              { a: 'baekho', t: '오늘 오후 7:52', c: '넵 그 정도는 괜찮아요~' }
            ]
          },
          {
            id: 'join-rule', type: 'text', name: '📋ㅣ가입-기준', badge: '🌐 누구나 보기', created: '2026. 12. 21.',
            topic: '클랜 가입 조건과 용병 이용 안내',
            messages: [
              {
                a: 'hanwol', t: '오늘 오후 7:02',
                embed: {
                  color: '#4e9cf5', author: { name: '만월 클랜 · 운영진', icon: '📋' },
                  title: '만월 클랜 가입 기준',
                  fields: [
                    { name: '기본 조건', value: '· 만 15세 이상\n· 마이크 사용 가능\n· 디스코드 접속 가능한 시간대가 주 2회 이상' },
                    { name: '활동 기준', value: '· 주 1회 이상 내전 참여\n· 2주 이상 무단 미접속 시 운영진 확인 후 정리' },
                    { name: '용병 · 게스트', value: '· 가입 없이 누구나 참여 가능\n· {{c|용병채팅방}}, {{v|용병음성방 1}} 자유 이용\n· 내전 참여는 {{c|내전-모집}} 모집 글 확인' },
                    { name: '가입 방법', value: '{{c|환영-안내}}에 주로 활동하는 시간대와 주 포지션을 남겨 주시면 운영진이 안내해 드려요.' }
                  ],
                  footer: { text: '문의는 운영진에게 DM · 2026. 12. 21. 기준' }
                },
                reactions: [{ e: '📌', n: 3 }]
              },
              { a: 'seori', t: '오늘 오후 7:08', c: '기본 조건에 주 2회라고 써 있는데, 바쁘시면 미리 말씀만 해 주시면 됩니다!' },
              { a: 'hanwol', t: '오늘 오후 7:09', c: '넵 대신 말 없이 사라지는 게 제일 곤란해요 ㅋㅋ' }
            ]
          },
          {
            id: 'join-ticket', type: 'text', name: '🎟️ㅣ가입-티켓', badge: '🌐 누구나 보기', created: '2026. 12. 21.',
            topic: '가입 신청 · 운영진 문의 티켓 — 버튼을 누르면 비공개 채널이 열려요',
            messages: [
              {
                a: 'hanwol', t: '오늘 오후 7:04',
                embed: {
                  color: '#f0b232', author: { name: '만월 클랜 · 운영진', icon: '🎟️' },
                  title: '🎟️ 가입 신청 · 문의 티켓',
                  desc: '가입을 원하시거나 운영진과 이야기할 내용이 있으면 아래 **가입 티켓 만들기** 버튼을 눌러 주세요.\n버튼을 누르면 운영진만 볼 수 있는 **비공개 티켓 채널**이 열립니다.',
                  fields: [
                    { name: '열리는 곳', value: '문의자 + 운영진만 보이는 비공개 티켓 채널', inline: true },
                    { name: '평균 응답', value: '보통 10분 ~ 1시간 이내', inline: true },
                    { name: '준비하면 좋은 것', value: '주로 하는 시간대 · 주 포지션 · 마이크 사용 여부', inline: true }
                  ],
                  footer: { text: 'Ticket Tool · 버튼을 누르면 티켓이 열립니다 (데모)' }
                },
                components: [{ type: 'buttons', buttons: [{ label: '🎟️ 가입 티켓 만들기', style: 'primary', action: 'toast', toast: '가입 티켓 모달이 열립니다 (데모) — 문의자와 운영진만 보는 비공개 채널이 만들어져요' }, { label: '📋 가입 기준 먼저 보기', style: 'secondary', action: 'toast', toast: '가입 기준 안내가 열립니다' }] }]
              },
              { a: 'seori', t: '오늘 오후 7:06', c: '티켓은 운영진이 확인하는 대로 바로 답장드려요!' }
            ]
          }
        ]
      },
      {
        id: 'community', name: '│---【 💬 클랜 라운지 】---│', channels: [
          {
            id: 'chat', type: 'text', name: '💬ㅣ클랜채팅', badge: '👥 클랜원', created: '2026. 12. 21.', unread: true,
            topic: '아무 얘기나 편하게',
            messages: [
              { a: 'dotori', t: '오늘 오후 8:02', c: '다들 오늘 에임 왜 이렇게 안 좋음... 3판 연속 5킬 함' },
              { a: 'night', t: '오늘 오후 8:03', c: '저녁 먹고 하니까 더 못하더라 ;;' },
              { a: 'choco', t: '오늘 오후 8:03', c: 'ㅋㅋㅋㅋ 5킬이면 좀', reactions: [{ e: '😂', n: 2 }] },
              { a: 'nightsky', t: '오늘 오후 8:05', c: '밥 먹고 하면 무조건 망하는 듯' },
              { a: 'haesol', t: '오늘 오후 8:06', c: '저는 오늘 살짝 감도 낮춰봤는데 괜찮던데' },
              { a: 'dotori', t: '오늘 오후 8:07', c: '감도 몇으로요?', reply: { to: 'haesol', snippet: '저는 오늘 살짝 감도 낮춰봤는데 괜찮던데' } },
              { a: 'haesol', t: '오늘 오후 8:07', c: '400에 마우스 800요' },
              { a: 'lilac', t: '오늘 오후 8:09', c: '저도 한번 내려볼까...' },
              { a: 'moka', t: '오늘 오후 8:14', c: '내전 팀짜기 언제 열리는지 아시는 분' },
              { a: 'baekho', t: '오늘 오후 8:15', c: '9시 반쯤 열어요', reactions: [{ e: '👍', n: 3 }] }
            ]
          },
          {
            id: 'highlight', type: 'text', name: '🔥ㅣ하이라이트-인증', badge: '👥 클랜원', created: '2026. 12. 21.',
            topic: '하이라이트 영상 · 스크린샷 인증',
            messages: [
              {
                a: 'yuja', t: '오늘 오후 8:20', c: '어제 1:5 잡았어요 ㅋㅋㅋ',
                attach: [{ kind: 'video', src: 'assets/img/arcade.jpg', name: '하이라이트_1vs5.mp4', dur: '0:14' }],
                reactions: [{ e: '🔥', n: 8 }, { e: '👏', n: 4 }, { e: '😂', n: 2 }]
              },
              { a: 'night', t: '오늘 오후 8:21', c: '미쳤다 ㅋㅋㅋ' },
              { a: 'choco', t: '오늘 오후 8:21', c: '그래서 그 뒤에 2킬 하고 죽었죠', reply: { to: 'yuja', snippet: '어제 1:5 잡았어요 ㅋㅋㅋ' } },
              { a: 'saebyeok', t: '오늘 오후 8:23', c: '와 1대5 진짜네요 처음엔 장난인 줄' },
              { a: 'yuja', t: '오늘 오후 8:24', c: '마지막에 남은 한 명이 에임 흔들려서 아슬아슬했어요', reactions: [{ e: '😮', n: 1 }] }
            ]
          }
        ]
      },
      {
        id: 'clan', name: '│---【 ⚔️ 내전·용병 】---│', channels: [
          {
            id: 'mercenary', type: 'text', name: '🛡️ㅣ용병-채팅방', badge: '🌐 용병 공개', created: '2026. 12. 21.', unread: true, mentions: 2,
            topic: '용병 · 게스트 출입구 · 가입 전에 편하게 문의하세요',
            messages: [
              { a: 'guest1', t: '오늘 오후 8:30', c: '용병 가능한 시간대가 어떻게 되나요? 평일 저녁 9시 이후요' },
              { a: 'baekho', t: '오늘 오후 8:31', c: '평일 9시 이후면 잘 맞아요! 금요일 내전도 9시 시작입니다' },
              { a: 'guest2', t: '오늘 오후 8:33', c: '저도 용병 한자리 남으면 끼워 주세요 ㅎㅎ' },
              { a: 'hanwol', t: '오늘 오후 8:34', c: '네네 자리 있으면 {{c|내전-모집}}에 공지 올릴게요' },
              { a: 'guest3', t: '오늘 오후 8:36', c: '용병도 커스텀 이모지 쓸 수 있나요?' },
              { a: 'seori', t: '오늘 오후 8:37', c: '이 채널에선 기본 이모지만 되고, 가입하면 클랜 전용 이모지 쓸 수 있어요 🙂', reactions: [{ e: '👍', n: 2 }] },
              { a: 'guest1', t: '오늘 오후 8:39', c: '가입 기준 보고 다시 연락드릴게요 감사합니다!', reactions: [{ e: '👋', n: 2 }] }
            ]
          },
          {
            id: 'party-find', type: 'text', name: '⚔️ㅣ내전-모집', badge: '👥 클랜원', created: '2026. 12. 21.',
            topic: '내전 · 파티 모집 · 인원이 차면 음성방으로 이동',
            messages: [
              {
                a: 'baekho', t: '오늘 오후 8:42',
                embed: {
                  color: '#e67e22', author: { name: '내전 모집', icon: '⚔️' },
                  title: '오늘 밤 9시 내전 5:5 — 한 팀 구합니다',
                  desc: '인원이 다 차면 {{v|클랜 음성방}}으로 모여 주세요.',
                  fields: [
                    { name: '시간', value: '오늘 오후 9시', inline: true },
                    { name: '인원', value: '7 / 10명', inline: true, id: 'party-count' },
                    { name: '방식', value: '세요 봇 랜덤 팀짜기', inline: true },
                    { name: '음성방', value: '🔊 클랜 음성방', inline: true }
                  ],
                  footer: { text: '참여하려면 아래 버튼을 눌러 주세요' }
                },
                components: [{ type: 'buttons', buttons: [{ label: '⚔️ 참여하기', style: 'primary', action: 'party-join' }, { label: '👥 명단 보기', style: 'secondary', toast: '참여 명단이 펼쳐집니다' }] }],
                reactions: [{ e: '⚔️', n: 4 }]
              },
              { a: 'dotori', t: '오늘 오후 8:43', c: '저요!' },
              { a: 'yuja', t: '오늘 오후 8:44', c: '8시 40분까지 들어갈게요' },
              { a: 'nightsky', t: '오늘 오후 8:46', c: '10명 다 차면 팀 공개는 9시 정각에 하나요?' },
              { a: 'baekho', t: '오늘 오후 8:46', c: '넹 팀 공개 바로 해드릴게요' }
            ]
          },
          {
            id: 'bot-cmd', type: 'text', name: '🤖ㅣ봇-명령어', badge: '🌐 누구나 보기', created: '2026. 12. 21.',
            topic: '세요 · FlaviBot 명령어 모음',
            messages: [
              {
                a: 'bot_seyo', t: '오늘 오후 6:50', c: '안녕하세요! **세요**입니다. 아래 명령어를 채팅창에 그대로 써 보세요.',
                embed: {
                  color: '#5865f2', author: { name: '세요', bot: true, tone: 0, initial: '세' },
                  title: '세요 명령어',
                  desc: '**`세요 전적 닉네임`** — 최근 전적 5판 요약\n**`세요 팀짜기 10`** — 참여자 랜덤 5:5 팀 분배\n**`세요 대룰맵`** — 맵 · 모드 랜덤 추첨\n**`세요 전적등록 닉네임`** — 전적 조회 대상 등록',
                  footer: { text: '세요 · 관리자 권한으로 등록됨' }
                }
              },
              {
                a: 'bot_seyo', compact: true, t: '오늘 오후 6:50',
                embed: {
                  color: '#4e9cf5', author: { name: '세요 전적 조회 결과', bot: true, tone: 0, initial: '세' },
                  title: '🌙 밤하늘님의 최근 전적',
                  fields: [
                    { name: '최근 3판', value: '승 · 승 · 패', inline: true },
                    { name: '평균 킬', value: '14.3', inline: true },
                    { name: 'K/D', value: '1.86', inline: true },
                    { name: '승률 (최근 20판)', value: '**65%**', inline: true }
                  ],
                  footer: { text: '세요 · 오늘 오후 8:41' }
                },
                reactions: [{ e: '🔥', n: 3 }]
              },
              { a: 'moka', t: '오늘 오후 8:48', c: '`세요 팀짜기 10`도 예시로 한 번 보여 주세요' },
              {
                a: 'bot_seyo', t: '오늘 오후 8:48',
                embed: {
                  color: '#5865f2', author: { name: '세요', bot: true, tone: 0, initial: '세' },
                  title: '🎲 팀짜기 결과 (5 : 5)',
                  desc: '**A팀** — 한월, 야간비행, 도토리, 재즈, 낯선손님\n**B팀** — 백호, 초코비, 해솔, 모카, 구름',
                  footer: { text: '세요 · `세요 팀짜기 10` 으로 다시 뽑을 수 있어요' }
                }
              },
              { a: 'seori', t: '오늘 오후 8:49', c: '팀짜기 결과가 매번 균형 잡히네요' }
            ]
          }
        ]
      },
      {
        id: 'voice', name: '│---【 🔊 음성 채널 】---│', channels: [
          { id: 'v_merc1', type: 'voice', name: '🔊ㅣ용병음성방 1', badge: '🌐 용병 공개', topic: '게스트 · 용병 누구나 입장 가능', limit: 8, members: ['guest1', 'guest2', 'baekho', 'yuja'], speaking: ['guest1', 'baekho'], created: '2026. 12. 21.' },
          { id: 'v_clan', type: 'voice', name: '🔊ㅣ클랜-음성방', badge: '👥 클랜원', topic: '클랜원 내전 · 파티 음성방', limit: 10, members: ['hanwol', 'night', 'choco', 'dotori', 'haesol', 'nightsky'], speaking: ['hanwol', 'dotori', 'haesol'], created: '2026. 12. 21.' }
        ]
      },
      {
        id: 'personal', name: '│---【 🎛️ 개인 음성방 】---│', channels: [
          {
            id: 'room-set', type: 'text', name: '🎛️ㅣ방-설정', badge: '👥 클랜원', created: '2026. 12. 21.',
            topic: '방을 만든 뒤 여기서 설정하세요 (TempVoice 버튼 15개)',
            messages: [
              {
                a: 'bot_temp', t: '오늘 오후 6:40',
                embed: tvPanel(
                  '**내가 만든 음성방**의 설정을 여기서 바꿀 수 있어요.\n방 이름 · 인원수 · 잠금부터 소유자 이전까지 — 버튼은 **방 소유자**에게만 보입니다.\n\n아래 버튼 15개는 방을 막 만들었을 때 모든 소유자에게 같은 순서로 보여요.',
                  '1. {{v|방 만들기}}에 입장\n2. 아래 버튼으로 방 설정\n3. 방에 아무도 없으면 자동으로 삭제'
                ),
                components: tvComponents()
              },
              { a: 'hanwol', t: '오늘 오후 6:44', c: '이거 있으면 방 이름 바꾸려고 명령어 칠 필요 없어서 좋아요', reactions: [{ e: '👍', n: 2 }] }
            ]
          },
          { id: 'v_create', type: 'voice', creator: true, name: '➕ㅣ방-만들기', topic: '입장하면 내 전용 음성방이 만들어져요' }
        ]
      },
      {
        id: 'staff', name: '│---【 🔒 운영진 전용 】---│', channels: [
          {
            id: 'logs', type: 'text', name: '📋ㅣ제재-로그', badge: '🔒 운영진 전용', locked: true, created: '2026. 12. 21.',
            topic: '픽가드 자동 제재 로그 · 운영진만 열람',
            messages: [
              {
                a: 'bot_pick', t: '오늘 오후 8:55',
                embed: {
                  color: '#ed4245', author: { name: '픽가드 (PickGuard)', bot: true, tone: 7, initial: '픽' },
                  title: '🛡️ 제재 기록 #104',
                  fields: [
                    { name: '대상', value: '{{u|방랑자}} (용병/게스트)', inline: true },
                    { name: '사유', value: '자동 차단 — 도배 5회 (3초 내 연속 메시지)', inline: true },
                    { name: '조치', value: '음성방 입장 제한 24시간', inline: true },
                    { name: '처리', value: '픽가드 자동 · 운영진 확인 대기', inline: true }
                  ],
                  footer: { text: 'PickGuard · 이 기록은 수정 · 삭제할 수 없습니다' }
                }
              },
              {
                a: 'bot_pick', compact: true, t: '오늘 오후 8:21',
                embed: {
                  color: '#ed4245', author: { name: '픽가드 (PickGuard)', bot: true, tone: 7, initial: '픽' },
                  title: '🛡️ 제재 기록 #103',
                  fields: [
                    { name: '대상', value: '{{u|구름}} (용병/게스트)', inline: true },
                    { name: '사유', value: '욕설 필터 감지', inline: true },
                    { name: '조치', value: '메시지 삭제 + 경고 1회', inline: true },
                    { name: '처리', value: '백호 (운영진)', inline: true }
                  ],
                  footer: { text: 'PickGuard · 이 기록은 수정 · 삭제할 수 없습니다' }
                }
              },
              { a: 'baekho', t: '오늘 오후 8:57', c: '104번은 도배라서 24시간 제한 걸어 뒀습니다. 확인 부탁드려요.' },
              { a: 'hanwol', t: '오늘 오후 8:58', c: '확인했어요. 같은 사람 또 들어오면 이번엔 기간 늘리는 걸로.' }
            ]
          }
        ]
      }
    ],
    structure: {
      size: '30~120명', fit: '서든 · FPS / RPG 클랜 · 길드', keyword: '클랜방',
      channels: '카테고리 6개 · 채널 14개',
      setup: ['역할 권한 3중 잠금', 'TempVoice 자동 음성방', '🎟️ 가입 티켓', '세요·픽가드·FlaviBot 연동', '커스텀 이모지 12종'],
      roles: [
        { name: '클랜마스터', color: '#f0b232', desc: '1명 · 서버 소유자' },
        { name: '운영진', color: '#f23f43', desc: '공지 · 제재 · 내전 운영' },
        { name: '클랜원', color: '#4e9cf5', desc: '클랜 내부 전체 열람' },
        { name: '신입', color: '#3ba55c', desc: '가입 직후 · 안내 전용' },
        { name: '용병/게스트', color: '#e67e22', desc: '공개 구역만 열람' },
        { name: '봇', color: '#949ba4', desc: '세요 · TempVoice 등 4종' }
      ],
      zones: [
        { icon: '🌐', label: '용병 · 게스트 공개', tone: 'open', desc: '🎉ㅣ환영-안내 · 📋ㅣ가입-기준 · 🎟️ㅣ가입-티켓 · 🛡️ㅣ용병-채팅방 · 🔊ㅣ용병음성방 1 · 🤖ㅣ봇-명령어' },
        { icon: '🔓', label: '클랜원 공개', tone: 'open', desc: '📢ㅣ공지사항 · 💬ㅣ클랜채팅 · 🔥ㅣ하이라이트-인증 · ⚔️ㅣ내전-모집 · 🔊ㅣ클랜-음성방 · 🎛️ㅣ방-설정' },
        { icon: '🔒', label: '운영진 비공개', tone: 'lock', desc: '📋ㅣ제재-로그 — 운영진 · 클랜마스터만 보입니다' }
      ],
      bots: [
        { name: '세요', color: '#5865f2', desc: '전적 조회 · 팀짜기 · 대룰맵' },
        { name: 'TempVoice', color: '#23a55a', desc: '개인 음성방 자동 생성 · 15버튼 설정 패널' },
        { name: '픽가드 (PickGuard)', color: '#ed4245', desc: '제재 로그 자동 기록 · 권한 보호' },
        { name: 'FlaviBot', color: '#9b59b6', desc: '노래 재생 · 대기열' }
      ],
      points: ['용병이 와도 클랜 내부는 안 보이는 3중 권한 구조', '내전 모집 · 전적 인증 · 랜덤 팀짜기 봇', '15버튼 TempVoice 방 설정 패널로 음성방 관리']
    }
  };

  /* =========================================================
     2. 소수 지인 · 아지트
     ========================================================= */
  const azit = {
    id: 'azit',
    tab: '소수 지인 · 아지트',
    tabShort: '아지트',
    serverName: '옥상 아지트',
    serverSub: '친구 · 동료 소수 모임',
    icon: 'house',
    iconBg: 'linear-gradient(140deg, #4a2c17 0%, #d97706 55%, #ffd166 100%)',
    accent: '#f0b232',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'host', name: '방장', color: '#f0b232' },
      { id: 'mem', name: '멤버', color: '#e4e8ee' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('haru', '하루', 'host', 3, 'online', { statusText: '옥상 정리 중' }),
      M('mintchoco', '민트초코', 'mem', 2, 'online'),
      M('tokki', '토끼', 'mem', 1, 'online', { statusText: '노래 듣는 중' }),
      M('gamja', '감자', 'mem', 4, 'online'),
      M('naengmyeon', '냉면', 'mem', 9, 'idle'),
      M('happy', '해피', 'mem', 3, 'online'),
      M('dohyun', '도현', 'mem', 0, 'online'),
      M('jiwoo', '지우', 'mem', 1, 'online'),
      M('yeonwoo', '연우', 'mem', 5, 'online'),
      M('sohee', '소희', 'mem', 6, 'idle'),
      M('minji', '민지', 'mem', 7, 'online'),
      M('bot_flavi2', 'FlaviBot', 'bot', 5, 'online', { bot: true, initial: 'F' }),
      M('bot_temp2', 'TempVoice', 'bot', 2, 'online', { bot: true, initial: 'T' })
    ],
    offlineCount: 0,
    categories: [
      {
        id: 'info', name: '━━ ✦ 아지트 ✦ ━━', channels: [
          {
            id: 'rules', type: 'text', name: '🏠ㅣ공지-세줄', badge: '🌐 전체 공개', created: '2026. 12. 18.',
            topic: '아지트 규칙 & 공지 — 딱 세 줄',
            messages: [
              {
                a: 'haru', t: '오늘 오후 6:10',
                embed: {
                  color: '#f0b232', author: { name: '방장 하루', tone: 3 },
                  title: '🏠 옥상 아지트 규칙 (3줄)',
                  desc: '**1.** 욕설 · 정치 · 비방 금지 — 장난은 서로 기분 맞을 때까지 🙏\n**2.** 노래방 들어오면 마이크 켜는 게 매너\n**3.** 방을 만들면 아무도 없을 때 자동으로 사라져요 (TempVoice)',
                  fields: [
                    { name: '🧩 이 서버에 세팅된 것', value: '규칙 3줄 공지 · FlaviBot 노래방 · TempVoice 개인방 · 사운드보드 8종 · 포럼형 자료실' }
                  ],
                  footer: { text: '방장 하루 · 2026. 12. 18.' }
                },
                reactions: [{ e: '✅', n: 9 }, { e: '👍', n: 4 }]
              },
              { a: 'haru', t: '오늘 오후 6:12', c: '{{c|자료실}}에 추천 영화랑 맛집 정리해 뒀어요. 한번 보세요!' },
              { a: 'jiwoo', t: '오늘 오후 6:20', c: '규칙 3줄이 딱 좋다 ㅋㅋ' }
            ]
          }
        ]
      },
      {
        id: 'lounge', name: '━━ ✦ 라운지 ✦ ━━', channels: [
          {
            id: 'chat', type: 'text', name: '☕ㅣ수다-라운지', badge: '🌐 전체 공개', created: '2026. 12. 18.', unread: true,
            topic: '라운지에서 아무 말이나',
            messages: [
              { a: 'tokki', t: '오늘 오후 7:58', c: '오늘 저녁 뭐 먹음?' },
              { a: 'gamja', t: '오늘 오후 7:59', c: '방금 배달 김치찌개 먹음' },
              { a: 'mintchoco', t: '오늘 오후 7:59', c: '나는 편의점 신상 괜찮더라' },
              { a: 'happy', t: '오늘 오후 8:01', c: '여기 이모지 되게 귀엽다 ㅋㅋ', reactions: [{ e: '😆', n: 2 }] },
              { a: 'dohyun', t: '오늘 오후 8:04', c: '주말에 영화 보러 갈 사람?' },
              { a: 'naengmyeon', t: '오늘 오후 8:05', c: '나 갈래 뭐 봄?', reply: { to: 'dohyun', snippet: '주말에 영화 보러 갈 사람?' } },
              { a: 'dohyun', t: '오늘 오후 8:05', c: '아직 안 정했는데 무슨 장르 좋음?' },
              { a: 'sohee', t: '오늘 오후 8:06', c: 'ㅋㅋㅋㅋ 둘이서만', reactions: [{ e: '😏', n: 2 }] },
              { a: 'yeonwoo', t: '오늘 오후 8:07', c: '뭐가 좋은데 ㅋㅋ' },
              { a: 'minji', t: '오늘 오후 8:10', c: '이번 주에 한 번 다 같이 모이자!' }
            ]
          },
          {
            id: 'photo', type: 'text', name: '📸ㅣ사진-짤방', badge: '🌐 전체 공개', created: '2026. 12. 18.',
            topic: '사진 · 짤 자유롭게',
            messages: [
              {
                a: 'dohyun', t: '오늘 오후 8:12', c: '어제 옥상에서 찍은 노을',
                attach: [{ kind: 'img', src: 'assets/img/sunset.jpg', name: '옥상노을.jpg' }],
                reactions: [{ e: '🌇', n: 5 }, { e: '😍', n: 3 }]
              },
              { a: 'tokki', t: '오늘 오후 8:13', c: '와 색 진짜 좋다' },
              {
                a: 'mintchoco', t: '오늘 오후 8:15', c: '우리 집 고양이',
                attach: [{ kind: 'img', src: 'assets/img/cat.jpg', name: '고양이.jpg' }],
                reactions: [{ e: '🐱', n: 6 }, { e: '❤️', n: 3 }]
              },
              { a: 'happy', t: '오늘 오후 8:16', c: '표정 뭐야 ㅋㅋㅋ 귀여워' },
              { a: 'gamja', t: '오늘 오후 8:18', c: '이것도 올려 둔다', attach: [{ kind: 'img', src: 'assets/img/coffee.jpg', name: '커피.jpg' }] }
            ]
          },
          {
            id: 'archive', type: 'forum', name: '🗂️ㅣ자료실', badge: '🌐 전체 공개', created: '2026. 12. 18.',
            topic: '같이 볼 영화 · 맛집 · 추천 링크 모음 (게시판)',
            posts: [
              {
                id: 'a1', title: '주말에 보기 좋은 영화 5편 추천', tags: ['추천'], author: 'haru', t: '오늘 오후 7:20',
                snippet: '2시간 안에 끝나고 후유증 없는 것들로만 골랐어요. 장르도 섞어 놨어요.',
                body: [
                  '주말 저녁에 가볍게 보기 좋은 영화만 모아 봤어요. 2시간 안에 끝나고, 보고 나서 기분이 무겁지 않은 것들입니다.',
                  '**1. 오늘의 추천 — 가족 / 코미디**\n**2. 미드나잇 런 — 액션**\n**3. 파도 위의 집 — 드라마**\n**4. 어느 봄날 — 로맨스**\n**5. 마지막 좌석 — 미스터리**',
                  '보고 싶은 거 골라서 댓글로 알려 주세요. 스포 최소로만 얘기하기로 해요 ㅎㅎ'
                ],
                img: 'assets/img/food.jpg',
                reactions: [{ e: '👍', n: 3 }, { e: '🍿', n: 2 }],
                replies: [
                  { a: 'dohyun', t: '오늘 오후 7:32', c: '2번 봤는데 진짜 재밌어요' },
                  { a: 'tokki', t: '오늘 오후 7:34', c: '4번 같이 보실 분?' },
                  { a: 'happy', t: '오늘 오후 7:40', c: '금요일에 다 같이 1번 보는 거 어때요' }
                ]
              },
              {
                id: 'a2', title: '옥상에서 찍은 노을 사진 (보정 없음)', tags: ['사진'], author: 'dohyun', t: '오늘 오후 8:12',
                snippet: '어제 저녁 7시쯤 찍었는데 색이 진짜 좋았음. 폰 카메라 원본입니다.',
                body: [
                  '어제 저녁 7시쯤 옥상에 올라갔는데 하늘이 완전 주황빛이었어요. 보정 없이 찍었는데도 색이 그대로 나왔습니다.',
                  '다음 주에 또 노을 좋을 것 같으면 단체로 사진 찍으러 올라가요 📸'
                ],
                img: 'assets/img/sunset.jpg',
                reactions: [{ e: '🌇', n: 4 }],
                replies: [
                  { a: 'tokki', t: '오늘 오후 8:13', c: '와 색 진짜 좋다' },
                  { a: 'minji', t: '오늘 오후 8:14', c: '인생샷이네요' }
                ]
              },
              {
                id: 'a3', title: '배달 맛집 리스트 (동네 기준)', tags: ['정보'], author: 'gamja', t: '오늘 오후 6:40',
                snippet: '김치찌개 · 마라탕 · 초밥 위주로 정리했습니다. 재주문한 곳만 올렸어요.',
                body: [
                  '최근 한 달 동안 시켜 먹고 괜찮았던 곳만 정리했습니다. 실패 없는 곳들 위주예요.',
                  '· **김치찌개** — 국물 진하고 고기 많이 들어요. 2인 세트 추천\n· **마라탕** — 맵기 조절 꼭 하세요. 기본은 많이 매워요\n· **초밥** — 저녁 8시 이전 주문 추천 (늦으면 품절)',
                  '가격대는 1인분 1만 원 안팎이에요. 다른 분들 추천도 댓글로 주세요!'
                ],
                img: 'assets/img/food.jpg',
                reactions: [{ e: '🍜', n: 5 }],
                replies: [
                  { a: 'mintchoco', t: '오늘 오후 6:45', c: '마라탕집 이름이 뭐예요?' },
                  { a: 'gamja', t: '오늘 오후 6:46', c: '게시글 아래에 적어 뒀어요!' },
                  { a: 'sohee', t: '오늘 오후 6:50', c: '초밥은 찐이에요' }
                ]
              },
              {
                id: 'a4', title: '노래방 애창곡 공유해요', tags: ['놀거리'], author: 'tokki', t: '오늘 오후 5:55',
                snippet: '라운지에서 부르기 좋은 곡들. 한 줄씩 추천해 주세요 🎤',
                body: [
                  '옥상 라운지에서 노래 들으면서 놀 때 부르기 좋은 곡을 공유해 주세요.',
                  '제 추천은 **밤편지**, **여행**, **좋은 날** 입니다. 다 같이 부르기 좋아요 🎵'
                ],
                reactions: [{ e: '🎤', n: 3 }],
                replies: [
                  { a: 'happy', t: '오늘 오후 6:02', c: '저도 좋은 날 추가요' },
                  { a: 'jiwoo', t: '오늘 오후 6:05', c: '이거 노래방에 바로 틀어져요?' }
                ]
              }
            ]
          }
        ]
      },
      {
        id: 'fun', name: '━━ ✦ 놀거리 ✦ ━━', channels: [
          {
            id: 'music', type: 'text', name: '🎵ㅣ노래-신청', badge: '🌐 전체 공개', created: '2026. 12. 18.',
            topic: 'FlaviBot — 곡 제목만 치면 바로 재생돼요',
            messages: [
              { a: 'tokki', t: '오늘 오후 8:30', c: '오늘 노래방 갈 사람?' },
              { a: 'haru', t: '오늘 오후 8:30', c: '저요 저요' },
              { a: 'tokki', t: '오늘 오후 8:31', c: '`밤편지`' },
              {
                a: 'bot_flavi2', t: '오늘 오후 8:31',
                embed: {
                  kind: 'music', id: 'azit-music', color: '#9b59b6',
                  author: { name: 'FlaviBot', bot: true, tone: 5, initial: 'F' },
                  title: '🎵 지금 재생 중',
                  track: { title: '밤편지', artist: '아이유', dur: 257 },
                  requester: '토끼',
                  queue: '2곡 — 여행 · 좋은 날',
                  footer: { text: 'FlaviBot · 🔊 아지트 라운지에서 재생 중' }
                },
                components: [{ type: 'buttons', buttons: [
                  { label: '⏮', style: 'secondary', action: 'music', cmd: 'prev' },
                  { label: '⏸ 일시정지', style: 'primary', action: 'music', cmd: 'toggle', id: 'music-toggle' },
                  { label: '⏭', style: 'secondary', action: 'music', cmd: 'next' },
                  { label: '🔀', style: 'secondary', action: 'music', cmd: 'shuffle', id: 'music-shuffle' },
                  { label: '🔁', style: 'secondary', action: 'music', cmd: 'loop', id: 'music-loop' }
                ] }]
              },
              { a: 'happy', t: '오늘 오후 8:33', c: '이어폰으로 들으니 좋다' },
              { a: 'dohyun', t: '오늘 오후 8:34', c: '다음 곡 뭐예요?' },
              { a: 'bot_flavi2', t: '오늘 오후 8:34', c: '대기열에 **2곡**이 있어요 — 여행 · 좋은 날\n곡 제목만 치면 바로 재생되고, `!스킵` · `!대기열` · `!정지` 명령도 돼요.' }
            ]
          },
          {
            id: 'room-set', type: 'text', name: '🎛️ㅣ방-설정', badge: '🌐 전체 공개', created: '2026. 12. 18.',
            topic: 'TempVoice 방 설정 — 방을 만든 뒤 여기서 바꾸세요',
            messages: [
              {
                a: 'bot_temp2', t: '오늘 오후 6:00',
                embed: tvPanel(
                  '방을 만들면 여기서 **이름 · 인원수 · 잠금**을 바로 바꿀 수 있어요.\n버튼은 방을 만든 사람에게만 보입니다. 라운지가 붐빌 때 하나씩 만들어 쓰세요 🙂',
                  '1. {{v|방 만들기}}에 입장\n2. 아래 버튼으로 방 설정\n3. 방에 아무도 없으면 자동 삭제'
                ),
                components: tvComponents()
              },
              { a: 'haru', t: '오늘 오후 6:03', c: '방 만들고 여기서 이름 바꾸면 돼요~' }
            ]
          },
          { id: 'v_lounge', type: 'voice', name: '🔊ㅣ아지트-라운지', badge: '🌐 전체 공개', topic: '고정 라운지 — 누구나 입장 · 사운드보드 🎵', limit: 12, members: ['haru', 'tokki', 'happy', 'dohyun', 'minji'], speaking: ['tokki', 'happy', 'haru'], created: '2026. 12. 18.', soundboard: ['두둥탁', '뿡', 'L을 가져가', 'Vine Boom', 'FAAAH', '공습경보', '짜잔', '박수'] },
          { id: 'v_create', type: 'voice', creator: true, name: '➕ㅣ방-만들기', topic: '입장하면 내 전용 음성방이 만들어져요' }
        ]
      }
    ],
    structure: {
      size: '10~30명', fit: '친구 · 동료 소수 모임', keyword: '아지트방',
      channels: '카테고리 3개 · 채널 8개',
      setup: ['규칙 3줄 공지', 'FlaviBot 노래방', 'TempVoice 개인방', '사운드보드 8종', '포럼형 자료실'],
      roles: [
        { name: '방장', color: '#f0b232', desc: '1명 · 공지 · 방 정리' },
        { name: '멤버', color: '#e4e8ee', desc: '친구들 — 전 채널 자유 이용' },
        { name: '봇', color: '#949ba4', desc: 'FlaviBot · TempVoice' }
      ],
      zones: [
        { icon: '🌐', label: '전체 공개', tone: 'open', desc: '🏠ㅣ공지-세줄 · ☕ㅣ수다-라운지 · 📸ㅣ사진-짤방 · 🗂️ㅣ자료실 · 🎵ㅣ노래-신청 · 🎛️ㅣ방-설정 · 🔊ㅣ아지트-라운지' },
        { icon: '🪶', label: '운영진 구역 없음', tone: 'open', desc: '무거운 제재 · 권한 설정 없이 가볍게. 필요한 것만 최소한으로' }
      ],
      bots: [
        { name: 'FlaviBot', color: '#9b59b6', desc: '곡 제목만 치면 재생 · 대기열 · 스킵' },
        { name: 'TempVoice', color: '#23a55a', desc: '라운지 1개 + 방 만들기 · 15버튼 설정 패널' }
      ],
      points: ['고정 음성방 1개 + TempVoice 방 만들기', '포럼형 자료실 (카드 클릭 → 본문 열람)', '노래 플레이어 · 사운드보드 미리보기']
    }
  };

  /* =========================================================
     3. 종합 게임 · 파티 커뮤니티
     ========================================================= */
  const party = {
    id: 'party',
    tab: '종합 게임 · 파티 커뮤니티',
    tabShort: '파티',
    serverName: '파티존',
    serverSub: '다수 게임 유저 커뮤니티',
    icon: 'gamepad',
    iconBg: 'linear-gradient(140deg, #3b1a63 0%, #8b3fd6 55%, #eb459e 100%)',
    accent: '#b06bf5',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'admin', name: '총관리자', color: '#ff5c5c' },
      { id: 'mod', name: '모더레이터', color: '#eb459e' },
      { id: 'verified', name: '인증 멤버', color: '#3ba55c' },
      { id: 'user', name: '일반 유저', color: '#cfd3da' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('zero', '제로', 'admin', 7, 'online', { statusText: '이벤트 준비 중' }),
      M('lime', '라임', 'mod', 2, 'online', { statusText: '문의 티켓 확인 중' }),
      M('luna', '루나', 'mod', 5, 'online'),
      M('kai', '카이', 'mod', 9, 'dnd', { statusText: '스크림 진행 중' }),
      M('juni', '주니', 'verified', 0, 'online'),
      M('tiger', '타이거', 'verified', 4, 'online'),
      M('mochi', '모찌', 'verified', 1, 'online'),
      M('soda', '소다', 'verified', 6, 'online'),
      M('neon', '네온', 'verified', 5, 'idle'),
      M('blue', '블루', 'verified', 9, 'online'),
      M('cherry', '체리', 'verified', 7, 'online'),
      M('rex', '렉스', 'verified', 8, 'online'),
      M('haneul', '하늘', 'user', 9, 'online'),
      M('bomi', '봄이', 'user', 1, 'online'),
      M('dalbit', '달빛', 'user', 3, 'idle'),
      M('horang', '호랑', 'user', 4, 'online'),
      M('peach', '피치', 'user', 3, 'online'),
      M('coco', '코코', 'user', 4, 'online'),
      M('bot_carl', 'Carl-bot', 'bot', 0, 'online', { bot: true, initial: 'C' }),
      M('bot_party', 'TempVoice', 'bot', 2, 'online', { bot: true, initial: 'T' }),
      M('bot_ticket', 'Ticket Tool', 'bot', 5, 'online', { bot: true, initial: 'T' })
    ],
    offlineCount: 148,
    categories: [
      {
        id: 'start', name: '╔═ 🎮 시작하기 ═╗', channels: [
          {
            id: 'welcome', type: 'text', name: '👋ㅣ환영-규칙', badge: '🌐 전체 공개', created: '2026. 12. 15.',
            topic: '처음 오셨다면 여기부터 · 규칙을 확인해 주세요',
            messages: [
              {
                a: 'zero', t: '오늘 오후 6:00',
                embed: {
                  color: '#eb459e', author: { name: '파티존 운영진', icon: '🎮' },
                  title: '파티존에 오신 걸 환영합니다!',
                  desc: '여러 게임을 하는 분들이 모여 **파티 · 스크림 · 수다**를 나누는 곳이에요.\n규칙 확인 → {{c|역할-선택}}에서 게임 역할을 골라 주세요.',
                  fields: [
                    { name: '기본 규칙', value: '· 서로 존중, 욕설 · 비하 금지\n· 광고 · 타 서버 홍보 금지\n· 음성방에서는 상대가 듣고 있다는 점 기억하기' },
                    { name: '꼭 해주세요', value: '· {{c|역할-선택}}에서 게임 · 포지션 역할 선택\n· 파티 모집은 {{c|파티-모집}}에 글 작성' },
                    { name: '문의', value: '문제가 있으면 {{c|티켓-문의}}에서 티켓을 열어 주세요.' },
                    { name: '🧩 이 서버에 세팅된 것', value: '역할 선택 버튼(Carl-bot) · Ticket Tool 비공개 티켓 · TempVoice 파티방 자동생성 · 환영·규칙 임베드 · 사운드보드' }
                  ],
                  footer: { text: '파티존 운영진 · 2026. 12. 15. 개정' }
                },
                reactions: [{ e: '👋', n: 24 }, { e: '✅', n: 18 }, { e: '🎮', n: 11 }]
              },
              { a: 'zero', t: '오늘 오후 6:02', c: '역할 선택부터 하면 원하는 게임 파티 글이 올라올 때 알림이 가요!' },
              { a: 'bomi', t: '오늘 오후 7:10', c: '방금 왔는데 혼자여도 파티 들어갈 수 있나요?' },
              { a: 'lime', t: '오늘 오후 7:11', c: '네! {{c|파티-모집}}에 1명 구한다고 글만 올리면 바로 붙어요', reactions: [{ e: '👍', n: 3 }] }
            ]
          },
          {
            id: 'roles', type: 'text', name: '🎮ㅣ역할-선택', badge: '🌐 전체 공개', created: '2026. 12. 15.',
            topic: '게임 · 포지션 역할을 눌러서 선택하세요 (언제든 변경 가능)',
            messages: [
              {
                a: 'bot_carl', t: '오늘 오후 6:05',
                embed: {
                  kind: 'roles', id: 'party-roles', color: '#5865f2',
                  author: { name: 'Carl-bot', bot: true, tone: 0, initial: 'C' },
                  title: '🎮 역할을 골라 보세요',
                  desc: '원하는 역할을 **눌러서** 선택하세요. 다시 누르면 해제됩니다.\n고른 역할은 바로 아래 **내 역할** 줄에 반영돼요.',
                  groups: [
                    { key: 'game', label: '🎮 게임', options: [
                      { id: 'valorant', label: '발로란트', emoji: '🎯' },
                      { id: 'lol', label: '리그 오브 레전드', emoji: '⚔️' },
                      { id: 'pubg', label: '배틀그라운드', emoji: '🎒' },
                      { id: 'ow', label: '오버워치', emoji: '🦸' },
                      { id: 'steam', label: '스팀 게임', emoji: '🧩' }
                    ] },
                    { key: 'pos', label: '🕹️ 포지션', options: [
                      { id: 'tank', label: '탱커 · 서포터', emoji: '🛡️' },
                      { id: 'dps', label: '딜러', emoji: '⚔️' },
                      { id: 'heal', label: '힐러', emoji: '➕' },
                      { id: 'all', label: '올라운더', emoji: '🌐' }
                    ] },
                    { key: 'noti', label: '🔔 알림', options: [
                      { id: 'nparty', label: '파티 알림', emoji: '📣' },
                      { id: 'nscrim', label: '스크림 · 랭크 알림', emoji: '🏆' },
                      { id: 'nevent', label: '이벤트 알림', emoji: '🎁' }
                    ] }
                  ],
                  footer: { text: 'Carl-bot · 역할 선택 (Self-role)' }
                }
              },
              { a: 'zero', t: '오늘 오후 6:06', c: '발로란트 하시는 분들은 🎯 발로란트 누르고 {{c|파티-모집}}에서 만나요' }
            ]
          }
        ]
      },
      {
        id: 'news', name: '╔═ 📢 소식·이벤트 ═╗', channels: [
          {
            id: 'events', type: 'text', name: '🏆ㅣ이벤트-일정', badge: '🌐 전체 공개', created: '2026. 12. 15.',
            topic: '서버 이벤트 · 스크림 일정 공지',
            messages: [
              {
                a: 'zero', t: '오늘 오후 6:30',
                embed: {
                  color: '#f0b232', author: { name: '파티존 운영진', icon: '🏆' },
                  title: '12월 파티존 이벤트 일정',
                  fields: [
                    { name: '12. 28 (월) 저녁 8시', value: '**연말 내전** — 모든 게임 통합 5:5 · 우승팀 소정의 상품' },
                    { name: '12. 31 (목) 밤 11시', value: '**카운트다운 파티** — {{v|파티 보이스 1}}에 다 같이 모여요' },
                    { name: '1. 4 (일) 오후 3시', value: '**신규 멤버 환영 스크림** — 팀 자동 배정' }
                  ],
                  footer: { text: '자세한 내용은 이벤트 스레드에서 확인하세요' }
                },
                reactions: [{ e: '🎉', n: 9 }, { e: '🔥', n: 6 }]
              },
              { a: 'luna', t: '오늘 오후 6:34', c: '연말 내전은 게임 종목 뭐뭐로 하나요?' },
              { a: 'zero', t: '오늘 오후 6:35', c: '리그 오브 레전드 · 발로란트 · 배틀그라운드 세 종목으로 돌아가요' },
              { a: 'neon', t: '오늘 오후 6:38', c: '카운트다운은 라운지에서 다 같이 하는 거죠?' },
              { a: 'zero', t: '오늘 오후 6:39', c: '넵 그날 밤 11시에 보이스에 다 모입시다', reactions: [{ e: '🎉', n: 2 }] }
            ]
          }
        ]
      },
      {
        id: 'play', name: '╔═ ⚔️ 파티·스크림 ═╗', channels: [
          {
            id: 'party-find', type: 'text', name: '🎯ㅣ파티-모집', badge: '🌐 전체 공개', created: '2026. 12. 15.', unread: true, mentions: 1,
            topic: '게임별 파티 모집 — 인원은 자유롭게 적어 주세요',
            messages: [
              { a: 'juni', t: '오늘 오후 8:40', c: '🎯 발로란트 랭크 5인큐 구해요 (3/5)\n골드~플래티넘 · 저녁 9시~12시 · 마이크 필수!', reactions: [{ e: '🎯', n: 3 }] },
              { a: 'soda', t: '오늘 오후 8:41', c: '2명 더 와 주시면 바로 시작해요~' },
              { a: 'mochi', t: '오늘 오후 8:42', c: '저 갈게요!', reply: { to: 'juni', snippet: '발로란트 랭크 5인큐 구해요 (3/5)' } },
              { a: 'tiger', t: '오늘 오후 8:45', c: '🧩 스팀 게임 할 사람? 오버쿡드 · 휴먼폴플랫 뭐든 좋아요', reactions: [{ e: '🎮', n: 2 }] },
              { a: 'cherry', t: '오늘 오후 8:47', c: '⚔️ 롤 랭크 듀오 하실 분 👋 서포터 구해요' },
              { a: 'rex', t: '오늘 오후 8:50', c: '🦸 오버워치 5인큐 2자리 남았어요! 초보 환영' },
              { a: 'bot_party', t: '오늘 오후 8:51', c: '🎧 파티원이 모이면 {{v|파티 보이스 1}}로 이동하거나 {{v|파티방 자동 생성}}에서 새 방을 만들어 보세요.' }
            ]
          },
          {
            id: 'scrim', type: 'text', name: '⚔️ㅣ스크림-랭크', badge: '🌐 전체 공개', created: '2026. 12. 15.',
            topic: '스크림 일정 · 팀 공지 · 전적 인증',
            messages: [
              {
                a: 'zero', t: '오늘 오후 8:10',
                embed: {
                  color: '#eb459e', author: { name: '파티존 운영진', icon: '⚔️' },
                  title: '주말 스크림 참가팀 모집 (4팀)',
                  desc: '토요일 오후 8시, **발로란트 스크림** 4팀을 모집합니다. 팀 단위로 참가해 주세요.',
                  fields: [
                    { name: '참가 현황', value: '3 / 4팀', inline: true, id: 'scrim-count' },
                    { name: '방식', value: '16인 토너먼트 → 결승 3판', inline: true },
                    { name: '상금', value: '우승팀 게임 캐시 3만 원', inline: true }
                  ],
                  footer: { text: '참가 신청은 아래 버튼 · 문의는 ' + '#🎫ㅣ티켓-문의' }
                },
                components: [{ type: 'buttons', buttons: [{ label: '⚔️ 팀 등록', style: 'primary', toast: '팀 등록 양식이 열립니다' }, { label: '📋 규칙 보기', style: 'secondary', toast: '스크림 규칙 문서가 열립니다' }] }],
                reactions: [{ e: '⚔️', n: 5 }]
              },
              { a: 'rex', t: '오늘 오후 8:12', c: '한 팀 등록합니다! 명단은 DM으로 보낼게요' },
              { a: 'kai', t: '오늘 오후 8:14', c: '팀당 인원은 몇 명까지 가능해요?' },
              { a: 'zero', t: '오늘 오후 8:15', c: '5~6명까지요! 교체 선수 한 명까지 OK' },
              { a: 'tiger', t: '오늘 오후 8:17', c: '한 팀 더 신청했어요', reactions: [{ e: '👍', n: 2 }] }
            ]
          }
        ]
      },
      {
        id: 'media', name: '╔═ 💬 수다·미디어 ═╗', channels: [
          {
            id: 'chat', type: 'text', name: '💬ㅣ자유수다', badge: '🌐 전체 공개', created: '2026. 12. 15.',
            topic: '게임 얘기부터 일상까지 아무거나',
            messages: [
              { a: 'bomi', t: '오늘 오후 8:20', c: '다들 연말 계획 뭐 있어요?' },
              { a: 'haneul', t: '오늘 오후 8:21', c: '저는 친구들이랑 보드게임 카페!' },
              { a: 'peach', t: '오늘 오후 8:21', c: '집에서 게임...' },
              { a: 'horang', t: '오늘 오후 8:22', c: '나도 게임 ㅋㅋ', reactions: [{ e: '😂', n: 2 }] },
              { a: 'dalbit', t: '오늘 오후 8:24', c: '연말 내전 기대된다' },
              { a: 'coco', t: '오늘 오후 8:26', c: '이번 주말에 새 게임 나오는데 해 볼 사람?' }
            ]
          },
          {
            id: 'highlight', type: 'text', name: '🎬ㅣ하이라이트', badge: '🌐 전체 공개', created: '2026. 12. 15.',
            topic: '오늘의 명장면 · 클립 · 스크린샷 공유',
            messages: [
              { a: 'blue', t: '오늘 오후 8:50', c: '이거 진짜 에이스각이었음', attach: [{ kind: 'img', src: 'assets/img/gaming.jpg', name: '에이스_스샷.jpg' }], reactions: [{ e: '🔥', n: 7 }, { e: '😂', n: 3 }] },
              { a: 'neon', t: '오늘 오후 8:51', c: 'ㅋㅋㅋㅋ 이건 인정' },
              { a: 'juni', t: '오늘 오후 8:53', c: '클립 올려드림', attach: [{ kind: 'video', src: 'assets/img/arcade.jpg', name: '에이스클립.mp4', dur: '0:22' }], reactions: [{ e: '🤯', n: 4 }] },
              { a: 'cherry', t: '오늘 오후 8:55', c: '와 스코어보드 봐라' },
              { a: 'soda', t: '오늘 오후 8:56', c: '저도 하나 보냈어요' }
            ]
          }
        ]
      },
      {
        id: 'voice', name: '╔═ 🎧 보이스 허브 ═╗', channels: [
          { id: 'v_party1', type: 'voice', name: '🔊ㅣ파티-보이스 1', badge: '🌐 전체 공개', topic: '게임 파티용 음성방 · 누구나 입장', limit: 8, members: ['juni', 'mochi', 'soda', 'tiger'], speaking: ['juni', 'soda'], created: '2026. 12. 15.', soundboard: ['두둥탁', '짜잔', '박수', '우와', '에헴', '띠링'] },
          { id: 'v_scrim', type: 'voice', name: '🔊ㅣ스크림-보이스', badge: '🌐 전체 공개', topic: '스크림 진행 · 관전 환영', limit: 10, members: ['zero', 'lime', 'kai', 'rex'], speaking: ['kai', 'zero'], created: '2026. 12. 15.', soundboard: ['두둥탁', '박수', '우와'] },
          { id: 'v_create', type: 'voice', creator: true, name: '➕ㅣ파티방-자동생성', topic: '입장하면 파티용 음성방이 자동으로 만들어져요' }
        ]
      },
      {
        id: 'support', name: '╔═ 🎫 고객지원 ═╗', channels: [
          {
            id: 'ticket', type: 'text', name: '🎫ㅣ티켓-문의', badge: '🌐 전체 공개', created: '2026. 12. 15.',
            topic: '문의 · 건의 · 신고 — 티켓을 열면 비공개 채널이 만들어져요',
            messages: [
              {
                a: 'bot_ticket', t: '오늘 오후 6:10',
                embed: {
                  color: '#5865f2', author: { name: 'Ticket Tool', bot: true, tone: 5, initial: 'T' },
                  title: '🎫 고객지원 티켓',
                  desc: '문의 · 건의 · 신고가 있으면 아래 버튼으로 **비공개 티켓**을 만들어 주세요.\n내용은 운영진만 볼 수 있고, 해결되면 채널이 자동으로 닫힙니다.',
                  fields: [
                    { name: '응답 시간', value: '보통 10분 ~ 1시간 이내', inline: true },
                    { name: '티켓 항목', value: '계정 문제 · 역할 오류 · 신고 · 제휴 · 건의', inline: true }
                  ],
                  footer: { text: 'Ticket Tool · 버튼을 누르면 모달이 열립니다 (데모)' }
                },
                components: [{ type: 'buttons', buttons: [{ label: '🎫 티켓 만들기', style: 'primary', action: 'ticket-open' }, { label: '📖 이용 가이드', style: 'secondary', toast: '티켓 이용 가이드가 열립니다' }] }]
              },
              { a: 'lime', t: '오늘 오후 6:14', c: '역할이 안 바뀌는 분들은 여기로 티켓 열어 주세요! 바로 처리해 드려요' }
            ]
          }
        ]
      }
    ],
    structure: {
      size: '50~300명', fit: '여러 게임을 하는 파티 커뮤니티', keyword: '파티방',
      channels: '카테고리 6개 · 채널 11개',
      setup: ['역할 선택 버튼(Carl-bot)', 'Ticket Tool 비공개 티켓', 'TempVoice 파티방 자동생성', '환영·규칙 임베드', '사운드보드'],
      roles: [
        { name: '총관리자', color: '#ff5c5c', desc: '1명 · 서버 전체 관리' },
        { name: '모더레이터', color: '#eb459e', desc: '티켓 · 신고 처리 · 채널 정리' },
        { name: '인증 멤버', color: '#3ba55c', desc: '역할 선택 완료 · 파티 참여' },
        { name: '일반 유저', color: '#cfd3da', desc: '갓 가입 · 규칙 확인 전' },
        { name: '봇', color: '#949ba4', desc: 'Carl-bot · Ticket Tool · TempVoice' }
      ],
      zones: [
        { icon: '🌐', label: '전체 공개', tone: 'open', desc: '👋ㅣ환영-규칙 · 🎮ㅣ역할-선택 · 🏆ㅣ이벤트-일정 · 🎯ㅣ파티-모집 · ⚔️ㅣ스크림-랭크 · 🎬ㅣ하이라이트 · 🎫ㅣ티켓-문의' },
        { icon: '🎮', label: '보이스 허브', tone: 'open', desc: '🔊ㅣ파티-보이스 1 · 🔊ㅣ스크림-보이스 · ➕ㅣ파티방-자동생성' },
        { icon: '🔒', label: '티켓 비공개 채널', tone: 'lock', desc: '티켓을 열면 문의자와 운영진만 볼 수 있는 채널이 자동 생성' }
      ],
      bots: [
        { name: 'Carl-bot', color: '#5865f2', desc: '게임 · 포지션 역할 선택 버튼 (Self-role)' },
        { name: 'TempVoice', color: '#23a55a', desc: '파티방 자동 생성 · 음성방 안내' },
        { name: 'Ticket Tool', color: '#9b59b6', desc: '문의 모달 → 비공개 티켓 채널 자동 생성' }
      ],
      points: ['게임 · 포지션 역할 버튼으로 원하는 파티 알림만 받기', '게임별 파티 · 스크림 모집 채널 분리', '티켓 모달 → 비공개 채널 → 운영진 응대 자동화']
    }
  };

  /* =========================================================
     4. 스터디 · 작업 · 정보공유방
     ========================================================= */
  const study = {
    id: 'study',
    tab: '스터디 · 작업 · 정보공유방',
    tabShort: '스터디',
    serverName: '매일 서재',
    serverSub: '스터디 · 프로젝트 크루',
    icon: 'book',
    iconBg: 'linear-gradient(140deg, #0f3b2e 0%, #1abc9c 55%, #8ff0d0 100%)',
    accent: '#57f287',
    user: { name: '쇼룸 체험 중', sub: '데모 미리보기', tone: 0, initial: '쇼' },
    roles: [
      { id: 'leader', name: '리더', color: '#57f287' },
      { id: 'staff', name: '운영팀', color: '#1abc9c' },
      { id: 'mem', name: '멤버', color: '#4e9cf5' },
      { id: 'bot', name: '봇', color: '#949ba4' }
    ],
    members: [
      M('seoyeon', '서연', 'leader', 2, 'online', { statusText: '오늘 목표: 포트폴리오 1장' }),
      M('junseo', '준서', 'staff', 6, 'online', { statusText: '질문 게시판 답변 중' }),
      M('harin', '하린', 'staff', 1, 'online'),
      M('doyun', '도윤', 'mem', 0, 'online', { statusText: '이력서 다듬는 중' }),
      M('sua', '수아', 'mem', 1, 'online'),
      M('jimin', '지민', 'mem', 5, 'online'),
      M('yejun', '예준', 'mem', 4, 'online'),
      M('siwoo', '시우', 'mem', 9, 'idle'),
      M('nayeon', '나연', 'mem', 3, 'online'),
      M('yujin', '유진', 'mem', 6, 'online'),
      M('taeo', '태오', 'mem', 8, 'online'),
      M('bot_attend', '마냥', 'bot', 2, 'online', { bot: true, initial: '마' }),
      M('bot_vote', 'Carl-bot', 'bot', 0, 'online', { bot: true, initial: 'C' }),
      M('bot_temp3', 'TempVoice', 'bot', 6, 'online', { bot: true, initial: 'T' })
    ],
    offlineCount: 0,
    categories: [
      {
        id: 'guide', name: '─── ▍안내·일정 ───', channels: [
          {
            id: 'guide', type: 'text', name: '📖ㅣ이용-안내', badge: '🌐 전체 공개', created: '2026. 12. 10.',
            topic: '매일 서재 이용 안내 · 처음엔 여기만 읽고 시작하세요',
            messages: [
              {
                a: 'seoyeon', t: '오늘 오후 6:20',
                embed: {
                  color: '#57f287', author: { name: '매일 서재 운영팀', icon: '📚' },
                  title: '매일 서재에 오신 걸 환영해요',
                  desc: '혼자 하기 어려운 공부 · 작업을 **작은 루틴**으로 이어 가는 스터디 크루예요.\n매일 인증 → 주 1회 투표 → 질문은 포럼에. 이 3가지만 지키면 돼요.',
                  fields: [
                    { name: '1️⃣ 오늘 목표 쓰기', value: '{{c|오늘의-목표}}에 오늘 할 일을 한 줄로 남깁니다.' },
                    { name: '2️⃣ 집중할 땐 음성방', value: '{{v|집중 스터디룸 1}}은 마이크 없이 **조용히** 같이 공부하는 방이에요.' },
                    { name: '3️⃣ 질문은 포럼에', value: '{{c|질문-게시판}}에 올리면 운영팀이 24시간 안에 답변합니다.' },
                    { name: '🧩 이 서버에 세팅된 것', value: '마냥 출석 체크 · Carl-bot 주제 투표 · 질문/해결됨 Q&A · TempVoice 개인 작업실 · 자료 아카이브' }
                  ],
                  footer: { text: '매일 서재 · 2026. 12. 10.' }
                },
                reactions: [{ e: '👋', n: 8 }, { e: '✅', n: 12 }]
              },
              { a: 'junseo', t: '오늘 오후 6:22', c: '처음이신 분은 {{c|오늘의-목표}}에 한 줄만 남겨 보세요! 부담 없어요' },
              { a: 'sua', t: '오늘 오후 6:30', c: '오늘부터 합류했어요 잘 부탁드립니다!', reactions: [{ e: '👋', n: 3 }] }
            ]
          },
          {
            id: 'notice-vote', type: 'text', name: '🗳️ㅣ공지-투표', badge: '🌐 전체 공개', created: '2026. 12. 10.', unread: true,
            topic: '크루 공지 + 이번 주 투표 (참여해 주세요)',
            messages: [
              {
                a: 'seoyeon', t: '오늘 오후 6:30',
                embed: {
                  color: '#f0b232', author: { name: '운영팀 서연', tone: 2 },
                  title: '📢 12월 마지막 주 공지',
                  fields: [
                    { name: '연말 일정', value: '12. 29 (화) 저녁 9시 — **올해 회고 라운지** ({{v|피드백·화면공유}})' },
                    { name: '자료 업로드', value: '{{c|자료-아카이브}}에 템플릿 3종이 올라왔어요.' },
                    { name: '이번 주 투표', value: '아래 **이번 주 스터디 주제** 투표는 일요일 밤까지 참여해 주세요!' }
                  ],
                  footer: { text: '운영팀 서연 · 오늘 오후 6:30' }
                },
                reactions: [{ e: '📌', n: 5 }, { e: '🔥', n: 4 }]
              },
              {
                a: 'bot_vote', t: '오늘 오후 6:31',
                embed: {
                  kind: 'poll', id: 'study-poll', color: '#5865f2',
                  author: { name: 'Carl-bot', bot: true, tone: 0, initial: 'C' },
                  title: '📊 이번 주 스터디 주제 투표',
                  desc: '다음 주에 같이 다룰 주제를 골라 주세요. **1개만** 선택할 수 있고, 다시 누르면 바꿀 수 있어요.',
                  options: [
                    { label: '기획서 · 제안서 쓰기', votes: 6 },
                    { label: '포트폴리오 정리', votes: 4 },
                    { label: '면접 예상 질문 뽑기', votes: 3 },
                    { label: '자유 주제 (수시)', votes: 1 }
                  ],
                  footer: { text: 'Carl-bot · 12월 28일 밤 12시 마감 · 14명 참여 중' }
                }
              },
              { a: 'harin', t: '오늘 오후 6:40', c: '오 자유 주제는 살짝 적네 ㅋㅋ' }
            ]
          }
        ]
      },
      {
        id: 'checkin', name: '─── ▍인증·소통 ───', channels: [
          {
            id: 'goal', type: 'text', name: '✅ㅣ오늘의-목표', badge: '👥 멤버', created: '2026. 12. 10.',
            topic: '오늘 할 일 한 줄로 남기기 · 자정에 출석 집계',
            messages: [
              {
                a: 'bot_attend', t: '오늘 오후 7:00',
                embed: {
                  color: '#23a55a', id: 'study-attend', author: { name: '마냥', bot: true, tone: 2, initial: '마' },
                  title: '✅ 오늘 출석 체크 (12. 27)',
                  desc: '오늘의 목표를 아래에 남기면 자동으로 출석이 잡혀요.\n**연속 출석**이 쌓일수록 랭킹이 올라가요 🚀',
                  fields: [
                    { name: '오늘 출석', value: '10 / 14명', inline: true, id: 'attend-count' },
                    { name: '연속 출석 1위', value: '도윤 — **12일**', inline: true },
                    { name: '내 연속 출석', value: '3일 🔥', inline: true }
                  ],
                  footer: { text: '마냥 · 매일 자정 00:00 마감' }
                },
                components: [{ type: 'buttons', buttons: [{ label: '✅ 출석 체크', style: 'success', action: 'attend', id: 'attend-btn' }] }]
              },
              { a: 'doyun', t: '오늘 오후 7:05', c: '오늘 목표: 이력서 문장 3개 고치기' },
              { a: 'sua', t: '오늘 오후 7:08', c: '기획서 목차 완성하기!' },
              { a: 'jimin', t: '오늘 오후 7:12', c: '영어 한 지문 정독 — 30분' },
              { a: 'yejun', t: '오늘 오후 7:15', c: '앱 화면 1개 퍼블리싱' },
              { a: 'harin', t: '오늘 오후 7:20', c: '오늘도 출석 완료 ✅', reactions: [{ e: '🔥', n: 2 }] },
              { a: 'siwoo', t: '오늘 오후 7:21', c: '앗 출석 깜빡할 뻔' },
              { a: 'bot_attend', t: '오늘 오후 7:22', c: '**시우**님 출석 완료 (오늘 11번째) · 연속 1일', reactions: [{ e: '✅', n: 2 }] }
            ]
          },
          {
            id: 'lounge', type: 'text', name: '💬ㅣ자유-라운지', badge: '👥 멤버', created: '2026. 12. 10.',
            topic: '서로 응원 · 잡담 환영',
            messages: [
              { a: 'nayeon', t: '오늘 오후 8:30', c: '다들 오늘 얼마나 하셨어요?' },
              { a: 'yujin', t: '오늘 오후 8:31', c: '나 2시간. 집중 스터디룸 덕분에 폰 안 봤어요' },
              { a: 'taeo', t: '오늘 오후 8:32', c: '음성방에 마이크 없이 들어가는 방이라 부담이 없네요' },
              { a: 'doyun', t: '오늘 오후 8:33', c: '맞아요 ㅋㅋ 카메라 켜는 데는 아직 적응 중', reactions: [{ e: '😂', n: 2 }] },
              { a: 'seoyeon', t: '오늘 오후 8:35', c: '오늘도 수고 많았어요 👏', reactions: [{ e: '🙌', n: 4 }] },
              { a: 'siwoo', t: '오늘 오후 8:36', c: '내일은 더 해보겠습니다' }
            ]
          }
        ]
      },
      {
        id: 'library', name: '─── ▍자료·Q&A ───', channels: [
          {
            id: 'qna', type: 'forum', name: '❓ㅣ질문-게시판', badge: '👥 멤버', created: '2026. 12. 10.', unread: true,
            topic: '공부 · 작업 질문은 여기 · 해결되면 해결됨 태그를 붙여 주세요',
            posts: [
              {
                id: 'q1', title: '면접에서 가장 많이 나온 질문이 뭔가요?', tags: ['질문'], author: 'sua', t: '오늘 오후 8:12',
                snippet: '다음 주에 첫 면접을 보는데 준비할 질문 리스트가 필요해요. 어떤 걸 먼저 준비하면 좋을까요?',
                body: [
                  '다음 주에 첫 면접을 보는데 너무 오랜만이라 감이 안 잡혀요.',
                  '지원 직무는 콘텐츠 기획 쪽이고, 실무 경험은 거의 없는 상태입니다. **면접에서 가장 많이 나오는 질문 5개** 정도만이라도 미리 정리해 두고 싶어요.',
                  '답변은 외우기보다 제 경험으로 다시 쓸 수 있는 형태로 알고 싶습니다!'
                ],
                reactions: [{ e: '👍', n: 5 }],
                replies: [
                  { a: 'junseo', t: '오늘 오후 8:20', c: '1. 자기소개 2. 지원 동기 3. 본인 강점·약점 4. 갈등 해결 경험 5. 입사 후 포부 — 이 5개면 거의 커버돼요.' },
                  { a: 'junseo', t: '오늘 오후 8:22', c: '외우지 말고 **상황-행동-결과** 순서로 한 문단씩만 적어 두세요. 그게 가장 안 무너져요.' },
                  { a: 'harin', t: '오늘 오후 8:26', c: '면접 예상 질문 뽑기가 이번 주 투표에 올라와 있어요! 정해지면 같이 정리해 봐요' },
                  { a: 'sua', t: '오늘 오후 8:28', c: '감사합니다! 상황-행동-결과 순서로 먼저 써 볼게요' }
                ]
              },
              {
                id: 'q2', title: '노션 대신 쓸 무료 일정 앱 추천해 주세요', tags: ['질문'], author: 'taeo', t: '오늘 오후 7:40',
                snippet: '팀 공유가 되면서 무료인 일정 앱을 찾고 있어요. 구글 캘린더 말고 쓸 만한 게 있을까요?',
                body: [
                  '팀 프로젝트에서 같이 쓸 일정 앱을 찾고 있습니다. 구글 캘린더 말고 **무료로 공유**할 수 있는 앱이요.',
                  '노션은 쓰고 있는데 일정 부분이 불편해서 다른 앱을 붙여 보려고 합니다.'
                ],
                reactions: [{ e: '👍', n: 2 }],
                replies: [
                  { a: 'yujin', t: '오늘 오후 7:48', c: '저는 구글 캘린더에 일정만 놓고 설명은 노션에 적어요. 무료 조합 중엔 이게 제일 안 꼬여요' },
                  { a: 'nayeon', t: '오늘 오후 7:52', c: '팀원들 구글 계정 있으면 캘린더 공유가 제일 편해요' }
                ]
              },
              {
                id: 'q3', title: '포트폴리오 PDF로 저장하면 폰트가 깨져요', tags: ['해결됨'], author: 'yujin', t: '오늘 오후 6:55',
                snippet: '저장하니 폰트가 다 바뀌어서 여쭤봤어요. 해결 방법을 찾아서 공유해 둡니다.',
                body: [
                  '작업한 걸 PDF로 내보내니 폰트가 전부 기본 글꼴로 바뀌는 문제가 있었어요.',
                  '찾아보니 **폰트 아웃라인(윤곽선) 처리**를 하고 내보내야 한다고 해서 그렇게 했더니 해결됐습니다. 같은 문제 겪는 분들 계실까 봐 정리해 둬요!'
                ],
                reactions: [{ e: '🙌', n: 4 }],
                replies: [
                  { a: 'junseo', t: '오늘 오후 7:02', c: '공유 감사합니다! 해결됨 태그 붙여 둘게요' },
                  { a: 'sua', t: '오늘 오후 7:05', c: '저도 같은 문제 있었는데 바로 해결됐어요' }
                ]
              },
              {
                id: 'q4', title: '이번 주 자료 아카이브 템플릿 후기', tags: ['정보'], author: 'nayeon', t: '오늘 오후 6:10',
                snippet: '주간 회고 체크리스트 써 봤는데 진짜 편해요. 다들 한 번 받아 보세요.',
                body: [
                  '{{c|자료-아카이브}}에 올라온 **주간 회고 체크리스트**를 일주일 써 봤어요.',
                  '질문이 5개밖에 안 되는데도 한 주가 정리돼서 좋았습니다. 서연 님이 만든 템플릿인데 다른 분들도 한번 써 보세요!'
                ],
                reactions: [{ e: '👍', n: 3 }],
                replies: [
                  { a: 'seoyeon', t: '오늘 오후 6:18', c: '후기 감사해요! 다음 주에 버전 2로 올려 볼게요' }
                ]
              }
            ]
          },
          {
            id: 'archive', type: 'text', name: '📁ㅣ자료-아카이브', badge: '👥 멤버', created: '2026. 12. 10.',
            topic: '템플릿 · 정리본 · 참고 자료 공유방',
            messages: [
              {
                a: 'harin', t: '오늘 오후 6:50', c: '12월 템플릿 3종 올려요! 자유롭게 가져다 쓰세요',
                attach: [
                  { kind: 'file', name: '기획서_목차_템플릿.pdf', size: '412 KB', ext: 'pdf' },
                  { kind: 'file', name: '주간_회고_체크리스트.pdf', size: '188 KB', ext: 'pdf' },
                  { kind: 'file', name: '포트폴리오_레이아웃.fig', size: '2.4 MB', ext: 'fig' }
                ],
                reactions: [{ e: '📥', n: 6 }, { e: '🙏', n: 3 }]
              },
              { a: 'seoyeon', t: '오늘 오후 6:52', c: '회고 체크리스트는 1월에도 계속 쓸 거라서 꼭 받아 두세요!' },
              { a: 'junseo', t: '오늘 오후 6:55', c: '이력서 문장 모음도 정리해서 올려 둘게요', reactions: [{ e: '👍', n: 2 }] },
              { a: 'nayeon', t: '오늘 오후 6:58', c: '감사합니다 바로 써 볼게요' },
              {
                a: 'harin', t: '오늘 오후 7:10',
                embed: {
                  color: '#1abc9c', author: { name: '자료 아카이브', icon: '📎' },
                  title: '이번 주 인기 자료',
                  desc: '1. **주간 회고 체크리스트** — 받은 사람 14명\n2. **기획서 목차 템플릿** — 받은 사람 11명\n3. **포트폴리오 레이아웃** — 받은 사람 9명',
                  image: 'assets/img/desk.jpg',
                  footer: { text: '매일 서재 · 매주 일요일 업데이트' }
                }
              }
            ]
          }
        ]
      },
      {
        id: 'rooms', name: '─── ▍스터디룸 ───', channels: [
          { id: 'v_focus', type: 'voice', name: '🎧ㅣ집중-스터디룸 1', badge: '👥 멤버', topic: '마이크 없이 조용히 함께 공부하는 방', limit: 6, members: ['doyun', 'yujin', 'siwoo'], speaking: [], quiet: true, created: '2026. 12. 10.' },
          { id: 'v_feedback', type: 'voice', name: '🖥️ㅣ피드백-화면공유', badge: '👥 멤버', topic: '화면 공유 · 발표 피드백용 음성방', limit: 8, members: ['seoyeon', 'junseo', 'harin', 'nayeon'], speaking: ['seoyeon', 'junseo'], screen: 'seoyeon', created: '2026. 12. 10.', soundboard: ['짜잔', '박수', '띠링'] },
          { id: 'v_create', type: 'voice', creator: true, name: '➕ㅣ개인-작업실', topic: '입장하면 내 작업실 음성방이 만들어져요' }
        ]
      }
    ],
    structure: {
      size: '15~80명', fit: '스터디 · 프로젝트 · 취업 크루', keyword: '스터디방',
      channels: '카테고리 4개 · 채널 9개',
      setup: ['마냥 출석 체크', 'Carl-bot 주제 투표', '질문/해결됨 Q&A', 'TempVoice 개인 작업실', '자료 아카이브'],
      roles: [
        { name: '리더', color: '#57f287', desc: '1명 · 일정 · 공지' },
        { name: '운영팀', color: '#1abc9c', desc: '질문 답변 · 자료 정리' },
        { name: '멤버', color: '#4e9cf5', desc: '인증 · 질문 · 스터디룸 이용' },
        { name: '봇', color: '#949ba4', desc: '마냥 · Carl-bot · TempVoice' }
      ],
      zones: [
        { icon: '🌐', label: '전체 공개', tone: 'open', desc: '📖ㅣ이용-안내 · 🗳️ㅣ공지-투표 · ✅ㅣ오늘의-목표 · 💬ㅣ자유-라운지' },
        { icon: '📚', label: '멤버 공개', tone: 'open', desc: '❓ㅣ질문-게시판 (질문 / 해결됨 태그) · 📁ㅣ자료-아카이브' },
        { icon: '🤫', label: '스터디룸', tone: 'lock', desc: '🎧ㅣ집중-스터디룸 1 (마이크 없음) · 🖥️ㅣ피드백-화면공유 · ➕ㅣ개인-작업실' }
      ],
      bots: [
        { name: '마냥', color: '#23a55a', desc: '출석 체크 · 출석 순위 (공개 무료 봇)' },
        { name: 'Carl-bot', color: '#5865f2', desc: '주제 투표 · 역할 선택' },
        { name: 'TempVoice', color: '#1abc9c', desc: '개인 작업실 음성방 자동 생성' }
      ],
      points: ['포럼형 Q&A 게시판 — 질문 / 해결됨 태그', '공지·투표로 다음 스터디 주제를 다 같이 결정', '출석 체크 + 조용한 집중 스터디룸']
    }
  };

  window.SR = { tones: TONES, concepts: [clan, azit, party, study] };
})();
