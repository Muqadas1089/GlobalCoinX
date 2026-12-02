
import { useMemo, useState } from "react";
import {
  Wallet as WalletIcon,
  ArrowDownLeft,
  ArrowUpRight,
  Clock,
  ShieldCheck,
  LockKeyhole,
  CircleDollarSign,
  Hourglass,
  Search,
  AlertCircle,
  Filter,
} from "lucide-react";

const transactions = [
  { id: "TXN-1001", title: "Sample account entry", date: "18 Nov 2026", type: "Credit", amount: "$0.00", status: "Demo" },
  { id: "TXN-1002", title: "Sample account entry", date: "15 Nov 2026", type: "Debit", amount: "$0.00", status: "Demo" },
  { id: "TXN-1003", title: "Sample account entry", date: "12 Nov 2026", type: "Credit", amount: "$0.00", status: "Demo" },
];

function Wallet() {
  const [search, setSearch] = useState("");
  const [typeFilter, setTypeFilter] = useState("All");
  const [statusFilter, setStatusFilter] = useState("All");

  const availableBalance = 0;
  const pendingBalance = 0;
  const totalBalance = availableBalance + pendingBalance;

  const filteredTransactions = useMemo(() => {
    return transactions.filter((transaction) => {
      const matchesSearch =
        transaction.title.toLowerCase().includes(search.toLowerCase()) ||
        transaction.id.toLowerCase().includes(search.toLowerCase());

      const matchesType =
        typeFilter === "All" || transaction.type === typeFilter;

      const matchesStatus =
        statusFilter === "All" || transaction.status === statusFilter;

      return matchesSearch && matchesType && matchesStatus;
    });
  }, [search, typeFilter, statusFilter]);

  const balanceCards = [
    {
      title: "Available Balance",
      amount: availableBalance,
      description: "Available wallet funds",
      icon: WalletIcon,
      color: "text-[#3DCF8E]",
      bg: "bg-[#3DCF8E]/10",
    },
    {
      title: "Pending Balance",
      amount: pendingBalance,
      description: "Funds awaiting clearance",
      icon: Hourglass,
      color: "text-[#F4A62A]",
      bg: "bg-[#F4A62A]/10",
    },
    {
      title: "Total Balance",
      amount: totalBalance,
      description: "Available + pending balance",
      icon: CircleDollarSign,
      color: "text-[#F1CB7E]",
      bg: "bg-[#D4AF37]/10",
    },
  ];

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <p className="mb-2 text-sm text-[#9A9488]">Account Finances</p>
        <h1 className="text-2xl font-bold text-[#F5F0E6] sm:text-3xl">
          My Wallet
        </h1>
        <p className="mt-2 text-sm text-[#9A9488]">
          Review your wallet balances, transaction history and withdrawal
          eligibility.
        </p>
      </div>

      <div className="relative overflow-hidden rounded-2xl border border-[#D4AF37]/30 bg-gradient-to-br from-[#29200D] via-[#17130B] to-[#101010] p-6 sm:p-8">
        <div className="pointer-events-none absolute -right-16 -top-20 h-64 w-64 rounded-full border border-[#D4AF37]/10" />
        <div className="pointer-events-none absolute -right-8 -top-12 h-48 w-48 rounded-full border border-[#D4AF37]/10" />

        <div className="relative flex flex-wrap items-center justify-between gap-4">
          <div className="flex items-center gap-3">
            <div className="flex h-11 w-11 items-center justify-center rounded-xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E]">
              <WalletIcon size={22} />
            </div>

            <div>
              <p className="text-sm font-semibold text-[#F5F0E6]">
                Wallet Overview
              </p>
              <p className="mt-1 text-xs text-[#9A9488]">
                Member wallet preview
              </p>
            </div>
          </div>

          <span className="rounded-full border border-[#F4A62A]/30 bg-[#F4A62A]/10 px-3 py-1 text-[11px] text-[#F4A62A]">
            Demo Preview
          </span>
        </div>

        <div className="relative mt-10">
          <p className="text-sm text-[#C2B99F]">Total Wallet Balance</p>

          <h2 className="mt-2 text-4xl font-bold tracking-tight text-[#F1CB7E] sm:text-5xl">
            ${totalBalance.toFixed(2)}
          </h2>

          <p className="mt-3 text-xs text-[#9A9488]">
            Illustrative balance only. No real wallet funds are connected.
          </p>
        </div>

        <div className="relative mt-8 grid grid-cols-2 gap-3 sm:max-w-sm">
          <button
            type="button"
            disabled
            className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-[#9A9488] opacity-60"
          >
            <ArrowDownLeft size={18} />
            Deposit Disabled
          </button>

          <button
            type="button"
            disabled
            className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-4 py-3 text-sm font-semibold text-[#9A9488] opacity-60"
          >
            <ArrowUpRight size={18} />
            Withdraw Disabled
          </button>
        </div>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-3">
        {balanceCards.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.title}
              className="group rounded-2xl border border-white/10 bg-[#121212] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/30"
            >
              <div className="flex items-center justify-between">
                <div
                  className={`flex h-11 w-11 items-center justify-center rounded-xl ${item.bg} ${item.color}`}
                >
                  <Icon size={21} />
                </div>

                <span className="rounded-full border border-white/10 px-2.5 py-1 text-[10px] text-[#9A9488]">
                  Demo
                </span>
              </div>

              <p className="mt-4 text-sm text-[#9A9488]">
                {item.title}
              </p>

              <h3 className="mt-2 text-2xl font-bold text-[#F5F0E6] transition-colors group-hover:text-[#F1CB7E]">
                ${item.amount.toFixed(2)}
              </h3>

              <p className="mt-1 text-xs text-[#716B60]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6">
        <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
          <div>
            <h2 className="text-lg font-semibold text-[#F5F0E6]">
              Transaction Summary
            </h2>
            <p className="mt-1 text-xs text-[#9A9488]">
              Illustrative credit and debit totals
            </p>
          </div>

          <span className="w-fit rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/10 px-3 py-1 text-xs text-[#F1CB7E]">
            Demo Values
          </span>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          <div className="rounded-xl border border-white/10 bg-[#1A1A1A] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#3DCF8E]/10 text-[#3DCF8E]">
                <ArrowDownLeft size={20} />
              </div>

              <p className="text-sm text-[#9A9488]">Sample Credits</p>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-[#F5F0E6]">
              $0.00
            </h3>

            <p className="mt-1 text-xs text-[#9A9488]">
              Illustrative value only
            </p>
          </div>

          <div className="rounded-xl border border-white/10 bg-[#1A1A1A] p-5">
            <div className="flex items-center gap-3">
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#E05A5A]/10 text-[#E05A5A]">
                <ArrowUpRight size={20} />
              </div>

              <p className="text-sm text-[#9A9488]">Sample Debits</p>
            </div>

            <h3 className="mt-4 text-2xl font-bold text-[#F5F0E6]">
              $0.00
            </h3>

            <p className="mt-1 text-xs text-[#9A9488]">
              Illustrative value only
            </p>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-[#F4A62A]/20 bg-[#F4A62A]/5 p-5 sm:p-6">
        <div className="flex items-start gap-3">
          <div className="flex h-10 w-10 shrink-0 items-center justify-center rounded-xl bg-[#F4A62A]/10 text-[#F4A62A]">
            <LockKeyhole size={20} />
          </div>

          <div className="min-w-0 flex-1">
            <h2 className="text-base font-semibold text-[#F4A62A]">
              Withdrawal Request
            </h2>

            <p className="mt-2 text-sm leading-6 text-[#9A9488]">
              Withdrawal requests are currently unavailable until the
              required legal and compliance approval is granted.
            </p>

            <div className="mt-4 flex flex-col gap-3 sm:flex-row sm:items-center">
              <button
                type="button"
                disabled
                className="flex cursor-not-allowed items-center justify-center gap-2 rounded-xl border border-white/10 bg-white/5 px-5 py-3 text-sm font-semibold text-[#9A9488] opacity-60"
              >
                <ArrowUpRight size={17} />
                Request Withdrawal
              </button>

              <span className="flex items-center gap-2 text-xs text-[#F4A62A]">
                <Clock size={15} />
                Pending compliance approval
              </span>
            </div>
          </div>
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6">
        <div className="mb-6 flex flex-col justify-between gap-4 sm:flex-row sm:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#F5F0E6]">
              Wallet History
            </h2>
            <p className="mt-1 text-xs text-[#9A9488]">
              Review sample wallet ledger entries
            </p>
          </div>

          <div className="flex items-center gap-2 text-[#D4AF37]">
            <Clock size={20} />
            <span className="text-xs text-[#9A9488]">
              {filteredTransactions.length} records
            </span>
          </div>
        </div>

        <div className="mb-5 flex flex-col gap-3 lg:flex-row">
          <div className="relative flex-1">
            <Search
              size={17}
              className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488]"
            />

            <input
              type="text"
              value={search}
              onChange={(e) => setSearch(e.target.value)}
              placeholder="Search transaction or reference..."
              className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] py-3 pl-10 pr-4 text-sm text-[#F5F0E6] outline-none transition placeholder:text-[#9A9488] focus:border-[#D4AF37]/60"
            />
          </div>

          <div className="flex flex-col gap-3 sm:flex-row">
            <div className="relative">
              <Filter
                size={15}
                className="pointer-events-none absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488]"
              />

              <select
                value={typeFilter}
                onChange={(e) => setTypeFilter(e.target.value)}
                className="w-full cursor-pointer rounded-xl border border-white/10 bg-[#1A1A1A] py-3 pl-9 pr-4 text-sm text-[#F5F0E6] outline-none focus:border-[#D4AF37]/60 sm:w-36"
              >
                <option value="All">All Types</option>
                <option value="Credit">Credit</option>
                <option value="Debit">Debit</option>
              </select>
            </div>

            <select
              value={statusFilter}
              onChange={(e) => setStatusFilter(e.target.value)}
              className="cursor-pointer rounded-xl border border-white/10 bg-[#1A1A1A] px-4 py-3 text-sm text-[#F5F0E6] outline-none focus:border-[#D4AF37]/60"
            >
              <option value="All">All Statuses</option>
              <option value="Demo">Demo</option>
            </select>
          </div>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full min-w-[650px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-[#9A9488]">
                <th className="pb-4 font-medium">Description</th>
                <th className="pb-4 font-medium">Reference</th>
                <th className="pb-4 font-medium">Date</th>
                <th className="pb-4 font-medium">Type</th>
                <th className="pb-4 font-medium">Amount</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {filteredTransactions.length > 0 ? (
                filteredTransactions.map((transaction) => (
                  <tr
                    key={transaction.id}
                    className="border-b border-white/5 text-sm transition-colors hover:bg-[#D4AF37]/[0.045] last:border-0"
                  >
                    <td className="py-4 font-medium text-[#F5F0E6]">
                      {transaction.title}
                    </td>

                    <td className="py-4 text-[#9A9488]">
                      {transaction.id}
                    </td>

                    <td className="py-4 text-[#9A9488]">
                      {transaction.date}
                    </td>

                    <td className="py-4">
                      <span
                        className={
                          transaction.type === "Credit"
                            ? "text-[#3DCF8E]"
                            : "text-[#E05A5A]"
                        }
                      >
                        {transaction.type}
                      </span>
                    </td>

                    <td className="py-4 text-[#F5F0E6]">
                      {transaction.amount}
                    </td>

                    <td className="py-4">
                      <span className="rounded-full bg-[#F4A62A]/10 px-3 py-1 text-xs text-[#F4A62A]">
                        {transaction.status}
                      </span>
                    </td>
                  </tr>
                ))
              ) : (
                <tr>
                  <td colSpan={6} className="py-12 text-center">
                    <WalletIcon
                      size={28}
                      className="mx-auto mb-3 text-[#716B60]"
                    />

                    <p className="text-sm font-medium text-[#F5F0E6]">
                      No transactions found
                    </p>

                    <p className="mt-1 text-xs text-[#9A9488]">
                      Try changing your search or transaction filters.
                    </p>
                  </td>
                </tr>
              )}
            </tbody>
          </table>
        </div>
      </div>

      <div className="flex items-start gap-3 rounded-xl border border-[#F4A62A]/20 bg-[#F4A62A]/5 p-4">
        <AlertCircle
          size={19}
          className="mt-0.5 shrink-0 text-[#F4A62A]"
        />

        <div>
          <h3 className="text-sm font-semibold text-[#F4A62A]">
            Wallet Transactions Restricted
          </h3>

          <p className="mt-1 text-xs leading-5 text-[#9A9488]">
            Deposits, withdrawals, payouts and other money movement
            features remain disabled pending the required legal and
            compliance approval. No financial transaction can be
            initiated from this preview.
          </p>
        </div>
      </div>

      <div className="flex items-center gap-2 text-xs text-[#9A9488]">
        <ShieldCheck size={16} className="text-[#D4AF37]" />
        Frontend preview only. All balances and transaction records are
        illustrative sample values.
      </div>
    </div>
  );
}

export default Wallet;
