
import { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import { getTasks } from "../api";
import { btn, btnPrimary, card, wide } from "../ui.js";
import {
  HiBolt,
  HiCheck,
  HiPlus,
  HiPencilSquare,
  HiAdjustmentsHorizontal,
  HiTrash,
  HiCloudArrowUp,
  HiChartBar,
  HiArrowRight,
  HiClipboardDocumentCheck,
} from "react-icons/hi2";

const FEATURES = [
  {
    title: "Create in seconds",
    description: "Give every task a title and optional details, then add it with one click.",
    icon: HiPlus,
  },
  {
    title: "Edit anytime",
    description: "Plans change. Update a task's title or description whenever you need.",
    icon: HiPencilSquare,
  },
  {
    title: "Mark it done",
    description: "Tick off completed tasks or move them back to pending.",
    icon: HiCheck,
  },
  {
    title: "Filter your list",
    description: "Switch between All, Pending and Completed to stay focused.",
    icon: HiAdjustmentsHorizontal,
  },
  {
    title: "Delete with confidence",
    description: "Remove tasks you no longer need with a confirmation step.",
    icon: HiTrash,
  },
  {
    title: "Saved for good",
    description: "Your tasks are stored in MongoDB, ready whenever you return.",
    icon: HiCloudArrowUp,
  },
];

const STEPS = [
  ["01", "Add a task", "Write down what needs to be done and add optional details."],
  ["02", "Track progress", "Watch your pending and completed tasks update as you work."],
  ["03", "Get things done", "Complete your tasks and enjoy seeing your progress."],
];

const PREVIEW = [
  ["Plan the week", true],
  ["Reply to emails", true],
  ["Finish the project", false],
];

function Home() {
  const [stats, setStats] = useState(null);

  useEffect(() => {
    let active = true;

    getTasks()
      .then((tasks) => {
        if (!active) return;

        const completed = tasks.filter((task) => task.completed).length;

        setStats({
          total: tasks.length,
          completed,
          pending: tasks.length - completed,
        });
      })
      .catch(() => {
        if (active) setStats(null);
      });

    return () => {
      active = false;
    };
  }, []);

  const percent =
    stats && stats.total
      ? Math.round((stats.completed / stats.total) * 100)
      : 0;

  return (
    <main className="relative isolate overflow-hidden bg-slate-50 text-slate-900 dark:bg-slate-950 dark:text-white">

      {/* Background decoration */}
      <div className="pointer-events-none absolute inset-x-0 top-0 -z-10 h-[550px] bg-gradient-to-b from-violet-100 via-violet-50/50 to-transparent dark:from-violet-950/40 dark:via-violet-950/10" />

      {/* HERO */}
      <section className={`${wide} grid items-center gap-14 pb-20 pt-20 lg:grid-cols-2 lg:pt-28`}>

        <div>
          <div className="inline-flex items-center gap-2 rounded-full border border-violet-200 bg-white px-4 py-2 text-sm font-semibold text-violet-700 shadow-sm dark:border-violet-500/30 dark:bg-violet-500/10 dark:text-violet-300">
            <HiBolt className="text-amber-500" size={17} />
            Your productivity starts here
          </div>

          <h1 className="mt-7 text-5xl font-black leading-[1.08] tracking-tight sm:text-6xl lg:text-7xl">
            Stop planning.
            <br />
            Start{" "}
            <span className="bg-gradient-to-r from-violet-600 to-fuchsia-500 bg-clip-text text-transparent">
              getting things done.
            </span>
          </h1>

          <p className="mt-6 max-w-xl text-lg leading-8 text-slate-600 dark:text-slate-400">
            Meet Arthunder Done — your personal space to organize tasks,
            track progress and stay focused on what actually matters.
          </p>

          <div className="mt-9 flex flex-wrap gap-4">
            <Link
              to="/todos"
              className={`${btnPrimary} flex items-center gap-2 px-7 py-3.5 text-base`}
            >
              Open my tasks
              <HiArrowRight size={19} />
            </Link>

            <a
              href="#features"
              className={`${btn} px-7 py-3.5 text-base`}
            >
              Explore features
            </a>
          </div>

          <div className="mt-9 flex flex-wrap items-center gap-5 text-sm text-slate-500 dark:text-slate-400">
            <span className="flex items-center gap-2">
              <HiCheck className="text-emerald-500" size={18} />
              Simple to use
            </span>
            <span className="flex items-center gap-2">
              <HiCheck className="text-emerald-500" size={18} />
              Organized workspace
            </span>
          </div>
        </div>

        {/* APP PREVIEW */}
        <div className={`${card} relative overflow-hidden rounded-3xl border border-slate-200 bg-white p-6 shadow-2xl shadow-violet-200/50 dark:border-white/10 dark:bg-slate-900 dark:shadow-none sm:p-8`}>

          <div className="absolute right-0 top-0 h-40 w-40 rounded-full bg-violet-200/40 blur-3xl dark:bg-violet-500/10" />

          <div className="relative">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  YOUR WORKSPACE
                </p>
                <h2 className="mt-1 text-2xl font-bold">My tasks</h2>
              </div>

              <span className="grid h-11 w-11 place-items-center rounded-xl bg-violet-100 text-violet-700 dark:bg-violet-500/20 dark:text-violet-300">
                <HiClipboardDocumentCheck size={23} />
              </span>
            </div>

            <div className="mt-8">
              <div className="mb-3 flex justify-between text-sm">
                <span className="font-medium">Weekly progress</span>
                <span className="font-bold text-violet-600 dark:text-violet-400">
                  67%
                </span>
              </div>

              <div className="h-2.5 overflow-hidden rounded-full bg-slate-100 dark:bg-white/10">
                <div className="h-full w-2/3 rounded-full bg-gradient-to-r from-violet-600 to-fuchsia-500" />
              </div>
            </div>

            <div className="mt-8 space-y-3">
              {PREVIEW.map(([name, done]) => (
                <div
                  key={name}
                  className="flex items-center gap-3 rounded-xl border border-slate-200 p-4 transition hover:border-violet-300 dark:border-white/10 dark:hover:border-violet-500/50"
                >
                  <span
                    className={`grid h-6 w-6 shrink-0 place-items-center rounded-full border-2 ${
                      done
                        ? "border-emerald-500 bg-emerald-500 text-white"
                        : "border-slate-300 dark:border-slate-600"
                    }`}
                  >
                    {done && <HiCheck size={15} />}
                  </span>

                  <span
                    className={
                      done
                        ? "text-slate-400 line-through dark:text-slate-500"
                        : "font-semibold"
                    }
                  >
                    {name}
                  </span>
                </div>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between rounded-xl bg-violet-50 p-4 dark:bg-violet-500/10">
              <div>
                <p className="text-sm text-slate-500 dark:text-slate-400">
                  Keep moving forward
                </p>
                <p className="mt-1 font-bold text-violet-700 dark:text-violet-300">
                  Small steps. Big results.
                </p>
              </div>

              <HiBolt className="text-amber-500" size={28} />
            </div>
          </div>
        </div>
      </section>

      {/* LIVE STATS */}
      {stats && (
        <section className={`${wide} pb-20`} aria-label="Your task summary">
          <div className={`${card} grid gap-6 rounded-2xl border border-slate-200 bg-white p-7 shadow-sm dark:border-white/10 dark:bg-slate-900 sm:grid-cols-2 lg:grid-cols-4`}>
            {[
              ["Pending", stats.pending],
              ["Completed", stats.completed],
              ["Total tasks", stats.total],
              ["Progress", `${percent}%`],
            ].map(([label, value]) => (
              <div key={label}>
                <p className="text-sm font-medium text-slate-500 dark:text-slate-400">
                  {label}
                </p>
                <p className="mt-2 text-4xl font-black tracking-tight">
                  {value}
                </p>
              </div>
            ))}
          </div>
        </section>
      )}

      {/* FEATURES */}
      <section
        id="features"
        className={`${wide} scroll-mt-20 py-20`}
        aria-labelledby="features-title"
      >
        <div className="max-w-2xl">
          <span className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
            Everything you need
          </span>

          <h2
            id="features-title"
            className="mt-3 text-3xl font-black tracking-tight sm:text-4xl"
          >
            Productivity without the complications.
          </h2>

          <p className="mt-4 text-lg leading-8 text-slate-600 dark:text-slate-400">
            Everything is designed to help you spend less time organizing
            and more time getting things done.
          </p>
        </div>

        <div className="mt-12 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
          {FEATURES.map(({ title, description, icon: Icon }) => (
            <div
              key={title}
              className={`${card} group rounded-2xl border border-slate-200 bg-white p-7 transition duration-300 hover:-translate-y-1 hover:border-violet-300 hover:shadow-xl hover:shadow-violet-100/50 dark:border-white/10 dark:bg-slate-900 dark:hover:border-violet-500/50 dark:hover:shadow-none`}
            >
              <span className="grid h-12 w-12 place-items-center rounded-xl bg-violet-100 text-violet-700 transition group-hover:bg-violet-600 group-hover:text-white dark:bg-violet-500/20 dark:text-violet-300">
                <Icon size={23} />
              </span>

              <h3 className="mt-6 text-xl font-bold">{title}</h3>

              <p className="mt-3 leading-7 text-slate-600 dark:text-slate-400">
                {description}
              </p>
            </div>
          ))}
        </div>
      </section>

      {/* HOW IT WORKS */}
      <section
        id="how"
        className="border-y border-slate-200 bg-white py-20 dark:border-white/10 dark:bg-slate-900/50"
      >
        <div className={wide}>
          <div className="mx-auto max-w-2xl text-center">
            <span className="text-sm font-bold uppercase tracking-[0.2em] text-violet-600 dark:text-violet-400">
              Simple workflow
            </span>

            <h2 className="mt-3 text-3xl font-black tracking-tight sm:text-4xl">
              Three steps. That's all it takes.
            </h2>
          </div>

          <div className="mt-14 grid gap-10 md:grid-cols-3">
            {STEPS.map(([number, title, description]) => (
              <div key={number} className="text-center">
                <span className="mx-auto grid h-16 w-16 place-items-center rounded-2xl bg-violet-600 text-xl font-black text-white shadow-lg shadow-violet-200 dark:shadow-none">
                  {number}
                </span>

                <h3 className="mt-6 text-xl font-bold">{title}</h3>

                <p className="mx-auto mt-3 max-w-sm leading-7 text-slate-600 dark:text-slate-400">
                  {description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* FINAL CTA */}
      <section className={`${wide} py-20`}>
        <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-violet-700 via-violet-600 to-fuchsia-600 px-7 py-16 text-center text-white shadow-2xl shadow-violet-200/40 dark:shadow-none sm:px-14 sm:py-20">

          <div className="pointer-events-none absolute -right-20 -top-20 h-64 w-64 rounded-full border-[40px] border-white/10" />
          <div className="pointer-events-none absolute -bottom-32 -left-20 h-72 w-72 rounded-full border-[45px] border-white/10" />

          <div className="relative">
            <HiChartBar className="mx-auto mb-5" size={38} />

            <h2 className="text-3xl font-black tracking-tight sm:text-5xl">
              Ready to get things done?
            </h2>

            <p className="mx-auto mt-5 max-w-xl text-lg leading-8 text-violet-100">
              Your next achievement starts with one task. Open your workspace
              and start making progress today.
            </p>

            <Link
              to="/todos"
              className="mt-9 inline-flex items-center gap-2 rounded-xl bg-white px-8 py-4 font-bold text-violet-700 transition hover:-translate-y-1 hover:bg-violet-50"
            >
              Start adding tasks
              <HiArrowRight size={19} />
            </Link>
          </div>
        </div>
      </section>
    </main>
  );
}

export default Home;
