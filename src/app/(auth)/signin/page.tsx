import type { Metadata } from "next";
import SignInForm from "./SignInForm";
import Image from "next/image";
import Link from "next/link";

export const metadata: Metadata = {
  title: "Sign In",
  description: "Sign in to your Falcon Tech account to manage your orders.",
  robots: {
    index: false,
    follow: true,
  },
};

const SignInPage = () => {
  return (
    <section>
      <div className="lg:grid min-h-dvh lg:grid-cols-12">
        {/* Left Side (Image + Text) */}
        <section className="relative flex items-end bg-gray-900 lg:col-span-5 lg:h-full xl:col-span-6 overflow-hidden">
          <Image
            alt="Developer working on a laptop"
            src="https://images.unsplash.com/photo-1617195737496-bc30194e3a19?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
            className="absolute inset-0 h-full w-full object-cover opacity-80"
            width={870}
            height={580}
            sizes="(max-width: 1024px) 100vw, 50vw"
          />

          <div className="hidden lg:relative lg:block lg:px-12 lg:pb-24">
            <Link
              href="/"
              aria-label="Falcon Tech home"
              className="inline-block rounded-full bg-white p-2"
            >
              <Image
                src="/logo.svg"
                alt="Falcon Tech logo"
                width={40}
                height={40}
                className="h-8 w-8 object-contain sm:h-10 sm:w-10"
              />
            </Link>

            <p className="mt-6 text-2xl font-bold text-white sm:text-3xl md:text-4xl">
              Welcome to Falcon Tech
            </p>

            <p className="mt-4 leading-relaxed text-white/90">
              Sign in to access your orders, cart, and the digital products you
              love.
            </p>
          </div>
        </section>

        {/* Right Side (Sign In Form) */}
        <main className="relative flex items-center justify-center  lg:col-span-7 xl:col-span-6 overflow-hidden">
          <div className=" max-w-xl lg:max-w-3xl w-full">
            <div className="absolute inset-0 block lg:hidden z-0">
              <Image
                alt="Background"
                src="https://images.unsplash.com/photo-1617195737496-bc30194e3a19?ixlib=rb-1.2.1&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
                fill
                className="object-cover opacity-80"
              />
            </div>

            <div className="relative z-10 w-full max-w-xl lg:max-w-3xl">
              <SignInForm />
            </div>
          </div>
        </main>
      </div>
    </section>
  );
};

export default SignInPage;
