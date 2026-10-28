import type { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { Arrow, BreadCrumbs, TechTags, WorkCard } from "@/components/UI";
import { findProject, projects, projectUrl } from "@/data/portfolio";

export function generateStaticParams(){return projects.map(p=>({projectSlug:p.slug}));}
export async function generateMetadata({params}:{params:Promise<{projectSlug:string}>}):Promise<Metadata>{const {projectSlug}=await params;const p=findProject(projectSlug);return{title:p?`${p.name} | 송성현`:'프로젝트 | 송성현'};}
export default async function ProjectPage({params}:{params:Promise<{projectSlug:string}>}) {
  const {projectSlug}=await params;
  const p=findProject(projectSlug);if(!p)notFound();
  const idx=projects.findIndex(x=>x.slug===p.slug);
  return <main id="main" className="inner-page"><div className="page-wrap">
    <BreadCrumbs project={p}/>
    <section className="project-intro">
      <p className="eyebrow">PROJECT {String(idx+1).padStart(2,"0")} / 04</p>
      <h1>{p.name}</h1>
      <p className="project-intro-lead">{p.summary}</p>
      {p.award&&<p className="project-intro-award">{p.award}</p>}
      <div className="intro-facts">
        <div><span>참여 기간</span><strong>{p.dates}</strong></div>
        <div><span>담당 업무</span><strong>{p.role}</strong></div>
        <div className="fact-wide"><span>주요 기술</span><TechTags tags={p.tech}/></div>
      </div>
    </section>
    {p.slug === "malifarm" && <section className="smartfarm-overview" aria-labelledby="smartfarm-screen-heading">
      <div className="subsection-heading"><div><p className="eyebrow">SERVICE SCREEN</p><h2 id="smartfarm-screen-heading">프로젝트 메인 화면</h2></div></div>
      <figure className="project-figure smartfarm-main-figure">
        <div className="figure-image"><button type="button" className="portfolio-zoom-trigger" data-zoom-caption="프로젝트 메인 화면" aria-label="이미지 크게 보기"><Image src="/images/smartfarm-main-screen.png" alt="마이리틀스마트팜 서비스 메인 화면, 스마트팜 캐릭터와 메인 소개가 보이는 프로젝트 화면" width={1887} height={861} unoptimized /><span className="portfolio-zoom-hint" aria-hidden="true">확대 보기 ↗</span></button></div>
        <figcaption>마이리틀스마트팜 서비스 메인 화면</figcaption>
      </figure>
    </section>}
    {p.slug === "algosync" && <section className="system-architecture" aria-labelledby="architecture-heading">
      <div className="subsection-heading"><div><p className="eyebrow">SYSTEM ARCHITECTURE</p><h2 id="architecture-heading">시스템 구성도</h2></div></div>
      <figure className="project-figure">
        <div className="figure-image"><button type="button" className="portfolio-zoom-trigger" data-zoom-caption="알봇 시스템 구성도" aria-label="이미지 크게 보기"><Image src="/images/algosync-system-architecture.webp" alt="알봇 서비스 요청, AI 제공자 연동 및 GitHub Actions 자동 배포 시스템 구성도" width={1672} height={941} unoptimized /><span className="portfolio-zoom-hint" aria-hidden="true">확대 보기 ↗</span></button></div>
        <figcaption>알봇 서비스 구조와 GitHub Actions 배포 흐름</figcaption>
      </figure>
    </section>}
    <section className="project-work">
      <div className="subsection-heading"><div><p className="eyebrow">WORK RECORDS</p><h2>수행한 작업</h2></div><span>{p.cases.length}개 항목</span></div>
      <div className="work-list">{p.cases.map((c,i)=><WorkCard key={c.slug} project={p} item={c} index={i}/>)}</div>
    </section>
    {(p.github||p.demo)&&<div className="source-links">{p.github&&<a href={p.github} target="_blank" rel="noreferrer">GitHub <Arrow/></a>}{p.demo&&<a href={p.demo} target="_blank" rel="noreferrer">서비스 확인 <Arrow/></a>}</div>}
    <div className="page-navigation"><Link href="/#projects">← 전체 프로젝트</Link><Link href={projectUrl(projects[(idx+1)%projects.length].slug)}>다음 프로젝트 <span>→</span></Link></div>
  </div></main>;
}
