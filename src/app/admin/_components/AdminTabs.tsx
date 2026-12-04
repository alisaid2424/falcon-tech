"use client";

import { buttonVariants } from "@/components/ui/button";
import { Pages, Routes } from "@/constants/enums";
import Link from "next/link";
import { usePathname } from "next/navigation";

const TABS = [
  {
    title: "Profile",
    href: Routes.ADMIN,
  },
  {
    title: "Categories",
    href: Routes.CATEGORIES,
  },
  {
    title: "Products",
    href: Pages.PRODUCTS,
  },
  {
    title: "Users",
    href: Pages.USERS,
  },
  {
    title: "Orders",
    href: Pages.ORDERS,
  },
];

const AdminTabs = () => {
  const pathname = usePathname();

  const isActiveTab = (href: string) => {
    const hrefArray = href.split("/").filter(Boolean);
    return hrefArray.length > 1 ? pathname.startsWith(href) : pathname === href;
  };

  return (
    <nav aria-label="Admin navigation" className="mt-10">
      <ul className="flex items-center flex-wrap gap-5 justify-center">
        {TABS.map((tab) => {
          const active = isActiveTab(tab.href);

          return (
            <li key={tab.href}>
              <Link
                href={`${tab.href}?pageNumber=1`}
                aria-current={active ? "page" : undefined}
                className={`${
                  active
                    ? buttonVariants({ variant: "default" })
                    : buttonVariants({ variant: "outline" })
                } focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2`}
              >
                {tab.title}
              </Link>
            </li>
          );
        })}
      </ul>
    </nav>
  );
};

export default AdminTabs;
