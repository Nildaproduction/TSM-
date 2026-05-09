const FOOTER_LINKS = {
  Services: ["Distribution", "Publishing", "Marketing", "Analytics", "Label Tools"],
  Company: ["About SOVND", "News", "Careers", "Partners", "Contact"],
  Support: ["Help Center", "Submit Ticket", "Artists FAQ", "Label FAQ", "Status Page"],
};

export default function Footer() {
  return (
    <footer className="px-5 md:px-12 pt-16 pb-10 border-t border-white/10">
      <div className="grid grid-cols-2 md:grid-cols-4 gap-8 md:gap-12 mb-16">
        {/* Brand */}
        <div className="col-span-2 md:col-span-1">
          <div className="font-syne font-black text-2xl tracking-[0.2em] mb-4">SOVND</div>
          <p className="text-sm text-white/45 leading-relaxed max-w-[240px] mb-7 font-light">
            Premium music distribution for artists, labels, and managers who demand more.
          </p>
          <div className="flex gap-3">
            {["𝕏", "in", "ig", "yt"].map((s) => (
              <a
                key={s}
                href="#"
                className="w-9 h-9 rounded-full border border-white/10 flex items-center justify-center text-sm text-white/45 hover:border-[#ff3d00] hover:text-[#ff3d00] transition-all duration-200 no-underline"
              >
                {s}
              </a>
            ))}
          </div>
        </div>

        {/* Link columns */}
        {Object.entries(FOOTER_LINKS).map(([title, links]) => (
          <div key={title}>
            <h4 className="font-syne text-xs font-bold tracking-widest uppercase text-white/45 mb-5">
              {title}
            </h4>
            <div className="flex flex-col gap-2.5">
              {links.map((link) => (
                <a
                  key={link}
                  href="#"
                  className="text-sm text-white/60 no-underline hover:text-white transition-colors duration-200"
                >
                  {link}
                </a>
              ))}
            </div>
          </div>
        ))}
      </div>

      <div className="flex flex-col md:flex-row justify-between items-center gap-4 pt-8 border-t border-white/10">
        <p className="text-xs text-white/45">
          © 2026 SOVND Music Distribution. All rights reserved.
        </p>
        <div className="flex flex-wrap justify-center gap-4 md:gap-6">
          {["Privacy Policy", "Terms of Service", "Cookie Policy"].map((l) => (
            <a key={l} href="#" className="text-xs text-white/45 no-underline hover:text-white transition-colors duration-200">
              {l}
            </a>
          ))}
        </div>
      </div>
    </footer>
  );
}
