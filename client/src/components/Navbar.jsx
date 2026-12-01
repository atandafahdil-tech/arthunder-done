import { Link, NavLink } from "react-router-dom";
import Logo from "./Logo.jsx";
import ThemeToggle from "./ThemeToggle.jsx";
import { wide } from "../ui.js";

const linkClass = ({ isActive }) =>
  `rounded-lg px-3 py-1.5 font-medium transition-colors ${
    isActive
      ? "bg-violet-100 text-violet-800 dark:bg-violet-500/20 dark:text-violet-200"
      : "text-slate-600 hover:text-slate-900 dark:text-slate-400 dark:hover:text-white"
  }`;

export default function Navbar() {
  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-white/80 backdrop-blur dark:border-white/10 dark:bg-[#0b0a1c]/80">
      <nav className={`${wide} flex items-center justify-between py-3`} aria-label="Main">
        <Link to="/" aria-label="Arthunder Done home">
          <Logo className="text-lg" />
        </Link>
        <div className="flex items-center gap-1">
          <NavLink to="/" end className={linkClass}>
            Home
          </NavLink>
          <NavLink to="/todos" className={linkClass}>
            Todos
          </NavLink>
          <ThemeToggle />
        </div>
      </nav>
    </header>
  );
}
