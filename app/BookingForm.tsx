"use client";

import { useState, type FormEvent } from "react";
import { createClient } from "@supabase/supabase-js";

const supabase = createClient(
  process.env.NEXT_PUBLIC_SUPABASE_URL!,
  process.env.NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY!
);

const field = "mt-1 block w-full rounded-md border border-slate-300 p-3";

export default function BookingForm() {
  const [message, setMessage] = useState("");
  const [sending, setSending] = useState(false);

  async function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    if (data.get("website")) return; // spam trap

    setSending(true);
    setMessage("");
        const error = await fetch("/api/bookings", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify(Object.fromEntries(data)),
    }).then((res) => (res.ok ? null : res.status), (err) => err);

    if (error) {
      console.error(error);
      setMessage("Your request wasn't sent. Please try again or call us.");
    } else {
      form.reset();
      setMessage("Request sent. We'll call you to confirm.");
    }
  }

  return (
    <form onSubmit={handleSubmit} className="mt-6 max-w-md space-y-4">
      <label className="block">Name
        <input name="name" required minLength={2} maxLength={80} className={field} />
      </label>
      <label className="block">Phone
        <input name="phone" type="tel" required pattern="[0-9+ ]{10,15}" className={field} />
      </label>
      <label className="block">Visit date
               <input name="visit_date" type="date" required ref={(el) => { if (el) el.min = new Date().toLocaleDateString("en-CA"); }} className={field} />
      </label>
      <input name="website" tabIndex={-1} autoComplete="off" className="hidden" />
            <p className="text-sm text-slate-600">
        We use your name, phone number and visit date only to arrange your appointment. Call us to have them deleted.
      </p>
      <button disabled={sending} className="rounded-md bg-teal-900 px-6 py-3 font-semibold text-white disabled:opacity-50">
        {sending ? "Sending..." : "Request booking"}
      </button>
      <p role="status">{message}</p>
    </form>
  );
}

