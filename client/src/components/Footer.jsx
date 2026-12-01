import { Link } from "react-router-dom";
import Logo from "./Logo.jsx";
import { wide } from "../ui.js";

export default function Footer() {
  return (
    <footer className="mt-auto border-t border-slate-200 dark:border-white/10">
      <div
        className={`${wide} flex flex-col gap-4 py-8 text-sm text-slate-500 sm:flex-row sm:items-center sm:justify-between dark:text-slate-400`}
      >
        <Logo className="text-base text-slate-900 dark:text-white" />
        <div className="flex items-center gap-5">
          <Link className="hover:text-slate-900 dark:hover:text-white" to="/">
            Home
          </Link>
          <Link className="hover:text-slate-900 dark:hover:text-white" to="/todos">
            Todos
          </Link>
          <span>© {new Date().getFullYear()} Arthunder</span>
        </div>
      </div>
    </footer>
  );
}
