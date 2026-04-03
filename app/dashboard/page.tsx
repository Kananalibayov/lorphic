import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import {
  DollarSign,
  FolderKanban,
  Users,
  TrendingUp,
  ArrowUpRight,
  Clock,
  CheckCircle2,
  AlertCircle,
} from "lucide-react";
import RevenueChart from "@/components/RevenueChart";

const recentProjects = [
  {
    id: 1,
    name: "Website Redesign",
    status: "In Progress",
    progress: 65,
    due: "Apr 18, 2026",
    budget: "$12,000",
  },
  {
    id: 2,
    name: "SEO Campaign Q2",
    status: "Active",
    progress: 30,
    due: "Jun 30, 2026",
    budget: "$4,500",
  },
  {
    id: 3,
    name: "Brand Identity",
    status: "Completed",
    progress: 100,
    due: "Mar 28, 2026",
    budget: "$8,200",
  },
  {
    id: 4,
    name: "Email Automation",
    status: "Review",
    progress: 85,
    due: "Apr 10, 2026",
    budget: "$3,100",
  },
];

const recentActivity = [
  {
    id: 1,
    text: "Invoice #1042 paid",
    time: "2 hours ago",
    icon: CheckCircle2,
    color: "text-emerald-500",
  },
  {
    id: 2,
    text: "New milestone reached on Website Redesign",
    time: "Yesterday",
    icon: TrendingUp,
    color: "text-brand-500",
  },
  {
    id: 3,
    text: "Feedback requested on Brand Identity",
    time: "2 days ago",
    icon: AlertCircle,
    color: "text-amber-500",
  },
  {
    id: 4,
    text: "Email Automation moved to Review",
    time: "3 days ago",
    icon: Clock,
    color: "text-gray-400",
  },
];

const statusColors: Record<string, string> = {
  "In Progress": "bg-blue-50 text-blue-700",
  Active: "bg-emerald-50 text-emerald-700",
  Completed: "bg-gray-100 text-gray-600",
  Review: "bg-amber-50 text-amber-700",
};

export default function DashboardPage() {
  return (
    <div>
      <Header
        title="Overview"
        subtitle="Welcome back, Acme Corp. Here's what's happening."
      />

      <div className="p-6 space-y-6">
        {/* Stats row */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Spend"
            value="$27,800"
            change="+12% from last quarter"
            changeType="positive"
            icon={DollarSign}
            iconColor="bg-brand-50 text-brand-600"
          />
          <StatCard
            title="Active Projects"
            value="4"
            change="2 due this month"
            changeType="neutral"
            icon={FolderKanban}
            iconColor="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Team Members"
            value="8"
            change="Across 3 departments"
            changeType="neutral"
            icon={Users}
            iconColor="bg-violet-50 text-violet-600"
          />
          <StatCard
            title="Deliverables"
            value="94%"
            change="On-time delivery rate"
            changeType="positive"
            icon={TrendingUp}
            iconColor="bg-emerald-50 text-emerald-600"
          />
        </div>

        {/* Chart + Activity */}
        <div className="grid grid-cols-1 gap-6 lg:grid-cols-3">
          {/* Revenue Chart */}
          <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <div className="mb-4 flex items-center justify-between">
              <div>
                <h2 className="text-sm font-semibold text-gray-900">
                  Monthly Spend
                </h2>
                <p className="text-xs text-gray-500 mt-0.5">
                  Your investment over the last 6 months
                </p>
              </div>
              <span className="inline-flex items-center gap-1 text-xs font-medium text-emerald-600">
                <TrendingUp size={14} /> +18% YoY
              </span>
            </div>
            <RevenueChart />
          </div>

          {/* Recent Activity */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-gray-900">
              Recent Activity
            </h2>
            <ul className="space-y-4">
              {recentActivity.map(({ id, text, time, icon: Icon, color }) => (
                <li key={id} className="flex items-start gap-3">
                  <Icon className={`mt-0.5 shrink-0 ${color}`} size={16} />
                  <div>
                    <p className="text-sm text-gray-700">{text}</p>
                    <p className="text-xs text-gray-400">{time}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>

        {/* Projects table */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-gray-900">
              Active Projects
            </h2>
            <a
              href="/dashboard/projects"
              className="flex items-center gap-1 text-xs font-medium text-brand-600 hover:text-brand-700"
            >
              View all <ArrowUpRight size={12} />
            </a>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="py-3 pl-5 pr-3 text-left text-xs font-medium text-gray-500">
                    Project
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500">
                    Status
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500">
                    Progress
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500">
                    Due Date
                  </th>
                  <th className="py-3 pl-3 pr-5 text-right text-xs font-medium text-gray-500">
                    Budget
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {recentProjects.map((project) => (
                  <tr
                    key={project.id}
                    className="hover:bg-gray-50/50 transition-colors"
                  >
                    <td className="py-3.5 pl-5 pr-3 font-medium text-gray-900">
                      {project.name}
                    </td>
                    <td className="px-3 py-3.5">
                      <span
                        className={`inline-flex items-center rounded-full px-2.5 py-0.5 text-xs font-medium ${
                          statusColors[project.status]
                        }`}
                      >
                        {project.status}
                      </span>
                    </td>
                    <td className="px-3 py-3.5">
                      <div className="flex items-center gap-2">
                        <div className="h-1.5 w-24 overflow-hidden rounded-full bg-gray-200">
                          <div
                            className="h-full rounded-full bg-brand-500"
                            style={{ width: `${project.progress}%` }}
                          />
                        </div>
                        <span className="text-xs text-gray-500">
                          {project.progress}%
                        </span>
                      </div>
                    </td>
                    <td className="px-3 py-3.5 text-gray-500">{project.due}</td>
                    <td className="py-3.5 pl-3 pr-5 text-right font-medium text-gray-900">
                      {project.budget}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
