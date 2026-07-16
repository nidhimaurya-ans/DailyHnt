import Button from "@/components/ui/Button";

export const metadata = {
  title: "404 — Route Not Found",
};

export default function NotFound() {
  return (
    <section className="relative flex min-h-[70vh] flex-col items-center justify-center overflow-hidden bg-bg px-6 text-center">
      <div className="absolute inset-0 bg-grid bg-grid-fade" aria-hidden="true" />
      <div className="relative flex flex-col items-center gap-6">
        <span className="font-mono text-sm uppercase tracking-[0.2em] text-accent">
          $ curl obsidianlabs.dev/unknown-route
        </span>
        <h1 className="font-heading text-6xl font-medium text-fg sm:text-8xl">404</h1>
        <p className="max-w-md text-sm leading-relaxed text-fg-dim sm:text-base">
          Error: route not found on this server. The page you requested doesn&apos;t exist, moved, or never
          shipped.
        </p>
        <Button href="/" variant="primary">
          Return Home
        </Button>
      </div>
    </section>
  );
}
