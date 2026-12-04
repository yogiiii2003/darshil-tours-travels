import { Button } from "@/components/ui/Button";

export default function NotFound() {
  return (
    <section className="relative flex min-h-[90svh] items-center overflow-hidden bg-forest-900 pt-28 text-cream">
      <div className="topo pointer-events-none absolute inset-0 opacity-30 invert" />
      <div className="container-x relative text-center">
        <p className="font-display text-[8rem] leading-none text-marigold-400 sm:text-[12rem]">404</p>
        <h1 className="mt-2 text-4xl font-medium sm:text-6xl">
          Looks like you took a <span className="italic text-marigold-400">wrong turn.</span>
        </h1>
        <p className="mx-auto mt-5 max-w-md text-cream/70">Even our drivers miss a bend sometimes. Let&apos;s get you back on the road.</p>
        <div className="mt-10 flex flex-wrap justify-center gap-3">
          <Button href="/">Back to home</Button>
          <Button href="/contact/#book" variant="glass">Book a ride</Button>
        </div>
      </div>
    </section>
  );
}
