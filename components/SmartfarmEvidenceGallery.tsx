import Image from "next/image";

const evidence = [
  {src:"/images/smartfarm-status-upcoming.webp",label:"공고 중",description:"논산 설향 딸기 1호: 청약 예정"},
  {src:"/images/smartfarm-status-open.webp",label:"청약 중",description:"전주 강황 1호: 청약 신청하기"},
  {src:"/images/smartfarm-status-subscribed.webp",label:"청약 신청 완료",description:"전주 강황 3호: 청약 신청 취소하기"},
  {src:"/images/smartfarm-status-cancelled.webp",label:"프로젝트 취소",description:"전주 강황 2호: 종료된 프로젝트 안내"},
  {src:"/images/smartfarm-status-trading.webp",label:"거래 진행 중",description:"설향 딸기 4호: 토큰 거래소 바로가기"},
  {src:"/images/smartfarm-account-check-code.webp",label:"계좌 연동 여부 확인",description:"내부 DB에서 사용자 계좌 연동 내역 확인 및 외부 조회 경로"},
  {src:"/images/smartfarm-account-not-linked.webp",label:"미연동 계좌 안내",description:"연동된 증권 계좌가 없을 때 표시되는 화면"},
  {src:"/images/smartfarm-account-balance-code.webp",label:"연동 계좌 잔액 조회",description:"외부 API 응답에서 cashBalance를 확인하고 BigDecimal 변환"},
  {src:"/images/smartfarm-application-code.webp",label:"청약 신청 처리 코드",description:"DB 청약 신청 처리와 외부 API 요청 연결"},
];

function Tile({item}:{item:(typeof evidence)[number]}) {
  return <figure className="smartfarm-evidence-tile">
    <button type="button" className="portfolio-zoom-trigger" data-zoom-caption={`${item.label} — ${item.description}`} aria-label={`${item.label} 이미지 크게 보기`}>
      <Image src={item.src} alt={item.description} width={1200} height={1000} unoptimized />
      <span className="portfolio-zoom-hint" aria-hidden="true">확대 보기 ↗</span>
    </button>
    <figcaption><strong>{item.label}</strong><span>{item.description}</span></figcaption>
  </figure>;
}

export function SmartfarmEvidenceGallery() {
  return <section className="smartfarm-evidence" aria-labelledby="smartfarm-evidence-heading">
    <div className="smartfarm-evidence-head"><h3 id="smartfarm-evidence-heading">청약 화면과 구현 코드</h3><p>서비스 화면과 청약 처리 구현 화면</p></div>
    <div className="smartfarm-evidence-group">
      <h4>청약 상태별 화면</h4>
      <div className="smartfarm-status-grid">{evidence.slice(0,5).map(item=><Tile key={item.src} item={item}/>)}</div>
    </div>
    <div className="smartfarm-evidence-group">
      <h4>계좌 연동 확인과 청약 접수</h4>
      <div className="smartfarm-code-grid">{evidence.slice(5).map(item=><Tile key={item.src} item={item}/>)}</div>
    </div>
  </section>;
}
