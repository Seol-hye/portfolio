
export const projects = [
  {
    slug: 'safety-119',
    name: 'Safety 119',
    period: '2026.12.15 — 2026.12.31',
    tagline: '센서와 CCTV 사진으로 화재를 판정하고 모의 119 접수까지 처리하는 서비스',
    description:
      '연기·온도 센서 값과 CCTV 사진을 AI 모델 2개로 함께 판정하고, 관리자가 근거를 확인한 뒤 모의 119 접수까지 처리하는 3인 팀 프로젝트입니다. 실제 119에는 신고하지 않습니다.',
    accent: 'amber',

    tech: [
      'Python',
      'FastAPI',
      'SQLite',
      'XGBoost',
      'YOLO26n',
      'SHAP',
      'JavaScript',
      'React',
    ],

    purpose:
      '사람이 24시간 지켜보기 어려운 현장에서 화재를 빨리 알리고, 센서 하나만 볼 때 생기는 오탐을 줄이는 것을 목표로 했습니다. 센서와 사진이 모두 위험하면 즉시 신고, 하나만 위험하면 사람 확인으로 나누었습니다.',

    features: [
      '센서 모델(XGBoost)과 이미지 모델(YOLO26n)을 합친 3단계 판정(즉시 신고, 사람 확인, 정상)',
      '사진 속 불꽃 위치와 센서 판정 근거(SHAP) 표시',
      '관리자 확인 후 모의 접수번호 발급과 처리 이력 조회',
      '1분 동안 확인하지 않은 알림을 즉시 신고로 올리기',
      '동영상을 한 장씩 판정해 알림으로 연결',
      'CCTV 관제 화면과 배치도, 구역별 통계',
    ],

    responsibilities: [
      '판정, 조회, 접수, 오탐 처리 API 설계와 구현 및 API 문서 작성',
      '센서 기록, 판정, 접수, 처리 이력을 저장하는 SQLite DB 설계',
      '같은 구역에서 반복된 감지를 알림 1건으로 묶고, 더 위험해지면 즉시 신고로 올리는 기능 구현',
      '센서 값, 사진, 위치가 빠져도 남은 정보로 판정하는 예외 처리',
      '즉시 신고(E)와 사람 확인(C)을 구분하는 모의 접수번호 발급',
      '오탐 원인 저장과 구역별 통계 구현',
      '화재, 센서 고장, 사진 없음 등 7가지 상황을 재현하는 시뮬레이터와 판정 화면 구현',
    ],

    experience:
      '사전 시험에서 16개 상황 중 9개가 기대와 다르게 동작했습니다. 센서 값이나 사진이 하나만 빠져도 요청 전체가 거절되어 알림이 뜨지 않았고, 같은 화재에 알림과 접수번호가 5개씩 생겼습니다. 빠진 정보를 고장으로 표시하고 남은 정보로 판정하도록 바꾸고, 같은 구역의 알림은 하나로 묶되 원래 기록은 모두 남겼습니다. 팀원과 함께 수정한 뒤 22개로 늘린 시험을 팀 서버에서 모두 통과했습니다.',

    screenshots: [
      {
        src: 'images/projects/safety-119/report.webp',
        zoom: 1.35,
        focus: '100% 22%',
        title: '즉시 신고 판정',
        description: '센서와 사진이 모두 위험, 판정 근거와 접수번호 E',
      },
      {
        src: 'images/projects/safety-119/review.webp',
        zoom: 1.35,
        focus: '100% 22%',
        title: '사람 확인 판정',
        description: '사진만 위험해 관리자가 확인한 뒤 접수, 접수번호 C',
      },
      {
        src: 'images/projects/safety-119/no-photo.webp',
        zoom: 1.35,
        focus: '100% 22%',
        title: '사진이 없을 때',
        description: '센서만으로 판정하고 카메라 점검 안내',
      },
      {
        src: 'images/projects/safety-119/no-zone.webp',
        zoom: 1.35,
        focus: '100% 22%',
        title: '위치를 모를 때',
        description: '알림을 띄우고 위치 확인 필요 표시',
      },
      {
        src: 'images/projects/safety-119/stats.webp',
        zoom: 1.35,
        focus: '100% 22%',
        title: '구역별 통계',
        description: '시뮬레이터 기록으로 본 구역별 알림 수와 오탐 비율',
      },
    ],

    videoUrl: 'https://www.youtube-nocookie.com/embed/aj6ilPFhu-o',
    githubUrl: 'https://github.com/Seol-hye/safety-119-auto-call',

    retrospective:
      '정상적인 입력만 처리하는 것보다 센서 고장이나 정보 누락처럼 예상하지 못한 상황에서도 알림을 놓치지 않는 것이 더 중요하다는 점을 배웠습니다. 시험에서 찾은 문제를 팀원과 나누어 고치고 다시 확인하면서, 시험 항목을 먼저 정해 두는 것의 필요성을 느꼈습니다.',
  },

  {
    slug: 'malware-gate',
    name: 'Malware Gate',
    period: '2026.11.26 — 2026.12.11',
    tagline: '머신러닝으로 악성 파일을 판정하는 클라우드 업로드 검사 서비스',
    description:
      'BODMAS 악성코드 데이터셋으로 5가지 모델을 비교해 XGBoost를 선정하고, 업로드된 파일 특성을 검사해 격리 또는 허용을 판정하는 웹 서비스로 연결한 3인 팀 프로젝트입니다.',
    accent: 'crimson',

    tech: [
      'Python',
      'scikit-learn',
      'LightGBM',
      'XGBoost',
      'FastAPI',
      'MySQL',
      'SQLAlchemy',
      'React',
      'Vite',
      'Rust',
    ],

    purpose:
      '클라우드에 올라오는 파일을 사람이 일일이 확인하지 않아도 악성 여부를 빠르게 판정하고, 악성 파일을 놓치는 미탐을 최소화하는 것을 목표로 했습니다.',

    features: [
      '로지스틱 회귀 기준선과 Random Forest, LightGBM, XGBoost, MLP 동일 조건 비교',
      '전체 데이터로 학습한 XGBoost 모델 서빙',
      '단건(JSON), 일괄(CSV) 검사, 격리 또는 허용 판정과 근거 표시',
      '검사 현황 대시보드와 검사 기록 조회',
      '로그인과 회원가입, 관리자의 회원 승인 및 정지 관리',
    ],

    responsibilities: [
      'LightGBM 모델 학습과 검증, 기준값 선정',
      '로그인과 회원가입 화면 구현, 가입 승인 대기 및 로그인 실패 안내',
      '로그인 상태 확인 후 역할(일반 회원, 관리자)별 메뉴 구성',
      'CSV 일괄 검사 파서, API, 화면 구현 및 오류 처리 규칙 설계',
      '예시 CSV 생성기로 11가지 유형의 시험 파일 검사 기능 구현',
      '관리자 회원 관리 화면의 가입 승인, 거절, 회원 정지 기능 구현',
    ],

    experience:
      '가입 신청 → 관리자 승인 → 로그인으로 이어지는 흐름에 맞춰 단계마다 사용자에게 지금 상태를 안내했고, 역할에 따라 메뉴와 악성 확률 노출 범위를 다르게 했습니다. CSV 일괄 검사는 파일 전체를 거부하는 경우와 일부 행만 건너뛰는 경우를 나누어, 사용자가 바로 고칠 수 있도록 오류 사유를 보여주었습니다.',

    screenshots: [
      {
        src: 'images/projects/malware-gate/csv-batch.webp',
        zoom: 1.35,
        focus: '50% 0%',
        title: 'CSV 일괄 검사',
        description: '예시 파일 유형 선택, 검사 결과 요약, 판정 표',
      },
      {
        src: 'images/projects/malware-gate/signup.webp',
        zoom: 1.5,
        focus: '50% 35%',
        title: '회원가입',
        description: '가입 신청 후 관리자 승인을 거쳐 로그인',
      },
      {
        src: 'images/projects/malware-gate/login-pending.webp',
        zoom: 1.5,
        focus: '50% 35%',
        title: '로그인',
        description: '승인 대기 등 로그인 실패 사유 안내',
      },
      {
        src: 'images/projects/malware-gate/admin-members.webp',
        zoom: 1.35,
        focus: '50% 0%',
        title: '관리자 회원 관리',
        description: '가입 승인 대기 목록과 회원 목록, 검색',
      },
      {
        src: 'images/projects/malware-gate/admin-approved.webp',
        zoom: 1.35,
        focus: '50% 0%',
        title: '가입 승인',
        description: '승인 결과 안내와 회원 목록 반영',
      },
    ],

    videoUrl: '',
    githubUrl: 'https://github.com/Seol-hye/cloud-malware-predictive-detection',

    retrospective:
      '모델 실험에서 끝나지 않고, 선정한 모델이 실제 서비스에서 쓰이기까지의 흐름을 경험했습니다. 정해진 담당 영역과 연결 규칙 안에서 작업하며 팀 협업 방식과 입력 검증의 중요성을 배웠습니다.',
  },

  {
    slug: 'provit',
    name: 'Provit',
    period: '2026.09.14 — 2026.10.08',
    tagline: 'AI와 채용 정보를 연결한 통합 취업 지원 플랫폼',
    description:
      '이력서, 포트폴리오와 채용공고 정보를 연결해 개인화된 AI 모의 면접과 취업 준비 과정을 지원하는 웹 플랫폼을 만든 4인 팀 프로젝트입니다.',
    accent: 'blue',

    tech: [
      'React 19',
      'JavaScript',
      'Vite',
      'React Router v7',
      'Bootstrap 5',
      'Axios',
      'Java 17',
      'Spring MVC',
      'MyBatis',
      'Oracle 19c',
    ],

    purpose:
      '취업 준비 과정에 흩어진 정보와 연습 경험을 한 곳에서 관리하고, 사용자별 취업 준비를 돕는 것을 목표로 했습니다.',

    features: [
      '이력서, 포트폴리오, 채용공고 기반 AI 모의 면접 및 답변 평가',
      '논리력, 전문성, 자신감, 문제 해결력, 의사소통 역량 분석',
      '사람인 채용공고 수집 데이터 기반 조건별 공고 검색',
      'AI 문서 첨삭과 개선 피드백',
      '사주 정보와 채용공고 데이터를 결합한 추천 기능',
    ],

    responsibilities: [
      '공통 네비게이션(GNB) 및 메인 페이지 레이아웃 설계 및 구현',
      '로그인과 회원가입 화면 및 Spring API 구현',
      '이메일 인증번호 발송, 확인 및 비밀번호 재설정 기능 구현',
      'HttpOnly 쿠키 기반 JWT 인증 및 Refresh Token 자동 갱신 적용',
      '마이페이지 정보 수정, 회원 탈퇴, 내 글과 댓글 조회 화면 및 API 구현',
      'Bootstrap 5 기반 데스크톱과 모바일 반응형 UI 구현',
      'MBTI 검사 문항 응답 UI 및 유형별 결과 페이지 구현',
    ],

    experience:
      '공통 UI, 인증, 마이페이지 화면을 역할별 컴포넌트로 구성하고 API 상태에 따라 사용자에게 필요한 정보를 표시했습니다. MBTI 검사는 React 상태로 진행 상태와 응답을 관리하며 결과를 서버에 저장하지 않도록 설계했습니다.',

    screenshots: [
      {
        src: 'images/projects/provit/main.png',
        zoom: 1.4,
        focus: '50% 0%',
        title: '메인 화면',
        description:
          '공통 네비게이션과 메인 페이지 UI 구현',
      },
      {
        src: 'images/projects/provit/login.png',
        zoom: 1.6,
        focus: '50% 28%',
        title: '로그인 화면',
        description:
          '로그인과 회원가입 UI, 백엔드 API 연동',
      },
      {
        src: 'images/projects/provit/mbti.png',
        zoom: 1.2,
        focus: '50% 65%',
        title: 'MBTI 검사 및 결과',
        description:
          'React 상태 기반 검사 진행 및 결과 화면 구현',
      },
    ],

    videoUrl:
      'https://www.youtube-nocookie.com/embed/CqEBdIDPjlA',


    githubUrl: 'https://github.com/Seol-hye/provit',
    notionUrl: 'https://app.notion.com/p/3-provit-bb6ac8c79c4183dda1d2811e561b9fa4',


    retrospective:
      '프론트엔드 화면과 백엔드 API를 연결하면서 화면 구현을 넘어 데이터가 전달되고 처리되는 전체 흐름을 이해했습니다. 다양한 화면 크기를 고려한 반응형 UI 구현 경험도 쌓았습니다.',
  },

  {
    slug: '5asis',
    name: '5ASIS',
    period: '2026.08.20 — 2026.09.08',
    tagline: '게임 유저의 정보 공유와 파티 모집을 위한 커뮤니티',
    description:
      '게임 인원 모집을 중심으로 회원, 게시글, 댓글 기능을 데이터베이스와 연동한 커뮤니티형 웹 애플리케이션을 만든 5인 팀 프로젝트입니다.',
    accent: 'oasis',

    tech: [
      'Java 11',
      'Spring MVC 5.3',
      'MyBatis',
      'Oracle Database',
      'JSP',
      'HTML5',
      'CSS3',
      'JavaScript',
    ],

    purpose:
      '게임 사용자들이 게시판 중심으로 정보를 나누고, 목적에 맞는 파티 모집 글을 작성할 수 있는 공간을 만드는 것이 목표였습니다.',

    features: [
      '회원가입, 로그인 및 이메일 기반 비밀번호 재설정',
      '게임별 게시판과 파티 모집 게시글 CRUD, 파일 첨부',
      '댓글과 대댓글, 게시글 및 댓글 추천',
      '회원과 관리자 권한에 따른 게시글 및 댓글 관리',
      '치지직 라이브 방송 정보 및 Steam 게임 정보 제공',
    ],

    responsibilities: [
      '메뉴트리, User Flow, 요구사항 명세서 기반 화면 구조와 핵심 기능 정의',
      '테이블 명세서 작성',
      '프로젝트 계획서, WBS, 결과보고서 작성, 일정 및 업무 조율',
      '게시글 작성, 상세, 수정, 삭제와 첨부파일 기능 구현',
      '댓글과 대댓글 등록, 수정, 삭제 기능 구현',
      '게시글과 댓글 추천 및 추천 취소, 조회수 중복 증가 방지 기능 구현',
      '로그인 사용자와 관리자 권한에 따른 게시글 및 댓글 수정, 삭제 제어',
    ],

    experience:
      '게시글과 첨부파일의 생명주기를 분리해 관리하고, MyBatis Mapper를 통해 화면 요구사항과 SQL을 연결했습니다. 파티원 모집은 별도 매칭이 아닌 게시판 유형으로 구현했습니다.',


    screenshots: [
      {
        src: 'images/projects/5ASIS/post-detail.png',
        title: '게시글 상세',
        description: '게시글 상세 조회 화면',
      },
      {
        src: 'images/projects/5ASIS/post-write.png',
        title: '게시글 작성',
        description: '게시글 작성 및 첨부파일 기능',
      },
    ],



    videoUrl: 'https://www.youtube-nocookie.com/embed/VRP_6ZniMJs',
    githubUrl: 'https://github.com/Seol-hye/Team_5asis',
    notionUrl: 'https://app.notion.com/p/5ASIS-2-d0bac8c79c4182ecae1b011207c79b4e',



    retrospective:
      'Java, Spring MVC, MyBatis, Oracle DB 기반 서비스의 전체 흐름을 경험했습니다. 요구사항 정의와 WBS 작성, 일정 조율을 함께 수행하며 개발과 협업의 연결을 배웠습니다.',
  },

  {
    slug: 'essage',
    name: 'Essage',
    period: '2026.06.19 — 2026.07.03',
    tagline: '팀의 소통과 정보 공유를 돕는 React 협업 애플리케이션',
    description:
      '팀원 간 소통과 정보 및 일정 공유를 목적으로 React 기반 커뮤니티형 웹 애플리케이션을 만든 3인 팀 프로젝트입니다.',
    accent: 'sky',

    tech: [
      'React 19',
      'JavaScript',
      'React Router DOM',
      'Zustand',
      'Bootstrap 5',
      'React-Bootstrap',
      'Vite',
    ],

    purpose:
      '팀원들이 게시글과 댓글을 중심으로 업무 맥락을 공유하고, 자신의 활동을 한눈에 확인할 수 있도록 했습니다.',

    features: [
      '회원가입 및 팀 소속 참여',
      '팀별 커뮤니티 게시글 작성 및 조회',
      '게시글 상세 및 댓글 기능',
      '사용자 정보 확인과 관리를 위한 마이페이지',
      'React Router 기반 페이지 라우팅 및 Zustand 전역 상태 관리',
    ],

    responsibilities: [
      '프로젝트 기획 및 화면 설계 참여',
      '로그인과 회원가입 화면, 회원 정보 저장 및 로그아웃 기능 구현',
      '팀별 게시글 상세의 조회, 댓글, 수정, 삭제 UI와 사용자 상호작용 구현',
      '댓글 좋아요, 글자 수 제한 및 게시글 삭제 시 댓글 동시 삭제 기능 구현',
      'React 기반 재사용 컴포넌트와 사용자 인터페이스 구현',
      '사용자 프로필, 작성한 게시글과 댓글 활동 요약 UI 구성',
      '닉네임과 자기소개 수정 폼 화면 구성',
    ],

    experience:
      'Zustand로 여러 화면에서 필요한 상태를 간결하게 관리하고, 상세 화면의 반복 요소를 컴포넌트로 분리해 일관성을 높였습니다. React Router와 React-Bootstrap을 활용해 화면 이동과 반응형 UI를 구성했습니다.',


    screenshots: [
      {
        src: 'images/projects/essage/post-detail.png',
        title: '게시글 상세',
        description: '게시글 상세 화면 및 사용자 상호작용 구현',
      },
      {
        src: 'images/projects/essage/login.png',
        title: '로그인 화면',
        description: '서비스 로그인 화면',
      },
      {
        src: 'images/projects/essage/signup.png',
        title: '회원가입 화면',
        description: '신규 사용자 회원가입 화면',
      },
    ],


    videoUrl:
      'https://www.youtube-nocookie.com/embed/t0KmAp1z7_Y',

    liveUrl:
      'https://jws909.github.io/Essage/',

    githubUrl:
      'https://github.com/Seol-hye/Essage',

    notionUrl: 'https://app.notion.com/p/1-988ac8c79c418224a5af81faa912d8e4',

    retrospective:
      '컴포넌트 재사용, 상태 관리, 사용자 상호작용을 구현하며 화면 완성뿐 아니라 유지보수 가능한 코드 구조를 고려하는 습관을 만들었습니다.',
  },

  {
    slug: 'ott-teacher',
    name: 'Ott Teacher',
    period: '2023.03 — 2023.12',
    tagline: 'OTT 콘텐츠 제공 여부를 빠르게 찾는 Android 앱',
    description:
      '미디어 콘텐츠 정보를 API로 연동해 콘텐츠별 OTT 서비스 플랫폼을 확인할 수 있는 Android 애플리케이션을 만든 2인 팀 프로젝트입니다.',
    accent: 'green',

    tech: [
      'Java',
      'Android XML',
      'Android Studio',
      'REST API',
      'JSON Parsing',
    ],

    purpose:
      '보고 싶은 콘텐츠가 어느 OTT 플랫폼에서 제공되는지 쉽고 빠르게 확인할 수 있도록 만들었습니다.',

    features: [
      '미디어 콘텐츠 검색 및 검색 결과 조회',
      '콘텐츠 상세 정보 조회',
      '콘텐츠별 OTT 플랫폼 서비스 여부 확인',
      '외부 API 데이터 조회와 가공, Android UI 표시',
    ],

    responsibilities: [
      '프로젝트 총괄 및 일정 관리',
      '팀원별 업무 분담과 진행 상황 조율',
      'Android XML 기반 UI와 사용자 인터랙션 구현',
      '외부 콘텐츠 API 연동',
      'JSON 응답 파싱 및 화면 데이터 가공',
      '프로젝트 발표 및 기능 시연',
    ],

    experience:
      '외부 API 응답을 앱 화면에 맞는 데이터로 가공하고, 네트워크 결과와 UI 상태를 연결하는 흐름을 구현했습니다.',

    // 현재 스크린샷 없음
    screenshots: [],

    videoUrl: '',
    githubUrl: 'https://github.com/Seol-hye/ott-teacher',

    retrospective:
      '첫 장기 프로젝트에서 외부 API 데이터로 사용자가 필요한 정보를 제공하는 과정을 경험했습니다. 역할 분담과 일정 조율을 통해 협업의 중요성도 배웠습니다.',
  },
];

export const findProject = (slug) =>
  projects.find((project) => project.slug === slug);
