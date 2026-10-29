import Reveal from "../ui/Reveal";

export default function Hero() {
  return (
    <section
      id="top"
      className="flex flex-1 flex-col justify-center overflow-hidden pb-6 pt-24 md:pt-32"
    >
      <div className="relative">
        {/* sits above the headline so neither text gets covered or cut off */}
        <div className="pointer-events-none absolute left-7 top-[40%] z-10 hidden -translate-y-1/2 md:block">
          <Reveal direction="left" delay={300}>
            <span
              aria-hidden="true"
              className="display-text whitespace-nowrap text-[clamp(32px,3.8vw,73.6px)] leading-none tracking-[-0.03em] text-transparent [-webkit-text-stroke:1px_var(--color-au-chico)]"
            >
              Kerttu Rungi
            </span>
          </Reveal>
        </div>
        <Reveal direction="right">
          <h1 className="display-text px-5 py-[0.06em] text-right text-[clamp(52px,10.9vw,209px)] leading-[0.95] tracking-[-0.055em]">
            Full-stack
            <br />
            web developer
          </h1>
        </Reveal>
      </div>
    </section>
  );
}
