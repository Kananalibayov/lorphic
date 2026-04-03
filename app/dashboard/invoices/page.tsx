import Header from "@/components/Header";
import StatCard from "@/components/StatCard";
import {
  DollarSign,
  Clock,
  CheckCircle2,
  AlertTriangle,
  Download,
  ExternalLink,
} from "lucide-react";

const invoices = [
  {
    id: "INV-1042",
    date: "Apr 1, 2026",
    due: "Apr 15, 2026",
    project: "Website Redesign",
    amount: "$3,200",
    status: "Paid",
  },
  {
    id: "INV-1041",
    date: "Mar 15, 2026",
    due: "Mar 29, 2026",
    project: "Brand Identity",
    amount: "$4,100",
    status: "Paid",
  },
  {
    id: "INV-1040",
    date: "Mar 1, 2026",
    due: "Mar 15, 2026",
    project: "Brand Identity",
    amount: "$4,100",
    status: "Paid",
  },
  {
    id: "INV-1043",
    date: "Apr 1, 2026",
    due: "Apr 30, 2026",
    project: "SEO Campaign Q2",
    amount: "$1,500",
    status: "Pending",
  },
  {
    id: "INV-1044",
    date: "Apr 3, 2026",
    due: "Apr 17, 2026",
    project: "Email Automation",
    amount: "$1,550",
    status: "Pending",
  },
  {
    id: "INV-1039",
    date: "Feb 1, 2026",
    due: "Feb 15, 2026",
    project: "Website Redesign",
    amount: "$3,200",
    status: "Overdue",
  },
];

const statusConfig: Record<
  string,
  { style: string; icon: React.ElementType }
> = {
  Paid: {
    style: "bg-emerald-50 text-emerald-700 ring-emerald-600/20",
    icon: CheckCircle2,
  },
  Pending: {
    style: "bg-amber-50 text-amber-700 ring-amber-600/20",
    icon: Clock,
  },
  Overdue: {
    style: "bg-red-50 text-red-700 ring-red-600/20",
    icon: AlertTriangle,
  },
};

export default function InvoicesPage() {
  return (
    <div>
      <Header title="Invoices" subtitle="Billing history and outstanding payments." />
      <div className="p-6 space-y-6">
        {/* Stats */}
        <div className="grid grid-cols-1 gap-4 sm:grid-cols-3">
          <StatCard
            title="Total Billed"
            value="$17,650"
            change="All time"
            changeType="neutral"
            icon={DollarSign}
            iconColor="bg-brand-50 text-brand-600"
          />
          <StatCard
            title="Outstanding"
            value="$3,050"
            change="2 pending invoices"
            changeType="neutral"
            icon={Clock}
            iconColor="bg-amber-50 text-amber-600"
          />
          <StatCard
            title="Overdue"
            value="$3,200"
            change="1 overdue invoice"
            changeType="negative"
            icon={AlertTriangle}
            iconColor="bg-red-50 text-red-500"
          />
        </div>

        {/* Invoice table */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="flex items-center justify-between border-b border-gray-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-gray-900">
              Invoice History
            </h2>
            <button className="inline-flex items-center gap-1.5 rounded-lg border border-gray-200 px-3 py-1.5 text-xs font-medium text-gray-600 transition-colors hover:bg-gray-50">
              <Download size={13} /> Export CSV
            </button>
          </div>
          <div className="overflow-x-auto">
            <table className="w-full text-sm">
              <thead>
                <tr className="border-b border-gray-100 bg-gray-50/50">
                  <th className="py-3 pl-5 pr-3 text-left text-xs font-medium text-gray-500">
                    Invoice
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500">
                    Project
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500">
                    Date
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500">
                    Due
                  </th>
                  <th className="px-3 py-3 text-right text-xs font-medium text-gray-500">
                    Amount
                  </th>
                  <th className="px-3 py-3 text-left text-xs font-medium text-gray-500">
                    Status
                  </th>
                  <th className="py-3 pl-3 pr-5 text-right text-xs font-medium text-gray-500">
                    Actions
                  </th>
                </tr>
              </thead>
              <tbody className="divide-y divide-gray-100">
                {invoices.map((inv) => {
                  const cfg = statusConfig[inv.status];
                  const StatusIcon = cfg.icon;
                  return (
                    <tr
                      key={inv.id}
                      className="hover:bg-gray-50/50 transition-colors"
                    >
                      <td className="py-3.5 pl-5 pr-3 font-mono text-xs font-medium text-gray-900">
                        {inv.id}
                      </td>
                      <td className="px-3 py-3.5 text-gray-700">
                        {inv.project}
                      </td>
                      <td className="px-3 py-3.5 text-gray-500">{inv.date}</td>
                      <td className="px-3 py-3.5 text-gray-500">{inv.due}</td>
                      <td className="px-3 py-3.5 text-right font-semibold text-gray-900">
                        {inv.amount}
                      </td>
                      <td className="px-3 py-3.5">
                        <span
                          className={`inline-flex items-center gap-1 rounded-full px-2.5 py-0.5 text-xs font-medium ring-1 ring-inset ${cfg.style}`}
                        >
                          <StatusIcon size={11} />
                          {inv.status}
                        </span>
                      </td>
                      <td className="py-3.5 pl-3 pr-5 text-right">
                        <div className="flex items-center justify-end gap-2">
                          <button className="rounded p-1 text-gray-400 transition-colors hover:text-gray-600">
                            <Download size={14} />
                          </button>
                          <button className="rounded p-1 text-gray-400 transition-colors hover:text-gray-600">
                            <ExternalLink size={14} />
                          </button>
                          {inv.status !== "Paid" && (
                            <button className="rounded-lg bg-brand-600 px-3 py-1 text-xs font-medium text-white transition-colors hover:bg-brand-700">
                              Pay Now
                            </button>
                          )}
                        </div>
                      </td>
                    </tr>
                  );
                })}
              </tbody>
            </table>
          </div>
        </div>
      </div>
    </div>
  );
}
