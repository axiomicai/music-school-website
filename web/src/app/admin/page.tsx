import {
  Users,
  UserPlus,
  DollarSign,
  Calendar,
  PlusCircle,
  Upload,
  AlertTriangle,
  TrendingUp,
  Clock,
} from "lucide-react";

const STATS = [
  {
    label: "Total Students",
    value: "8",
    trend: "+2 this quarter",
    icon: Users,
    color: "text-saffron",
    bg: "bg-saffron/10",
  },
  {
    label: "New Enrollments This Month",
    value: "2",
    trend: "+100% vs last month",
    icon: UserPlus,
    color: "text-teal",
    bg: "bg-teal/10",
  },
  {
    label: "Revenue This Month",
    value: "$1,200",
    trend: "+15% vs last month",
    icon: DollarSign,
    color: "text-green-600",
    bg: "bg-green-50",
  },
  {
    label: "Upcoming Classes This Week",
    value: "3",
    trend: "On track",
    icon: Calendar,
    color: "text-gold-dark",
    bg: "bg-gold/10",
  },
];

const RECENT_ACTIVITY = [
  {
    text: "Priya S. enrolled in Sarod Beginner",
    time: "2 hours ago",
    type: "enrollment" as const,
  },
  {
    text: "Payment received from Arjun M. — $200",
    time: "5 hours ago",
    type: "payment" as const,
  },
  {
    text: "New testimonial submitted by David L.",
    time: "1 day ago",
    type: "testimonial" as const,
  },
  {
    text: "Kiran P. completed trial lesson",
    time: "2 days ago",
    type: "enrollment" as const,
  },
  {
    text: "Payment received from Mei C. — $540 (quarterly)",
    time: "3 days ago",
    type: "payment" as const,
  },
];

export default function AdminDashboardPage() {
  return (
    <div className="space-y-8">
      {/* Page header */}
      <div>
        <h1 className="text-2xl font-bold text-maroon-dark">Dashboard</h1>
        <p className="mt-1 text-sm text-maroon-dark/60">
          Overview of Kalpanik Music School
        </p>
      </div>

      {/* Alert banner */}
      <div className="flex items-start gap-3 rounded-lg border border-gold/40 bg-gold/10 p-4">
        <AlertTriangle className="h-5 w-5 text-gold-dark flex-shrink-0 mt-0.5" />
        <div>
          <p className="text-sm font-medium text-gold-dark">
            2 upcoming classes have fewer than 2 students enrolled
          </p>
          <p className="mt-1 text-xs text-gold-dark/70">
            Sitar Intermediate (Tuesday) and Sarod Beginner (Thursday) need
            attention.
          </p>
        </div>
      </div>

      {/* Stat cards */}
      <div className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
        {STATS.map((stat) => {
          const Icon = stat.icon;
          return (
            <div
              key={stat.label}
              className="rounded-xl border border-maroon-dark/10 bg-white p-5 shadow-sm"
            >
              <div className="flex items-center justify-between">
                <span className="text-xs font-medium uppercase tracking-wider text-maroon-dark/50">
                  {stat.label}
                </span>
                <div className={`rounded-lg p-2 ${stat.bg}`}>
                  <Icon className={`h-4 w-4 ${stat.color}`} />
                </div>
              </div>
              <p className="mt-3 text-3xl font-bold text-maroon-dark">
                {stat.value}
              </p>
              <div className="mt-2 flex items-center gap-1 text-xs text-green-600">
                <TrendingUp className="h-3 w-3" />
                {stat.trend}
              </div>
            </div>
          );
        })}
      </div>

      {/* Quick actions */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-maroon-dark/50">
          Quick Actions
        </h2>
        <div className="flex flex-wrap gap-3">
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg bg-saffron px-4 py-2.5 text-sm font-medium text-white shadow-sm hover:bg-saffron-dark transition-colors"
          >
            <UserPlus className="h-4 w-4" />
            Add Student
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-maroon-dark/20 bg-white px-4 py-2.5 text-sm font-medium text-maroon-dark shadow-sm hover:bg-ivory transition-colors"
          >
            <PlusCircle className="h-4 w-4" />
            New Class Slot
          </button>
          <button
            type="button"
            className="inline-flex items-center gap-2 rounded-lg border border-maroon-dark/20 bg-white px-4 py-2.5 text-sm font-medium text-maroon-dark shadow-sm hover:bg-ivory transition-colors"
          >
            <Upload className="h-4 w-4" />
            Upload Photo
          </button>
        </div>
      </div>

      {/* Recent activity */}
      <div>
        <h2 className="mb-3 text-sm font-semibold uppercase tracking-wider text-maroon-dark/50">
          Recent Activity
        </h2>
        <div className="rounded-xl border border-maroon-dark/10 bg-white shadow-sm divide-y divide-maroon-dark/5">
          {RECENT_ACTIVITY.map((item, i) => (
            <div key={i} className="flex items-center justify-between px-5 py-3.5">
              <div className="flex items-center gap-3">
                <div
                  className={`h-2 w-2 rounded-full flex-shrink-0 ${
                    item.type === "enrollment"
                      ? "bg-teal"
                      : item.type === "payment"
                        ? "bg-green-500"
                        : "bg-gold"
                  }`}
                />
                <span className="text-sm text-maroon-dark">{item.text}</span>
              </div>
              <span className="flex items-center gap-1 text-xs text-maroon-dark/40 whitespace-nowrap ml-4">
                <Clock className="h-3 w-3" />
                {item.time}
              </span>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
