import type { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { Arrow, BreadCrumbs } from "@/components/UI";
import { PortfolioVisual, SupportingVisual } from "@/components/PortfolioVisual";
import { MergedAllocationDetail } from "@/components/MergedAllocationDetail";
import { SmartfarmEvidenceGallery } from "@/components/SmartfarmEvidenceGallery";
import { BatchAllocationDetail } from "@/components/BatchAllocationDetail";
import { caseUrl, findCase, findProject, projectUrl, projects } from "@/data/portfolio";

export function generateStaticParams(){return projects.flatMap(p=>p.cases.map(c=>({projectSlug:p.slug,caseSlug:c.slug})));}
export async function generateMetadata({params}:{params:Promise<{projectSlug:string;caseSlug:string}>}):Promise<Metadata>{const {projectSlug,caseSlug}=await params;const p=findProject(projectSlug),c=findCase(projectSlug,caseSlug);return{title:p&&c?`${c.title} — ${p.name} | 송성현`:'작업 상세 | 송성현'};}
export default async function CasePage({params}:{params:Promise<{projectSlug:string;caseSlug:string}>}) {
  const {projectSlug,caseSlug}=await params;
  const p=findProject(projectSlug),c=findCase(projectSlug,caseSlug);
  if(!p||!c)notFound();
  const idx=p.cases.findIndex(x=>x.slug===c.slug),next=p.cases[idx+1];
  return <main id="main" className="inner-page case-page"><div className="page-wrap">
    <BreadCrumbs project={p} caseItem={c}/>
    <header className="case-intro">
      <p className="eyebrow">{p.name} <span className="eyebrow-sep">/</span> {c.category}</p>
      <h1>{c.title}</h1>
      <p className="case-intro-sub">{c.subtitle}</p>
    </header>
    <div className="case-layout">
      <aside className="case-sidebar">
        <p>이 프로젝트의 다른 작업</p>
        <Link href={projectUrl(p.slug)} className="case-sidebar-back">← {p.name} 작업 목록</Link>
        <nav aria-label="프로젝트 작업 목록">{p.cases.map((item,i)=><Link key={item.slug} href={caseUrl(p.slug,item.slug)} className={`case-sidebar-link ${item.slug===c.slug?'is-current':''}`} aria-current={item.slug===c.slug?'page':undefined}><span>{String(i+1).padStart(2,"0")}</span>{item.title}</Link>)}</nav>
      </aside>
      <article className="technical-article">
        {p.slug==="malifarm"&&c.slug==="allocation-rules"?<MergedAllocationDetail/>:p.slug==="malifarm"&&c.slug==="allocation-batch"?<BatchAllocationDetail/>:<><section>
          <p className="article-index">01</p>
          <h2>문제 상황</h2>
          <p className="article-lead">{c.problem}</p>
        </section>
        <section>
          <p className="article-index">02</p>
          <h2>해결 방법</h2>
          <p>{c.reasoning}</p>
          <ol className="implementation-list">{c.actions.map((x,i)=><li key={i}><span>{String(i+1).padStart(2,"0")}</span><p>{x}</p></li>)}</ol>
          {c.resolution&&<p className="resolution-followthrough">{c.resolution}</p>}
          <div className="case-illustrations">
            <PortfolioVisual slug={p.slug} caseIndex={idx}/>
            <SupportingVisual slug={p.slug} caseIndex={idx}/>
            {p.slug==="malifarm"&&c.slug==="brokerage-api"&&<SmartfarmEvidenceGallery/>}
          </div>
        </section></>}
        {p.github&&<div className="case-reference">
          <div className="source-links"><a href={p.github} target="_blank" rel="noreferrer">GitHub <Arrow/></a></div>
        </div>}
      </article>
    </div>
    <div className="page-navigation"><Link href={projectUrl(p.slug)}>← 작업 목록</Link>{next?<Link href={caseUrl(p.slug,next.slug)}>다음 작업 →</Link>:<Link href="/#projects">전체 프로젝트 →</Link>}</div>
  </div></main>;
}
