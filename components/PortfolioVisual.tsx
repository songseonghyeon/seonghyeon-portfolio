import Image from "next/image";
import {caseVisuals, caseSupportingVisuals} from "@/data/visuals";
import {AllocationRulesTable} from "@/components/AllocationRulesTable";

export function PortfolioVisual({slug,caseIndex}:{slug:string;caseIndex:number}) {
  if(slug==="malifarm" && caseIndex===0)return <AllocationRulesTable/>;
  const visual=caseVisuals[slug]?.[caseIndex];
  if(!visual)return null;
  return <figure className="project-figure">
    <div className="figure-image"><button type="button" className="portfolio-zoom-trigger" data-zoom-caption={visual.caption} aria-label={`${visual.alt} 크게 보기`}><Image src={visual.src} alt={visual.alt} width={1200} height={750} unoptimized/><span className="portfolio-zoom-hint" aria-hidden="true">확대 보기 ↗</span></button></div>
    <figcaption>{visual.caption}</figcaption>
  </figure>;
}
export function SupportingVisual({slug,caseIndex}:{slug:string;caseIndex:number}) {
  const visual=caseSupportingVisuals[slug]?.[caseIndex];
  if(!visual)return null;
  const isAlbotPopup=visual.src.endsWith("algosync-popup.png");
  const isSmartfarmSubscription=visual.src.endsWith("smartfarm-subscription-screen.png");
  const figureClass=isAlbotPopup?"project-figure albot-popup-figure":isSmartfarmSubscription?"project-figure smartfarm-subscription-figure":"project-figure";
  const dimensions=isSmartfarmSubscription?{width:234,height:328}:isAlbotPopup?{width:680,height:880}:{width:1200,height:750};
  return <figure className={figureClass}>
    <div className="figure-image"><button type="button" className="portfolio-zoom-trigger" data-zoom-caption={visual.caption} aria-label={`${visual.alt} 크게 보기`}><Image src={visual.src} alt={visual.alt} {...dimensions} unoptimized/><span className="portfolio-zoom-hint" aria-hidden="true">확대 보기 ↗</span></button></div>
    <figcaption>{visual.caption}</figcaption>
  </figure>;
}
