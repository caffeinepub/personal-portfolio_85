import { useQuery } from "@tanstack/react-query";
import type { Profile, Project } from "../backend.d";
import { useActor } from "./useActor";

export function useProfile() {
  const { actor, isFetching } = useActor();
  return useQuery<Profile>({
    queryKey: ["profile"],
    queryFn: async () => {
      if (!actor) {
        return {
          name: "Alex Morgan",
          title: "Full-Stack Engineer & Product Designer",
          bio: "I build thoughtful digital products — from system architecture to pixel-perfect UIs. Passionate about developer experience, performance, and the craft of writing clean code that scales.",
          workEmail: "alex@example.com",
          skills: [
            "TypeScript",
            "React",
            "Node.js",
            "Rust",
            "PostgreSQL",
            "GraphQL",
            "Docker",
            "AWS",
            "Figma",
            "System Design",
          ],
        };
      }
      return actor.getProfile();
    },
    enabled: !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}

export function useProjects() {
  const { actor, isFetching } = useActor();
  return useQuery<Project[]>({
    queryKey: ["projects"],
    queryFn: async () => {
      if (!actor) return [];
      return actor.getAllProjects();
    },
    enabled: !!actor && !isFetching,
    staleTime: 5 * 60 * 1000,
  });
}
