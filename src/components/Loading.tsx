import { LoaderCircle } from "lucide-react";

const Loading = () => {
  return (
    <div
      role="status"
      aria-live="polite"
      className="fixed inset-0 z-50 bg-background/80"
    >
      <div className="w-full h-dvh grid place-content-center">
        <LoaderCircle
          aria-hidden="true"
          className="h-28 w-28 animate-spin text-foreground/20"
        />
      </div>
    </div>
  );
};

export default Loading;
