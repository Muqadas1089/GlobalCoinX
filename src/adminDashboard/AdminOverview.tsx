
import { useEffect, useState } from "react";
import {
  Users,
  Network,
  Wallet,
  ShieldCheck,
  RefreshCw,
  TrendingUp,
  ArrowUpRight,
} from "lucide-react";
import {
  ResponsiveContainer,
  LineChart,
  Line,
  XAxis,
  YAxis,
  CartesianGrid,
  Tooltip,
  Legend,
} from "recharts";
import adminApi from "./adminApi";

const demoData = {
  totalUsers: 2486,
  totalReferrals: 1842,
  totalRevenue: 125840,
  pendingKyc: 18,
  recentUsers: [
    { name: "Ahmed Khan", email: "ahmed@example.com", country: "Pakistan", status: "Active" },
    { name: "Sarah Johnson", email: "sarah@example.com", country: "United Kingdom", status: "Active" },
    { name: "Ali Hassan", email: "ali@example.com", country: "UAE", status: "Pending" },
    { name: "David Smith", email: "david@example.com", country: "United States", status: "Active" },
  ],
  recentReferrals: [
    { referrer: "Ahmed Khan", referred: "Usman Ali", date: "02 Dec 2026", status: "Completed" },
    { referrer: "Sarah Johnson", referred: "Emma Wilson", date: "01 Dec 2026", status: "Completed" },
    { referrer: "Ali Hassan", referred: "Hassan Raza", date: "30 Nov 2026", status: "Pending" },
  ],
};

const analyticsData = [
  { month: "Jul", users: 420, referrals: 280 },
  { month: "Aug", users: 680, referrals: 430 },
  { month: "Sep", users: 950, referrals: 620 },
  { month: "Oct", users: 1280, referrals: 890 },
  { month: "Nov", users: 1840, referrals: 1320 },
  { month: "Dec", users: 2486, referrals: 1842 },
];

function AdminOverview() {
  const [data, setData] = useState(demoData);
  const [loading, setLoading] = useState(true);
  const [isDemo, setIsDemo] = useState(true);

  const loadOverview = async () => {
    try {
      setLoading(true);

      const response = await adminApi.get("/admin/overview");
      const result = response.data?.data ?? response.data;

      setData({
        ...demoData,
        ...result,
        recentUsers: result?.recentUsers ?? demoData.recentUsers,
        recentReferrals: result?.recentReferrals ?? demoData.recentReferrals,
      });

      setIsDemo(false);
    } catch {
      setData(demoData);
      setIsDemo(true);
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadOverview();
  }, []);

  const metrics = [
    {
      label: "Total Users",
      value: data.totalUsers,
      icon: Users,
      change: "+12.8%",
      description: "vs last month",
    },
    {
      label: "Total Referrals",
      value: data.totalReferrals,
      icon: Network,
      change: "+8.4%",
      description: "vs last month",
    },
    {
      label: "Total Revenue",
      value: `$${Number(data.totalRevenue).toLocaleString()}`,
      icon: Wallet,
      change: "+18.2%",
      description: "vs last month",
    },
    {
      label: "Pending KYC",
      value: data.pendingKyc,
      icon: ShieldCheck,
      change: "Requires attention",
      description: "verification queue",
    },
  ];

  const statusStyle = (status: string) => {
    if (["Active", "Completed", "Approved"].includes(status)) {
      return "bg-[#3DCF8E]/10 text-[#3DCF8E]";
    }
    if (["Pending", "Under Review"].includes(status)) {
      return "bg-[#F4A62A]/10 text-[#F4A62A]";
    }
    return "bg-[#E05A5A]/10 text-[#E05A5A]";
  };

  return (
    <div className="space-y-5 sm:space-y-6 lg:space-y-7">
      <div className="flex flex-wrap items-center justify-between gap-4">
        <div>
          <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
            Control Center
          </p>
          <h1 className="text-2xl font-bold sm:text-3xl">
            Dashboard Overview
          </h1>
          <p className="mt-2 text-sm text-[#9A9488]">
            Welcome back! Here's what's happening with GlobalCoinX.
          </p>
        </div>

        <button
          onClick={loadOverview}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/30 px-4 py-3 text-sm text-[#F1CB7E] transition hover:bg-[#D4AF37]/10 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      {isDemo && (
        <div className="rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] px-4 py-3 text-sm text-[#F1CB7E]">
          Demo Preview — Showing sample data for client presentation.
        </div>
      )}

      <div className="grid gap-5 sm:grid-cols-2 xl:grid-cols-4">
        {metrics.map((metric) => {
          const Icon = metric.icon;

          return (
            <div
              key={metric.label}
              className="rounded-2xl border border-[#D4AF37]/15 bg-[#121212] p-6 transition hover:-translate-y-1 hover:border-[#D4AF37]/40"
            >
              <div className="mb-5 flex items-center justify-between">
                <p className="text-sm text-[#9A9488]">{metric.label}</p>
                <div className="rounded-xl bg-[#D4AF37]/10 p-3 text-[#D4AF37]">
                  <Icon size={21} />
                </div>
              </div>

              <p className="text-3xl font-bold text-[#F5F0E6]">
                {loading ? "..." : metric.value}
              </p>

              <div className="mt-4 flex items-center gap-2 text-xs">
                <span className="flex items-center gap-1 text-[#3DCF8E]">
                  <TrendingUp size={13} />
                  {metric.change}
                </span>
                <span className="text-[#777168]">{metric.description}</span>
              </div>
            </div>
          );
        })}
      </div>

      {/* Platform Analytics Chart */}
      <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/15 bg-[#121212] p-5 sm:p-6">
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.18em] text-[#D4AF37]">
              Growth Analytics
            </p>
            <h2 className="mt-2 text-xl font-bold text-[#F5F0E6]">
              Platform Performance
            </h2>
            <p className="mt-1 text-sm text-[#9A9488]">
              Monthly registrations and referral growth
            </p>
          </div>

          <div className="rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] px-3 py-2 text-xs text-[#F1CB7E]">
            Last 6 Months
          </div>
        </div>

        <div className="h-[320px] w-full">
          <ResponsiveContainer width="100%" height="100%">
            <LineChart
              data={analyticsData}
              margin={{ top: 10, right: 15, left: -15, bottom: 5 }}
            >
              <CartesianGrid
                stroke="#FFFFFF"
                strokeOpacity={0.07}
                vertical={false}
              />

              <XAxis
                dataKey="month"
                stroke="#777168"
                tick={{ fill: "#9A9488", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                dy={10}
              />

              <YAxis
                stroke="#777168"
                tick={{ fill: "#9A9488", fontSize: 12 }}
                axisLine={false}
                tickLine={false}
                tickFormatter={(value) => value.toLocaleString()}
              />

              <Tooltip
                contentStyle={{
                  backgroundColor: "#1A1A1A",
                  border: "1px solid rgba(212,175,55,0.3)",
                  borderRadius: "12px",
                  color: "#F5F0E6",
                }}
                labelStyle={{ color: "#F1CB7E", marginBottom: "6px" }}
                itemStyle={{ fontSize: "12px" }}
              />

              <Legend
                verticalAlign="top"
                align="right"
                iconType="circle"
                wrapperStyle={{
                  fontSize: "12px",
                  paddingBottom: "20px",
                  color: "#9A9488",
                }}
              />

              <Line
                type="monotone"
                dataKey="users"
                name="Total Users"
                stroke="#D4AF37"
                strokeWidth={3}
                dot={{ fill: "#D4AF37", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 7, fill: "#F1CB7E" }}
              />

              <Line
                type="monotone"
                dataKey="referrals"
                name="Total Referrals"
                stroke="#3DCF8E"
                strokeWidth={2.5}
                dot={{ fill: "#3DCF8E", strokeWidth: 2, r: 4 }}
                activeDot={{ r: 7 }}
              />
            </LineChart>
          </ResponsiveContainer>
        </div>

        <p className="mt-3 text-xs text-[#777168]">
          Demo chart — Illustrative monthly figures, not live platform analytics.
        </p>
      </div>

      <div className="grid gap-6 xl:grid-cols-2">
        <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/15 bg-[#121212]">
          <div className="flex items-center justify-between border-b border-white/5 p-5">
            <div>
              <h2 className="font-semibold">Recent Users</h2>
              <p className="mt-1 text-xs text-[#777168]">
                Latest registered members
              </p>
            </div>
            <Users size={20} className="text-[#D4AF37]" />
          </div>

          <div className="divide-y divide-white/5">
            {data.recentUsers.map((user, index) => (
              <div
                key={user.email ?? index}
                className="flex items-center justify-between gap-3 p-5"
              >
                <div className="flex min-w-0 items-center gap-3">
                  <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/10 font-semibold text-[#F1CB7E]">
                    {user.name?.charAt(0) ?? "U"}
                  </div>
                  <div className="min-w-0">
                    <p className="truncate text-sm font-medium">{user.name}</p>
                    <p className="truncate text-xs text-[#777168]">
                      {user.email}
                    </p>
                    <p className="mt-1 text-xs text-[#9A9488]">
                      {user.country}
                    </p>
                  </div>
                </div>
                <span className={`rounded-full px-3 py-1 text-xs ${statusStyle(user.status)}`}>
                  {user.status}
                </span>
              </div>
            ))}
          </div>
        </div>

        <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/15 bg-[#121212]">
          <div className="flex items-center justify-between border-b border-white/5 p-5">
            <div>
              <h2 className="font-semibold">Recent Referrals</h2>
              <p className="mt-1 text-xs text-[#777168]">
                Latest referral activity
              </p>
            </div>
            <Network size={20} className="text-[#D4AF37]" />
          </div>

          <div className="divide-y divide-white/5">
            {data.recentReferrals.map((referral, index) => (
              <div key={index} className="space-y-3 p-5">
                <div className="flex items-center justify-between gap-3">
                  <p className="text-sm font-medium">{referral.referrer}</p>
                  <span className={`rounded-full px-3 py-1 text-xs ${statusStyle(referral.status)}`}>
                    {referral.status}
                  </span>
                </div>
                <div className="flex items-center justify-between gap-3 text-xs text-[#9A9488]">
                  <span>Referred: {referral.referred}</span>
                  <span>{referral.date}</span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#D4AF37]/15 bg-gradient-to-r from-[#17140B] to-[#121212] p-6">
        <div className="flex items-center justify-between gap-4">
          <div>
            <p className="text-sm text-[#9A9488]">Platform Performance</p>
            <h2 className="mt-2 text-xl font-bold">
              Growing Together
            </h2>
            <p className="mt-2 text-sm text-[#9A9488]">
              Monitor registrations, referrals and verification activity from
              your admin panel.
            </p>
          </div>
          <ArrowUpRight className="shrink-0 text-[#D4AF37]" size={36} />
        </div>
      </div>
    </div>
  );
}

export default AdminOverview;
