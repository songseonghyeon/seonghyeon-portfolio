import type { ReactNode } from "react";

const stepCode = "return new StepBuilder(\"allocationStep\", jobRepository)\n    .<InvestorDTO, AllocationIntermediateResult>chunk(1000, transactionManager)\n    .reader(investorReader)\n    .processor(processor)\n    .writer(writer)\n    .faultTolerant()\n    .retry(Exception.class)\n    .retryLimit(3)\n    .build();";
const processorCode = "BigDecimal finalAmount = calculateAllocAmount(investor);\nBigDecimal resultTokenCount = finalAmount.divide(\n    pricePerToken,\n    TOKEN_SCALE,\n    RoundingMode.FLOOR\n);";
const writerCode = "Map<Long, AllocationResultDTO> resultMap = apiResults.stream()\n    .collect(Collectors.toMap(AllocationResultDTO::getWalletId, r -> r));\n\nAllocationResultDTO res = resultMap.get(item.getUclId());\nif (res == null) {\n    throw new IllegalStateException(\n        \"Allocation writer failed: walletId=\" + item.getUclId()\n            + \", shId=\" + item.getInvestor().getShId()\n            + \" result not returned from API\");\n}\n\nTokenLedgerDTO ledger = item.getLedger();\nledger.setExternalRefId(res.getPassTxId());\nledger.setContractAmount(res.getPassVolume());";

function SourceCode({title,children}:{title:string;children:string}) {
  return <div className="batch-source"><div className="batch-source-heading"><strong>{title}</strong><span>Java</span></div><pre><code>{children}</code></pre></div>;
}

export function BatchAllocationDetail() {
  return <>
    <section className="batch-case-section">
      <p className="article-index">01</p>
      <h2>문제 상황</h2>
      <p className="article-lead">기존 스케줄러 기반 토큰 분배에서는 투자자 수가 늘어나며 처리 성능 문제가 발생했습니다. 프로젝트별 투자자를 조회하고 배정 금액을 계산한 뒤 외부 증권사 모의 API의 확정 결과를 반영해야 했습니다.</p>
    </section>
    <section className="batch-case-section">
      <p className="article-index">02</p>
      <h2>배치 처리 구조</h2>
      <p>Reader, Processor, Writer의 책임을 분리해 투자자 조회부터 확정 결과 반영까지 하나의 배치 Step으로 구성했습니다.</p>
      <div className="batch-pipeline" aria-label="토큰 배분 배치 처리 순서">
        <div><span className="batch-stage-index">01 / READ</span><h3>Reader</h3><p>projectId 기준 투자자 조회</p><small>MyBatisPagingItemReader<br/>pageSize = 1,000</small></div>
        <div><span className="batch-stage-index">02 / PROCESS</span><h3>Processor</h3><p>청약 배정 금액 계산</p><small>토큰 수량 4자리 내림<br/>계좌 연동 정보 확인</small></div>
        <div><span className="batch-stage-index">03 / WRITE</span><h3>Writer</h3><p>모의 증권사 API 배정 요청</p><small>walletId로 확정 응답 매칭<br/>원장, 환불, 청약 승인 처리</small></div>
      </div>
      <p className="batch-pipeline-foot">토큰 분배 Step은 Chunk 크기를 1,000으로 설정했습니다.</p>
    </section>
    <section className="batch-case-section">
      <p className="article-index">03</p>
      <h2>구현 방법</h2>
      <div className="batch-detail-row"><span>01</span><div><h3>Chunk 단위 처리와 재시도 설정</h3><p>Reader가 1,000건 단위로 페이지를 조회하고, Step에서는 <code>chunk(1000)</code>으로 묶어 Processor와 Writer를 실행합니다. 처리 예외에 대해 재시도 한도 3회를 설정했습니다.</p><SourceCode title="AllocationBatchConfig.java" >{stepCode}</SourceCode></div></div>
      <div className="batch-detail-row"><span>02</span><div><h3>투자자별 배정 금액과 토큰 수량 계산</h3><p>세 가지 청약 배분 조건을 공통 메서드에서 계산한 뒤, 토큰 단가로 나누어 투자자별 수량을 소수점 4자리에서 내렸습니다. 계좌 정보가 없으면 예외를 발생시키도록 처리했습니다.</p><SourceCode title="AllocationBatchProcessor.java">{processorCode}</SourceCode></div></div>
      <div className="batch-detail-row"><span>03</span><div><h3>외부 확정 결과 매칭과 정산 데이터 반영</h3><p>청크의 배정 요청을 모의 증권사 API로 전달하고, 반환된 결과를 <code>walletId</code>로 매칭했습니다. 확정 토큰 수량과 외부 거래 ID를 원장에 반영하고, 신청액에서 확정 금액을 뺀 금액이 있으면 환불 기록을 생성했습니다.</p><SourceCode title="AllocationBatchWriter.java">{writerCode}</SourceCode></div></div>
    </section>
    <section className="batch-case-section">
      <p className="article-index">04</p>
      <h2>확인 결과</h2>
      <p>투자자 조회에 <code>pageSize=1000</code>, 토큰 분배 Step에 <code>chunk(1000)</code>과 <code>retryLimit(3)</code>을 설정했습니다. Writer는 모의 증권사 API 응답이 비어 있거나 개별 <code>walletId</code>의 확정 결과가 누락된 경우 예외를 발생시키도록 구성했습니다.</p>
      <p>세 가지 청약 배분 조건에서는 투자자 수와 신청 금액을 달리해 배정 수량 합계를 총발행량과 비교했습니다.</p>
    </section>
  </>;
}
