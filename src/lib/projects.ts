import { projects } from "@/data/projects";
import type { Project } from "@/lib/types";

export function projectSlug(title: string) {
  return title
    .toLowerCase()
    .replace(/&/g, " and ")
    .replace(/[^a-z0-9]+/g, "-")
    .replace(/^-+|-+$/g, "");
}

export function isProjectPublic(project: Pick<Project, "hidden">) {
  return project.hidden !== true;
}

export const publicProjects = projects.filter(isProjectPublic);
export const hiddenProjects = projects.filter((project) => !isProjectPublic(project));

export function getProject(slug: string) {
  return projects.find((project) => projectSlug(project.title) === slug);
}

export function getPublicProject(slug: string) {
  const project = getProject(slug);
  return project && isProjectPublic(project) ? project : undefined;
}

export function hiddenWorkPaths() {
  return hiddenProjects.map((project) => `/works/${projectSlug(project.title)}`);
}
