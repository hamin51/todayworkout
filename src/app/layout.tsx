import type { Metadata } from "next";
import { QueryProvider } from "@/providers/query-provider";
import "./globals.css";

export const metadata: Metadata = {
  title: "오운완",
  description: "오늘 운동 완료. 검증된 루틴은 바로 가져오기.",
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html lang="ko" className="h-full antialiased">
      <body className="min-h-full flex flex-col font-sans bg-[#F7F7F8]">
        <QueryProvider>{children}</QueryProvider>
      </body>
    </html>
  );
}
