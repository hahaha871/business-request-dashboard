import "./globals.css";

export const metadata = {
  title: "업무 요청 처리현황",
  description: "브라우저에서만 작동하는 업무 요청 처리현황 관리 대시보드"
};

export default function RootLayout({ children }) {
  return (
    <html lang="ko">
      <body>{children}</body>
    </html>
  );
}
