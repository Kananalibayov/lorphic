import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import TrafficChart from "@/components/TrafficChart";
import ConversionChart from "@/components/ConversionChart";
import { Eye, MousePointerClick, ShoppingCart, Percent } from "lucide-react";

const topPages = [
  { page: "/", title: "Home", views: 12840, bounce: "42%", avg: "2m 14s" },
  {
    page: "/services",
    title: "Services",
    views: 7320,
    bounce: "38%",
    avg: "3m 02s",
  },
  {
    page: "/about",
    title: "About Us",
    views: 4105,
    bounce: "55%",
    avg: "1m 48s",
  },
  {
    page: "/pricing",
    title: "Pricing",
    views: 3890,
    bounce: "31%",
    avg: "4m 10s",
  },
  {
    page: "/contact",
    title: "Contact",
    views: 2540,
    bounce: "28%",
    avg: "1m 30s",
  },
];

const channels = [
  { name: "Organic Search", sessions: 9820, pct: 48 },
  { name: "Direct", sessions: 5240, pct: 26 },
  { name: "Referral", sessions: 3060, pct: 15 },
  { name: "Social Media", sessions: 1840, pct: 9 },
  { name: "Email", sessions: 420, pct: 2 },
];

const channelColors = [
  "bg-brand-500",
  "bg-blue-400",
  "bg-emerald-400",
  "bg-amber-400",
  "bg-violet-400",
];

export default function AnalyticsPage() {
  return (
    <div>
      <Header
        title="Analytics"
        subtitle="Performance metrics for your digital presence."
      />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 xl:grid-cols-4">
          <StatCard
            title="Total Pageviews"
            value="31,580"
            change="+24% vs last month"
            changeType="positive"
            icon={Eye}
            iconColor="bg-brand-50 text-brand-600"
          />
          <StatCard
            title="Unique Sessions"
            value="20,380"
            change="+18% vs last month"
            changeType="positive"
            icon={MousePointerClick}
            iconColor="bg-blue-50 text-blue-600"
          />
          <StatCard
            title="Conversions"
            value="284"
            change="+6% vs last month"
            changeType="positive"
            icon={ShoppingCart}
            iconColor="bg-emerald-50 text-emerald-600"
          />
          <StatCard
            title="Conversion Rate"
            value="1.39%"
            change="-0.1% vs last month"
            changeType="negative"
            icon={Percent}
            iconColor="bg-amber-50 text-amber-600"
          />
        </div>

        {/* Charts */}
        <div className="grid gap-6 lg:grid-cols-3">
          <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-1 text-sm font-semibold text-gray-900">
              Traffic Overview
            </h2>
            <p className="mb-4 text-xs text-gray-500">
              Sessions over the last 30 days
            </p>
            <TrafficChart />
          </div>

          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-1 text-sm font-semibold text-gray-900">
              Conversion Funnel
            </h2>
            <p className="mb-4 text-xs text-gray-500">
              Visitors to customers
            </p>
            <ConversionChart />
          </div>
        </div>

        {/* Bottom row */}
        <div className="grid gap-6 lg:grid-cols-3">
          {/* Top pages */}
          <div className="lg:col-span-2 rounded-xl border border-gray-200 bg-white shadow-sm">
            <div className="border-b border-gray-100 px-5 py-4">
              <h2 className="text-sm font-semibold text-gray-900">Top Pages</h2>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full text-sm">
                <thead>
                  <tr className="border-b border-gray-100 bg-gray-50/50">
                    <th className="py-3 pl-5 pr-3 text-left text-xs font-medium text-gray-500">
                      Page
                    </th>
                    <th className="px-3 py-3 text-right text-xs font-medium text-gray-500">
                      Views
                    </th>
                    <th className="px-3 py-3 text-right text-xs font-medium text-gray-500">
                      Bounce
                    </th>
                    <th className="py-3 pl-3 pr-5 text-right text-xs font-medium text-gray-500">
                      Avg. Time
                    </th>
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-100">
                  {topPages.map((row) => (
                    <tr
                      key={row.page}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-3.5 pl-5 pr-3">
                        <span className="font-medium text-gray-900">
                          {row.title}
                        </span>
                        <span className="ml-2 text-xs text-gray-400">
                          {row.page}
                        </span>
                      </td>
                      <td className="px-3 py-3.5 text-right text-gray-700">
                        {row.views.toLocaleString()}
                      </td>
                      <td className="px-3 py-3.5 text-right text-gray-700">
                        {row.bounce}
                      </td>
                      <td className="py-3.5 pl-3 pr-5 text-right text-gray-700">
                        {row.avg}
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </div>

          {/* Traffic sources */}
          <div className="rounded-xl border border-gray-200 bg-white p-5 shadow-sm">
            <h2 className="mb-4 text-sm font-semibold text-gray-900">
              Traffic Sources
            </h2>
            <ul className="space-y-3">
              {channels.map((ch, i) => (
                <li key={ch.name}>
                  <div className="mb-1 flex items-center justify-between text-xs">
                    <span className="text-gray-700">{ch.name}</span>
                    <span className="font-medium text-gray-900">
                      {ch.sessions.toLocaleString()}
                    </span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="h-1.5 flex-1 overflow-hidden rounded-full bg-gray-200">
                      <div
                        className={`h-full rounded-full ${channelColors[i]}`}
                        style={{ width: `${ch.pct}%` }}
                      />
                    </div>
                    <span className="w-8 text-right text-xs text-gray-500">
                      {ch.pct}%
                    </span>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </div>
  );
}
