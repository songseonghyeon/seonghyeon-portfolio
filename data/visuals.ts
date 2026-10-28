export const caseVisuals: Record<string, ({src:string;alt:string;caption:string}|null)[]> = {
  "haebom": [
    {src:"/images/haebom-concurrency-diagram.webp",alt:"답안 동시 저장 경쟁과 트랜잭션 재시도를 설명한 흐름도",caption:'답안 동시성 처리 흐름'},
    {src:"/images/haebom-rds-diagram.svg",alt:"운영 DB 커넥션 풀 대기 분석의 변경 전후 인포그래픽",caption:'운영 DB 커넥션 풀 변경 전후 분석'},
    {src:"/images/haebom-recovery-diagram.webp",alt:"AI 채점 실패 데이터 재처리 절차 흐름도",caption:'AI 채점 재처리 흐름'},
    {src:"/images/haebom-dashboard-masked.webp",alt:"개인정보를 마스킹한 실시간 검사 감독 화면",caption:'실시간 검사 현황 화면'},
    {src:"/images/haebom-unassign-masked.webp",alt:"개인정보를 마스킹한 응시자별 할당 해제 확인창",caption:'응시자 할당 해제 화면'},
  ],
  "algosync": [
    {src:"/images/algosync-fallback-flow.svg",alt:"Gemini API 정상 응답과 실패 시 NVIDIA AI API로 전환하는 두 경로를 나타낸 흐름도",caption:"AI 제공자 Fallback 처리 흐름"},
    {src:"/images/algosync-async-review.svg",alt:"reviewToken을 발급하고 비동기로 리뷰를 생성한 뒤 팝업 재진입 시 결과를 조회하는 흐름도",caption:"비동기 리뷰 생성과 결과 재조회 흐름"},
    {src:"/images/algosync-code-capture.svg",alt:"코드 제출 4초 후 1회 조회 방식과 최대 3분 채점 완료 확인 및 CodeMirror 전체 코드 수집 비교",caption:"채점 완료 확인과 CodeMirror 코드 수집 개선"},
    {src:"/images/algosync-ci-cd.svg",alt:"Git Push에서 GitHub Actions, Docker 이미지, Docker Hub, AWS EC2로 이어지는 배포 파이프라인",caption:"GitHub Actions 기반 자동 배포 흐름"},
  ],
  "malifarm": [
    null,
    null,
    null,
  ],
  "kakaobank": [
    {src:"/images/kakaobank-cpu.svg",alt:"CPU 사용률 급등 문제 관찰부터 connection check 주기 조정과 개발자 협업까지의 흐름도",caption:"CPU 사용률 급등 원인 추적 및 처리 개선 흐름"},
    {src:"/images/kakaobank-uuid.svg",alt:"호스트명 변경으로 인한 중복 등록과 UUID 식별 방식 개선을 비교한 도식",caption:"Hostname 식별 방식과 UUID 기반 식별 방식 비교"},
    {src:"/images/kakaobank-network.svg",alt:"에이전트와 보안 솔루션 서버 사이 방화벽 포트 차단 및 허용 후 재검증 흐름도",caption:"에이전트 통신 실패 원인 분석과 방화벽 정책 변경 흐름"},
    {src:"/images/kakaobank-server.svg",alt:"Windows Server 구축, PostgreSQL과 NSSM 서비스 자동 시작, 정기 백업 및 테스트 DB 복원 흐름도",caption:"Windows Server 서비스 자동 시작 및 백업과 복원 처리 흐름"},
  ],
};

// 검증 화면과 구조 설명은 해당 작업 상세 페이지에만 배치합니다.
export const caseSupportingVisuals: Record<string,Record<number,{src:string;alt:string;caption:string}>> = {
  haebom: {3: {src:"/images/haebom-status-diagram.webp",alt:"교사와 관리자 공통 읽기 서비스 구조를 재구성한 기술 흐름도",caption:"교사와 관리자 조회 공통화 흐름"}},
  algosync: {1: {src:"/images/algosync-popup.png",alt:"알봇 크롬 확장 프로그램의 실제 팝업 화면",caption:"알봇 Chrome 확장 프로그램 팝업 화면"}},
  malifarm: {2: {src:"/images/smartfarm-subscription-screen.png",alt:"마이리틀스마트팜 청약 신청 팝업, 청약 수량과 지갑 잔액, 청약 신청 버튼이 있는 실제 서비스 화면",caption:"청약 신청 화면"}}
};
