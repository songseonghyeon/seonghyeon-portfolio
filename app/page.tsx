import Link from "next/link";
import { ProjectCard } from "@/components/UI";
import { person, projects } from "@/data/portfolio";

export default function Home() {
  return (
    <main id="main">
      <section className="home-hero page-wrap" id="home">
        <p className="eyebrow hero-eyebrow"><span className="eyebrow-rule"/> BACKEND DEVELOPER / JAVA / SPRING</p>
        <h1>안녕하세요.<br/>백엔드 개발자 <span className="underlined-name">송성현</span>입니다.</h1>
        <p className="hero-description">
          에스케어에서 1년 6개월간 보안 솔루션 엔지니어로 서버 구축과 운영 장애 대응을 담당했습니다.
          이후 Java/Spring 백엔드 개발로 업무 영역을 넓혀, 코드하나에서 백엔드 인턴으로 AI 진로검사 서비스의 답안 저장 동시성 충돌과 데이터베이스 문제를 다뤘습니다.
          개인 프로젝트 알봇은 AI 코드 리뷰 기능 개발부터 배포까지 직접 수행했습니다.
        </p>
        <div className="hero-links">
          <Link href="#projects" className="hero-main-link">프로젝트 살펴보기 <span aria-hidden="true">↘</span></Link>
          <a href={person.github} target="_blank" rel="noreferrer" className="hero-quiet-link">GitHub <span aria-hidden="true">↗</span></a>
        </div>
      </section>

      <section className="main-section projects-area" id="projects">
        <div className="page-wrap">
          <div className="section-heading">
            <div>
              <p className="eyebrow">01 — SELECTED WORK</p>
              <h2>Projects</h2>
            </div>
            <p className="section-description">프로젝트별로 담당한 기능과 문제 해결 과정을 정리했습니다. 각 프로젝트에서 수행 작업과 상세 내용을 확인할 수 있습니다.</p>
          </div>
          <div className="project-list">
            {projects.map((project, index) => <ProjectCard key={project.slug} p={project} index={index} />)}
          </div>
          <p className="project-list-note">프로젝트를 선택하면 수행한 작업 목록으로 이동합니다.</p>
        </div>
      </section>

      <section className="main-section skills-area" id="skills">
        <div className="page-wrap">
          <div className="section-heading compact-heading">
            <div><p className="eyebrow">02 — STACK</p><h2>Skills</h2></div>
            <p className="section-description">실제 프로젝트에서 사용한 기술입니다.</p>
          </div>
          <div className="skill-columns">
            <div className="skill-column"><h3>Backend</h3><p>Java<br/>Spring Boot<br/>Spring Data JPA<br/>MyBatis<br/>Spring Batch</p></div>
            <div className="skill-column"><h3>Database</h3><p>MySQL<br/>PostgreSQL<br/>Redis<br/>QueryDSL</p></div>
            <div className="skill-column"><h3>Infrastructure</h3><p>AWS EC2 / RDS<br/>Docker<br/>GitHub Actions<br/>Windows Server</p></div>
          </div>
        </div>
      </section>

      <section className="main-section education-area" id="education">
        <div className="page-wrap">
          <div className="section-heading compact-heading">
            <div><p className="eyebrow">03 — BACKGROUND</p><h2>Education</h2></div>
          </div>
          <div className="education-lines">
            <div className="education-line"><span>대학교</span><strong>백석대학교 정보보호학과</strong><p>학점 3.76 / 4.5</p></div>
            <div className="education-line"><span>개발 교육</span><strong>신한DS 금융SW 아카데미</strong><p>2025.10 — 2026.04 | 금융 소프트웨어 개발 교육 | 팀프로젝트 최우수상</p></div>
          </div>
        </div>
      </section>

      <section className="main-section certifications-area" id="certifications">
        <div className="page-wrap">
          <div className="section-heading compact-heading">
            <div><p className="eyebrow">04 — QUALIFICATIONS</p><h2>Certifications</h2></div>
          </div>
          <div className="education-lines">
            <div className="education-line"><span>자격증</span><strong>정보처리기사</strong><p>2025.12 취득</p></div>
            <div className="education-line"><span>자격증</span><strong>SQL 개발자(SQLD)</strong><p>2026.03 취득</p></div>
          </div>
        </div>
      </section>
    </main>
  );
}
