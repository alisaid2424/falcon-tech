import type { Metadata } from "next";
import Image from "next/image";

export const metadata: Metadata = {
  title: "Contact Us",
  description:
    "Get in touch with the Falcon Tech team for support, inquiries, or feedback.",
};

const ContactUsPage = () => {
  return (
    <section
      aria-labelledby="contact-heading"
      className="flex min-h-[calc(100vh-64px)] overflow-hidden"
    >
      {/* Left Decorative Image Section */}
      <div
        aria-hidden="true"
        className="flex-1 hidden lg:block relative w-full h-dvh"
      >
        <Image
          src="https://images.unsplash.com/photo-1697135807547-5fa9fd22d9ec?auto=format&fit=crop&q=80&w=1080"
          alt=""
          fill
          unoptimized
          className="object-cover h-full"
        />
      </div>

      {/* Contact Form Section */}
      <div className="py-10 flex-1 lg:flex lg:justify-center h-full">
        <div className="max-w-lg flex-1 mx-auto px-4 text-foreground">
          <div className="text-center lg:text-start">
            <h1
              id="contact-heading"
              className="text-foreground text-3xl font-semibold sm:text-4xl uppercase"
            >
              Get in touch
            </h1>
            <p className="mt-3 text-muted-foreground">
              We’d love to hear from you! Please fill out the form below.
            </p>
          </div>

          <form
            aria-labelledby="contact-heading"
            className="space-y-4 mt-5 lg:pb-12"
          >
            <div>
              <label htmlFor="fullName" className="font-medium">
                Full name
              </label>
              <input
                id="fullName"
                name="fullName"
                type="text"
                autoComplete="name"
                required
                className="w-full mt-2 px-3 py-2 text-foreground bg-transparent outline-none border focus-visible:ring-2 focus-visible:ring-ring shadow-sm rounded-lg"
              />
            </div>

            <div>
              <label htmlFor="email" className="font-medium">
                Email
              </label>
              <input
                id="email"
                name="email"
                type="email"
                autoComplete="email"
                required
                className="w-full mt-2 px-3 py-2 text-foreground bg-transparent outline-none border focus-visible:ring-2 focus-visible:ring-ring shadow-sm rounded-lg"
              />
            </div>

            <div>
              <label htmlFor="phone" className="font-medium">
                Phone number
              </label>
              <div className="relative mt-2">
                <div className="absolute inset-y-0 left-3 my-auto h-6 flex items-center border-r pr-2">
                  <select
                    name="countryCode"
                    aria-label="Country code"
                    className="text-sm bg-transparent outline-none focus-visible:ring-2 focus-visible:ring-ring rounded-lg h-full"
                  >
                    <option value="US">US</option>
                    <option value="ES">ES</option>
                    <option value="MR">MR</option>
                  </select>
                </div>
                <input
                  id="phone"
                  name="phone"
                  type="tel"
                  autoComplete="tel"
                  placeholder="+1 (555) 000-000"
                  required
                  className="w-full pl-[4.5rem] pr-3 py-2 text-foreground appearance-none bg-transparent outline-none border focus-visible:ring-2 focus-visible:ring-ring shadow-sm rounded-lg"
                />
              </div>
            </div>

            <div>
              <label htmlFor="message" className="font-medium">
                Message
              </label>
              <textarea
                id="message"
                name="message"
                rows={4}
                required
                className="w-full mt-2 px-3 py-2 text-foreground resize-y appearance-none bg-transparent outline-none border focus-visible:ring-2 focus-visible:ring-ring shadow-sm rounded-lg"
              ></textarea>
            </div>

            <button
              type="submit"
              className="w-full px-4 py-2 text-white font-medium bg-gray-800 hover:bg-gray-700 active:bg-gray-900 rounded-lg duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2"
            >
              Submit
            </button>
          </form>
        </div>
      </div>
    </section>
  );
};

export default ContactUsPage;
