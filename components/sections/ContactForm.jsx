"use client";

import { useState } from "react";
import Button from "@/components/ui/Button";

const initialState = { name: "", email: "", company: "", budget: "", message: "" };

export default function ContactForm() {
  const [form, setForm] = useState(initialState);
  const [submitted, setSubmitted] = useState(false);

  function update(field) {
    return (e) => setForm((prev) => ({ ...prev, [field]: e.target.value }));
  }

  function handleSubmit(e) {
    e.preventDefault();
    setSubmitted(true);
    setForm(initialState);
  }

  if (submitted) {
    return (
      <div className="border border-accent bg-bg-raised p-8">
        <p className="font-mono text-sm text-accent">&gt; message_sent: true</p>
        <p className="mt-3 text-fg-dim">
          Thanks for reaching out. We respond to every inquiry within one business day.
        </p>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="flex flex-col gap-6 border border-border p-8">
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Name" id="name" required value={form.name} onChange={update("name")} />
        <Field label="Email" id="email" type="email" required value={form.email} onChange={update("email")} />
      </div>
      <div className="grid grid-cols-1 gap-6 sm:grid-cols-2">
        <Field label="Company" id="company" value={form.company} onChange={update("company")} />
        <Field label="Budget Range" id="budget" value={form.budget} onChange={update("budget")} placeholder="e.g. $10k-$25k" />
      </div>
      <div>
        <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
          Project Details
        </label>
        <textarea
          id="message"
          required
          rows={5}
          value={form.message}
          onChange={update("message")}
          placeholder="What are you building, and what's the timeline?"
          className="w-full resize-none border border-border-strong bg-bg px-4 py-3 text-sm text-fg placeholder:text-fg-dim focus:outline-none focus:border-accent"
        />
      </div>
      <Button type="submit" variant="primary" className="self-start">
        Send Message
      </Button>
    </form>
  );
}

function Field({ label, id, type = "text", required, value, onChange, placeholder }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-mono text-xs uppercase tracking-[0.1em] text-fg-dim">
        {label}
        {required && <span className="text-accent"> *</span>}
      </label>
      <input
        id={id}
        type={type}
        required={required}
        value={value}
        onChange={onChange}
        placeholder={placeholder}
        className="w-full border border-border-strong bg-bg px-4 py-3 text-sm text-fg placeholder:text-fg-dim focus:outline-none focus:border-accent"
      />
    </div>
  );
}
