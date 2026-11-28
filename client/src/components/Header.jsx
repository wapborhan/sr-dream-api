import { useState } from "react";

const Header = () => {
  const [mobileMenu, setMobileMenu] = useState(false);

  const navLinks = [
    { label: "Features", href: "#features" },
    { label: "API", href: "#api" },
    { label: "Endpoints", href: "#endpoints" },
    { label: "Docs", href: "#docs" },
    { label: "FAQ", href: "#faq" },
  ];

  return (
    <header className="fixed left-0 right-0 top-0 z-50 border-b border-white/10 bg-slate-950/80 text-white backdrop-blur-xl">
      <div className="mx-auto flex h-20 max-w-7xl items-center justify-between px-6 lg:px-8">
        {/* Logo */}
        <a href="#" className="flex items-center gap-3">
          <div className="flex h-10 w-10 items-center justify-center rounded-xl bg-gradient-to-br from-cyan-400 to-blue-600 text-slate-950 shadow-lg shadow-cyan-500/20">
            <span className="text-base font-black">&lt;/&gt;</span>
          </div>

          <div>
            <h1 className="text-lg font-bold tracking-tight">SR Dream API</h1>
            <p className="text-[10px] font-medium uppercase tracking-[0.2em] text-slate-400">
              api.wapborhan.com/v1
            </p>
          </div>
        </a>

        {/* Desktop Navigation */}
        <nav className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <a
              key={link.href}
              href={link.href}
              className="text-sm text-slate-300 transition hover:text-cyan-400"
            >
              {link.label}
            </a>
          ))}
        </nav>

        {/* Desktop CTA */}
        <div className="hidden items-center gap-3 md:flex">
          <a
            href="#endpoints"
            className="rounded-lg bg-cyan-400 px-5 py-2.5 text-sm font-semibold text-slate-950 transition hover:bg-cyan-300"
          >
            Explore Endpoints
          </a>
        </div>

        {/* Mobile Button */}
        <button
          onClick={() => setMobileMenu(!mobileMenu)}
          className="rounded-lg border border-white/10 p-2 text-slate-300 md:hidden"
          aria-label="Toggle Menu"
        >
          {mobileMenu ? "✕" : "☰"}
        </button>
      </div>

      {/* Mobile Navigation */}
      {mobileMenu && (
        <div className="border-t border-white/10 bg-slate-950 px-6 py-5 md:hidden">
          <nav className="flex flex-col gap-5">
            {navLinks.map((link) => (
              <a
                key={link.href}
                href={link.href}
                onClick={() => setMobileMenu(false)}
                className="text-slate-300 hover:text-cyan-400"
              >
                {link.label}
              </a>
            ))}

            <a
              href="#endpoints"
              onClick={() => setMobileMenu(false)}
              className="rounded-lg bg-cyan-400 px-5 py-3 text-center font-semibold text-slate-950"
            >
              Explore Endpoints
            </a>
          </nav>
        </div>
      )}
    </header>
  );
};

export default Header;
