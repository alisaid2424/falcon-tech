import UserForm from "@/components/forms/UserForm";
import { authOptions } from "@/server/auth";
import { Metadata } from "next";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Admin Dashboard",
  description:
    "Manage Falcon Tech administration settings and account details.",
  robots: {
    index: false,
    follow: false,
  },
};

const AdminPage = async () => {
  const session = await getServerSession(authOptions);

  if (!session?.user) notFound();

  return (
    <section
      aria-labelledby="admin-heading"
      className="section-gap lg:w-3/4 mx-auto"
    >
      <div className="container">
        <h1 id="admin-heading" className="sr-only">
          Admin Settings
        </h1>
        <UserForm key={session.user.id} user={session.user} />
      </div>
    </section>
  );
};

export default AdminPage;
