import type { Metadata, Viewport } from "next";
import {Header,Footer} from "@/components/UI";
import "./globals.css";
import { Analytics } from "@vercel/analytics/next";
import {PortfolioLightbox} from "@/components/PortfolioLightbox";
export const metadata: Metadata={title:"송성현 — Java / Spring 백엔드 개발자",description:"동시성, 데이터 정합성, 운영 장애 대응. 실제 문제를 분석하고 검증한 Java/Spring 백엔드 포트폴리오."};
export const viewport:Viewport={width:'device-width',initialScale:1,themeColor:'#ffffff'};
export default function RootLayout({ children }: { children: React.ReactNode }) {
  return (
    <html lang="ko">
      <body>
        <a className="skip-link" href="#main">본문으로 이동</a>
        <Header />
        {children}
        <Footer />
        <PortfolioLightbox />
        <Analytics />
      </body>
    </html>
  );
}
