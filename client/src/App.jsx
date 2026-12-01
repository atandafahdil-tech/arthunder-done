import { Routes, Route, Link } from "react-router-dom";
import Navbar from "./components/Navbar.jsx";
import Footer from "./components/Footer.jsx";
import Home from "./pages/Home.jsx";
import Todos from "./pages/Todos.jsx";
import { btnPrimary, page } from "./ui.js";

function NotFound() {
  return (
    <main className={page}>
      <h1 className="text-3xl font-bold tracking-tight">Page not found</h1>
      <p className="mb-6 mt-2 text-slate-500 dark:text-slate-400">
        That address doesn't exist.
      </p>
      <Link className={btnPrimary} to="/">
        Back to home
      </Link>
    </main>
  );
}

export default function App() {
  return (
    <div className="flex min-h-screen flex-col bg-slate-50 font-sans leading-normal text-slate-900 dark:bg-[#0b0a1c] dark:text-slate-100">
      <Navbar />
      <div className="flex-1">
        <Routes>
          <Route path="/" element={<Home />} />
          <Route path="/todos" element={<Todos />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </div>
      <Footer />
    </div>
  );
}
