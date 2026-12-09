import type { Paginated } from "@/lib/redux/api";
import type { Blog } from "@/lib/admin/types";
import type { InstagramFeedData } from "@/lib/instagram";
import { MOCK_DEPARTMENTS, MOCK_EVENT_TYPES, MOCK_PROJECTS, MOCK_SERVICES, MOCK_TEAM } from "./data";

export { USE_MOCK_DATA } from "./flag";

function paginate<T>(all: T[], params: URLSearchParams): Paginated<T> {
  const page = Math.max(1, Number(params.get("page")) || 1);
  const limit = Math.max(1, Number(params.get("limit")) || 12);
  return {
    items: all.slice((page - 1) * limit, page * limit),
    pagination: { page, limit, total: all.length, totalPages: Math.max(1, Math.ceil(all.length / limit)) },
  };
}

/** What the backend would answer to `GET <path>` (path includes the query). */
export function mockGet(path: string): unknown {
  const url = new URL(path, "http://mock");
  const params = url.searchParams;

  switch (url.pathname) {
    case "/api/services":
      return MOCK_SERVICES;
    case "/api/departments":
      return MOCK_DEPARTMENTS;
    case "/api/team":
      return params.get("core") === "true" ? MOCK_TEAM.filter((m) => m.department.isCore) : MOCK_TEAM;
    case "/api/event-types":
      return MOCK_EVENT_TYPES;
    case "/api/projects": {
      const service = params.get("service");
      const type = params.get("type");
      const matching = MOCK_PROJECTS.filter(
        (p) => (!service || p.services?.some((s) => s.slug === service)) && (!type || p.eventType?.slug === type),
      );
      return paginate(matching, params);
    }
    // No demo content for these: their sections stay hidden, like on the live
    // site before anything is added in the admin.
    case "/api/blogs":
      return paginate<Blog>([], params);
    case "/api/testimonials":
    case "/api/clients":
    case "/api/upcoming-events":
      return [];
    case "/api/instagram":
      return { configured: false, posts: [] } satisfies InstagramFeedData;
  }
  throw new Error(`No mock data for GET ${path}`);
}

/** One blog post with its article, or null — like GET /api/blogs/slug/:slug. The demo has none. */
export const mockBlogBySlug = (slug: string): Blog | null => {
  void slug;
  return null;
};
