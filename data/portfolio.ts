/**
 * Portfolio project content. Keep claims and results grounded in actual work.
 */
export const person = {
  name: "송성현",
  role: "Backend Developer",
  email: "songseong88@naver.com",
  github: "https://github.com/songseonghyeon",

};

export type Case = {
  slug: string;
  title: string;
  category: string;
  subtitle: string;
  outcome: string;
  resolution?: string;
  problem: string;
  reasoning: string;
  actions: string[];
  checks: string[];
  flow: string[];
  tech: string[];
  note?: string;
};

export type Project = {
  slug: string;
  name: string;
  English: string;
  type: string;
  dates: string;
  role: string;
  award?: string;
  summary: string;
  headline: string;
  tech: string[];
  github?: string;
  demo?: string;
  cases: Case[];
};


export const projects: Project[] = [
  {
    "slug": "haebom",
    "name": "해봄",
    "English": "HAEBOM",
    "type": "코드하나 백엔드 인턴",
    "dates": "2026.09 — 현재",
    "role": "AI 진로검사 서비스 백엔드 개발 및 운영 (인턴)",
    "summary": "코드하나에서 백엔드 인턴으로 참여한 AI 진로검사 서비스입니다. 답안 자동저장 동시성 충돌과 운영 DB 문제를 분석하고, 교사와 관리자 검사 현황 기능을 개선했습니다.",
    "headline": "실서비스에서 만난 데이터 충돌을 트랜잭션 설계로 해결",
    "tech": [
      "Java",
      "Spring Boot",
      "JPA",
      "QueryDSL",
      "MySQL",
      "AWS RDS"
    ],
    "cases": [
      {
        "slug": "answer-concurrency",
        "title": "답안 자동저장 동시성 충돌",
        "category": "문제 해결",
        "subtitle": "최초 답안 행 생성 경쟁에서 발생한 유니크 키 충돌 대응",
        "outcome": "부모 행 1개 생성, 두 입력 칸 모두 저장 확인",
        "problem": "한 문항의 서로 다른 답안 칸에서 최초 저장 요청이 동시에 들어오면 양쪽 요청이 답안 행이 없다고 판단하고 INSERT를 시도해 유니크 키 충돌이 발생했습니다.",
        "reasoning": "MySQL REPEATABLE READ의 조회 스냅샷과 Spring 트랜잭션 롤백 상태를 고려하면, 같은 트랜잭션에서 단순 재조회하는 방식은 안전하지 않다고 판단했습니다.",
        "actions": [
          "해당 부모 답안 행의 유니크 제약 위반만 판별하도록 예외 범위를 제한했습니다.",
          "트랜잭션이 없는 RetryService에서 기존 저장 트랜잭션 종료 후 저장 서비스를 최대 한 번 재호출했습니다.",
          "관련 없는 DB 예외는 기존과 같이 전파되도록 처리했습니다."
        ],
        "checks": [
          "동일 학생의 동일 문항에 있는 두 칸에서 동시 저장 요청을 재현했습니다.",
          "부모 답안 행은 1개만 생성되고 두 입력 칸의 답안은 모두 DB에 저장되는 것을 확인했습니다."
        ],
        "flow": [
          "동시 자동저장",
          "유니크 제약 충돌 판별",
          "새 트랜잭션에서 1회 재시도",
          "두 칸 저장 확인"
        ],
        "tech": [
          "Spring TX",
          "MySQL",
          "REPEATABLE READ",
          "JPA"
        ],
        "resolution": "동시 저장을 재현한 상황에서는 부모 답안 행이 1개만 생성되고, 서로 다른 두 입력 칸의 답안이 모두 저장됐습니다."
      },
      {
        "slug": "connection-pool",
        "title": "운영 DB 커넥션 풀 대기 분석",
        "category": "운영 장애",
        "subtitle": "HikariCP 풀 포화와 RDS 스토리지 상태를 함께 조사",
        "outcome": "풀 설정 5→30 배포, gp2에서 gp3로 변경",
        "problem": "운영 중 커넥션을 얻지 못해 요청이 지연되거나 실패했습니다. 당시 로그에는 total=5, active=5, idle=0, waiting=76이 기록되어 있었습니다.",
        "reasoning": "애플리케이션 풀 크기만 늘리는 것으로는 디스크 병목과 긴 쿼리의 원인을 설명할 수 없어 인프라, 배포 설정, 조회 코드를 나눠 점검했습니다.",
        "actions": [
          "SSM 설정 주입과 실제 HikariCP 설정 반영 과정을 점검하고 최대 풀 크기 30 설정을 배포했습니다.",
          "BurstBalance 소진 현상을 확인하고 RDS 스토리지를 gp2 5GiB에서 gp3 20GiB로 변경했습니다.",
          "관리자 조회 과정에서 반복 쿼리가 발생할 가능성을 점검했습니다."
        ],
        "checks": [
          "설정 배포 후 운영 런타임 반영과 관련 DB 지표를 확인했습니다.",
          "장애 알림 재발 여부와 요청 응답 상태를 확인했습니다."
        ],
        "flow": [
          "HikariCP 로그",
          "RDS와 배포 설정 분석",
          "풀 설정과 스토리지 변경",
          "운영 지표 확인"
        ],
        "tech": [
          "HikariCP",
          "AWS RDS",
          "SSM",
          "MySQL"
        ],
        "resolution": "운영 환경에 커넥션 풀 최대 크기 30 설정을 배포하고, RDS 스토리지를 gp3 20GiB로 변경했습니다."
      },
      {
        "slug": "ai-scoring-recovery",
        "title": "AI 채점 실패 데이터 재처리",
        "category": "운영 데이터",
        "subtitle": "실패 대상 선별, 기존 API 재호출, 재처리 결과 확인",
        "outcome": "690건 재처리, 대상 범위 잔여 실패 0건",
        "problem": "AI 채점 처리 중 일부 요청이 실패해 리포트 생성에 영향을 줄 수 있는 채점 실패 데이터가 690건 발생했습니다.",
        "reasoning": "정상 처리된 데이터를 일괄 재실행하면 중복 작업이 생길 수 있으므로 실패 대상부터 식별하고, 복구와 리포트 발행 과정을 분리했습니다.",
        "actions": [
          "dry-run으로 재처리 대상을 확인한 뒤 기존 재채점 REST API를 이용했습니다.",
          "인증 토큰 만료로 중단된 요청은 실패한 대상만 재선별하여 재처리했습니다.",
          "리포트는 자동 발행하지 않고 검수 단계를 거치도록 유지했습니다."
        ],
        "checks": [
          "실패 대상으로 집계한 690건의 재처리 결과를 점검했습니다.",
          "대상 범위의 DB를 재조회해 잔여 실패가 0건임을 확인했습니다."
        ],
        "flow": [
          "실패 대상 조회",
          "기존 재채점 API",
          "중단 건 선별 재시도",
          "DB 잔여 실패 확인"
        ],
        "tech": [
          "Spring Boot",
          "REST API",
          "DB 검증",
          "AI API"
        ],
        "note": "신규 재채점 API를 구현한 작업이 아니라 기존 API를 활용한 운영 재처리입니다.",
        "resolution": "대상 690건을 재처리한 뒤 해당 범위를 DB에서 다시 조회했을 때 잔여 실패는 0건이었습니다. 기존 재채점 API를 이용한 운영 복구 작업이며, 리포트 발행은 별도 검수 단계로 남겼습니다."
      },
      {
        "slug": "exam-status",
        "title": "실시간 검사 현황 로직 공통화",
        "category": "리팩터링",
        "subtitle": "교사와 관리자 API가 같은 상태 계산 규칙을 사용하도록 변경",
        "outcome": "교사와 관리자 화면의 진행률 및 상태 일치 확인",
        "problem": "교사용 user-api 내부에 검사 상태 계산이 포함되어 있어 관리자 조회 기능에 그대로 활용하기 어려웠습니다. 같은 로직을 복제하면 두 경로의 상태와 진행률이 달라질 위험이 있었습니다.",
        "reasoning": "도메인 계산 책임을 별도 서비스에 두면 교사와 관리자의 접근 경로가 달라도 같은 규칙을 유지할 수 있다고 판단했습니다.",
        "actions": [
          "교사용 상태와 진행률 계산을 core의 공통 읽기 서비스로 분리했습니다.",
          "관리자 검사 목록, 학생별 현황, 활동 로그 API 3종을 추가하고 관리자 화면에 연결했습니다.",
          "반복 조회와 N+1 가능성, 조회 중 불필요한 세션 생성 여부를 점검했습니다."
        ],
        "checks": [
          "동일 검사 데이터를 교사와 관리자 API로 조회해 진행률과 상태가 일치하는 것을 확인했습니다.",
          "대기, 응시 중, 제출, 결석 상태와 기존 기능의 동작을 확인했습니다."
        ],
        "flow": [
          "user-api / admin-api",
          "core 공통 읽기 서비스",
          "상태와 진행률 계산",
          "동일 결과 검증"
        ],
        "tech": [
          "Spring Boot",
          "JPA",
          "QueryDSL",
          "MySQL"
        ],
        "resolution": "공통 서비스를 적용한 뒤 교사와 관리자 조회가 동일한 검사 상태와 진행률을 사용하도록 구성했습니다."
      },
      {
        "slug": "student-unassign",
        "title": "응시자별 챕터 할당 해제",
        "category": "기능 개선",
        "subtitle": "전체 초기화 대신 관리자가 선택한 학생만 처리",
        "outcome": "선택한 응시자만 해제, 진행 중인 회차 보호",
        "problem": "기존 일괄 초기화 방식은 필요한 학생만 변경하고 싶은 관리자 요구에 맞지 않았습니다.",
        "reasoning": "운영자가 대상을 직접 선택하되 이미 시작했거나 제출한 회차를 보호하는 정책이 중요했습니다.",
        "actions": [
          "관리자 목록에서 체크박스로 응시자를 선택하고 대상 인원을 확인할 수 있도록 구성했습니다.",
          "시작했거나 제출한 회차는 할당 해제에서 제외했습니다.",
          "삭제의 비가역성을 확인창에 안내했습니다."
        ],
        "checks": [
          "선택 대상만 요청하는 동작과 제외 조건을 확인했습니다.",
          "개인정보를 마스킹한 실제 화면을 포트폴리오에 정리했습니다."
        ],
        "flow": [
          "응시자 선택",
          "진행 및 제출 상태 검증",
          "할당 해제 요청",
          "결과 확인"
        ],
        "tech": [
          "Spring Boot",
          "React",
          "관리자 기능"
        ],
        "resolution": "선택한 학생만 할당 해제되고, 이미 시작했거나 제출한 회차는 해제 대상에서 제외되는 동작을 확인했습니다."
      }
    ]
  },
  {
    "slug": "algosync",
    "name": "알봇",
    "English": "ALGOSYNC",
    "type": "개인 프로젝트 (1인 개발)",
    "dates": "2026.06 — 2026.08",
    "role": "기획, 백엔드, 확장 프로그램, 배포",
    "summary": "프로그래머스에 제출한 코드를 AI로 리뷰하는 Chrome 확장 프로그램을 설계부터 AWS 배포까지 혼자 만들었습니다.",
    "headline": "외부 AI API의 불안정성을 다루는 리뷰 서비스",
    "tech": [
      "Spring Boot",
      "PostgreSQL",
      "LangChain4j",
      "Chrome Extension",
      "AWS EC2",
      "Docker"
    ],
    "github": "https://github.com/songseonghyeon/algosync",
    "demo": "https://chromewebstore.google.com/detail/%EC%95%8C%EB%B4%87/nfeamjjeofglbejomkkfclllplapcekd",
    "cases": [
      {
        "slug": "ai-fallback",
        "title": "AI API 장애 시 Fallback",
        "category": "안정성",
        "subtitle": "Gemini 503 발생 시 다른 AI 제공자로 전환",
        "outcome": "적용 후 약 50회 수동 테스트에서 사용자에게 전달된 리뷰 실패 없음",
        "problem": "Google Gemini API만 사용하던 초기 버전에서 일시적 HTTP 503 오류로 리뷰 요청이 중단되는 문제가 발생했습니다.",
        "reasoning": "서비스가 하나의 외부 AI 제공자에만 의존하지 않도록 실패 시 대체 제공자를 호출하는 구조가 필요했습니다.",
        "actions": [
          "LangChain4j를 활용해 외부 모델 호출 경계를 정리했습니다.",
          "Gemini 요청에서 지정된 실패가 발생하면 NVIDIA AI API를 호출하는 대체 경로를 추가했습니다.",
          "사용자에게 동일한 형태의 리뷰 응답이 전달되도록 처리했습니다."
        ],
        "checks": [
          "변경 전 약 10회 테스트 중 약 5회 실패를 확인했습니다.",
          "변경 후 약 50회의 수동 테스트에서 사용자에게 전달된 리뷰 실패가 관찰되지 않았습니다."
        ],
        "flow": [
          "코드 리뷰 요청",
          "Gemini 호출",
          "실패 시 NVIDIA AI API",
          "리뷰 결과 반환"
        ],
        "tech": [
          "Java",
          "LangChain4j",
          "Gemini",
          "NVIDIA AI API"
        ],
        "resolution": "변경 전 약 10회 수동 테스트에서는 약 5회의 HTTP 503 실패가 발생했지만, Fallback 적용 후 약 50회 수동 테스트에서는 사용자에게 전달된 리뷰 실패가 없었습니다."
      },
      {
        "slug": "async-review",
        "title": "비동기 리뷰 요청 처리",
        "category": "아키텍처",
        "subtitle": "리뷰 요청과 결과 조회의 생명주기 분리",
        "outcome": "팝업을 닫았다 다시 열어도 리뷰 결과 확인",
        "problem": "AI 리뷰 생성에는 시간이 걸려 확장 프로그램 팝업이 닫히면 작업 결과 확인이 어려울 수 있었습니다.",
        "reasoning": "요청을 단일 동기 연결에 묶지 않고 리뷰 작업의 상태와 결과를 별도로 조회할 수 있어야 했습니다.",
        "actions": [
          "Spring @Async로 리뷰 생성 처리를 분리했습니다.",
          "reviewToken 기반으로 요청 상태와 결과 조회를 연결했습니다.",
          "확장 프로그램에서 팝업 재진입 시 이전 리뷰 결과를 조회하도록 구성했습니다."
        ],
        "checks": [
          "리뷰 요청 중 팝업을 닫았다 다시 연 뒤 저장된 결과를 확인했습니다."
        ],
        "flow": [
          "리뷰 요청",
          "reviewToken 발급",
          "비동기 생성",
          "결과 재조회"
        ],
        "tech": [
          "Spring @Async",
          "REST API",
          "Chrome Extension"
        ],
        "resolution": "팝업을 닫았다 다시 열더라도 이전에 생성된 리뷰 결과를 다시 조회할 수 있게 했습니다."
      },
      {
        "slug": "code-capture",
        "title": "문제 제출 코드 수집 안정화",
        "category": "사용성",
        "subtitle": "CodeMirror 코드 수집과 채점 완료 대기 개선",
        "outcome": "긴 코드 수집 누락 문제 개선",
        "problem": "코드 제출 후 4초만 기다렸다가 채점 결과를 한 번 조회했습니다. 채점이 더 오래 걸리면 결과를 가져오지 못했고, 화면에 보이는 코드만 수집해 긴 코드 일부가 누락되는 문제도 있었습니다.",
        "reasoning": "웹 에디터의 화면에 표시되는 영역 대신 실제 에디터 데이터에 접근하고, 완료 상태를 주기적으로 확인할 필요가 있었습니다.",
        "actions": [
          "제출 후 4초 뒤 한 번만 조회하던 방식 대신, 최대 3분 동안 채점 완료 여부를 주기적으로 확인하도록 변경했습니다.",
          "CodeMirror API에서 소스코드를 읽도록 수집 방식을 개선했습니다."
        ],
        "checks": [
          "채점 처리 시간이 달라지는 상황과 긴 코드 수집 동작을 확인했습니다."
        ],
        "flow": [
          "코드 제출",
          "채점 상태 주기 확인",
          "CodeMirror 데이터 읽기",
          "AI 리뷰 요청"
        ],
        "tech": [
          "JavaScript",
          "CodeMirror",
          "Manifest V3"
        ],
        "resolution": "채점 처리 시간이 서로 다른 경우와 긴 코드 입력 사례에서 개선한 코드 수집 동작을 확인했습니다."
      },
      {
        "slug": "cicd",
        "title": "GitHub Actions 기반 자동 배포",
        "category": "배포",
        "subtitle": "변경 내용을 AWS EC2 운영 환경에 반영",
        "outcome": "Push 후 운영 서버 변경 사항 반영 확인",
        "problem": "개인 프로젝트를 수정할 때마다 서버를 수동으로 배포하는 방식은 반복 작업과 실수 가능성이 있었습니다.",
        "reasoning": "소스 변경과 배포 과정을 연결해 일관된 배포 경로를 갖추고 싶었습니다.",
        "actions": [
          "GitHub Actions, Docker Hub, AWS EC2를 연결하는 배포 흐름을 구성했습니다.",
          "코드 Push로 이미지 빌드 및 서버 반영이 이어지도록 자동화했습니다."
        ],
        "checks": [
          "GitHub에 코드를 Push한 이후 서버에 변경 사항이 반영되는 것을 확인했습니다."
        ],
        "flow": [
          "Git Push",
          "GitHub Actions",
          "Docker 이미지",
          "AWS EC2 배포"
        ],
        "tech": [
          "GitHub Actions",
          "Docker",
          "AWS EC2"
        ],
        "resolution": "GitHub에 코드를 Push하면 변경 내용이 EC2 서버에 반영되는 배포 흐름을 구성했습니다."
      }
    ]
  },
  {
    "slug": "malifarm",
    "name": "마이리틀스마트팜",
    "English": "MY LITTLE SMART FARM",
    "type": "신한DS 금융SW 아카데미 팀 프로젝트",
    "dates": "2026.02 — 2026.04",
    "role": "청약 신청과 취소, 토큰 배분 개발 (6인 팀)",
    "summary": "스마트팜 수익권을 토큰 증권으로 발행하고 관리하는 프로젝트에서 청약 신청과 취소, 투자자별 토큰 배분을 담당했습니다.",
    "headline": "발행 총량을 고려한 토큰 배분 정책과 배치 처리",
    "tech": [
      "Java",
      "Spring Boot",
      "MyBatis",
      "PostgreSQL",
      "BigDecimal",
      "Spring Batch"
    ],
    "cases": [
      {
        "slug": "allocation-rules",
        "title": "청약 배분 로직 설계 및 토큰 정합성 개선",
        "category": "배분 정책과 데이터 정합성",
        "subtitle": "세 가지 배분 기준 설계부터 발행 총량 초과 문제 해결과 검증까지",
        "outcome": "세 가지 시나리오 테스트, 개별 수량 소수점 4자리 내림",
        "problem": "투자자마다 청약 금액이 달라 배정 기준을 정해야 했고, 토큰 환산 과정에서 개별 반올림 결과를 합산하면 총발행량을 넘을 수 있었습니다.",
        "reasoning": "개별 투자자 수량에 반올림을 적용하면 각 결과가 조금씩 증가하고, 이를 합산하면서 발행 총량을 초과할 수 있었습니다. 배정 금액 계산과 토큰 수량 환산을 분리하고 각 수량을 내리는 정책을 선택했습니다.",
        "actions": [
          "calculateAllocAmount()에서 청약 조건별 배정 금액을 확정했습니다. Case 02에서는 기준 미달자에게 신청액 전액을 배정하고, 기준 이상자의 추가 배정은 초과 신청 비율로 계산해 원 단위 내렸습니다.",
          "목표 모집액 ÷ 총발행량으로 토큰 단가를 계산한 뒤, 개별 배정 금액을 토큰 단가로 나누는 두 단계로 처리했습니다.",
          "투자자별 토큰 수량을 BigDecimal.divide(..., TOKEN_SCALE, RoundingMode.FLOOR)로 소수점 4자리에서 내림 처리해 개별 수량이 올림으로 증가하지 않도록 했습니다.",
          "내림 후 남는 수량은 발행사 측 정산 정책으로 구분했습니다."
        ],
        "checks": [
          "세 가지 배정 조건을 각각 테스트하며 투자 금액을 변경해 계산했습니다.",
          "개별 배정 수량 합계를 총발행량과 비교해 초과 배정 여부를 확인했습니다."
        ],
        "flow": [
          "청약 신청액 확인",
          "조건별 배정 금액 확정",
          "토큰 단가 환산 후 내림 처리",
          "배정 합계와 총발행량 비교"
        ],
        "tech": [
          "Java",
          "BigDecimal",
          "RoundingMode.FLOOR",
          "MyBatis",
          "Spring Batch"
        ],
        "resolution": "토큰 수량 계산에 소수점 4자리 내림을 적용하고, 세 가지 시나리오에서 개별 배정 합계를 총발행량과 비교했습니다."
      },
      {
        "slug": "allocation-batch",
        "title": "Spring Batch 기반 토큰 분배",
        "category": "배치 처리",
        "subtitle": "투자자 조회부터 배정 계산, 외부 확정 결과 반영까지 배치 처리",
        "outcome": "Reader, Processor, Writer 분리 및 Chunk 1,000건 구성",
        "problem": "기존 스케줄러 기반 토큰 분배에서는 투자자 수가 늘어나며 처리 성능 문제가 발생했습니다. 프로젝트별 투자자 조회, 배정 금액 계산, 모의 증권사 확정 결과 반영을 나눠 처리할 구조가 필요했습니다.",
        "reasoning": "Spring Batch의 Reader, Processor, Writer로 처리 책임을 분리했습니다. 투자자 목록을 페이지 단위로 조회하고, 각 투자자의 배정 금액과 토큰 수량을 계산한 다음, 청크 단위로 외부 확정 결과를 받아 원장과 환불 데이터를 반영하도록 구성했습니다.",
        "actions": [
          "Reader: projectId에 해당하는 투자자 목록을 MyBatisPagingItemReader로 조회했습니다. pageSize는 1,000으로 설정했습니다.",
          "Processor: 세 가지 청약 배분 기준에 따라 금액을 결정하고, 토큰 단가로 환산해 소수점 4자리에서 내렸습니다. 계좌 연동 정보도 조회해 중간 처리 결과를 만들었습니다.",
          "Writer: 청크의 배정 요청을 모의 증권사 API에 전달하고, walletId로 응답을 매칭했습니다. 확정 수량을 토큰 원장에 반영하고 미배정 신청액의 환불 기록과 청약 승인 상태를 처리했습니다.",
          "오류 처리: 외부 API 응답이 없거나 매칭되는 지갑의 확정 결과가 없으면 예외를 발생시키고, Step에는 재시도 한도 3회를 설정했습니다."
        ],
        "checks": [
          "Step 설정에서 chunk(1000), Reader 설정에서 pageSize(1000)을 확인했습니다.",
          "응답 매칭은 walletId 기준으로 수행하고, 누락 응답 시 예외를 발생시키도록 구성했습니다.",
          "세 가지 청약 배분 조건에 대한 계산 테스트에서는 개별 토큰 수량 합계와 총발행량을 비교했습니다."
        ],
        "flow": [
          "MyBatis Reader / 프로젝트 투자자 조회",
          "Processor / 배정 금액 및 토큰 수량",
          "Writer / 모의 증권사 확정 요청",
          "원장, 환불, 청약 상태 반영"
        ],
        "tech": [
          "Spring Batch",
          "MyBatis",
          "BigDecimal",
          "PostgreSQL"
        ]
      },
      {
        "slug": "brokerage-api",
        "title": "청약 신청, 취소 및 배분 결과 처리",
        "category": "외부 연동",
        "subtitle": "청약 신청과 취소부터 배정 결과와 환불 처리 연동까지",
        "outcome": "청약 신청, 토큰 배분, 환불 처리 경로 구성",
        "problem": "청약 정보만 DB에 저장하는 것으로는 실제 배정 확정 수량과 환불 처리를 완료할 수 없었습니다.",
        "reasoning": "외부 확정 응답에 따라 원장과 청약 및 환불 데이터 상태를 구분해야 했습니다.",
        "actions": [
          "청약 신청과 취소 흐름을 연동했습니다.",
          "배치 Writer에서 모의 증권사 API로 배정 요청을 전달했습니다.",
          "확정된 수량을 기준으로 원장과 환불 대상 데이터를 처리하도록 연결했습니다."
        ],
        "checks": [
          "청약 및 분배 결과 처리 흐름을 구현하고 시나리오별로 확인했습니다."
        ],
        "flow": [
          "청약 신청",
          "모의 증권사 API",
          "확정 응답",
          "토큰 원장 및 환불"
        ],
        "tech": [
          "Spring Boot",
          "REST API",
          "Spring Batch"
        ],
        "note": "실제 증권사 시스템이 아닌 프로젝트용 모의 API 연동입니다.",
        "resolution": "청약 신청과 취소, 모의 증권사 API의 배분 확정 응답을 원장과 환불 처리에 반영하는 흐름을 확인했습니다."
      }
    ],
    "award": "신한DS 금융SW 아카데미 팀프로젝트 최우수상 (2026.04)"
  },
  {
    "slug": "kakaobank",
    "name": "카카오뱅크 보안 솔루션",
    "English": "KAKAOBANK SECURITY",
    "type": "에스케어 소속 카카오뱅크 고객사 프로젝트",
    "dates": "2024.07 — 2025.02",
    "role": "서버 구축 및 에이전트 운영 기술지원",
    "summary": "에스케어의 보안 솔루션 엔지니어로 카카오뱅크 고객사 프로젝트를 수행했습니다. 금융망과 경영망의 서버 구축, 백업 자동화, 에이전트 통신 장애 대응, CPU 성능 문제 분석, 중복 등록 개선을 담당했습니다.",
    "headline": "금융권 보안 솔루션 구축부터 운영 검증까지",
    "tech": [
      "Windows Server",
      "PostgreSQL",
      "NSSM",
      "VMware ESXi",
      "pg_dump"
    ],
    "cases": [
      {
        "slug": "cpu-spike",
        "title": "CPU 사용률 급등 원인 분석 및 개선",
        "category": "성능 장애",
        "subtitle": "연결 점검 주기 분석과 서버 측 처리 방식 개선 협업",
        "outcome": "주기 조정 후 CPU 급등 현상 미재현",
        "problem": "에이전트 모니터링 중 CPU 사용률이 약 80~90%까지 반복적으로 상승하는 현상이 발생했습니다.",
        "reasoning": "CPU 사용 패턴과 에이전트의 연결 점검(connection check) 실행 시점을 비교해 주기적으로 실행되는 연결 점검 작업을 조사했습니다.",
        "actions": [
          "에이전트 프로세스의 CPU 사용 패턴과 관련 로그를 분석했습니다.",
          "connection check 실행 주기를 조정하고 테스트 환경에서 동작을 확인한 뒤 적용했습니다.",
          "서버 측 connection check 작업의 Spring Batch 전환을 담당한 개발자와 재현 조건 및 적용 결과를 공유했습니다."
        ],
        "checks": [
          "변경 이후 모니터링에서 이전과 같은 주기적 CPU 급등이 재현되지 않는 것을 확인했습니다."
        ],
        "flow": [
          "CPU 급등 관찰",
          "점검 실행 주기 분석",
          "주기 조정 및 개발자 협업",
          "운영 모니터링"
        ],
        "tech": [
          "성능 모니터링",
          "로그 분석",
          "Spring Batch 협업"
        ],
        "resolution": "connection check 주기 조정과 서버 측 처리 변경 이후, 모니터링에서 기존의 주기적 CPU 급등 현상이 재현되지 않았습니다."
      },
      {
        "slug": "uuid-identity",
        "title": "UUID 기반 에이전트 중복 등록 문제 해결",
        "category": "데이터 정합성",
        "subtitle": "호스트명 변경으로 발생한 단말 중복 등록 개선",
        "outcome": "재등록 및 호스트명 변경 시 중복 미발생",
        "problem": "에이전트 등록에 사용하던 호스트명이 변경되면 동일한 단말이 별도 장비로 중복 등록되는 문제가 발생했습니다.",
        "reasoning": "사용자가 변경할 수 있는 호스트명보다 단말을 일관되게 식별할 수 있는 UUID를 등록 기준으로 사용하는 방안을 제안했습니다.",
        "actions": [
          "호스트명 변경 전후의 에이전트 등록 기록을 비교해 중복 등록 조건을 확인했습니다.",
          "고객사 담당자 및 개발자와 UUID 기반 식별 방식으로 변경하는 방안을 검토했습니다.",
          "등록 기준 변경 후 동일 단말의 재등록 및 호스트명 변경 시나리오를 테스트했습니다."
        ],
        "checks": [
          "같은 에이전트를 다시 등록했을 때 기존 등록 정보가 중복 생성되지 않는 것을 확인했습니다.",
          "호스트명을 변경한 뒤에도 중복 등록되지 않는 것을 확인했습니다."
        ],
        "flow": [
          "호스트명 변경",
          "중복 등록 확인",
          "UUID 식별 기준 적용",
          "재등록 시나리오 테스트"
        ],
        "tech": [
          "UUID",
          "에이전트 등록",
          "시나리오 테스트"
        ],
        "resolution": "UUID를 기준으로 단말을 식별하도록 변경한 뒤 재등록 및 호스트명 변경 테스트에서 중복 등록이 발생하지 않았습니다."
      },
      {
        "slug": "agent-network",
        "title": "에이전트 통신 장애 분석 및 대응",
        "category": "통신 장애",
        "subtitle": "배포 후 연결 실패 원인 분석과 방화벽 정책 점검",
        "outcome": "방화벽 차단 포트 확인 후 서버 통신 정상화",
        "problem": "고객사에서 배포한 에이전트가 보안 솔루션 서버와 정상적으로 통신하지 못해 등록 상태를 확인하기 어려운 상황이 발생했습니다.",
        "reasoning": "서버 프로세스 상태와 에이전트 로그를 확인한 뒤, 접속 경로의 IP와 포트 및 망 구간의 방화벽 허용 정책을 차례로 점검했습니다.",
        "actions": [
          "에이전트와 서버 로그에서 연결 실패가 발생한 시점과 통신 대상 정보를 확인했습니다.",
          "솔루션 서비스 실행 상태를 확인하고, 에이전트가 접근하는 서버 IP와 포트를 점검했습니다.",
          "방화벽에서 필요한 통신 포트가 차단된 것을 확인하고 고객사 담당자와 정책 변경을 협의했습니다.",
          "포트 허용 이후 에이전트의 서버 연결 및 등록 상태를 다시 확인했습니다."
        ],
        "checks": [
          "방화벽 정책 변경 후 에이전트의 서버 통신이 정상적으로 이루어지는 것을 확인했습니다."
        ],
        "flow": [
          "배포 후 연결 실패",
          "서버 및 에이전트 로그 점검",
          "방화벽 차단 포트 확인",
          "통신 상태 재검증"
        ],
        "tech": [
          "Windows Server",
          "방화벽",
          "로그 분석"
        ],
        "resolution": "방화벽 포트 차단을 통신 실패 원인으로 확인하고, 허용 정책을 적용한 뒤 연결 상태를 재점검했습니다."
      },
      {
        "slug": "server-setup",
        "title": "금융권 망 분리 환경의 보안 솔루션 구축",
        "category": "서버 구축 및 운영",
        "subtitle": "Windows Server 구축, 서비스 자동 시작, PostgreSQL 백업 및 복원",
        "outcome": "재부팅 자동 실행 확인, 정기 백업 및 복원 검증",
        "problem": "금융망과 경영망이 분리된 고객사 환경에서 보안 솔루션 서버를 구축하고, 재부팅 이후에도 서비스가 정상 실행되도록 구성해야 했습니다. 운영 데이터의 정기 백업과 복원 가능성도 확인할 필요가 있었습니다.",
        "reasoning": "PostgreSQL과 보안 솔루션의 서비스 시작 순서를 관리하고, DB 백업 작업은 별도의 일정으로 자동 실행하도록 구성했습니다.",
        "actions": [
          "고객사가 제공한 Windows Server에 PostgreSQL과 보안 솔루션을 설치하고 경로 및 구동 환경을 설정했습니다.",
          "NSSM으로 PowerPack 서비스를 등록하고 PostgreSQL 서비스 의존 관계와 재부팅 자동 시작을 설정했습니다.",
          "pg_dump 백업 스크립트를 작성하고 매주 일요일 오전 7시에 실행되도록 Windows 작업 스케줄러에 등록했습니다.",
          "별도 테스트 DB에 백업 파일을 복원해 테이블과 데이터 조회를 확인하고, 고객사에 운영 방법을 인수인계했습니다."
        ],
        "checks": [
          "서버 재부팅 후 PostgreSQL과 PowerPack이 자동 시작되는 것을 확인했습니다.",
          "예약 백업 파일 생성과 테스트 DB 복원 결과를 확인했습니다."
        ],
        "flow": [
          "Windows Server 구축",
          "DB와 솔루션 서비스 등록",
          "NSSM 자동 시작 검증",
          "백업 자동화 및 복원"
        ],
        "tech": [
          "Windows Server",
          "PostgreSQL",
          "NSSM",
          "pg_dump"
        ],
        "resolution": "서비스 시작 순서 및 자동 시작 동작을 검증했고, 백업 스크립트를 정기 실행하도록 등록한 뒤 테스트 DB에서 복원까지 확인했습니다."
      }
    ]
  }
];

export function findProject(slug: string) { return projects.find(p=>p.slug===slug); }
export function findCase(projectSlug:string,caseSlug:string) { return findProject(projectSlug)?.cases.find(c=>c.slug===caseSlug); }
export function projectUrl(slug:string) { return `/projects/${slug}`; }
export function caseUrl(projectSlug:string,caseSlug:string) { return `/projects/${projectSlug}/${caseSlug}`; }
