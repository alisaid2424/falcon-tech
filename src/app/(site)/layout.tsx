import Footer from "@/components/Footer";
import Header from "@/components/header";

type Props = {
  children: React.ReactNode;
};

export default function SiteLayout({ children }: Props) {
  return (
    <main className="flex flex-col">
      <Header />
      <div className="flex-1 min-h-[calc(100vh-64px)]">{children}</div>
      <Footer />
    </main>
  );
}
