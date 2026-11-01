import { sanityClient, urlFor } from "@/lib/sanity";

// Shape of a project as sent to components (serializable, image URL resolved)
export interface Project {
  _id: string;
  title: string;
  imageUrl?: string;
  category?: string;
  resultLine?: string; // shown as OUTCOME
  link?: string; // live site URL
  // optional fields added in Sanity (see project-fields.ts)
  description?: string;
  kind?: "Client work" | "Portfolio project";
  designWork?: string[];
  backendWork?: string[];
  tags?: string[];
}

export async function getProjects(): Promise<Project[]> {
  const docs: any[] = await sanityClient.fetch(
    `*[_type == "project"] | order(_createdAt desc)`
  );
  return docs.map(({ thumbnail, ...rest }) => ({
    ...rest,
    imageUrl: thumbnail
      ? urlFor(thumbnail).width(1000).height(625).url()
      : undefined,
  }));
}

export const prettyCategory = (c?: string) =>
  c ? c.replace(/-/g, " ").toUpperCase() : "";