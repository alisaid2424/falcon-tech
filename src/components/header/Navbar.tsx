"use client";

import { Pages, Routes } from "@/constants/enums";
import Link from "../link";
import { Button } from "../ui/button";
import { useEffect, useState } from "react";
import { Menu, XIcon } from "lucide-react";
import { usePathname } from "next/navigation";
import AuthButtons from "./AuthButtons";
import { Session } from "next-auth";
import { UserRole } from "@prisma/client";
import { fetchUserCart } from "@/store/cart/cartSlice";
import { useAppDispatch } from "@/store/hook";

interface NavBarProps {
  session: Session | null;
}

function Navbar({ session }: NavBarProps) {
  const dispatch = useAppDispatch();
  const pathname = usePathname();
  const [openMenu, setOpenMenu] = useState(false);

  const links = [
    {
      id: "home",
      title: "Home",
      href: Routes.ROOT,
    },
    {
      id: "categories",
      title: "Categories",
      href: Pages.CATEGORIES,
    },
    {
      id: "about",
      title: "About",
      href: Routes.ABOUT,
    },
    {
      id: "contact",
      title: "Contact",
      href: Routes.CONTACT,
    },
  ];

  const isActive = (href: string) => {
    return href === "/" ? pathname === "/" : pathname === href;
  };

  const isAdmin = session?.user.role === UserRole.ADMIN;

  useEffect(() => {
    if (session?.user.id) {
      dispatch(fetchUserCart(session?.user.id));
    }
  }, [session?.user.id, dispatch]);

  return (
    <nav aria-label="Main navigation" className="order-last lg:order-none">
      <Button
        type="button"
        variant="secondary"
        size="sm"
        className="lg:hidden"
        aria-label="Open main menu"
        aria-expanded={openMenu}
        aria-controls="primary-navigation"
        onClick={() => setOpenMenu(true)}
      >
        <Menu aria-hidden="true" className="!w-6 !h-6" />
      </Button>
      <ul
        id="primary-navigation"
        className={`fixed lg:static ${
          openMenu ? "top-0 z-50" : "-top-full max-lg:invisible"
        } left-0 px-10 py-20 lg:p-0 bg-slate-200 dark:bg-background  lg:bg-transparent transition-all duration-300 h-full lg:h-auto flex-col lg:flex-row w-full lg:w-auto flex items-start lg:items-center gap-5 lg:gap-10 border-b-[2px] border-accent lg:border-b-0 lg:transition-none `}
      >
        <li className="absolute top-10 right-10 lg:hidden">
          <Button
            type="button"
            variant="secondary"
            size="sm"
            aria-label="Close main menu"
            onClick={() => setOpenMenu(false)}
          >
            <XIcon aria-hidden="true" className="!w-6 !h-6" />
          </Button>
        </li>
        {links.map((link) => (
          <li
            key={link.id}
            className="border-b-2 border-accent/30 pb-5 lg:pb-0 lg:border-b-0 w-full"
          >
            <Link
              onClick={() => setOpenMenu(false)}
              href={link.href}
              aria-current={isActive(link.href) ? "page" : undefined}
              className={`hover:text-primary font-semibold hover:ps-2 lg:hover:ps-0 transition-all duration-300 ${
                isActive(link.href) ? "text-primary" : "text-accent"
              }`}
            >
              {link.title}
            </Link>
          </li>
        ))}
        {session?.user && (
          <li>
            <Link
              href={isAdmin ? Routes.ADMIN : Routes.PROFILE}
              onClick={() => setOpenMenu(false)}
              aria-current={
                pathname.startsWith(isAdmin ? Routes.ADMIN : Routes.PROFILE)
                  ? "page"
                  : undefined
              }
              className={`${
                pathname.startsWith(isAdmin ? Routes.ADMIN : Routes.PROFILE)
                  ? "text-primary"
                  : "text-accent"
              } hover:text-primary duration-200 transition-colors font-semibold`}
            >
              {isAdmin ? "Admin" : "Profile"}
            </Link>
          </li>
        )}
        <li className="lg:hidden flex flex-col gap-4">
          <AuthButtons session={session} />
        </li>
      </ul>
    </nav>
  );
}

export default Navbar;
