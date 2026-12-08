import { Link } from "@tanstack/react-router";

const linkClass =
  "text-[9px] uppercase tracking-[0.3em] text-[#183B27]/60 transition-colors hover:text-[#183B27]";

export default function SiteFooter() {
  const scrollToReservations = () => {
    if (window.location.pathname === "/") {
      document.getElementById("reservations")?.scrollIntoView({ behavior: "smooth", block: "start" });
    }
  };

  return (
    <footer className="px-5 pb-10 pt-12 sm:px-8 lg:px-14">
      <div className="mx-auto max-w-[1400px]">
        <div className="border-t border-[#183B27]/20 pt-8">
          <div className="flex flex-col gap-10 lg:flex-row lg:items-start lg:justify-between">
            <div>
              <p className="font-display text-[clamp(1.3rem,3.4vw,1.8rem)] font-light leading-none text-[#183B27]">
                Romy's Restro Bar
              </p>
              <p className="mt-3 text-annotation text-[#183B27]/45">Mediterranean kitchen &amp; bar</p>
            </div>

            <div className="grid grid-cols-2 gap-x-10 gap-y-7 sm:grid-cols-3 lg:gap-x-16">
              <div>
                <p className="text-annotation text-[#183B27]/35">Find us</p>
                <p className="mt-2 text-[12px] leading-[1.8] text-[#183B27]/70">
                  Address to be confirmed
                  <br />
                  Heritage quarter, Mumbai
                </p>
              </div>
              <div>
                <p className="text-annotation text-[#183B27]/35">Hours</p>
                <p className="mt-2 text-[12px] leading-[1.8] text-[#183B27]/70">
                  Opening hours
                  <br />
                  to be confirmed
                </p>
              </div>
              <div>
                <p className="text-annotation text-[#183B27]/35">Say hello</p>
                <p className="mt-2 text-[12px] leading-[1.8] text-[#183B27]/70">
                  Contact details
                  <br />
                  to follow
                </p>
              </div>
            </div>
          </div>

          <div className="mt-10 flex flex-wrap items-center gap-x-8 gap-y-3 border-t border-[#183B27]/15 pt-6">
            <Link to="/menu" className={linkClass}>
              Menu
            </Link>
            <Link to="/" hash="reservations" onClick={scrollToReservations} className={linkClass}>
              Reservations
            </Link>
            <a
              href="https://www.instagram.com/"
              target="_blank"
              rel="noreferrer noopener"
              className={linkClass}
            >
              Instagram
            </a>
            <span className="ml-auto text-[9px] uppercase tracking-[0.28em] text-[#183B27]/30">
              Romy's — Mumbai
            </span>
          </div>
        </div>
      </div>
    </footer>
  );
}