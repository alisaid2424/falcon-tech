import type { Metadata } from "next";
import AdminTabs from "./_components/AdminTabs";

export const metadata: Metadata = {
  title: {
    default: "Admin",
    template: "%s | Admin | Falcon Tech",
  },
  description: "Falcon Tech administration panel.",
  robots: {
    index: false,
    follow: false,
  },
};

const AdminLayout = ({ children }: { children: React.ReactNode }) => {
  return (
    <section>
      <nav aria-label="Admin sections">
        <AdminTabs />
      </nav>
      {children}
    </section>
  );
};

export default AdminLayout;
