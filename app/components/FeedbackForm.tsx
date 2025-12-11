"use client";

import { useActionState, useOptimistic } from "react";
import { addFeedback } from "../actions";
import type { FeedbackItem } from "@/lib/feedback";

type Props = {
  initialFeedback: FeedbackItem[];
};

export function FeedbackForm({ initialFeedback }: Props) {
  const [optimisticFeedback, addOptimisticFeedback] =
    useOptimistic(initialFeedback);
  const [state, formAction, pending] = useActionState(addFeedback, {});

  return (
    <section className="rounded-2xl border border-zinc-200 bg-white/70 p-6 shadow-sm ring-1 ring-black/5 backdrop-blur md:p-8">
      <div className="flex flex-col gap-3 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-xs uppercase tracking-[0.2em] text-emerald-600">
            Server Actions
          </p>
          <h2 className="text-xl font-semibold text-zinc-900">
            Collect feedback without API routes
          </h2>
          <p className="text-sm text-zinc-600">
            Next 15 ships faster, safer Server Actions. This form posts directly
            to the server, validates input, and revalidates the page with zero
            client fetches.
          </p>
        </div>
        <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">
          React 19 useActionState
        </span>
      </div>

      <form
        action={async (formData) => {
          const message = formData.get("message")?.toString().trim();
          if (message) {
            addOptimisticFeedback([
              {
                id: crypto.randomUUID(),
                message,
                createdAt: new Date().toISOString(),
              },
              ...optimisticFeedback,
            ]);
          }
          await formAction(formData);
        }}
        className="mt-4 flex flex-col gap-3 md:flex-row"
      >
        <label className="sr-only" htmlFor="message">
          Feedback
        </label>
        <input
          id="message"
          name="message"
          placeholder="Tell us what to benchmark next..."
          className="flex-1 rounded-xl border border-zinc-200 bg-white px-4 py-3 text-sm text-zinc-800 shadow-inner ring-1 ring-black/5 focus:border-emerald-500 focus:outline-none focus:ring-emerald-200"
          disabled={pending}
          maxLength={240}
          required
        />
        <button
          type="submit"
          disabled={pending}
          className="inline-flex items-center justify-center rounded-xl bg-emerald-600 px-4 py-3 text-sm font-semibold text-white shadow-sm transition hover:bg-emerald-700 disabled:cursor-not-allowed disabled:opacity-70"
        >
          {pending ? "Capturing..." : "Send to Server"}
        </button>
      </form>

      {state?.error ? (
        <p className="mt-3 text-sm text-red-600">{state.error}</p>
      ) : null}

      <div className="mt-5 grid gap-3 md:grid-cols-2">
        {optimisticFeedback.map((item) => (
          <article
            key={item.id}
            className="rounded-xl border border-zinc-100 bg-gradient-to-br from-white via-white to-emerald-50/70 p-4 text-sm shadow-sm"
          >
            <p className="font-medium text-zinc-800">{item.message}</p>
            <p className="mt-2 text-xs text-zinc-500">
              {new Date(item.createdAt).toLocaleString()}
            </p>
          </article>
        ))}
        {optimisticFeedback.length === 0 && (
          <p className="text-sm text-zinc-500">
            No feedback yet. Be the first to exercise the action runtime.
          </p>
        )}
      </div>
    </section>
  );
}
