
import { Target, Eye } from "lucide-react";
import Reveal from "../components/reveal";

function MissionVision() {
  return (
    <section className="relative px-5 py-10 sm:px-8 sm:py-12 md:py-14 lg:px-12 lg:py-16 xl:py-20">
      <div className="mx-auto max-w-7xl">
        <Reveal>
          <div className="mx-auto mb-10 max-w-2xl text-center sm:mb-12 lg:mb-14">
            <span className="text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">
              Our Direction
            </span>
            <h2 className="mt-5 text-3xl font-bold sm:text-5xl">
              Mission & <span className="text-[#D4AF37]">Vision</span>
            </h2>
            <p className="mt-5 text-sm leading-8 text-[#9A9488]">
              The principles that guide our platform experience and future direction.
            </p>
          </div>
        </Reveal>

        <div className="grid gap-7 md:grid-cols-2">
          <Reveal direction="left">
            <div className="group relative h-full overflow-hidden rounded-[2rem] border border-[#D4AF37]/25 bg-gradient-to-br from-[#211C10] to-[#101010] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/50 hover:shadow-[0_20px_60px_rgba(212,175,55,0.08)] sm:p-10">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D4AF37]/10 blur-[60px]" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Target size={29} />
                </div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">Our Mission</p>
                <h3 className="mt-3 text-2xl font-bold">Making Member Experiences Simpler</h3>
                <p className="mt-5 text-sm leading-8 text-[#9A9488]">
                  Our mission is to organize member account tools, referral
                  information and wallet visibility in an accessible
                  environment that supports informed participation.
                </p>
              </div>
            </div>
          </Reveal>

          <Reveal direction="right" delay={120}>
            <div className="group relative h-full overflow-hidden rounded-[2rem] border border-white/10 bg-gradient-to-br from-[#171717] to-[#0B0B0B] p-8 transition-all duration-500 hover:-translate-y-2 hover:border-[#D4AF37]/40 hover:shadow-[0_20px_60px_rgba(212,175,55,0.07)] sm:p-10">
              <div className="absolute -right-12 -top-12 h-40 w-40 rounded-full bg-[#D4AF37]/[0.07] blur-[60px]" />
              <div className="relative">
                <div className="flex h-14 w-14 items-center justify-center rounded-2xl border border-[#D4AF37]/30 bg-[#D4AF37]/10 text-[#F1CB7E] transition-transform duration-500 group-hover:rotate-6 group-hover:scale-110">
                  <Eye size={29} />
                </div>
                <p className="mt-8 text-xs font-bold uppercase tracking-[0.25em] text-[#D4AF37]">Our Vision</p>
                <h3 className="mt-3 text-2xl font-bold">A Clearer Digital Environment</h3>
                <p className="mt-5 text-sm leading-8 text-[#9A9488]">
                  Our vision is to create a well-organized digital
                  environment where members can access useful platform
                  information and manage their experience with clarity.
                </p>
              </div>
            </div>
          </Reveal>
        </div>
      </div>
    </section>
  );
}

export default MissionVision;
