import AdminTable from "@/components/AdminTable";
import prisma from "@/lib/db";
import { getUsers } from "@/server/db/users";
import { Metadata } from "next";

export const metadata: Metadata = {
  title: "Users",
  description: "Manage registered users in the Falcon Tech admin panel.",
  robots: {
    index: false,
    follow: false,
  },
};

interface UsersPageProps {
  searchParams: Promise<{ pageNumber: string }>;
}

const UsersPage = async ({ searchParams }: UsersPageProps) => {
  const { pageNumber } = await searchParams;
  const page = Number(pageNumber) || 1;
  const [users, count] = await Promise.all([
    getUsers(page),
    prisma.user.count(),
  ]);

  const columns = [
    { key: "name", name: "UserName" },
    { key: "email", name: "Email" },
    { key: "image", name: "Image" },
    { key: "createdAt", name: "CreatedAt" },
    { key: "updatedAt", name: "UpdatedAt" },
  ];

  return (
    <section aria-labelledby="users-heading">
      <h1 id="users-heading" className="sr-only">
        Users
      </h1>

      <AdminTable
        data={users}
        columns={columns}
        pageNumber={pageNumber}
        totalCount={count}
        type="users"
      />
    </section>
  );
};

export default UsersPage;
