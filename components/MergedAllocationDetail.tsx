import { AllocationRulesTable } from "@/components/AllocationRulesTable";

const steps = [
  {name:"입력 조건 구성",detail:"Case 01~03의 청약 금액 조합"},
  {name:"금액 배정",detail:"조건별 기준액과 추가 배정 금액 계산"},
  {name:"토큰 수량 환산",detail:"BigDecimal로 소수점 4자리 내림"},
  {name:"총량 대조",detail:"개별 배정 합계와 총발행량 비교"},
];

export function MergedAllocationDetail(){
  return <>
    <section className="allocation-merged-section">
      <p className="article-index">01</p>
      <h2>청약 배분 기준 설계</h2>
      <p>투자자별 신청액이 다르기 때문에 먼저 배정 금액을 결정하는 기준을 정했습니다. 무작위 추첨 대신 기준 금액을 산출하고, 신청 조건에 따라 배정 방법을 나눴습니다.</p>
      <AllocationRulesTable/>
    </section>

    <section className="allocation-merged-section">
      <p className="article-index">02</p>
      <h2>문제 상황 — 발행 총량 초과</h2>
      <p className="article-lead">반올림한 개별 토큰 수량을 합산하면 올림 오차가 누적됩니다. 각 투자자의 계산은 정상이어도, 전체 합계는 발행 예정 수량을 넘을 수 있었습니다.</p>
      <figure className="allocation-example">
        <div className="allocation-example-title">
          <strong>반올림과 내림의 차이</strong>
          <span>예: 3명에게 각 0.66667 토큰 계산, 발행량 2개</span>
        </div>
        <div className="allocation-example-scroll">
          <table><thead><tr><th>처리 방식</th><th>투자자별 수량</th><th>3명 합계</th><th>총량 비교</th></tr></thead><tbody>
            <tr><td>반올림</td><td>0.6667</td><td>2.0001</td><td>총 2개보다 0.0001개 초과</td></tr>
            <tr><td>내림</td><td>0.6666</td><td>1.9998</td><td>초과 없음, 0.0002개 잔여</td></tr>
          </tbody></table>
        </div>
        <figcaption>반올림과 내림의 차이를 설명하기 위한 계산 예시</figcaption>
      </figure>
    </section>

    <section className="allocation-merged-section">
      <p className="article-index">03</p>
      <h2>해결 방법</h2>
      <p>청약 조건별 금액 배정과 토큰 수량 환산을 분리하고, 투자자별 수량 계산에 일관된 내림 기준을 적용했습니다.</p>
      <div className="allocation-solution">
        <div className="allocation-solution-step">
          <span className="allocation-solution-index">01</span><div><h3>신청 조건에 따라 배정 금액 결정</h3><p>calculateAllocAmount()에서 Case 01~03을 구분했습니다. 특히 혼재 조건에서는 기준 미달자의 신청액을 우선 배정하고, 남은 배정 가능 금액을 기준 이상 투자자의 초과 신청 비율로 나눴습니다. 추가 배정 금액도 원 단위로 내림 처리했습니다.</p>
          <p className="allocation-formula">혼재 조건의 추가 배정 금액 = 내림(잔여 배정 가능 금액 × 개인 초과 신청액 ÷ 전체 초과 신청액)</p></div>
        </div>
        <div className="allocation-solution-step">
          <span className="allocation-solution-index">02</span><div><h3>토큰 단가와 수량의 계산 단위 분리</h3><p>목표 모집액을 총발행량으로 나눠 토큰 단가를 계산하고, BigDecimal을 사용해 계산 오차를 관리했습니다. 토큰 단가는 소수점 10자리까지, 투자자별 배정 수량은 소수점 4자리까지 처리했습니다.</p></div>
        </div>
        <div className="allocation-solution-step">
          <span className="allocation-solution-index">03</span><div><h3>개별 수량에 내림 적용</h3><p>확정된 배정 금액을 토큰 단가로 나눈 뒤 RoundingMode.FLOOR로 소수점 4자리에서 내렸습니다. 각 투자자의 값이 반올림으로 증가하지 않도록 하는 선택이었습니다.</p>
          <div className="allocation-code"><span>AllocationBatchProcessor.java (핵심 계산 코드)</span><pre><code>{`BigDecimal finalAmount =
    calculateAllocAmount(investor);

BigDecimal resultTokenCount = finalAmount.divide(
    pricePerToken,
    TOKEN_SCALE,
    RoundingMode.FLOOR
);`}</code></pre></div></div>
        </div>
        <div className="allocation-solution-step">
          <span className="allocation-solution-index">04</span><div><h3>잔여 수량 처리 정책 구분</h3><p>개별 수량을 내리면서 발생하는 잔여 수량은 발행사 측 정산 정책으로 구분했습니다.</p></div>
        </div>
      </div>
    </section>

    <section className="allocation-merged-section">
      <p className="article-index">04</p>
      <h2>검증 과정</h2>
      <p>세 가지 신청 조건에 대해 투자자 수와 신청 금액을 달리해 수동 시나리오 테스트를 진행했습니다. 투자자별 배정 수량을 합산한 뒤 총발행량과 비교해 초과 여부를 확인했습니다.</p>
      <figure className="allocation-verification">
        <div className="allocation-verification-flow">
          {steps.map((step,i)=><div className="allocation-verification-step" key={step.name}>
            <span className="allocation-verification-num">{String(i+1).padStart(2,"0")}</span>
            <strong>{step.name}</strong>
            <p>{step.detail}</p>
          </div>)}
        </div>
        <figcaption>검증 기준: 투자자별 배정 수량 합계 ≤ 총발행량, Case 01~03 시나리오 적용</figcaption>
      </figure>
      
    </section>
  </>;
}
