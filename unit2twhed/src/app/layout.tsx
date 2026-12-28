import type { Metadata, Viewport } from "next";
import type { ReactNode } from "react";
import "./globals.css";

export const metadata: Metadata = {
  title: "الوحدة الثانية: أركان الإسلام | الدراسات الإسلامية — الصف الثالث",
  description:
    "درس تفاعلي للوحدة الثانية «أركان الإسلام» من الدراسات الإسلامية (التوحيد) للصف الثالث الابتدائي (ص 18–28) — رحلة من 12 شريحة تشمل أركان الإسلام الخمسة ودليلها من حديث النبي ﷺ، ومعنى شهادة أن لا إله إلا الله وشهادة أن محمداً رسول الله وفضلهما، والأنشطة والتقويم، مع لوحة متابعة للمعلم وشهادة بطل أركان الإسلام.",
};

export const viewport: Viewport = {
  themeColor: "#0f766e",
  width: "device-width",
  initialScale: 1,
};

export default function RootLayout({ children }: { children: ReactNode }) {
  return (
    <html lang="ar" dir="rtl">
      <head>
        <link rel="preconnect" href="https://fonts.googleapis.com" />
        <link
          rel="preconnect"
          href="https://fonts.gstatic.com"
          crossOrigin="anonymous"
        />
        <link
          href="https://fonts.googleapis.com/css2?family=Amiri:ital,wght@0,400;0,700;1,400&family=Cairo:wght@400;500;600;700;800;900&display=swap"
          rel="stylesheet"
        />
      </head>
      <body className="min-h-screen font-cairo text-slate-800 antialiased">
        {children}
      </body>
    </html>
  );
}
