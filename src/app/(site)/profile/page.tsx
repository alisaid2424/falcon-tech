import type { Metadata } from "next";
import UserForm from "@/components/forms/UserForm";
import { authOptions } from "@/server/auth";
import { getServerSession } from "next-auth";
import { notFound } from "next/navigation";

export const metadata: Metadata = {
  title: "Profile",
  description:
    "Manage your Falcon Tech account settings and personal information.",
  robots: {
    index: false,
    follow: false,
  },
};

const ProfilePage = async () => {
  const session = await getServerSession(authOptions);

  if (!session?.user) notFound();

  return (
    <section
      aria-labelledby="profile-heading"
      className="section-gap lg:w-3/4 mx-auto"
    >
      <div className="container">
        <h1 id="profile-heading" className="sr-only">
          Account Profile
        </h1>
        <UserForm key={session.user.id} user={session.user} />
      </div>
    </section>
  );
};

export default ProfilePage;
