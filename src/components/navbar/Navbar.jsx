import React, { useEffect, useState } from "react";
import { Link, NavLink } from "react-router-dom";
import { Search, User, Menu, X, Map, List } from "lucide-react";

export function Navbar({ logoSrc = "/logo.png" }) {
  // Elevate navbar (shadow/border) after scroll
  const [scrolled, setScrolled] = useState(false);
  const [mobileOpen, setMobileOpen] = useState(false);
  const [q, setQ] = useState("");

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 8);
    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  const links = [
    { to: "/list", label: "List", icon: List },
    { to: "/map", label: "Map", icon: Map },
  ];

  const linkBase =
    "relative inline-flex items-center gap-2 text-sm font-medium tracking-wide transition";
  const linkInactive =
    "text-zinc-700 hover:text-orange-600 transition-all duration-500";
  const linkActive =
    "text-zinc-700 hover:text-orange-600 transition-all duration-500";

  return (
    <>
      {/* Floating glass bar */}
      <div className="absolute inset-x-0  top-5 z-50 px-4 md:px-6">
        <nav
          className={[
            "mx-auto max-w-7xl rounded-2xl glass transition-all duration-300",
            // glass background (works with dark pages)
          ].join(" ")}
        >
          <div className="grid h-16 sm:h-20 grid-cols-[auto_1fr_auto] items-center gap-4 px-3 sm:px-5">
            {/* Left: Logo */}
            <Link to="/" className="flex items-center gap-3 min-w-0">
              {/* <img
                src={logoSrc}
                alt="Logo"
                className="h-10 w-10 object-contain rounded-xl"
              /> */}
              <div className="min-w-0">
                <h1
                  className="truncate text-lg sm:text-xl font-medium tracking-tight text-zinc-800"
                >
                  ODANHU’s LIST
                </h1>
                <p className="text-[11px] hidden sm:block  leading-3 text-zinc-800">
                  discover local fashion
                </p>
              </div>
            </Link>

            {/* Center: Links (truly centered) */}
            <div className="justify-self-center hidden md:flex items-center gap-8">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  className={({ isActive }) =>
                    `${linkBase} ${isActive ? linkActive : linkInactive}`
                  }
                >
                  {({ isActive }) => (
                    <>
                      <span>{label}</span>
                    </>
                  )}
                </NavLink>
              ))}
            </div>

            {/* Right: Search + User + Burger (no background pills) */}
            <div className="justify-self-end flex items-center gap-4 text-neutral-600">
              {/* Search (desktop, minimal) */}
              <div className="hidden lg:flex items-center">
                <Search className="h-4 w-4 mr-2 text-neutral-500" />
                <input
                  value={q}
                  onChange={(e) => setQ(e.target.value)}
                  placeholder="Search brands…"
                  className="h-9 w-64 bg-transparent border-b border-neutral-500/60 focus:border-orange-500 outline-none text-sm transition"
                />
              </div>

              {/* User (plain icon) */}
              <button
                aria-label="Account"
                className="p-0 hover:text-black transition"
              >
                <User className="h-5 w-5" />
              </button>

              {/* Mobile menu toggle */}
              <button
                aria-label="Toggle menu"
                className="md:hidden p-0 hover:text-zinc-400 transition"
                onClick={() => setMobileOpen(true)}
              >
                <Menu className="h-6 w-6" />
              </button>
            </div>
          </div>
        </nav>
      </div>


      {/* Mobile Drawer */}
      <div
        className={[
          "md:hidden fixed inset-0 z-[60]",
          mobileOpen ? "pointer-events-auto" : "pointer-events-none",
        ].join(" ")}
      >
        {/* Backdrop */}
        <div
          onClick={() => setMobileOpen(false)}
          className={`absolute inset-0 bg-black/40 transition-opacity ${mobileOpen ? "opacity-100" : "opacity-0"
            }`}
        />

        {/* Panel */}
        <aside
          className={[
            "absolute left-0 top-0 h-full w-full max-w-[20rem]",
            "bg-white text-neutral-800 border-r border-white/10",
            "transform transition-transform duration-300",
            mobileOpen ? "translate-x-0" : "-translate-x-full",
          ].join(" ")}
        >
          <div className="flex items-center justify-between px-4 py-4 border-b border-white/10">
            <div className="flex items-center gap-2">
              {/* <img src={logoSrc} alt="Logo" className="h-8 w-8 rounded-lg" /> */}
              <span className="font-medium">ODANHU’s LIST</span>
            </div>
            <button
              aria-label="Close menu"
              onClick={() => setMobileOpen(false)}
              className="p-0 text-neutral-700 hover:rotate-90 transition"
            >
              <X className="h-6 w-6" />
            </button>
          </div>

          <div className="p-4 space-y-6">
            {/* Mobile search */}
            <div className="flex items-center gap-2 border-b border-neutral-700 pb-2">
              <Search className="h-5 w-5 text-neutral-600" />
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="Search brands…"
                className="flex-1 bg-transparent text-sm outline-none placeholder:text-neutral-500"
              />
            </div>

            {/* Links */}
            <nav className="flex flex-col gap-2">
              {links.map(({ to, label, icon: Icon }) => (
                <NavLink
                  key={to}
                  to={to}
                  end
                  onClick={() => setMobileOpen(false)}
                  className={({ isActive }) =>
                    [
                      "flex items-center gap-1.5 rounded-lg bg-black/5 border px-3 py-2.5 text-sm transition",
                      isActive
                        ? "bg-white/5 text-orange-600"
                        : "text-neutral-600 hover:bg-black/10",
                    ].join(" ")
                  }
                >
                  <Icon className="h-5 w-5" />
                  <span>{label}</span>
                </NavLink>
              ))}
            </nav>
          </div>
        </aside>
      </div>
    </>
  );
}


export default Navbar