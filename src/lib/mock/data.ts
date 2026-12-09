import type { Department, EventType, Project, Service, TeamMember } from "@/lib/admin/types";
import snapshot from "./snapshot.json";

// Content for demo mode (see ./index.ts): a copy of the real site's services,
// projects, event types, departments and team (snapshot.json, photos in
// public/demo/), so the demo matches what the admin holds. To refresh it after
// editing them in the admin, export a new snapshot from the backend's public API.
//
// There is no made-up content: blogs, testimonials, clients, upcoming events
// and the Instagram feed are empty in the demo, so those sections stay hidden
// just as they do on the live site until real entries exist.

export const MOCK_SERVICES = snapshot.services as Service[];

// Newest first, like the API.
export const MOCK_PROJECTS = snapshot.projects as Project[];

/** Event types, each with how many of the projects above it has (like the API). */
export const MOCK_EVENT_TYPES: EventType[] = (snapshot.eventTypes as EventType[]).map((type) => ({
  ...type,
  _count: { projects: MOCK_PROJECTS.filter((project) => project.eventType?.id === type.id).length },
}));

export const MOCK_DEPARTMENTS = snapshot.departments as Department[];

export const MOCK_TEAM = snapshot.team as TeamMember[];
