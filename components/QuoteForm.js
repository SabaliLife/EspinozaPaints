"use client";

import { useState } from "react";
import { serviceOptions } from "@/lib/site";

const FIELD =
  "w-full rounded-lg border border-ink/15 bg-white px-3.5 py-2.5 text-[15px] text-ink outline-none transition focus:border-clay focus:ring-2 focus:ring-clay/20";
const LABEL = "mb-1.5 block text-sm font-semibold text-ink/80";

export default function QuoteForm() {
  const [status, setStatus] = useState("idle"); // idle | sending | done | error

  async function handleSubmit(e) {
    e.preventDefault();
    setStatus("sending");
    const form = e.currentTarget;
    const data = Object.fromEntries(new FormData(form).entries());

    try {
      const res = await fetch("/api/quote", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(data),
      });
      if (!res.ok) throw new Error("bad response");
      setStatus("done");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  if (status === "done") {
    return (
      <div className="rounded-2xl border border-clay/30 bg-white p-8 text-center shadow-sm">
        <div className="mx-auto mb-3 grid h-12 w-12 place-items-center rounded-full bg-clay/15 text-2xl text-clay">
          ✓
        </div>
        <h3 className="text-xl font-bold text-ink">Request received</h3>
        <p className="mt-2 text-ink/70">
          Thanks — we&apos;ll be in touch within one business day to set up your free estimate.
        </p>
        <button
          onClick={() => setStatus("idle")}
          className="mt-5 text-sm font-semibold text-clay underline underline-offset-4"
        >
          Send another request
        </button>
      </div>
    );
  }

  return (
    <form
      onSubmit={handleSubmit}
      className="rounded-2xl border border-ink/10 bg-white p-6 shadow-sm sm:p-8"
    >
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label className={LABEL} htmlFor="firstName">First name</label>
          <input id="firstName" name="firstName" required className={FIELD} />
        </div>
        <div>
          <label className={LABEL} htmlFor="lastName">Last name</label>
          <input id="lastName" name="lastName" required className={FIELD} />
        </div>
        <div>
          <label className={LABEL} htmlFor="phone">Phone</label>
          <input id="phone" name="phone" type="tel" required className={FIELD} />
        </div>
        <div>
          <label className={LABEL} htmlFor="email">Email</label>
          <input id="email" name="email" type="email" className={FIELD} />
        </div>
        <div className="sm:col-span-2">
          <label className={LABEL} htmlFor="address">Property address</label>
          <input id="address" name="address" placeholder="Street, city" className={FIELD} />
        </div>
        <div>
          <label className={LABEL} htmlFor="service">Service needed</label>
          <select id="service" name="service" required defaultValue="" className={FIELD}>
            <option value="" disabled>Select a service…</option>
            {serviceOptions.map((s) => (
              <option key={s} value={s}>{s}</option>
            ))}
          </select>
        </div>
        <div>
          <label className={LABEL} htmlFor="timeline">Timeline</label>
          <select id="timeline" name="timeline" defaultValue="" className={FIELD}>
            <option value="" disabled>Select timeline…</option>
            <option>As soon as possible</option>
            <option>Within 2 weeks</option>
            <option>Within 1 month</option>
            <option>I&apos;m flexible</option>
            <option>Just getting a quote</option>
          </select>
        </div>
        <div className="sm:col-span-2">
          <label className={LABEL} htmlFor="details">Project details</label>
          <textarea
            id="details"
            name="details"
            rows={4}
            placeholder="Rooms, square footage, colors, anything that helps us scope the job…"
            className={FIELD}
          />
        </div>
      </div>

      {status === "error" && (
        <p className="mt-4 rounded-lg bg-red-50 px-3 py-2 text-sm text-red-700">
          Something went wrong sending your request. Please call us instead — we&apos;d love to help.
        </p>
      )}

      <button
        type="submit"
        disabled={status === "sending"}
        className="mt-5 w-full rounded-full bg-clay px-6 py-3.5 text-base font-bold text-white shadow-sm transition hover:bg-clayDark disabled:opacity-60"
      >
        {status === "sending" ? "Sending…" : "Request My Free Quote →"}
      </button>
      <p className="mt-3 text-center text-xs text-ink/50">
        We respond within one business day. No spam, ever.
      </p>
    </form>
  );
}
