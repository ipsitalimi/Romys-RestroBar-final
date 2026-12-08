import { Link } from "@tanstack/react-router";
import Kicker from "./Kicker";
import Reveal from "@/components/site/Reveal";
import ReservationForm from "@/components/site/ReservationForm";

const ROWS = [
  { label: "Find us", value: "Address to be confirmed\nHeritage quarter, Mumbai" },
  { label: "Hours", value: "Tuesday to Sunday\nNoon until late · closed Mondays" },
  { label: "Say hello", value: "Contact details to follow" },
];

const linkClass =
  "text-[9px] uppercase tracking-[0.32em] text-[#183B27]/70 transition-colors hover:text-[#183B27]";

export default function VisitRomy() {
  return (
    <section
      id="visit"
      className="relative scroll-mt-20 px-6 pb-8 pt-14 sm:px-10 lg:px-16 lg:pt-20"
    >
      <div className="mx-auto max-w-[1440px]">
        <Reveal>
          <Kicker>05 — Visit Romy's</Kicker>
        </Reveal>
        <Reveal delay={0.05}>
          <h2 className="mt-5 font-display text-[clamp(2.6rem,12vw,6.4rem)] font-light leading-[0.86] tracking-[-0.035em] text-[#183B27]">
            Come and
            <br />
            <em className="italic text-[#78846A]">sit down.</em>
          </h2>
        </Reveal>

        <div className="mt-8 grid gap-10 lg:mt-12 lg:grid-cols-12 lg:gap-10">
          <div className="lg:col-span-5">
            <dl className="border-t border-[#183B27]/15">
              {ROWS.map((row) => (
                <div
                  key={row.label}
                  className="flex items-baseline justify-between gap-6 border-b border-[#183B27]/15 py-4"
                >
                  <dt className="text-[8px] uppercase tracking-[0.34em] text-[#183B27]/40">
                    {row.label}
                  </dt>
                  <dd className="whitespace-pre-line text-right text-[12.5px] leading-[1.85] text-[#183B27]/75">
                    {row.value}
                  </dd>
                </div>
              ))}
            </dl>

            <div className="mt-7 flex flex-wrap items-center gap-x-8 gap-y-3">
              <Link to="/menu" className={linkClass}>
                Order online
              </Link>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                rel="noreferrer noopener"
                className={linkClass}
              >
                Instagram
              </a>
              <Link to="/" hash="reservations" className={linkClass}>
                Reservations
              </Link>
            </div>
          </div>

          <div id="reservations" className="scroll-mt-24 lg:col-span-6 lg:col-start-7">
            <div className="border border-[#183B27]/15 bg-[#EBD5CF] px-5 py-7 sm:px-8 sm:py-9">
              <p className="text-[8px] uppercase tracking-[0.36em] text-[#183B27]/45">
                Reservations
              </p>
              <h3 className="mt-3 font-display text-[1.7rem] font-light leading-none tracking-[-0.015em] text-[#183B27]">
                Request a table
              </h3>
              <p className="mt-2 text-[11px] italic text-[#183B27]/55">
                Walk-ins always welcome at the bar.
              </p>
              <div className="mt-6">
                <ReservationForm />
              </div>
            </div>
          </div>
        </div>

        <div className="mt-10 flex flex-wrap items-center justify-between gap-4 border-t border-[#183B27]/20 pt-5">
          <span className="text-[8px] uppercase tracking-[0.34em] text-[#183B27]/45">
            Romy's Restro Bar — Mumbai
          </span>
          <span className="text-[8px] uppercase tracking-[0.34em] text-[#183B27]/30">
            Mediterranean kitchen &amp; bar
          </span>
        </div>
      </div>
    </section>
  );
}