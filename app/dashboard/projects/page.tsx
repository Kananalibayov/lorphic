import Header from "@/components/Header";
import { Plus, MoreHorizontal, Calendar, Users2 } from "lucide-react";

const projects = [
  {
    id: 1,
    name: "Website Redesign",
    description:
      "Complete overhaul of the corporate website including UX/UI and CMS integration.",
    status: "In Progress",
    progress: 65,
    due: "Apr 18, 2026",
    budget: "$12,000",
    spent: "$7,800",
    team: ["TL", "DG", "MR"],
    tags: ["Design", "Development"],
  },
  {
    id: 2,
    name: "SEO Campaign Q2",
    description:
      "Organic search growth initiative targeting high-intent keywords across all product lines.",
    status: "Active",
    progress: 30,
    due: "Jun 30, 2026",
    budget: "$4,500",
    spent: "$1,350",
    team: ["SR", "LK"],
    tags: ["SEO", "Content"],
  },
  {
    id: 3,
    name: "Brand Identity",
    description:
      "Visual identity refresh covering logo, color palette, typography and brand guidelines.",
    status: "Completed",
    progress: 100,
    due: "Mar 28, 2026",
    budget: "$8,200",
    spent: "$8,200",
    team: ["DG", "AC"],
    tags: ["Branding", "Design"],
  },
  {
    id: 4,
    name: "Email Automation",
    description:
      "Lifecycle email sequences for onboarding, retention, and win-back campaigns.",
    status: "Review",
    progress: 85,
    due: "Apr 10, 2026",
    budget: "$3,100",
    spent: "$2,635",
    team: ["MR", "TL"],
    tags: ["Marketing", "Automation"],
  },
  {
    id: 5,
    name: "Analytics Dashboard",
    description:
      "Custom reporting suite integrating CRM, ad platforms, and web analytics data.",
    status: "Planned",
    progress: 0,
    due: "Jul 15, 2026",
    budget: "$6,500",
    spent: "$0",
    team: ["SR"],
    tags: ["Analytics", "Development"],
  },
];

const statusStyle: Record<string, string> = {
  "In Progress": "bg-blue-50 text-blue-700 ring-blue-600/20",
  Active: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
  Completed: "bg-gray-100 text-gray-600 ring-gray-500/20",
  Review: "bg-amber-50 text-amber-700 ring-amber-600/20",
  Planned: "bg-violet-50 text-violet-700 ring-violet-600/20",
};

const tagStyle =
  "rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600";

export default function ProjectsPage() {
  return (
    <div>
      <Header title="Projects" subtitle="Track and manage your active engagements." />
      <div className="p-6">
        <div className="mb-5 flex items-center justify-between">
          <p className="text-sm text-gray-500">{projects.length} projects total</p>
          <button className="inline-flex items-center gap-2 rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white shadow-sm transition-colors hover:bg-brand-700">
            <Plus size={16} />
            New Project
          </button>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
          {projects.map((project) => (
            <div
              key={project.id}
              className="group relative flex flex-col rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md"
            >
              <div className="mb-3 flex items-start justify-between gap-2">
                <div>
                  <h3 className="font-semibold text-gray-900">{project.name}</h3>
                  <p className="mt-1 text-xs text-gray-500 leading-relaxed line-clamp-2">
                    {project.description}
                  </p>
                </div>
                <button className="shrink-0 rounded p-1 text-gray-400 opacity-0 transition-all group-hover:opacity-100 hover:bg-gray-100 hover:text-gray-600">
                  <MoreHorizontal size={16} />
                </button>
              </div>

              {/* Tags */}
              <div className="mb-3 flex flex-wrap gap-1.5">
                {project.tags.map((tag) => (
                  <span key={tag} className={tagStyle}>
                    {tag}
                  </span>
                ))}
              </div>

              {/* Progress */}
              <div className="mb-4">
                <div className="mb-1 flex items-center justify-between text-xs">
                  <span className="text-gray-500">Progress</span>
                  <span className="font-medium text-gray-700">
                    {project.progress}%
                  </span>
                </div>
                <div className="h-1.5 w-full overflow-hidden rounded-full bg-gray-200">
                  <div
                    className="h-full rounded-full bg-brand-500 transition-all"
                    style={{ width: `${project.progress}%` }}
                  />
                </div>
              </div>

              {/* Meta */}
              <div className="mt-auto flex items-center justify-between gap-2 border-t border-gray-100 pt-4">
                <span
                  className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${statusStyle[project.status]}`}
                >
                  {project.status}
                </span>

                <div className="flex items-center gap-3 text-xs text-gray-500">
                  <span className="flex items-center gap-1">
                    <Calendar size={12} /> {project.due}
                  </span>
                  <span className="flex items-center gap-1">
                    <Users2 size={12} /> {project.team.length}
                  </span>
                </div>
              </div>

              {/* Budget */}
              <div className="mt-3 flex items-center justify-between rounded-lg bg-gray-50 px-3 py-2 text-xs">
                <span className="text-gray-500">Budget</span>
                <span>
                  <span className="font-semibold text-gray-900">
                    {project.spent}
                  </span>
                  <span className="text-gray-400"> / {project.budget}</span>
                </span>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
