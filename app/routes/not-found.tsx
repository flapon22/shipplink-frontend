import type { Route } from "./+types/home";
import { Link } from "react-router";

export function meta({}: Route.MetaArgs) {
  return [
    { title: "Shippling" },
    { name: "description", content: "Welcome to Shippling App" },
  ];
}

export default function NotFound() {
  return (
    <main className="min-h-screen bg-gradient-to-b from-gray-950 via-gray-950 to-gray-900 text-white">
      <div className="mx-auto flex min-h-screen max-w-6xl items-center justify-center px-6 py-12">
        <div className="grid w-full grid-cols-1 items-center gap-10 md:grid-cols-2">
          {/* Left: text */}
          <section className="order-2 md:order-1">
            <div className="inline-flex items-center gap-2 rounded-full border border-white/10 bg-white/5 px-3 py-1 text-sm text-white/80">
              <span className="h-2 w-2 rounded-full bg-amber-400" />
              Error 404
            </div>

            <h1 className="mt-4 text-4xl font-bold tracking-tight sm:text-5xl">
              Page Not Found
            </h1>

            <p className="mt-4 max-w-xl text-base leading-relaxed text-white/70 sm:text-lg">
              The route you tried to open does not exist or has been moved. Check the URL
              or go back Home.
            </p>

            <div className="mt-8 flex flex-wrap items-center gap-3">
              <Link
                to="/dashboard"
                className="inline-flex items-center justify-center rounded-xl bg-white px-5 py-2.5 text-sm font-semibold text-gray-900 shadow-sm transition hover:bg-white/90 focus:outline-none focus:ring-2 focus:ring-white/30"
              >
                Go back Home
              </Link>

              <button
                type="button"
                onClick={() => window.history.back()}
                className="inline-flex items-center justify-center rounded-xl border border-white/15 bg-white/5 px-5 py-2.5 text-sm font-medium text-white/90 transition hover:bg-white/10 focus:outline-none focus:ring-2 focus:ring-white/20"
              >
                Go back
              </button>
            </div>

            <p className="mt-6 text-sm text-white/50">
              Tip: if you reached this page by clicking a link within the app, please
              let us know.
            </p>
          </section>

          {/* Right: image */}
          <section className="order-1 md:order-2">
            <div className="relative overflow-hidden rounded-3xl border border-white/10 bg-white/5 p-4 shadow-2xl">
              <div className="pointer-events-none absolute -inset-24 bg-gradient-to-tr from-amber-500/20 via-transparent to-sky-500/20 blur-2xl" />
              <img
                src="https://images.unsplash.com/photo-1609743522653-52354461eb27?auto=format&fit=crop&w=1400&q=80"
                alt="404 illustration"
                className="relative aspect-[4/3] w-full rounded-2xl object-cover"
                loading="lazy"
              />

              <div className="relative mt-4 flex items-center justify-between rounded-2xl border border-white/10 bg-black/30 px-4 py-3">
                <span className="text-sm text-white/70">
                  Route:{" "}
                  <span className="font-mono text-white/90">/404</span>
                </span>
                <span className="rounded-full bg-white/10 px-3 py-1 text-xs text-white/70">
                  Not Found
                </span>
              </div>
            </div>
          </section>
        </div>
      </div>
    </main>
  );
}
