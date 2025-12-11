import Image from "next/image";
import { Suspense } from "react";
import { FeedbackForm } from "./components/FeedbackForm";
import { getFeedback } from "@/lib/feedback";
import {
  getDataFetchingSnapshot,
  getEdgeMetrics,
  getPprFeed,
} from "@/lib/demo-data";

const blurSvg =
  "data:image/svg+xml;base64,PHN2ZyB3aWR0aD0iMzIwIiBoZWlnaHQ9IjE4MCIgdmlld0JveD0iMCAwIDMyMCAxODAiIHhtbG5zPSJodHRwOi8vd3d3LnczLm9yZy8yMDAwL3N2ZyI+PHJlY3Qgd2lkdGg9IjMyMCIgaGVpZ2h0PSIxODAiIGZpbGw9IiNFNUY3RkYiIC8+PC9zdmc+";

export default async function Home() {
  const feedback = await getFeedback();

  return (
    <div className="bg-gradient-to-b from-zinc-50 via-white to-zinc-100 text-zinc-900">
      <main className="mx-auto flex min-h-screen max-w-5xl flex-col gap-10 px-6 py-12 md:gap-14 md:px-10 md:py-16">
        <header className="grid gap-8 rounded-3xl border border-zinc-200 bg-white/80 p-8 shadow-lg shadow-emerald-100/60 ring-1 ring-black/5 backdrop-blur md:grid-cols-2 md:items-center md:p-12">
          <div className="space-y-4">
            <div className="inline-flex items-center gap-2 rounded-full bg-emerald-50 px-3 py-1 text-xs font-semibold text-emerald-700">
              Next.js 15 + React 19
              <span className="rounded-full bg-emerald-100 px-2 py-0.5 text-[10px] uppercase">
                demo
              </span>
            </div>
            <h1 className="text-3xl font-semibold leading-tight md:text-4xl">
              Modern app stack: faster compiler, richer router, safer data.
            </h1>
            <p className="text-base text-zinc-600 md:text-lg">
              This page highlights the headline improvements shipping with
              Next.js 15: smarter Server Actions, Partial Prerendering, App
              Router optimizations, React 19 hooks, image upgrades, and a faster
              Turbopack dev loop.
            </p>
            <div className="flex flex-wrap gap-3 text-sm">
              <span className="rounded-full bg-black text-white px-3 py-1">
                Turbopack dev ready
              </span>
              <span className="rounded-full bg-zinc-900 text-white px-3 py-1">
                PPR enabled
              </span>
              <span className="rounded-full bg-zinc-200 px-3 py-1 text-zinc-900">
                Edge-friendly fetch
              </span>
            </div>
          </div>
          <div className="flex justify-center md:justify-end">
            <Image
              src="/globe.svg"
              alt="Streaming render"
              width={320}
              height={180}
              priority
              placeholder="blur"
              blurDataURL={blurSvg}
              className="rounded-2xl border border-emerald-100 bg-gradient-to-br from-emerald-50 to-white p-4 shadow-xl shadow-emerald-200/50"
              sizes="(max-width: 768px) 100vw, 320px"
            />
          </div>
        </header>

        <div className="grid gap-6 md:grid-cols-2">
          <InfoCard
            title="Next.js compiler boosts"
            eyebrow="Compiler"
            description="Shipping with the Rust-based compiler, tree-shaking, and console stripping for leaner production bundles."
          >
            <ul className="space-y-2 text-sm text-zinc-700">
              <li>• Production builds strip console.* via compiler settings.</li>
              <li>• Image outputs prefer AVIF/WebP for smaller payloads.</li>
              <li>• PPR enabled in config to stream slow data separately.</li>
            </ul>
          </InfoCard>

          <InfoCard
            title="App Router performance"
            eyebrow="App Router"
            description="Async server components stream through Suspense while static shells stay cached for fast navigations."
          >
            <Suspense fallback={<Skeleton label="Loading edge metrics..." />}>
              <EdgeMetrics />
            </Suspense>
          </InfoCard>
        </div>

        <FeedbackForm initialFeedback={feedback} />

        <section className="grid gap-6 md:grid-cols-3">
          <InfoCard
            title="Updated data fetching patterns"
            eyebrow="Data"
            description="Fetch closest to the data source with smart caching and background revalidation."
          >
            <Suspense
              fallback={<Skeleton label="Fetching a fresh snapshot..." />}
            >
              <DataFetchingPanel />
            </Suspense>
          </InfoCard>

          <InfoCard
            title="Partial Prerendering"
            eyebrow="PPR"
            description="Static shell with streaming payload keeps TTFB tiny even when data lags."
          >
            <Suspense fallback={<Skeleton label="Streaming content..." />}>
              <PprStream />
            </Suspense>
          </InfoCard>

          <InfoCard
            title="Image component updates"
            eyebrow="Images"
            description="AVIF/WebP by default, better priority handling, and smarter sizing for modern screens."
          >
            <div className="space-y-3 text-sm text-zinc-700">
              <Image
                src="/next.svg"
                alt="Next logo"
                width={200}
                height={60}
                placeholder="blur"
                blurDataURL={blurSvg}
                priority
                className="w-full rounded-lg bg-white p-4 shadow-inner"
                sizes="(max-width: 768px) 90vw, 220px"
              />
              <p>
                The Image component now auto-calculates optimal priority and
                uses format negotiation for slimmer responses.
              </p>
            </div>
          </InfoCard>
        </section>

        <section className="grid gap-6 md:grid-cols-2">
          <InfoCard
            title="React 19 integration"
            eyebrow="React 19"
            description="Client islands use useActionState + useOptimistic; server components stay async by default."
          >
            <p className="text-sm text-zinc-700">
              This project ships with React 19.2. Client components lean on the
              new action hooks for better loading UX, while server components
              keep Suspense-first streaming for route transitions.
            </p>
          </InfoCard>

          <InfoCard
            title="Enhanced middleware"
            eyebrow="Middleware"
            description="Edge middleware adds tracing headers without extra latency."
          >
            <p className="text-sm text-zinc-700">
              The root middleware stamps every request with a demo header so
              edge observability and A/B toggles can happen before rendering.
            </p>
            <p className="mt-2 rounded-lg bg-emerald-50 px-3 py-2 text-xs text-emerald-700">
              Inspect the <code>x-demo-middleware</code> response header to see
              it in action.
            </p>
          </InfoCard>
        </section>

        <InfoCard
          title="Turbopack developer experience"
          eyebrow="Turbopack"
          description="Run dev with Turbopack for faster HMR while keeping production builds stable."
        >
          <div className="space-y-2 text-sm text-zinc-700">
            <p>
              The <code>dev</code> script uses <code>next dev --turbo</code> to
              exercise the latest incremental bundling work.
            </p>
            <p>
              Keep lint and type safety with <code>next lint</code> and{" "}
              <code>tsc --noEmit</code> when shipping.
            </p>
          </div>
        </InfoCard>
      </main>
    </div>
  );
}

async function EdgeMetrics() {
  const metrics = await getEdgeMetrics();
  return (
    <dl className="mt-3 grid grid-cols-1 gap-3 text-sm md:grid-cols-3">
      {metrics.map((metric) => (
        <div
          key={metric.label}
          className="rounded-xl border border-zinc-100 bg-white/70 p-4 shadow-inner shadow-emerald-50"
        >
          <dt className="text-xs uppercase tracking-[0.2em] text-zinc-500">
            {metric.label}
          </dt>
          <dd className="mt-1 text-lg font-semibold text-zinc-900">
            {metric.value}
          </dd>
          <span
            className={`text-xs font-medium ${
              metric.trend === "up"
                ? "text-emerald-600"
                : metric.trend === "down"
                  ? "text-blue-600"
                  : "text-zinc-500"
            }`}
          >
            {metric.trend === "up" && "↑ improving"}
            {metric.trend === "down" && "↓ lower is better"}
            {metric.trend === "flat" && "• steady"}
          </span>
        </div>
      ))}
    </dl>
  );
}

async function DataFetchingPanel() {
  const snapshot = await getDataFetchingSnapshot();

  return (
    <div className="space-y-2 rounded-xl border border-zinc-100 bg-gradient-to-br from-white to-zinc-50 p-4 shadow-inner shadow-emerald-50">
      <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">
        Revalidate every {snapshot.revalidateSeconds}s
      </p>
      <p className="text-lg font-semibold text-zinc-900">
        {snapshot.payload.roadmap}
      </p>
      <p className="text-sm text-zinc-600">{snapshot.payload.pattern}</p>
      <p className="text-xs text-zinc-500">
        Generated at {new Date(snapshot.generatedAt).toLocaleTimeString()}
      </p>
    </div>
  );
}

async function PprStream() {
  const feed = await getPprFeed();

  return (
    <ul className="space-y-2 text-sm text-zinc-700">
      {feed.map((item) => (
        <li
          key={item}
          className="rounded-lg border border-zinc-100 bg-white px-3 py-2 shadow-sm"
        >
          {item}
        </li>
      ))}
    </ul>
  );
}

function InfoCard({
  title,
  eyebrow,
  description,
  children,
}: {
  title: string;
  eyebrow: string;
  description: string;
  children?: React.ReactNode;
}) {
  return (
    <article className="rounded-2xl border border-zinc-200 bg-white/80 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur">
      <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">
        {eyebrow}
      </p>
      <h2 className="mt-1 text-xl font-semibold text-zinc-900">{title}</h2>
      <p className="mt-2 text-sm text-zinc-600">{description}</p>
      <div className="mt-4">{children}</div>
    </article>
  );
}

function Skeleton({ label }: { label: string }) {
  return (
    <div className="space-y-2 rounded-xl border border-dashed border-emerald-200 bg-emerald-50/40 p-4 text-sm text-emerald-700">
      <div className="h-3 w-2/3 rounded-full bg-emerald-200/80" />
      <div className="h-3 w-1/2 rounded-full bg-emerald-100/80" />
      <p>{label}</p>
    </div>
  );
}
