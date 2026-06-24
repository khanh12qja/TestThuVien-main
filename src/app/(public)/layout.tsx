import Navbar from '@/components/Navbar';
import Footer from '@/components/Footer'; // Mình sẽ tách Footer ra component riêng

export default function PublicLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Navbar />
      <main>{children}</main>
      <Footer />
    </>
  );
}
