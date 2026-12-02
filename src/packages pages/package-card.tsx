
import { Check, Layers3, ArrowUpRight } from "lucide-react";

export type PackageItem = {
  id?: string | number;
  name?: string;
  title?: string;
  description?: string;
  price?: string | number;
  currency?: string;
  benefits?: string[];
  features?: string[];
};

type PackageCardProps = {
  item: PackageItem;
};

function PackageCard({ item }: PackageCardProps) {
  const name = item.name || item.title || "Package";
  const features = item.benefits || item.features || [];

  return (
    <article className="group relative flex h-full flex-col overflow-hidden rounded-3xl border border-[#D4AF37]/20 bg-gradient-to-br from-[#191711] via-[#121212] to-[#0B0B0B] p-7 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/60 hover:shadow-[0_20px_60px_rgba(212,175,55,0.12)] sm:p-8">
      <div className="pointer-events-none absolute -right-20 -top-20 h-48 w-48 rounded-full bg-[#D4AF37]/[0.07] blur-[65px] transition-all duration-500 group-hover:bg-[#D4AF37]/15" />

      <div className="absolute left-0 top-0 h-px w-0 bg-gradient-to-r from-transparent via-[#F1CB7E] to-transparent transition-all duration-700 group-hover:w-full" />

      <div className="relative flex items-start justify-between gap-4">
        <div className="flex h-12 w-12 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E] transition duration-500 group-hover:rotate-6 group-hover:scale-110">
          <Layers3 size={23} />
        </div>

        <ArrowUpRight
          size={20}
          className="text-[#9A9488] transition duration-300 group-hover:-translate-y-1 group-hover:translate-x-1 group-hover:text-[#F1CB7E]"
        />
      </div>

      <div className="relative mt-7">
        <h3 className="text-2xl font-semibold text-[#F5F0E6] transition-colors duration-300 group-hover:text-[#F1CB7E]">
          {name}
        </h3>

        {item.description && (
          <p className="mt-3 min-h-16 text-sm leading-7 text-[#9A9488]">
            {item.description}
          </p>
        )}
      </div>

      {item.price !== undefined && item.price !== null && (
        <div className="relative mt-7 border-y border-white/10 py-5">
          <p className="text-xs tracking-[0.15em] text-[#9A9488]">
            PACKAGE PRICE
          </p>
          <p className="mt-2 text-3xl font-semibold text-[#F1CB7E]">
            {item.currency ? `${item.currency} ` : ""}
            {item.price}
          </p>
        </div>
      )}

      {features.length > 0 && (
        <div className="relative mt-6 flex-1">
          <p className="mb-4 text-xs font-semibold tracking-[0.15em] text-[#F1CB7E]">
            PACKAGE DETAILS
          </p>

          <ul className="space-y-3">
            {features.map((feature, index) => (
              <li
                key={`${feature}-${index}`}
                className="flex items-start gap-3 text-sm leading-6 text-[#C6BFB2]"
              >
                <span className="mt-1 flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#D4AF37]/10 text-[#F1CB7E]">
                  <Check size={12} />
                </span>
                {feature}
              </li>
            ))}
          </ul>
        </div>
      )}

      <div className="relative mt-8 rounded-xl border border-[#D4AF37]/15 bg-[#D4AF37]/[0.05] px-4 py-3 text-center">
        <p className="text-xs font-medium text-[#F1CB7E]">
          Catalogue information only
        </p>
        <p className="mt-1 text-[11px] text-[#9A9488]">
          Package ordering is currently unavailable
        </p>
      </div>
    </article>
  );
}

export default PackageCard;
