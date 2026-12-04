import { BackButton } from "@/components/BackButton";
import LottieHandler from "@/lib/LottieHandler";

const NotFoundPage = () => {
  return (
    <section className="element-center flex-col min-h-[calc(100vh-64px)] px-4">
      <h1 className="sr-only">Page not found</h1>
      <div className="w-full max-w-md">
        <LottieHandler
          type="notFound"
          message="Page Not Found. Please check the URL and try again."
        />
      </div>

      <BackButton
        title="Go Back"
        variant="default"
        className="rounded-full mt-8"
      />
    </section>
  );
};

export default NotFoundPage;
