
import {
  Users,
  Network,
  Wallet,
  TrendingUp,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  ChevronRight,
  UserPlus,
  CreditCard,
  CircleDollarSign,
  Activity,
  UserRound,
} from "lucide-react";
import { Link } from "react-router-dom";

const stats = [
  {
    title: "Total Team Members",
    value: "24",
    change: "Sample members",
    icon: Users,
    path: "/app/team",
  },
  {
    title: "Total Referrals",
    value: "12",
    change: "Sample referrals",
    icon: Network,
    path: "/app/referrals",
  },
  {
    title: "Wallet Overview",
    value: "$0.00",
    change: "Demo balance",
    icon: Wallet,
    path: "/app/wallet",
  },
  {
    title: "Account Status",
    value: "Active",
    change: "Sample status",
    icon: ShieldCheck,
    path: "/app/profile",
  },
];

const walletStats = [
  {
    title: "Available Balance",
    value: "$0.00",
    description: "Demo available balance",
    icon: Wallet,
  },
  {
    title: "Pending Balance",
    value: "$0.00",
    description: "Demo pending balance",
    icon: Clock,
  },
  {
    title: "Total Balance",
    value: "$0.00",
    description: "Demo total balance",
    icon: CircleDollarSign,
  },
];

const earnings = [
  { month: "Jan", value: 35 },
  { month: "Feb", value: 48 },
  { month: "Mar", value: 42 },
  { month: "Apr", value: 65 },
  { month: "May", value: 52 },
  { month: "Jun", value: 75 },
  { month: "Jul", value: 62 },
  { month: "Aug", value: 88 },
  { month: "Sep", value: 68 },
  { month: "Oct", value: 80 },
  { month: "Nov", value: 72 },
  { month: "Dec", value: 95 },
];

const activities = [
  {
    title: "New team member joined",
    detail: "Sample member activity",
    date: "Today",
    icon: UserPlus,
    color: "text-[#3DCF8E] bg-[#3DCF8E]/10",
  },
  {
    title: "Referral activity",
    detail: "Sample referral activity",
    date: "Yesterday",
    icon: Network,
    color: "text-[#F1CB7E] bg-[#D4AF37]/10",
  },
  {
    title: "Profile information updated",
    detail: "Sample account activity",
    date: "2 days ago",
    icon: UserRound,
    color: "text-[#8DB8FF] bg-[#8DB8FF]/10",
  },
];

const quickLinks = [
  {
    title: "My Team",
    description: "View your team members",
    icon: Users,
    path: "/app/team",
  },
  {
    title: "Referrals",
    description: "Manage referral information",
    icon: Network,
    path: "/app/referrals",
  },
  {
    title: "My Wallet",
    description: "Review wallet information",
    icon: Wallet,
    path: "/app/wallet",
  },
  {
    title: "My Profile",
    description: "Manage account details",
    icon: UserRound,
    path: "/app/profile",
  },
];

function Dashboard() {
  return (
    <div className="space-y-5 sm:space-y-6 lg:space-y-7">

      <div className="flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
        <div>
          <p className="mb-2 text-sm text-[#9A9488]">
            Member Overview
          </p>

          <h1 className="text-2xl font-bold text-[#F5F0E6] sm:text-3xl">
            Welcome Back, Member!
          </h1>

          <p className="mt-2 text-sm text-[#9A9488]">
            Here's an overview of your GlobalCoinX account.
          </p>
        </div>

        <div className="flex w-fit items-center gap-2 rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-4 py-2 text-xs text-[#F1CB7E]">
          <span className="h-2 w-2 animate-pulse rounded-full bg-[#3DCF8E]" />
          Demo Dashboard
        </div>
      </div>

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <Link
              to={item.path}
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-[#121212] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#17150F] hover:shadow-[0_10px_35px_rgba(212,175,55,0.08)]"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#F1CB7E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37]/20">
                  <Icon size={21} />
                </div>

                <ArrowUpRight
                  size={19}
                  className="text-[#9A9488] transition-all duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#D4AF37]"
                />
              </div>

              <p className="mt-5 text-sm text-[#9A9488] transition-colors group-hover:text-[#F1CB7E]">
                {item.title}
              </p>

              <h2 className="mt-2 text-2xl font-bold text-[#F5F0E6] transition-colors group-hover:text-[#F1CB7E]">
                {item.value}
              </h2>

              <p className="mt-2 text-xs text-[#9A9488]">
                {item.change}
              </p>
            </Link>
          );
        })}
      </div>

      <div>
        <div className="mb-5">
          <p className="text-sm text-[#9A9488]">
            Financial Overview
          </p>

          <h2 className="mt-1 text-xl font-semibold text-[#F5F0E6]">
            Wallet Summary
          </h2>
        </div>

        <div className="grid gap-4 md:grid-cols-3">
          {walletStats.map((item) => {
            const Icon = item.icon;

            return (
              <div
                key={item.title}
                className="group rounded-2xl border border-white/10 bg-[#121212] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:shadow-[0_10px_30px_rgba(212,175,55,0.07)]"
              >
                <div className="flex items-center justify-between">
                  <div className="flex h-11 w-11 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#F1CB7E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37]/20">
                    <Icon size={21} />
                  </div>

                  <ArrowUpRight
                    size={18}
                    className="text-[#9A9488] transition group-hover:text-[#D4AF37]"
                  />
                </div>

                <p className="mt-5 text-sm text-[#9A9488]">
                  {item.title}
                </p>

                <h3 className="mt-2 text-2xl font-bold text-[#F5F0E6] transition-colors group-hover:text-[#F1CB7E]">
                  {item.value}
                </h3>

                <p className="mt-2 text-xs text-[#9A9488]">
                  {item.description}
                </p>
              </div>
            );
          })}
        </div>

        <p className="mt-3 text-xs leading-5 text-[#9A9488]">
          Demo balances only. Deposits, withdrawals and payouts are disabled pending compliance approval.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-3">

        <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 transition-all duration-300 hover:border-[#D4AF37]/30 hover:shadow-[0_10px_35px_rgba(212,175,55,0.04)] xl:col-span-2">

          <div className="flex flex-col justify-between gap-3 sm:flex-row sm:items-center">
            <div>
              <div className="flex items-center gap-2">
                <TrendingUp size={19} className="text-[#D4AF37]" />

                <h2 className="text-lg font-semibold text-[#F5F0E6]">
                  Earnings Overview
                </h2>
              </div>

              <p className="mt-2 text-xs text-[#9A9488]">
                Illustrative monthly activity
              </p>
            </div>

            <span className="w-fit rounded-lg border border-[#D4AF37]/20 bg-[#D4AF37]/5 px-3 py-1.5 text-xs text-[#F1CB7E]">
              Sample Data
            </span>
          </div>

          <div className="mt-8 flex h-52 items-end gap-2 border-b border-white/10 px-1 sm:gap-3 sm:px-2">
            {earnings.map((item) => (
              <div
                key={item.month}
                className="group flex h-full min-w-0 flex-1 flex-col justify-end"
              >
                <div className="relative flex h-full items-end">
                  <div
                    style={{ height: `${item.value}%` }}
                    className="relative w-full cursor-pointer overflow-hidden rounded-t-md bg-gradient-to-t from-[#8C6417] to-[#F1CB7E] opacity-70 transition-all duration-300 group-hover:opacity-100 group-hover:shadow-[0_0_15px_rgba(212,175,55,0.25)]"
                  >
                    <div className="absolute inset-x-0 top-0 h-1 bg-white/40 opacity-0 transition-opacity group-hover:opacity-100" />
                  </div>
                </div>

                <span className="mt-3 text-center text-[9px] text-[#9A9488] transition-colors group-hover:text-[#F1CB7E] sm:text-[11px]">
                  {item.month}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2">
            <span className="h-2 w-2 rounded-full bg-[#D4AF37]" />
            <span className="text-xs text-[#9A9488]">
              Illustrative earnings trend — not actual earnings or financial returns.
            </span>
          </div>
        </div>

        <div className="rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#1A1A1A] to-[#101010] p-6 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:shadow-[0_12px_35px_rgba(212,175,55,0.08)]">

          <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E] transition-all duration-300 hover:scale-110">
            <ShieldCheck size={22} />
          </div>

          <h2 className="mt-5 text-lg font-semibold text-[#F5F0E6]">
            Account Information
          </h2>

          <p className="mt-2 text-sm leading-6 text-[#9A9488]">
            Manage your profile, review your account information and explore your member portal.
          </p>

          <Link
            to="/app/profile"
            className="mt-6 flex items-center justify-between rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 px-4 py-3 text-sm font-semibold text-[#F1CB7E] transition-all duration-300 hover:border-[#D4AF37]/60 hover:bg-[#D4AF37]/20 hover:shadow-[0_0_20px_rgba(212,175,55,0.08)]"
          >
            View Profile

            <ChevronRight
              size={18}
              className="transition-transform duration-300 group-hover:translate-x-1"
            />
          </Link>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-6 transition-all duration-300 hover:border-[#D4AF37]/20">

        <div className="mb-6 flex items-center justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#F5F0E6]">
              Recent Activity
            </h2>

            <p className="mt-1 text-xs text-[#9A9488]">
              Latest illustrative account activities
            </p>
          </div>

          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#D4AF37]">
            <Activity size={20} />
          </div>
        </div>

        <div className="space-y-2">
          {activities.map((activity) => {
            const Icon = activity.icon;

            return (
              <div
                key={activity.title}
                className="group flex items-center justify-between gap-4 rounded-xl border border-transparent px-3 py-4 transition-all duration-300 hover:border-[#D4AF37]/20 hover:bg-[#D4AF37]/[0.04]"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className={`flex h-10 w-10 shrink-0 items-center justify-center rounded-xl transition-all duration-300 group-hover:scale-110 ${activity.color}`}>
                    <Icon size={19} />
                  </div>

                  <div className="min-w-0">
                    <h3 className="truncate text-sm font-medium text-[#F5F0E6] transition-colors group-hover:text-[#F1CB7E]">
                      {activity.title}
                    </h3>

                    <p className="mt-1 text-xs text-[#9A9488]">
                      {activity.detail}
                    </p>
                  </div>
                </div>

                <span className="whitespace-nowrap text-xs text-[#9A9488]">
                  {activity.date}
                </span>
              </div>
            );
          })}
        </div>
      </div>

      <div>
        <div className="mb-5">
          <p className="text-sm text-[#9A9488]">
            Navigation
          </p>

          <h2 className="mt-1 text-xl font-semibold text-[#F5F0E6]">
            Quick Access
          </h2>
        </div>

        <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
          {quickLinks.map((item) => {
            const Icon = item.icon;

            return (
              <Link
                key={item.title}
                to={item.path}
                className="group flex items-center gap-3 rounded-2xl border border-white/10 bg-[#121212] p-4 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/40 hover:bg-[#17150F]"
              >
                <div className="flex h-11 w-11 shrink-0 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#F1CB7E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37]/20">
                  <Icon size={20} />
                </div>

                <div className="min-w-0 flex-1">
                  <h3 className="text-sm font-semibold text-[#F5F0E6] transition-colors group-hover:text-[#F1CB7E]">
                    {item.title}
                  </h3>

                  <p className="mt-1 text-xs text-[#9A9488]">
                    {item.description}
                  </p>
                </div>

                <ChevronRight
                  size={17}
                  className="shrink-0 text-[#9A9488] transition-all duration-300 group-hover:translate-x-1 group-hover:text-[#D4AF37]"
                />
              </Link>
            );
          })}
        </div>
      </div>

      <div className="rounded-xl border border-[#F4A62A]/20 bg-[#F4A62A]/[0.04] p-4">
        <div className="flex items-start gap-3">
          <CreditCard size={18} className="mt-0.5 shrink-0 text-[#F4A62A]" />

          <div>
            <h3 className="text-sm font-semibold text-[#F4A62A]">
              Demo Dashboard Notice
            </h3>

            <p className="mt-1 text-xs leading-5 text-[#9A9488]">
              All displayed metrics, balances, earnings and activities are illustrative frontend data. Live backend integration is pending. Deposits, withdrawals, package purchases and payouts remain disabled until legal and compliance approval.
            </p>
          </div>
        </div>
      </div>

    </div>
  );
}

export default Dashboard;
