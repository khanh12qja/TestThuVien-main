import type { Metadata } from 'next';

export const metadata: Metadata = {
  title: 'Liên Hệ Tư Vấn & Báo Giá Gương Kính | LUXGLASS HOME',
  description: 'Liên hệ Hotline 090 123 4567 hoặc gửi yêu cầu tư vấn trực tuyến để nhận khảo sát và báo giá lắp đặt gương kính nghệ thuật, nội thất biệt thự trọn gói từ LUXGLASS HOME.',
};

export default function ContactLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return <>{children}</>;
}
