import Link from "next/link";
import { caseUrl, person, projectUrl, type Case, type Project } from "@/data/portfolio";

export function Arrow() { return <span className="external-arrow" aria-hidden="true">↗</span>; }

export function Header() {
  return <header className="site-header">
    <div className="page-wrap header-inner">
      <nav className="nav-links" aria-label="주 메뉴">
        <Link href="/">Home</Link>
        <Link href="/#projects">Projects</Link>
        <Link href="/#skills">Skills</Link>
        <a href={`mailto:${person.email}`}>Contact</a>
      </nav>
    </div>
  </header>;
}

export function Footer() {
  return <footer id="contact" className="site-footer">
    <div className="page-wrap">
      <p className="eyebrow">05 — CONTACT</p>
      <div className="footer-primary">
        <div><h2>Contact</h2><p>프로젝트나 채용 관련 연락은 이메일로 부탁드립니다.</p></div>
        <a className="footer-email" href={`mailto:${person.email}`}>{person.email} <Arrow/></a>
      </div>
      <div className="footer-end"><span>© 2026 송성현</span><div><a href={person.github} target="_blank" rel="noreferrer">GitHub <Arrow/></a><Link href="/">Back to top ↑</Link></div></div>
    </div>
  </footer>;
}

export function BreadCrumbs({project,caseItem}:{project?:Project;caseItem?:Case}) {
  return <nav className="breadcrumbs" aria-label="현재 위치">
    <Link href="/">Home</Link><span>/</span><Link href="/#projects">Projects</Link>
    {project&&<><span>/</span>{caseItem?<Link href={projectUrl(project.slug)}>{project.name}</Link>:<span aria-current="page">{project.name}</span>}</>}
    {caseItem&&<><span>/</span><span aria-current="page" className="crumb-current">{caseItem.title}</span></>}
  </nav>;
}

export function TechTags({tags}:{tags:string[]}) {return <div className="tags">{tags.map(t=><span key={t}>{t}</span>)}</div>}

export function ProjectCard({p,index}:{p:Project;index:number}) {
  return <Link className="project-row" href={projectUrl(p.slug)}>
    <span className="project-index">{String(index+1).padStart(2,"0")}</span>
    <div className="project-content"><h3>{p.name}</h3><p>{p.summary}</p><div className="project-small-tech">{p.tech.slice(0,3).join(" / ")}</div>{p.award&&<p className="project-award-note">{p.award}</p>}</div>
    <div className="project-aside"><span>{p.type}</span><span>{p.dates}</span><span>{p.cases.length}개의 작업 기록</span></div>
    <span className="row-arrow" aria-hidden="true">↗</span>
  </Link>;
}

export function WorkCard({project,item,index}:{project:Project;item:Case;index:number}) {
  return <Link className="work-row" href={caseUrl(project.slug,item.slug)}>
    <span className="work-index">{String(index+1).padStart(2,"0")}</span>
    <div><span className="work-category">{item.category}</span><h3>{item.title}</h3><p>{item.subtitle}</p></div>
    <span className="row-arrow" aria-hidden="true">↗</span>
  </Link>;
}

