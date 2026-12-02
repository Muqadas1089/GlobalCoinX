
import { useMemo, useState } from "react";
import {
  Search,
  Users,
  UserRound,
  ChevronLeft,
  ChevronRight,
  Network,
  CheckCircle2,
  Clock,
  ShieldAlert,
  Layers,
} from "lucide-react";

const teamMembers = [
  { id: "GCX-1001", name: "Ahmed Khan", email: "ahmed@example.com", level: "Level 1", status: "Active", joined: "12 Nov 2026" },
  { id: "GCX-1002", name: "Sara Ali", email: "sara@example.com", level: "Level 1", status: "Pending", joined: "15 Nov 2026" },
  { id: "GCX-1003", name: "Usman Raza", email: "usman@example.com", level: "Level 2", status: "Active", joined: "18 Nov 2026" },
  { id: "GCX-1004", name: "Ayesha Noor", email: "ayesha@example.com", level: "Level 2", status: "Suspended", joined: "20 Nov 2026" },
  { id: "GCX-1005", name: "Ali Hassan", email: "ali@example.com", level: "Level 1", status: "Active", joined: "22 Nov 2026" },
];

const accountStats = [
  { label: "Total Members", value: "24", description: "Demo account total", icon: Users },
  { label: "Active Members", value: "18", description: "Demo account total", icon: CheckCircle2 },
  { label: "Pending Members", value: "04", description: "Demo account total", icon: Clock },
  { label: "Suspended Members", value: "02", description: "Demo account total", icon: ShieldAlert },
];

function Team() {
  const [search, setSearch] = useState("");
  const [statusFilter, setStatusFilter] = useState("All");
  const [levelFilter, setLevelFilter] = useState("All");
  const [currentPage, setCurrentPage] = useState(1);

  const pageSize = 4;

  const levelStats = useMemo(() => {
    return ["Level 1", "Level 2"].map((level) => ({
      level,
      count: teamMembers.filter((member) => member.level === level).length,
    }));
  }, []);

  const filteredMembers = useMemo(() => {
    return teamMembers.filter((member) => {
      const matchesSearch =
        member.name.toLowerCase().includes(search.toLowerCase()) ||
        member.email.toLowerCase().includes(search.toLowerCase()) ||
        member.id.toLowerCase().includes(search.toLowerCase());

      const matchesStatus =
        statusFilter === "All" || member.status === statusFilter;

      const matchesLevel =
        levelFilter === "All" || member.level === levelFilter;

      return matchesSearch && matchesStatus && matchesLevel;
    });
  }, [search, statusFilter, levelFilter]);

  const totalPages = Math.max(1, Math.ceil(filteredMembers.length / pageSize));

  const paginatedMembers = filteredMembers.slice(
    (currentPage - 1) * pageSize,
    currentPage * pageSize
  );

  const handleSearch = (value: string) => {
    setSearch(value);
    setCurrentPage(1);
  };

  const handleStatusFilter = (value: string) => {
    setStatusFilter(value);
    setCurrentPage(1);
  };

  const handleLevelFilter = (value: string) => {
    setLevelFilter(value);
    setCurrentPage(1);
  };

  return (
    <div className="space-y-5 sm:space-y-6">
      <div>
        <p className="mb-2 text-sm text-[#9A9488]">Member Network</p>
        <h1 className="text-2xl font-bold text-[#F5F0E6] sm:text-3xl">
          My Team
        </h1>
        <p className="mt-2 text-sm text-[#9A9488]">
          Explore your team network, view member levels and track member status.
        </p>
      </div>

      <div className="grid gap-4 sm:grid-cols-2 xl:grid-cols-4">
        {accountStats.map((item) => {
          const Icon = item.icon;

          return (
            <div
              key={item.label}
              className="group rounded-2xl border border-white/10 bg-[#121212] p-5 transition-all duration-300 hover:-translate-y-1 hover:border-[#D4AF37]/50 hover:bg-[#17150F] hover:shadow-[0_12px_30px_rgba(212,175,55,0.08)]"
            >
              <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#F1CB7E] transition-all duration-300 group-hover:scale-110 group-hover:bg-[#D4AF37]/20">
                <Icon size={20} />
              </div>

              <p className="mt-4 text-sm text-[#9A9488] transition-colors group-hover:text-[#F1CB7E]">
                {item.label}
              </p>

              <h2 className="mt-1 text-2xl font-bold text-[#F5F0E6] transition-colors group-hover:text-[#F1CB7E]">
                {item.value}
              </h2>

              <p className="mt-1 text-xs text-[#716B60]">
                {item.description}
              </p>
            </div>
          );
        })}
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 sm:p-6">
        <div className="mb-5 flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-[#D4AF37]/10 text-[#F1CB7E]">
            <Network size={20} />
          </div>

          <div>
            <h2 className="text-lg font-semibold text-[#F5F0E6]">
              Network Level Overview
            </h2>
            <p className="mt-1 text-xs text-[#9A9488]">
              Members in each level within the displayed sample records
            </p>
          </div>
        </div>

        <div className="grid gap-4 sm:grid-cols-2">
          {levelStats.map((item) => (
            <div
              key={item.level}
              className="flex items-center justify-between rounded-xl border border-white/10 bg-[#1A1A1A] p-4 transition-all duration-300 hover:border-[#D4AF37]/30"
            >
              <div className="flex items-center gap-3">
                <div className="flex h-10 w-10 items-center justify-center rounded-lg bg-[#D4AF37]/10 text-[#F1CB7E]">
                  <Layers size={19} />
                </div>

                <div>
                  <p className="text-sm font-medium text-[#F5F0E6]">
                    {item.level}
                  </p>
                  <p className="mt-1 text-xs text-[#9A9488]">
                    Sample members
                  </p>
                </div>
              </div>

              <span className="text-xl font-bold text-[#F1CB7E]">
                {String(item.count).padStart(2, "0")}
              </span>
            </div>
          ))}
        </div>
      </div>

      <div className="rounded-2xl border border-white/10 bg-[#121212] p-5 transition-all duration-300 hover:border-[#D4AF37]/20 sm:p-6">
        <div className="flex flex-col justify-between gap-4 lg:flex-row lg:items-center">
          <div>
            <h2 className="text-lg font-semibold text-[#F5F0E6]">
              Team Members
            </h2>
            <p className="mt-1 text-xs text-[#9A9488]">
              Search and filter your sample member records
            </p>
          </div>

          <div className="flex flex-col gap-3 sm:flex-row sm:flex-wrap">
            <div className="relative">
              <Search
                size={17}
                className="absolute left-3 top-1/2 -translate-y-1/2 text-[#9A9488]"
              />

              <input
                value={search}
                onChange={(e) => handleSearch(e.target.value)}
                placeholder="Search members..."
                className="w-full rounded-xl border border-white/10 bg-[#1A1A1A] py-2.5 pl-10 pr-4 text-sm text-[#F5F0E6] outline-none transition-all duration-300 placeholder:text-[#9A9488] hover:border-[#D4AF37]/30 focus:border-[#D4AF37]/60 focus:bg-[#1D1A12] sm:w-56"
              />
            </div>

            <select
              value={levelFilter}
              onChange={(e) => handleLevelFilter(e.target.value)}
              className="cursor-pointer rounded-xl border border-white/10 bg-[#1A1A1A] px-4 py-2.5 text-sm text-[#F5F0E6] outline-none transition-all duration-300 hover:border-[#D4AF37]/40 focus:border-[#D4AF37]/60"
            >
              <option value="All">All Levels</option>
              <option value="Level 1">Level 1</option>
              <option value="Level 2">Level 2</option>
            </select>

            <select
              value={statusFilter}
              onChange={(e) => handleStatusFilter(e.target.value)}
              className="cursor-pointer rounded-xl border border-white/10 bg-[#1A1A1A] px-4 py-2.5 text-sm text-[#F5F0E6] outline-none transition-all duration-300 hover:border-[#D4AF37]/40 focus:border-[#D4AF37]/60"
            >
              <option value="All">All Statuses</option>
              <option value="Active">Active</option>
              <option value="Pending">Pending</option>
              <option value="Suspended">Suspended</option>
            </select>
          </div>
        </div>

        <div className="mt-6 overflow-x-auto">
          <table className="w-full min-w-[700px] text-left">
            <thead>
              <tr className="border-b border-white/10 text-xs uppercase tracking-wider text-[#9A9488]">
                <th className="pb-4 font-medium">Member</th>
                <th className="pb-4 font-medium">Member ID</th>
                <th className="pb-4 font-medium">Level</th>
                <th className="pb-4 font-medium">Joined</th>
                <th className="pb-4 font-medium">Status</th>
              </tr>
            </thead>

            <tbody>
              {paginatedMembers.map((member) => (
                <tr
                  key={member.id}
                  className="border-b border-white/5 text-sm transition-colors duration-300 hover:bg-[#D4AF37]/[0.045] last:border-0"
                >
                  <td className="py-4">
                    <div className="flex items-center gap-3">
                      <div className="flex h-9 w-9 items-center justify-center rounded-full border border-[#D4AF37]/20 bg-[#D4AF37]/10 text-[#F1CB7E]">
                        <UserRound size={17} />
                      </div>

                      <div>
                        <p className="font-medium text-[#F5F0E6]">
                          {member.name}
                        </p>
                        <p className="mt-1 text-xs text-[#9A9488]">
                          {member.email}
                        </p>
                      </div>
                    </div>
                  </td>

                  <td className="py-4 text-[#9A9488]">{member.id}</td>
                  <td className="py-4 text-[#9A9488]">{member.level}</td>
                  <td className="py-4 text-[#9A9488]">{member.joined}</td>

                  <td className="py-4">
                    <span
                      className={`inline-flex rounded-full px-3 py-1 text-xs ${
                        member.status === "Active"
                          ? "bg-[#3DCF8E]/10 text-[#3DCF8E]"
                          : member.status === "Pending"
                          ? "bg-[#F4A62A]/10 text-[#F4A62A]"
                          : "bg-[#E05A5A]/10 text-[#E05A5A]"
                      }`}
                    >
                      {member.status}
                    </span>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          {filteredMembers.length === 0 && (
            <div className="py-12 text-center">
              <Users size={28} className="mx-auto mb-3 text-[#716B60]" />
              <p className="text-sm font-medium text-[#F5F0E6]">
                No team members found
              </p>
              <p className="mt-1 text-xs text-[#9A9488]">
                Try changing your search or filters.
              </p>
            </div>
          )}
        </div>

        {filteredMembers.length > 0 && (
          <div className="mt-5 flex flex-col gap-3 border-t border-white/10 pt-5 text-xs text-[#9A9488] sm:flex-row sm:items-center sm:justify-between">
            <span>
              Showing {(currentPage - 1) * pageSize + 1}–
              {Math.min(currentPage * pageSize, filteredMembers.length)} of{" "}
              {filteredMembers.length} sample records
            </span>

            <div className="flex items-center gap-2">
              <button
                type="button"
                disabled={currentPage === 1}
                onClick={() => setCurrentPage((page) => page - 1)}
                className="rounded-lg border border-white/10 p-2 transition-all hover:border-[#D4AF37]/50 hover:text-[#F1CB7E] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronLeft size={16} />
              </button>

              <span className="px-2 text-[#F5F0E6]">
                Page {currentPage} of {totalPages}
              </span>

              <button
                type="button"
                disabled={currentPage === totalPages}
                onClick={() => setCurrentPage((page) => page + 1)}
                className="rounded-lg border border-white/10 p-2 transition-all hover:border-[#D4AF37]/50 hover:text-[#F1CB7E] disabled:cursor-not-allowed disabled:opacity-30"
              >
                <ChevronRight size={16} />
              </button>
            </div>
          </div>
        )}
      </div>

      <p className="text-xs leading-5 text-[#9A9488]">
        Demo data only. Account statistics and displayed sample member records
        are illustrative and may not represent the same dataset.
      </p>
    </div>
  );
}

export default Team;
