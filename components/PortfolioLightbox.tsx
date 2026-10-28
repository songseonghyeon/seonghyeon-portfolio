"use client";
import { useEffect, useRef, useState } from "react";

type OpenImage = {src: string; alt: string; caption: string};

export function PortfolioLightbox() {
  const [items,setItems] = useState<OpenImage[]>([]);
  const [index,setIndex] = useState(0);
  const [actual,setActual] = useState(false);
  const closeRef = useRef<HTMLButtonElement>(null);
  const originRef = useRef<HTMLElement|null>(null);
  const open = items.length > 0;

  useEffect(() => {
    function activate(event: MouseEvent) {
      const target = event.target;
      if (!(target instanceof Element)) return;
      const trigger = target.closest<HTMLButtonElement>(".portfolio-zoom-trigger");
      if (!trigger) return;
      const nodes = Array.from(document.querySelectorAll<HTMLButtonElement>(".portfolio-zoom-trigger"));
      const i = nodes.indexOf(trigger);
      if (i < 0) return;
      event.preventDefault();
      originRef.current = trigger;
      setItems(nodes.map(node => {
        const img = node.querySelector("img");
        return { src: img?.currentSrc || img?.src || "", alt: img?.alt || "이미지", caption: node.dataset.zoomCaption || img?.alt || "" };
      }));
      setIndex(i);setActual(false);
    }
    document.addEventListener("click",activate);
    return () => document.removeEventListener("click",activate);
  }, []);

  useEffect(() => {
    if (!open) return;
    const overflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    closeRef.current?.focus();
    return () => {document.body.style.overflow = overflow;};
  }, [open]);

  function close() {
    setItems([]);setIndex(0);setActual(false);
    requestAnimationFrame(() => originRef.current?.isConnected && originRef.current.focus());
  }
  function move(delta:number){setIndex(n => (n+delta+items.length)%items.length);setActual(false);}

  useEffect(() => {
    if (!open) return;
    function onKey(e:KeyboardEvent){
      if(e.key==="Escape"){e.preventDefault();close();}
      else if(e.key==="ArrowLeft"){e.preventDefault();move(-1);}
      else if(e.key==="ArrowRight"){e.preventDefault();move(1);}
    }
    document.addEventListener("keydown",onKey);
    return () => document.removeEventListener("keydown",onKey);
  },[open,items.length]);

  if(!open)return null;
  const selected=items[index];
  return <div className="portfolio-lightbox" role="dialog" aria-modal="true" aria-label="이미지 확대 보기" onClick={(e)=>{if(e.target===e.currentTarget)close();}}>
    <div className="portfolio-lightbox-bar"><span className="portfolio-lightbox-title">{selected.caption}</span><div className="portfolio-lightbox-actions"><button type="button" onClick={()=>setActual(v=>!v)}>{actual?"화면 맞춤":"원본 크기"}</button><button ref={closeRef} type="button" onClick={close}>닫기 ×</button></div></div>
    <div className="portfolio-lightbox-main"><button type="button" className="portfolio-lightbox-nav" disabled={items.length<2} onClick={()=>move(-1)} aria-label="이전 이미지">‹</button>
      <div className={`portfolio-lightbox-stage ${actual?"is-actual":""}`} onClick={(e)=>{if(e.target===e.currentTarget)close();}}><img key={index} src={selected.src} alt={selected.alt}/></div>
      <button type="button" className="portfolio-lightbox-nav" disabled={items.length<2} onClick={()=>move(1)} aria-label="다음 이미지">›</button></div>
    <div className="portfolio-lightbox-footer"><span className="portfolio-lightbox-count">{index+1} / {items.length}</span>ESC로 닫기 / ← → 이동</div>
  </div>;
}
