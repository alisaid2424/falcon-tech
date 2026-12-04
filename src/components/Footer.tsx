import WithoutNavAndFooter from "@/providers/WithoutNavAndFooter";
import Image from "next/image";
import Link from "./link";
import { Pages, Routes } from "@/constants/enums";

const Footer = () => {
  return (
    <WithoutNavAndFooter>
      <footer className="border border-t">
        <div className="mx-auto max-w-5xl px-4 py-16 sm:px-6 lg:px-8">
          <div className="flex justify-center text-teal-600">
            <Image
              src="/logo.svg"
              alt="Falcon Tech logo"
              width={40}
              height={40}
              className="w-10 h-10 object-contain"
              priority
            />
          </div>

          <p className="mx-auto mt-6 max-w-lg text-center leading-relaxed text-muted-foreground">
            Falcon Tech brings programming books, software manuals, and digital
            products together in one secure place so you can keep learning and
            building.
          </p>

          <nav aria-label="Footer navigation">
            <ul className="mt-12 flex flex-wrap justify-center gap-6 md:gap-8 lg:gap-12">
              <li>
                <Link
                  className="text-foreground transition hover:text-primary"
                  href={Routes.ROOT}
                >
                  Home
                </Link>
              </li>

              <li>
                <Link
                  className="text-foreground transition hover:text-primary"
                  href={Pages.CATEGORIES}
                >
                  Categories
                </Link>
              </li>

              <li>
                <Link
                  className="text-foreground transition hover:text-primary"
                  href={Routes.ABOUT}
                >
                  About
                </Link>
              </li>

              <li>
                <Link
                  className="text-foreground transition hover:text-primary"
                  href={Routes.CONTACT}
                >
                  Contact
                </Link>
              </li>

              <li>
                <Link
                  className="text-foreground transition hover:text-primary"
                  href={Routes.CART}
                >
                  Cart
                </Link>
              </li>
            </ul>
          </nav>

          <p className="mt-12 text-center text-sm text-muted-foreground">
            &copy; {new Date().getFullYear()} Falcon Tech. All rights reserved.
          </p>
        </div>
      </footer>
    </WithoutNavAndFooter>
  );
};

export default Footer;
