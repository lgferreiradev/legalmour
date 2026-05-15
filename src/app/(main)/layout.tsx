import { Header, Footer } from "@/components/layout";
import { WhatsAppFloating } from "@/components/widgets";

export default function MainLayout({
  children,
}: {
  children: React.ReactNode;
}) {
  return (
    <>
      <Header />
      <main id="main-content">{children}</main>
      <Footer />
      <WhatsAppFloating />
    </>
  );
}
