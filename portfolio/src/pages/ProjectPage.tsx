import { Link, useParams } from "react-router-dom";
import { projects } from "../data/content";

export default function ProjectPage() {
  const { slug } = useParams();
  const project = projects.find((p) => p.slug === slug);

  if (!project) {
    return (
      <main className="px-10 py-16">
        <p>Project not found.</p>
        <Link to="/#work" className="underline">
          Back to projects
        </Link>
      </main>
    );
  }

  return (
    <main className="mx-auto max-w-200 px-10 py-16">
      <Link to="/#work" className="underline">
        ← Back to projects
      </Link>
      <h1 className="mt-8 text-4xl font-semibold">{project.title}</h1>
      <p className="mt-2 text-sm uppercase tracking-[0.08em]">{project.year}</p>
      <p className="mt-6">{project.description}</p>

      <h2 className="mt-10 text-xl font-semibold">Tech used</h2>
      <p className="mt-2">{project.tech.join(", ")}</p>

      <h2 className="mt-10 text-xl font-semibold">Details</h2>
      <ul className="mt-2 list-disc pl-5">
        {project.details.map((d) => (
          <li key={d}>{d}</li>
        ))}
      </ul>

      <p className="mt-10">
        <a
          href={project.repo}
          target="_blank"
          rel="noreferrer"
          className="underline"
        >
          View on GitHub
        </a>
      </p>
    </main>
  );
}
