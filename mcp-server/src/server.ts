import { McpServer } from "@modelcontextprotocol/sdk/server/mcp.js";
import { z } from "zod";
import { profile, workExperience, leadership, projects, repos, funFacts, faq } from "./data.js";

export function createServer(): McpServer {
  const server = new McpServer(
    { name: "nicolas-ramirez", version: "1.0.0" },
    { maxToolInputElements: 20 }
  );

  server.registerTool(
    "get_profile",
    {
      title: "Get profile",
      description:
        "Get Nicolas Ramirez's bio, education, skills, focus areas, and contact links.",
    },
    async () => ({
      content: [{ type: "text", text: JSON.stringify(profile, null, 2) }],
    })
  );

  server.registerTool(
    "list_projects",
    {
      title: "List projects",
      description:
        "List Nicolas's featured product/strategy projects (RAPS, Proximo, MediConnect, YMCA case) and personal/academic engineering repos. Returns summaries; use get_project for full detail.",
      inputSchema: {
        category: z
          .enum(["featured", "repos", "all"])
          .optional()
          .describe("Which set to return. Defaults to 'all'."),
      },
    },
    async ({ category }) => {
      const which = category ?? "all";
      const featured = projects.map(({ slug, title, category, tagline, summary, tags }) => ({
        slug,
        title,
        category,
        tagline,
        summary,
        tags,
      }));
      const payload: Record<string, unknown> = {};
      if (which === "featured" || which === "all") payload.featuredProjects = featured;
      if (which === "repos" || which === "all") payload.repos = repos;
      return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
    }
  );

  server.registerTool(
    "get_project",
    {
      title: "Get project",
      description:
        "Get full detail on one featured project by slug (raps, proximo, mediconnect, ymca-case), including links.",
      inputSchema: {
        slug: z.string().describe("Project slug, e.g. 'raps', 'proximo', 'mediconnect', 'ymca-case'."),
      },
    },
    async ({ slug }) => {
      const project = projects.find((p) => p.slug === slug.toLowerCase());
      if (!project) {
        const available = projects.map((p) => p.slug).join(", ");
        const safeSlug = slug.slice(0, 40);
        return {
          content: [
            { type: "text", text: `No project found for slug "${safeSlug}". Available slugs: ${available}` },
          ],
          isError: true,
        };
      }
      return { content: [{ type: "text", text: JSON.stringify(project, null, 2) }] };
    }
  );

  server.registerTool(
    "get_experience",
    {
      title: "Get experience",
      description:
        "Get Nicolas's work experience (internships, research roles) and/or leadership & community roles.",
      inputSchema: {
        type: z
          .enum(["work", "leadership", "all"])
          .optional()
          .describe("Which set to return. Defaults to 'all'."),
      },
    },
    async ({ type }) => {
      const which = type ?? "all";
      const payload: Record<string, unknown> = {};
      if (which === "work" || which === "all") payload.work = workExperience;
      if (which === "leadership" || which === "all") payload.leadership = leadership;
      return { content: [{ type: "text", text: JSON.stringify(payload, null, 2) }] };
    }
  );

  server.registerTool(
    "get_fun_facts",
    {
      title: "Get fun facts",
      description: "Get a few fun, non-resume facts about Nicolas. Pass random: true for just one.",
      inputSchema: {
        random: z.boolean().optional().describe("Return a single random fact instead of the full list."),
      },
    },
    async ({ random }) => {
      if (random) {
        const fact = funFacts[Math.floor(Math.random() * funFacts.length)];
        return { content: [{ type: "text", text: fact }] };
      }
      return { content: [{ type: "text", text: JSON.stringify(funFacts, null, 2) }] };
    }
  );

  server.registerTool(
    "ask_nicolas",
    {
      title: "Ask Nicolas",
      description:
        "Ask Nicolas one of his favorite questions in his own words — e.g. why product, his hot take, startups, something surprising, what he does outside work. Pass free text; it matches against known topics.",
      inputSchema: {
        question: z.string().describe("A free-text question or topic, e.g. 'why product?' or 'startups'."),
      },
    },
    async ({ question }) => {
      const q = question.toLowerCase();
      const match = faq.find((entry) => entry.keywords.some((k) => q.includes(k)));
      if (match) {
        return { content: [{ type: "text", text: match.answer }] };
      }
      const topics = faq.map((e) => e.topic).join(", ");
      return {
        content: [
          {
            type: "text",
            text: `I don't have a canned answer for that one. Topics I do have: ${topics}.`,
          },
        ],
      };
    }
  );

  return server;
}
