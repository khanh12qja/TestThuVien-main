import type { Metadata } from "next";
import { Geist, Geist_Mono } from "next/font/google";
import "./globals.css";
import EditModeProvider from "@/components/EditModeProvider";

const geistSans = Geist({
  variable: "--font-geist-sans",
  subsets: ["latin"],
});

const geistMono = Geist_Mono({
  variable: "--font-geist-mono",
  subsets: ["latin"],
});

export const metadata: Metadata = {
  title: "LUXGLASS HOME | Kiến Tạo Sự Hoàn Mỹ - Nội Thất & Xây Dựng Cao Cấp",
  description: "Dịch vụ thiết kế kiến trúc và thi công nội thất trọn gói cao cấp. Chuyên gia về vật liệu kính và không gian sống thượng lưu.",
  keywords: ["thiết kế nội thất", "thi công nội thất", "kính cường lực cao cấp", "nội thất sang trọng", "luxglass home"],
  openGraph: {
    title: "LUXGLASS HOME | Kiến Tạo Sự Hoàn Mỹ",
    description: "Dịch vụ thiết kế và thi công nội thất trọn gói cao cấp.",
    url: "https://luxglasshome.vn",
    siteName: "LUXGLASS HOME",
    images: [
      {
        url: "/og-image.jpg", // Bạn nên up 1 ảnh đẹp vào public/og-image.jpg
        width: 1200,
        height: 630,
      },
    ],
    locale: "vi_VN",
    type: "website",
  },
};

export default function RootLayout({
  children,
}: Readonly<{
  children: React.ReactNode;
}>) {
  return (
    <html
      lang="vi"
      className={`${geistSans.variable} ${geistMono.variable} h-full antialiased`}
    >
      <body className="min-h-full flex flex-col">
        <EditModeProvider>
          {children}
        </EditModeProvider>
      </body>
    </html>
  );
}
