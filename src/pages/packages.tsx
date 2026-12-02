
import PackagesHero from "../packages pages/packages-hero";
import PackagesList from "../packages pages/packages-list";
import PackageBenefits from "../packages pages/package-benefits";
import PackagesCTA from "../packages pages/packages-cta";

function Packages() {
  return (
    <main className="overflow-hidden bg-[#050505]">
      <PackagesHero />
      <PackagesList />
      <PackageBenefits />
      <PackagesCTA />
    </main>
  );
}

export default Packages;
