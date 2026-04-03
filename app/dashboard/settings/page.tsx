import Header from "@/components/Header";
import { Building2, Bell, Lock, CreditCard, Users2 } from "lucide-react";

const sections = [
  { id: "company", label: "Company", icon: Building2 },
  { id: "notifications", label: "Notifications", icon: Bell },
  { id: "security", label: "Security", icon: Lock },
  { id: "billing", label: "Billing", icon: CreditCard },
  { id: "team", label: "Team", icon: Users2 },
];

const teamMembers = [
  { name: "Alex Chen", email: "alex@acme.com", role: "Admin", initials: "AC" },
  {
    name: "Brianna Lee",
    email: "brianna@acme.com",
    role: "Member",
    initials: "BL",
  },
  {
    name: "Carlos Ruiz",
    email: "carlos@acme.com",
    role: "Member",
    initials: "CR",
  },
];

export default function SettingsPage() {
  return (
    <div>
      <Header title="Settings" subtitle="Manage your account and preferences." />
      <div className="p-6">
        <div className="grid gap-6 lg:grid-cols-4">
          {/* Side nav */}
          <nav className="lg:col-span-1">
            <ul className="space-y-0.5">
              {sections.map(({ id, label, icon: Icon }) => (
                <li key={id}>
                  <a
                    href={`#${id}`}
                    className={`flex items-center gap-2.5 rounded-lg px-3 py-2.5 text-sm font-medium transition-colors ${
                      id === "company"
                        ? "bg-brand-50 text-brand-700"
                        : "text-gray-600 hover:bg-gray-100 hover:text-gray-900"
                    }`}
                  >
                    <Icon size={16} />
                    {label}
                  </a>
                </li>
              ))}
            </ul>
          </nav>

          {/* Content */}
          <div className="lg:col-span-3 space-y-6">
            {/* Company */}
            <section id="company" className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-base font-semibold text-gray-900">
                Company Information
              </h2>
              <div className="grid gap-4 sm:grid-cols-2">
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Company Name
                  </label>
                  <input
                    type="text"
                    defaultValue="Acme Corp"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Website
                  </label>
                  <input
                    type="url"
                    defaultValue="https://acme.com"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Primary Email
                  </label>
                  <input
                    type="email"
                    defaultValue="admin@acme.com"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div>
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Phone
                  </label>
                  <input
                    type="tel"
                    defaultValue="+1 (555) 000-1234"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                </div>
                <div className="sm:col-span-2">
                  <label className="mb-1.5 block text-sm font-medium text-gray-700">
                    Address
                  </label>
                  <input
                    type="text"
                    defaultValue="123 Main St, San Francisco, CA 94105"
                    className="w-full rounded-lg border border-gray-200 px-3 py-2 text-sm text-gray-900 focus:border-brand-400 focus:outline-none focus:ring-2 focus:ring-brand-100"
                  />
                </div>
              </div>
              <div className="mt-4 flex justify-end">
                <button className="rounded-lg bg-brand-600 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-700">
                  Save Changes
                </button>
              </div>
            </section>

            {/* Notifications */}
            <section id="notifications" className="rounded-xl border border-gray-200 bg-white p-6 shadow-sm">
              <h2 className="mb-4 text-base font-semibold text-gray-900">
                Notification Preferences
              </h2>
              <div className="space-y-4">
                {[
                  {
                    label: "Project Updates",
                    desc: "Status changes, milestones, and comments",
                    checked: true,
                  },
                  {
                    label: "Invoice Reminders",
                    desc: "Upcoming and overdue payment notifications",
                    checked: true,
                  },
                  {
                    label: "Analytics Reports",
                    desc: "Weekly performance digest",
                    checked: false,
                  },
                  {
                    label: "Team Activity",
                    desc: "Member joins, role changes",
                    checked: false,
                  },
                ].map(({ label, desc, checked }) => (
                  <label
                    key={label}
                    className="flex cursor-pointer items-start justify-between gap-4"
                  >
                    <div>
                      <p className="text-sm font-medium text-gray-900">
                        {label}
                      </p>
                      <p className="text-xs text-gray-500">{desc}</p>
                    </div>
                    <div className="relative mt-0.5 shrink-0">
                      <input
                        type="checkbox"
                        defaultChecked={checked}
                        className="peer sr-only"
                      />
                      <div className="h-5 w-9 rounded-full bg-gray-200 transition-colors peer-checked:bg-brand-500" />
                      <div className="absolute left-0.5 top-0.5 h-4 w-4 rounded-full bg-white shadow transition-transform peer-checked:translate-x-4" />
                    </div>
                  </label>
                ))}
              </div>
            </section>

            {/* Team */}
            <section id="team" className="rounded-xl border border-gray-200 bg-white shadow-sm">
              <div className="flex items-center justify-between border-b border-gray-100 px-6 py-4">
                <h2 className="text-base font-semibold text-gray-900">
                  Team Members
                </h2>
                <button className="rounded-lg bg-brand-600 px-3 py-1.5 text-xs font-medium text-white transition-colors hover:bg-brand-700">
                  Invite Member
                </button>
              </div>
              <ul className="divide-y divide-gray-100">
                {teamMembers.map(({ name, email, role, initials }) => (
                  <li
                    key={email}
                    className="flex items-center justify-between gap-4 px-6 py-4"
                  >
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full bg-brand-100 text-sm font-semibold text-brand-700">
                        {initials}
                      </div>
                      <div>
                        <p className="text-sm font-medium text-gray-900">
                          {name}
                        </p>
                        <p className="text-xs text-gray-500">{email}</p>
                      </div>
                    </div>
                    <div className="flex items-center gap-3">
                      <span className="rounded-full bg-gray-100 px-2.5 py-0.5 text-xs font-medium text-gray-600">
                        {role}
                      </span>
                      <button className="text-xs text-red-500 hover:text-red-700">
                        Remove
                      </button>
                    </div>
                  </li>
                ))}
              </ul>
            </section>
          </div>
        </div>
      </div>
    </div>
  );
}
