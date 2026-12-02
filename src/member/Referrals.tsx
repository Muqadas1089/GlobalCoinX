
import { useState } from "react";
import {
  Copy,
  Check,
  Network,
  Users,
  Clock,
  CheckCircle2,
  Link as LinkIcon,
  TrendingUp,
  Search,
  UserPlus,
  AlertCircle,
} from "lucide-react";

const referralRecords = [
  {
    id: "REF-1001",
    name: "Ahmed Khan",
    email: "ahmed@example.com",
    date: "12 Nov 2026",
    status: "Active",
  },
  {
    id: "REF-1002",
    name: "Sara Ali",
    email: "sara@example.com",
    date: "15 Nov 2026",
    status: "Pending",
  },
  {
    id: "REF-1003",
    name: "Usman Raza",
    email: "usman@example.com",
    date: "18 Nov 2026",
    status: "Active",
  },
  {
    id: "REF-1004",
    name: "Ayesha Noor",
    email: "ayesha@example.com",
    date: "20 Nov 2026",
    status: "Pending",
  },
];

const performanceData = [
  { month: "Jul", referrals: 2 },
  { month: "Aug", referrals: 4 },
  { month: "Sep", referrals: 3 },
  { month: "Oct", referrals: 6 },
  { month: "Nov", referrals: 8 },
  { month: "Dec", referrals: 5 },
];

function Referrals() {
  const [copied, setCopied] = useState(false);
  const [copyError, setCopyError] = useState(false);
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");

  const demoReferralLink = "https://globalcoinx.example/ref/demo-member";

  const copyReferralLink = async () => {
    try {
      if (!navigator.clipboard) {
        throw new Error("Clipboard unavailable");
      }

      await navigator.clipboard.writeText(demoReferralLink);
      setCopied(true);
      setCopyError(false);

      window.setTimeout(() => setCopied(false), 2500);
    } catch {
      setCopied(false);
      setCopyError(true);

      window.setTimeout(() => setCopyError(false), 3000);
    }
  };

  const stats = [
    {
      title: "Total Referrals",
      value: "12",
      description: "All sample referrals",
      icon: Network,
    },
    {
      title: "Active Referrals",
      value: "08",
      description: "Sample active members",
      icon: CheckCircle2,
    },
    {
      title: "Pending Referrals",
      value: "04",
      description: "Awaiting activation",
      icon: Clock,
    },
  ];

  const filteredRecords = referralRecords.filter((record) => {
    const matchesSearch =
      record.name.toLowerCase().includes(search.toLowerCase()) ||
      record.email.toLowerCase().includes(search.toLowerCase()) ||
      record.id.toLowerCase().includes(search.toLowerCase());

    const matchesStatus =
      statusFilter === "All" || record.status === statusFilter;

    return matchesSearch && matchesStatus;
  });

  const maxReferrals = Math.max(
    ...performanceData.map((item) => item.referrals)
  );

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <p className="mb-2 text-sm text-[#9A9488]">
          Community Network
        </p>

        <h1 className="text-2xl font-bold text-[#F5F0E6] sm:text-3xl">
          Referrals
        </h1>

        <p className="mt-2 text-sm text-[#9A9488]">
          Track your referral activity, share your invitation link and
          review your community growth.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {stats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="rounded-2xl border border-white/10 bg-[#121212] p-5 transition duration-300 hover:border-[#D4AF37]/30"
            >
              <div className="flex items-center justify-between">
                <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#F1CB7E]">
                  <Icon size={21} />
                </div>

                <TrendingUp size={18} className="text-[#D4AF37]" />
              </div>

              <p className="mt-4 text-sm text-[#9A9488]">
                {item.title}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-[#F5F0E6]">
                {item.value}
              </h2>

              <p className="mt-1 text-xs text-[#716B60]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-[#D4AF37]/25 bg-gradient-to-br from-[#1A1A1A] to-[#101010] p-6 sm:p-8">
        <div className="flex flex-col gap-4 sm:flex-row sm:items-center">
          <div className="flex h-12 w-12 shrink-0 items-center justify-center rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#F1CB7E]">
            <LinkIcon size={22} />
          </div>

          <div>
            <h2 className="font-semibold text-[#F5F0E6]">
              Your Referral Link
            </h2>

            <p className="mt-1 text-xs text-[#9A9488]">
              Share your invitation link with your community
            </p>
          </div>
        </div>

        <div className="mt-6 flex flex-col gap-3 sm:flex-row">
          <div className="flex min-w-0 flex-1 items-center rounded-xl border border-white/10 bg-[#050505]/70 px-4 py-3">
            <span className="truncate text-sm text-[#9A9488]">
              {demoReferralLink}
            </span>
          </div>

          <button
            type="button"
            onClick={copyReferralLink}
            className="flex items-center justify-center gap-2 rounded-xl bg-gradient-to-r from-[#F1CB7E] to-[#D4AF37] px-5 py-3 text-sm font-bold text-black transition hover:brightness-110"
          >
            {copied ? <Check size={17} /> : <Copy size={17} />}
            {copied ? "Copied" : "Copy Link"}
          </button>
        </div>

        {copied && (
          <p className="mt-3 flex items-center gap-2 text-xs text-[#3DCF8E]">
            <CheckCircle2 size={15} />
            Referral link copied successfully.
          </p>
        )}

        {copyError && (
          <p className="mt-3 flex items-center gap-2 text-xs text-red-400">
            <AlertCircle size={15} />
            Unable to copy. Please copy the link manually.
          </p>
        )}

        <p className="mt-4 text-xs leading-5 text-[#9A9488]">
          Demo preview: This is a sample URL, not an active referral
          link. Your actual referral link will be generated from your
          account when the feature is connected.
        </p>
      </div>

      <div className="grid gap-5 xl:grid-cols-5">
        <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6 xl:col-span-3">
          <div className="flex flex-wrap items-center justify-between gap-3">
            <div>
              <h2 className="text-lg font-semibold text-[#F5F0E6]">
                Referral Performance
              </h2>

              <p className="mt-1 text-xs text-[#9A9488]">
                Sample monthly referral activity
              </p>
            </div>

            <span className="rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/10 px-3 py-1 text-xs text-[#F1CB7E]">
              Demo data
            </span>
          </div>

          <div className="mt-8 flex h-56 items-end justify-between gap-3 border-b border-white/10 px-1">
            {performanceData.map((item) => (
              <div
                key={item.month}
                className="flex h-full flex-1 flex-col items-center justify-end gap-3"
              >
                <span className="text-xs font-medium text-[#F1CB7E]">
                  {item.referrals}
                </span>

                <div className="flex h-40 w-full items-end justify-center">
                  <div
                    className="w-full max-w-10 rounded-t-lg bg-gradient-to-t from-[#8C6417] via-[#D4AF37] to-[#F1CB7E] transition-all duration-500 hover:brightness-125"
                    style={{
                      height: `${(item.referrals / maxReferrals) * 100}%`,
                    }}
                  />
                </div>

                <span className="text-[11px] text-[#9A9488]">
                  {item.month}
                </span>
              </div>
            ))}
          </div>

          <div className="mt-5 flex items-center gap-2">
            <div className="h-2 w-2 rounded-full bg-[#D4AF37]" />
            <p className="text-xs text-[#9A9488]">
              Number of sample referrals per month
            </p>
          </div>
        </div>

        <div className="flex flex-col justify-between rounded-2xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#1A1A1A] to-[#101010] p-6 xl:col-span-2">
          <div>
            <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#F1CB7E]">
              <UserPlus size={23} />
            </div>

            <h2 className="mt-5 text-lg font-semibold text-[#F5F0E6]">
              Grow Your Network
            </h2>

            <p className="mt-3 text-sm leading-6 text-[#9A9488]">
              Invite people to explore GlobalCoinX and keep track of
              your referral community from one place.
            </p>
          </div>

          <div className="mt-8 rounded-xl border border-white/10 bg-black/20 p-4">
            <p className="text-xs text-[#9A9488]">
              Referral activity
            </p>

            <div className="mt-2 flex items-center justify-between">
              <span className="text-sm text-[#F5F0E6]">
                Active referrals
              </span>

              <span className="text-lg font-bold text-[#F1CB7E]">
                08
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#F5F0E6]">
              Referral History
            </h2>

            <p className="mt-1 text-xs text-[#9A9488]">
              Review your invited members and their current status
            </p>
          </div>

          <div className="flex items-center gap-2 text-[#D4AF37]">
            <Users size={21} />
            <span className="text-xs text-[#9A9488]">
              {filteredRecords.length} records
            </span>
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-3 sm:flex-row">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#716B60]"
            />

            <input
              type="text"
              value={search}
              onChange={(event) => setSearch(event.target.value)}
              placeholder="Search name, email or reference ID..."
              className="w-full rounded-xl border border-white/10 bg-[#050505] py-3 pl-10 pr-4 text-sm text-[#F5F0E6] outline-none transition placeholder:text-[#716B60] focus:border-[#D4AF37]/50"
            />
          </div>

          <select
            value={statusFilter}
            onChange={(event) => setStatusFilter(event.target.value)}
            className="rounded-xl border border-white/10 bg-[#050505] px-4 py-3 text-sm text-[#F5F0E6] outline-none focus:border-[#D4AF37]/50"
          >
            <option value="All">All Statuses</option>
            <option value="Active">Active</option>
            <option value="Pending">Pending</option>
          </select>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-[#9A9488]">
                <th className="pb-4 font-medium">Referral</th>
                <th className="pb-4 font-medium">Reference ID</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredRecords.length > 0 ? (
                filteredRecords.map((record) => (
                  <tr
                    key={record.id}
                    className="border-b border-white/5 text-sm last:border-0"
                  >
                    <td className="py-4">
                      <p className="font-medium text-[#F5F0E6]">
                        {record.name}
                      </p>

                      <p className="mt-1 text-xs text-[#9A9488]">
                        {record.email}
                      </p>
                    </td>

                    <td className="py-4 text-[#9A9488]">
                      {record.id}
                    </td>

                    <td className="py-4 text-[#9A9488]">
                      {record.date}
                    </td>

                    <td className="py-4">
                      <span
                        className={`rounded-full px-3 py-1 text-xs ${
                          record.status === "Active"
                            ? "bg-[#3DCF8E]/10 text-[#3DCF8E]"
                            : "bg-[#F4A62A]/10 text-[#F4A62A]"
                        }`}
                      >
                        {record.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={4} className="py-12 text-center">
                    <Users
                      size={28}
                      className="mx-auto mb-3 text-[#716B60]"
                    />

                    <p className="text-sm font-medium text-[#F5F0E6]">
                      No referrals found
                    </p>

                    <p className="mt-1 text-xs text-[#9A9488]">
                      Try changing your search or status filter.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="rounded-xl border border-[#F4A62A]/20 bg-[#F4A62A]/5 p-4">
        <p className="text-xs leading-5 text-[#F4A62A]">
          All referral statistics, charts and member records shown
          here are sample frontend data. No referral commissions,
          earnings or payouts are calculated or processed.
        </p>
      </div>
    </div>
  );
}

export default Referrals;
