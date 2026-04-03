import Header from "@/components/Header";
import {
  MessageSquare,
  BookOpen,
  Video,
  Mail,
  ChevronDown,
} from "lucide-react";

const faqs = [
  {
    q: "How do I request a revision on a deliverable?",
    a: "Navigate to the project, select the deliverable, and click 'Request Revision'. Add your feedback and submit — your team will be notified immediately.",
  },
  {
    q: "Where can I download my invoices?",
    a: "Go to the Invoices page and click the download icon next to any invoice. You can also export all invoices as a CSV.",
  },
  {
    q: "How do I add a new team member?",
    a: "Head to Settings → Team, then click 'Invite Member'. Enter their email and assign a role. They'll receive an invitation within minutes.",
  },
  {
    q: "Can I change the timeline for a project?",
    a: "Yes — reach out to your dedicated account manager or use the live chat. Timeline changes are reviewed and confirmed within 1 business day.",
  },
  {
    q: "What payment methods do you accept?",
    a: "We accept all major credit cards, ACH bank transfers, and wire transfers. Payment details are managed under Settings → Billing.",
  },
];

const resources = [
  {
    icon: BookOpen,
    title: "Knowledge Base",
    desc: "Step-by-step guides and documentation",
    color: "bg-brand-50 text-brand-600",
  },
  {
    icon: Video,
    title: "Video Tutorials",
    desc: "Walkthroughs for common tasks",
    color: "bg-blue-50 text-blue-600",
  },
  {
    icon: MessageSquare,
    title: "Live Chat",
    desc: "Chat with your account manager",
    color: "bg-emerald-50 text-emerald-600",
  },
  {
    icon: Mail,
    title: "Email Support",
    desc: "Response within 1 business day",
    color: "bg-amber-50 text-amber-600",
  },
];

export default function HelpPage() {
  return (
    <div>
      <Header title="Help & Support" subtitle="Get answers and reach your team." />
      <div className="p-6 space-y-6">
        {/* Resources */}
        <div className="grid grid-cols-2 gap-4 lg:grid-cols-4">
          {resources.map(({ icon: Icon, title, desc, color }) => (
            <button
              key={title}
              className="flex flex-col items-start gap-3 rounded-xl border border-gray-200 bg-white p-5 shadow-sm transition-shadow hover:shadow-md text-left"
            >
              <div className={`rounded-lg p-2.5 ${color}`}>
                <Icon size={20} />
              </div>
              <div>
                <p className="text-sm font-semibold text-gray-900">{title}</p>
                <p className="text-xs text-gray-500">{desc}</p>
              </div>
            </button>
          ))}
        </div>

        {/* FAQ */}
        <div className="rounded-xl border border-gray-200 bg-white shadow-sm">
          <div className="border-b border-gray-100 px-5 py-4">
            <h2 className="text-sm font-semibold text-gray-900">
              Frequently Asked Questions
            </h2>
          </div>
          <ul className="divide-y divide-gray-100">
            {faqs.map(({ q, a }) => (
              <li key={q} className="px-5 py-4">
                <details className="group">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4">
                    <span className="text-sm font-medium text-gray-900">{q}</span>
                    <ChevronDown
                      size={16}
                      className="shrink-0 text-gray-400 transition-transform group-open:rotate-180"
                    />
                  </summary>
                  <p className="mt-3 text-sm text-gray-500 leading-relaxed">{a}</p>
                </details>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact CTA */}
        <div className="rounded-xl bg-brand-950 p-6 text-white">
          <h2 className="text-base font-semibold">Still need help?</h2>
          <p className="mt-1 text-sm text-white/60">
            Your dedicated account manager is here for you.
          </p>
          <div className="mt-4 flex flex-wrap gap-3">
            <button className="rounded-lg bg-brand-500 px-4 py-2 text-sm font-medium text-white transition-colors hover:bg-brand-400">
              Start Live Chat
            </button>
            <button className="rounded-lg border border-white/20 px-4 py-2 text-sm font-medium text-white/80 transition-colors hover:bg-white/10">
              Send Email
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
