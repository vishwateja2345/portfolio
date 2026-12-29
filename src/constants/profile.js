export const profile = {
  name: "Vishwateja Gangishetty",
  email: "vishwateja2345@gmail.com",
  linkedin: "https://www.linkedin.com/in/vishwateja2345",
  github: "https://github.com/vishwateja2345",
};

export const experience = {
  role: "Software Engineering Intern",
  company: "Eli Lilly and Company",
  period: "Jul 2026 – Present",
  location: "Hyderabad, India",
  highlights: [
    {
      title: "Proactive incident detection",
      body: "Contributing to an AI-powered platform that streams ServiceNow incidents through Kafka to LLMs. I work on the FastAPI backend, PostgreSQL storage and Alembic migrations.",
      tags: ["FastAPI", "Kafka", "PostgreSQL"],
    },
    {
      title: "Claude to ServiceNow over MCP",
      body: "Built an MCP server that connects Claude to ServiceNow incidents, problems, changes and CMDB, with OAuth2 token refresh and per-request user context.",
      tags: ["MCP", "Claude", "OAuth2"],
    },
    {
      title: "Agent-to-agent integration",
      body: "Worked on Agent2Agent (A2A) protocol integration connecting Claude to ServiceNow AI agents, alongside the MCP servers.",
      tags: ["A2A", "AI Agents"],
    },
    {
      title: "Now Assist AI agents",
      body: "Built and tested the Work Allocator, KB Quality Checker and Code Review agents with the Fluent SDK and Glide APIs, with access secured by GlideRecordSecure and scoped ACLs.",
      tags: ["Fluent SDK", "TypeScript", "ServiceNow"],
    },
    {
      title: "AI Control Tower (AICT)",
      body: "Worked on ServiceNow AI Control Tower, the central hub that keeps an inventory of AI agents, manages and governs them, and tracks their usage and productivity.",
      tags: ["AICT", "AI Governance"],
    },
    {
      title: "Observability and delivery",
      body: "Monitored API latency and errors with OpenTelemetry, Prometheus and Grafana, and worked with Docker and GitHub Actions.",
      tags: ["OpenTelemetry", "Grafana", "Docker"],
    },
  ],
};

export const education = {
  school: "Institute of Aeronautical Engineering",
  degree: "B.Tech, Computer Science and Engineering",
  detail: "CGPA 8.03/10",
  period: "Nov 2022 – Apr 2026",
};

export const achievements = [
  {
    value: 1,
    prefix: "#",
    title: "Tata Steel AI Hackathon",
    body: "Ranked first in Round 1 in a field of 10,000+ candidates with OREON.",
    href: "https://oreon.vercel.app",
  },
  {
    value: 1500,
    suffix: " teams",
    title: "AUreka Hackathon 2026 finalist",
    body: "Finalist among 1,500 teams at AU Small Finance Bank's hackathon with AU Retrieval Agent.",
  },
  {
    value: 480,
    suffix: "+",
    title: "LeetCode problems solved",
    body: "Data structures and algorithms practice.",
    href: "https://leetcode.com/vishwateja2345",
  },
  {
    value: 500,
    suffix: "+",
    title: "CodeChef problems solved",
    body: "Plus a 5-star rating on HackerRank in Python and Problem Solving.",
    href: "https://www.codechef.com/users/vishwateja2345",
  },
];
