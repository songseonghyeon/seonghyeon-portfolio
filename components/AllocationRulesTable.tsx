export function AllocationRulesTable(){
  return <figure className="allocation-table-figure">
    <div className="allocation-table-heading">
      <h3>세 가지 청약 배분 기준</h3>
      <p className="allocation-equation">기준 금액 = max(목표 모집액 ÷ 청약 인원, 1인당 최소 보장액), 나눗셈은 원 단위 내림</p>
    </div>
    <div className="allocation-table-scroll" role="region" aria-label="청약 배분 기준 비교표" tabIndex={0}>
      <table className="allocation-table">
        <thead><tr><th scope="col">구분</th><th scope="col">신청 조건</th><th scope="col">배정 방식</th><th scope="col">초과 신청액</th></tr></thead>
        <tbody>
          <tr><td>Case 01</td><td>전원 기준 금액 이상 신청</td><td>모든 투자자에게 기준 금액 배정</td><td>기준 금액을 넘는 신청액은 환불 대상</td></tr>
          <tr><td>Case 02</td><td>기준 미달 신청자와 기준 이상 신청자 혼재</td><td>미달자: 신청액 전액<br/>이상자: 기준 금액 + 초과 신청 비율에 따른 추가 배정</td><td>최종 배정액보다 많은 신청액은 환불 대상</td></tr>
          <tr><td>Case 03</td><td>전원 기준 금액 미만 신청</td><td>모든 투자자에게 신청액 전액 배정</td><td>없음</td></tr>
        </tbody>
      </table>
    </div>
    <figcaption>배정 금액을 계산한 후 토큰 단가로 환산하고, 수량은 소수점 4자리까지 내림 처리합니다.</figcaption>
  </figure>
}
