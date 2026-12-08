import type { Project } from "@/lib/content";
import { asset } from "@/lib/asset";
import ProjectVisual from "./ProjectVisual";

/** Real screenshot if `image` is set, otherwise the illustrated placeholder. */
export default function ProjectMedia({ project }: { project: Project }) {
  if (project.image) {
    return (
      // eslint-disable-next-line @next/next/no-img-element
      <img
        src={asset(project.image)}
        alt={`${project.title} screenshot`}
        loading="lazy"
        style={project.imageFocus ? { objectPosition: project.imageFocus } : undefined}
        className="absolute inset-0 h-full w-full object-cover"
      />
    );
  }
  return <ProjectVisual kind={project.visual ?? "generic"} />;
}
