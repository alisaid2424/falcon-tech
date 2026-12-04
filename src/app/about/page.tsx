import Image from "next/image";
import type { Metadata } from "next";

export const metadata: Metadata = {
  title: "About Us",
  description:
    "Learn about Falcon Tech, our mission, and the team helping developers discover programming books, software manuals, and digital products.",
};

const AboutPage = () => {
  const stats = [
    {
      data: "35K",
      title: "Customers",
    },
    {
      data: "10K+",
      title: "Downloads",
    },
    {
      data: "40+",
      title: "Countries",
    },
    {
      data: "30M+",
      title: "Total revenue",
    },
  ];

  return (
    <section
      aria-labelledby="about-heading"
      className="py-14 min-h-[calc(100vh-80px)] flex items-center justify-center max-w-7xl mx-auto"
    >
      <div className="container text-foreground gap-12 items-center justify-between lg:flex">
        <div className="flex items-center justify-center">
          <Image
            src="https://images.unsplash.com/photo-1622675363311-3e1904dc1885?ixlib=rb-4.0.3&ixid=MnwxMjA3fDB8MHxwaG90by1wYWdlfHx8fGVufDB8fHx8&auto=format&fit=crop&w=870&q=80"
            className="rounded-lg"
            alt="Falcon Tech team collaborating in the office"
            width={500}
            height={500}
            sizes="(max-width: 1024px) 100vw, 500px"
          />
        </div>
        <div className="mt-6 gap-12  flex flex-col text-center lg:text-start lg:block">
          <div className="max-w-2xl mx-0">
            <h1
              id="about-heading"
              className="text-foreground text-3xl font-semibold sm:text-4xl"
            >
              We do our best to make customers always happy
            </h1>
            <p className="text-muted-foreground mt-3 max-w-xl mx-auto text-center lg:mx-0 lg:text-start">
              Falcon Tech was built for developers who want practical,
              high-quality learning resources without the hassle. We curate
              programming books, software manuals, and digital products so you
              can spend less time searching and more time building.
            </p>
          </div>
          <div className="flex-none mt-6 md:mt-0">
            <ul className="inline-grid gap-y-8 gap-x-14 grid-cols-2">
              {stats.map((item, idx) => (
                <li key={idx}>
                  <p className="text-4xl text-primary font-semibold">
                    {item.data}
                  </p>
                  <p className="mt-3 font-medium">{item.title}</p>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
};

export default AboutPage;
