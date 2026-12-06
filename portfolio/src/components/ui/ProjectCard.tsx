import { Link } from "react-router-dom";
import hanger from "../../assets/hanger.svg";
import Reveal from "./Reveal";
import type { Project } from "../../data/content";

type ProjectCardProps = Project & {
  delay?: number;
  direction?: "left" | "right";
};

export default function ProjectCard({
  slug,
  title,
  year,
  description,
  tech,
  delay = 0,
  direction = "left",
}: ProjectCardProps) {
  return (
    <li className="relative">
      {/* clothes rail the hangers hook onto */}
      <span
        aria-hidden="true"
        className="absolute left-[-100vw] top-4 h-[2px] w-[200vw] bg-au-chico"
      />
      <Reveal direction={direction} delay={delay} className="relative">
        <Link
          to={`/projects/${slug}`}
          className="group block focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-au-chico"
        >
          <article className="origin-top motion-safe:transition-transform motion-safe:duration-500 motion-safe:ease-out group-hover:rotate-[1.5deg]">
            <img src={hanger} alt="" className="relative block h-auto w-full" />
            <div className="flex aspect-square flex-col justify-between gap-5 overflow-hidden border border-tuatara bg-woodsmoke p-6 transition-colors duration-300 group-hover:border-au-chico">
              <p className="text-[17px] leading-[1.5] text-ecru-white">
                {description}
              </p>
              <ul className="flex flex-wrap gap-1.5">
                {tech.map((t) => (
                  <li
                    key={t}
                    className="border border-tuatara px-2 py-1 text-[11px] font-medium uppercase tracking-[0.1em] text-au-chico"
                  >
                    {t}
                  </li>
                ))}
              </ul>
            </div>
            <footer className="flex items-baseline justify-between gap-4 pt-4">
              <h3 className="text-[24.65px] font-black uppercase leading-none tracking-[-0.03em] text-merino transition-colors duration-300 group-hover:text-pink-lace">
                {title}
              </h3>
              <span className="text-[12.5px] font-medium uppercase tracking-[0.1em] text-au-chico">
                {year}
              </span>
            </footer>
          </article>
        </Link>
      </Reveal>
    </li>
  );
}
