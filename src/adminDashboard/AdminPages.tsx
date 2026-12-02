
import { useEffect, useState } from "react";
import {
  Search,
  RefreshCw,
  AlertCircle,
  Settings as SettingsIcon,
  LogOut,
} from "lucide-react";
import { useNavigate } from "react-router-dom";
import adminApi from "./adminApi";

type Row = Record<string, unknown>;

const demoRecords: Record<string, Row[]> = {
  "/admin/users": [
    { name: "Ahmed Khan", email: "ahmed@example.com", country: "Pakistan", role: "User", status: "Active", joined: "02 Dec 2026" },
    { name: "Sarah Johnson", email: "sarah@example.com", country: "United Kingdom", role: "User", status: "Active", joined: "01 Dec 2026" },
    { name: "Ali Hassan", email: "ali@example.com", country: "UAE", role: "User", status: "Pending", joined: "30 Nov 2026" },
    { name: "David Smith", email: "david@example.com", country: "United States", role: "User", status: "Active", joined: "29 Nov 2026" },
    { name: "Fatima Noor", email: "fatima@example.com", country: "Pakistan", role: "User", status: "Suspended", joined: "28 Nov 2026" },
    { name: "James Wilson", email: "james@example.com", country: "Canada", role: "User", status: "Active", joined: "27 Nov 2026" },
  ],
  "/admin/referrals": [
    { referrer: "Ahmed Khan", referredUser: "Usman Ali", referralCode: "AHMED25", reward: "$25", status: "Completed", date: "02 Dec 2026" },
    { referrer: "Sarah Johnson", referredUser: "Emma Wilson", referralCode: "SARAH10", reward: "$10", status: "Completed", date: "01 Dec 2026" },
    { referrer: "Ali Hassan", referredUser: "Hassan Raza", referralCode: "ALI2026", reward: "$15", status: "Pending", date: "30 Nov 2026" },
    { referrer: "David Smith", referredUser: "Michael Brown", referralCode: "DAVID20", reward: "$20", status: "Completed", date: "29 Nov 2026" },
    { referrer: "Fatima Noor", referredUser: "Ayesha Malik", referralCode: "FATIMA5", reward: "$5", status: "Pending", date: "28 Nov 2026" },
  ],
  "/admin/packages": [
    { name: "Starter Package", price: "$50", duration: "30 Days", return: "5%", status: "Active" },
    { name: "Silver Package", price: "$100", duration: "60 Days", return: "8%", status: "Active" },
    { name: "Gold Package", price: "$250", duration: "90 Days", return: "12%", status: "Active" },
    { name: "Platinum Package", price: "$500", duration: "180 Days", return: "15%", status: "Active" },
    { name: "Diamond Package", price: "$1,000", duration: "365 Days", return: "20%", status: "Inactive" },
  ],
  "/admin/kyc/pending": [
    { user: "Ali Hassan", email: "ali@example.com", document: "National ID", country: "UAE", submitted: "02 Dec 2026", status: "Pending" },
    { user: "Fatima Noor", email: "fatima@example.com", document: "Passport", country: "Pakistan", submitted: "01 Dec 2026", status: "Pending" },
    { user: "James Wilson", email: "james@example.com", document: "Driving License", country: "Canada", submitted: "30 Nov 2026", status: "Under Review" },
    { user: "Emma Wilson", email: "emma@example.com", document: "National ID", country: "UK", submitted: "29 Nov 2026", status: "Pending" },
  ],
  "/admin/audit-logs": [
    { admin: "Super Admin", action: "User status updated", target: "user_1024", date: "02 Dec 2026", time: "11:45 AM" },
    { admin: "Admin One", action: "KYC application reviewed", target: "kyc_204", date: "02 Dec 2026", time: "10:20 AM" },
    { admin: "Super Admin", action: "Package updated", target: "package_gold", date: "01 Dec 2026", time: "04:15 PM" },
    { admin: "Admin One", action: "User account created", target: "user_1022", date: "01 Dec 2026", time: "01:30 PM" },
    { admin: "Super Admin", action: "Admin login", target: "admin_01", date: "01 Dec 2026", time: "09:00 AM" },
  ],
};

function ResourcePage({
  title,
  description,
  endpoint,
}: {
  title: string;
  description: string;
  endpoint: string;
}) {
  const [rows, setRows] = useState<Row[]>(demoRecords[endpoint] ?? []);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");
  const [isDemo, setIsDemo] = useState(true);
  const [search, setSearch] = useState("");

  const loadData = async () => {
    try {
      setLoading(true);
      setError("");

      const response = await adminApi.get(endpoint);
      const result = response.data?.data ?? response.data;

      const possibleLists = [
        result,
        result?.users,
        result?.referrals,
        result?.packages,
        result?.submissions,
        result?.logs,
      ];

      const list = possibleLists.find(Array.isArray);

      if (!list) {
        throw new Error("Unexpected API response");
      }

      setRows(list);
      setIsDemo(false);
    } catch {
      setRows(demoRecords[endpoint] ?? []);
      setIsDemo(true);
      setError("API unavailable. Showing sample presentation data.");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    loadData();
  }, [endpoint]);

  const filteredRows = rows.filter((row) =>
    Object.values(row).some((value) =>
      String(value ?? "").toLowerCase().includes(search.toLowerCase()),
    ),
  );

  const columns = Array.from(
    new Set(filteredRows.flatMap((row) => Object.keys(row))),
  );

  const displayValue = (value: unknown) => {
    if (value === null || value === undefined) return "—";
    if (typeof value === "object") return JSON.stringify(value);
    return String(value);
  };

  const statusStyle = (value: unknown) => {
    const status = String(value).toLowerCase();

    if (["active", "completed", "approved"].includes(status)) {
      return "bg-[#3DCF8E]/10 text-[#3DCF8E]";
    }

    if (["pending", "under review"].includes(status)) {
      return "bg-[#F4A62A]/10 text-[#F4A62A]";
    }

    if (["suspended", "inactive", "rejected"].includes(status)) {
      return "bg-[#E05A5A]/10 text-[#E05A5A]";
    }

    return "bg-white/5 text-[#C9C1B2]";
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          Management
        </p>
        <h1 className="text-2xl font-bold sm:text-3xl">{title}</h1>
        <p className="mt-2 text-sm text-[#9A9488]">{description}</p>
      </div>

      {isDemo && (
        <div className="rounded-xl border border-[#D4AF37]/20 bg-[#D4AF37]/[0.06] px-4 py-3 text-sm text-[#F1CB7E]">
          Demo Preview — Sample records are displayed for presentation.
        </div>
      )}

      {error && (
        <div className="flex items-center gap-3 rounded-xl border border-[#F4A62A]/20 bg-[#F4A62A]/[0.06] p-4 text-sm text-[#F4A62A]">
          <AlertCircle size={18} />
          {error}
        </div>
      )}

      <div className="flex flex-wrap items-center justify-between gap-3">
        <div className="flex min-w-0 flex-1 items-center gap-3 rounded-xl border border-[#D4AF37]/15 bg-[#121212] px-4 py-3 sm:max-w-md">
          <Search size={17} className="shrink-0 text-[#9A9488]" />
          <input
            value={search}
            onChange={(event) => setSearch(event.target.value)}
            placeholder={`Search ${title.toLowerCase()}...`}
            className="w-full bg-transparent text-sm text-[#F5F0E6] outline-none placeholder:text-[#777168]"
          />
        </div>

        <button
          onClick={loadData}
          disabled={loading}
          className="flex items-center gap-2 rounded-xl border border-[#D4AF37]/30 px-4 py-3 text-sm text-[#F1CB7E] transition hover:bg-[#D4AF37]/10 disabled:opacity-50"
        >
          <RefreshCw size={16} className={loading ? "animate-spin" : ""} />
          Refresh
        </button>
      </div>

      <div className="overflow-hidden rounded-2xl border border-[#D4AF37]/15 bg-[#121212]">
        {loading ? (
          <div className="space-y-3 p-6">
            <div className="h-8 animate-pulse rounded-lg bg-white/5" />
            <div className="h-8 animate-pulse rounded-lg bg-white/5" />
            <div className="h-8 animate-pulse rounded-lg bg-white/5" />
          </div>
        ) : filteredRows.length === 0 ? (
          <div className="px-6 py-16 text-center">
            <p className="font-medium text-[#F5F0E6]">
              {rows.length === 0 ? "No records available" : "No matching records"}
            </p>
            <p className="mt-2 text-sm text-[#9A9488]">
              Try another search keyword.
            </p>
          </div>
        ) : (
          <div className="overflow-x-auto">
            <table className="w-full min-w-[750px] text-left text-sm">
              <thead className="border-b border-[#D4AF37]/15 bg-black/20 text-xs uppercase tracking-wider text-[#D4AF37]">
                <tr>
                  {columns.map((column) => (
                    <th key={column} className="whitespace-nowrap px-5 py-4 font-semibold">
                      {column.replace(/([A-Z])/g, " $1")}
                    </th>
                  ))}
                </tr>
              </thead>

              <tbody>
                {filteredRows.map((row, index) => (
                  <tr
                    key={String(row.id ?? row._id ?? index)}
                    className="border-b border-white/5 last:border-0 transition hover:bg-white/[0.025]"
                  >
                    {columns.map((column) => (
                      <td key={column} className="max-w-xs px-5 py-4 text-[#C9C1B2]">
                        {column.toLowerCase() === "status" ? (
                          <span className={`inline-flex whitespace-nowrap rounded-full px-3 py-1 text-xs ${statusStyle(row[column])}`}>
                            {displayValue(row[column])}
                          </span>
                        ) : (
                          <span className="whitespace-nowrap">
                            {displayValue(row[column])}
                          </span>
                        )}
                      </td>
                    ))}
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>

      <p className="text-xs text-[#777168]">
        {filteredRows.length} record(s) {isDemo ? "• Demo data" : "• Live API data"}
      </p>
    </div>
  );
}

export function UsersManagement() {
  return (
    <ResourcePage
      title="Users Management"
      description="View and monitor registered platform users."
      endpoint="/admin/users"
    />
  );
}

export function ReferralsManagement() {
  return (
    <ResourcePage
      title="Referrals"
      description="Review referral activity across the platform."
      endpoint="/admin/referrals"
    />
  );
}

export function PackagesManagement() {
  return (
    <ResourcePage
      title="Packages"
      description="View the available platform packages."
      endpoint="/admin/packages"
    />
  );
}

export function KycManagement() {
  return (
    <ResourcePage
      title="KYC Queue"
      description="Review pending identity verification submissions."
      endpoint="/admin/kyc/pending"
    />
  );
}

export function AuditLogsManagement() {
  return (
    <ResourcePage
      title="Audit Logs"
      description="Review recorded administrative actions."
      endpoint="/admin/audit-logs"
    />
  );
}

export function AdminSettings() {
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    localStorage.removeItem("user");
    navigate("/login");
  };

  return (
    <div className="max-w-3xl space-y-5 sm:space-y-6">
      <div>
        <p className="mb-2 text-xs font-semibold uppercase tracking-[0.2em] text-[#D4AF37]">
          Preferences
        </p>
        <h1 className="text-2xl font-bold sm:text-3xl">Settings</h1>
        <p className="mt-2 text-sm text-[#9A9488]">
          Admin panel configuration and account actions.
        </p>
      </div>

      <div className="rounded-2xl border border-[#D4AF37]/15 bg-[#121212] p-6">
        <div className="flex items-center gap-3">
          <SettingsIcon className="text-[#D4AF37]" size={21} />
          <h2 className="font-semibold">API Configuration</h2>
        </div>
        <p className="mt-4 text-sm text-[#9A9488]">API Base URL</p>
        <p className="mt-1 break-all text-sm text-[#F1CB7E]">
          {import.meta.env.VITE_API_URL || "/api/v1"}
        </p>
        <p className="mt-3 text-xs text-[#777168]">
          Configure this value using the VITE_API_URL environment variable.
        </p>
      </div>

      <div className="rounded-2xl border border-[#E05A5A]/20 bg-[#121212] p-6">
        <h2 className="font-semibold">Admin Account</h2>
        <p className="mt-2 text-sm text-[#9A9488]">
          Sign out from the current admin session.
        </p>
        <button
          onClick={handleLogout}
          className="mt-5 flex items-center gap-2 rounded-xl border border-[#E05A5A]/30 px-5 py-3 text-sm text-[#E05A5A] transition hover:bg-[#E05A5A]/10"
        >
          <LogOut size={17} />
          Logout
        </button>
      </div>
    </div>
  );
}
