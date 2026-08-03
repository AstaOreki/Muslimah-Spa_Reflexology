"use client";

import { useState, type FormEvent } from "react";
import { whatsappLink } from "@/lib/contact";

const treatmentOptions = [
  { value: "", label: "Not sure yet" },
  { value: "traditional-massage", label: "Traditional Massage" },
  { value: "foot-reflexology", label: "Foot Reflexology" },
  { value: "aromatherapy-spa", label: "Aromatherapy Spa" },
];

const packageOptions = [
  { value: "", label: "Single treatment (no membership)" },
  { value: "silver", label: "Silver — RM99 / 2 Sessions" },
  { value: "gold", label: "Gold — RM199 / 5 Sessions" },
  { value: "platinum", label: "Platinum — RM399 / Unlimited Monthly" },
];

const fieldClass =
  "w-full rounded-2xl border border-stone-800/20 bg-plaster-50 px-5 py-3.5 text-[0.95rem] text-ink placeholder:text-mist-light focus:border-ember-500";
const labelClass = "plaque mb-2 block text-[0.65rem] text-mist-light";

export default function ReserveForm({
  initialTreatment = "",
  initialPackage = "",
}: {
  initialTreatment?: string;
  initialPackage?: string;
}) {
  const [treatment, setTreatment] = useState(initialTreatment);
  const [pkg, setPkg] = useState(initialPackage);
  const [sent, setSent] = useState(false);

  function handleSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const data = new FormData(e.currentTarget);
    const name = data.get("name") as string;
    const phone = data.get("phone") as string;
    const date = data.get("date") as string;
    const time = data.get("time") as string;
    const notes = data.get("notes") as string;

    const treatmentLabel =
      treatmentOptions.find((t) => t.value === treatment)?.label ??
      "Not sure yet";
    const packageLabel =
      packageOptions.find((p) => p.value === pkg)?.label ??
      "Single treatment (no membership)";

    const lines = [
      "Hi! I'd like to book an appointment.",
      `Name: ${name}`,
      `Phone: ${phone}`,
      `Treatment: ${treatmentLabel}`,
      `Package: ${packageLabel}`,
      date ? `Preferred date: ${date}` : null,
      time ? `Preferred time: ${time}` : null,
      notes ? `Notes: ${notes}` : null,
    ].filter(Boolean);

    window.open(whatsappLink(lines.join("\n")), "_blank", "noopener,noreferrer");
    setSent(true);
  }

  return (
    <form onSubmit={handleSubmit} className="grid gap-6 sm:grid-cols-2">
      <div>
        <label htmlFor="name" className={labelClass}>
          Full Name
        </label>
        <input
          id="name"
          name="name"
          type="text"
          required
          placeholder="Your name"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="phone" className={labelClass}>
          WhatsApp / Phone Number
        </label>
        <input
          id="phone"
          name="phone"
          type="tel"
          required
          placeholder="+60 12-345 6789"
          className={fieldClass}
        />
      </div>

      <div>
        <label htmlFor="treatment" className={labelClass}>
          Treatment
        </label>
        <select
          id="treatment"
          name="treatment"
          value={treatment}
          onChange={(e) => setTreatment(e.target.value)}
          className={fieldClass}
        >
          {treatmentOptions.map((t) => (
            <option key={t.value} value={t.value}>
              {t.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="package" className={labelClass}>
          Membership Package
        </label>
        <select
          id="package"
          name="package"
          value={pkg}
          onChange={(e) => setPkg(e.target.value)}
          className={fieldClass}
        >
          {packageOptions.map((p) => (
            <option key={p.value} value={p.value}>
              {p.label}
            </option>
          ))}
        </select>
      </div>

      <div>
        <label htmlFor="date" className={labelClass}>
          Preferred Date
        </label>
        <input id="date" name="date" type="date" className={fieldClass} />
      </div>

      <div>
        <label htmlFor="time" className={labelClass}>
          Preferred Time
        </label>
        <input id="time" name="time" type="time" className={fieldClass} />
      </div>

      <div className="sm:col-span-2">
        <label htmlFor="notes" className={labelClass}>
          Notes (optional)
        </label>
        <textarea
          id="notes"
          name="notes"
          rows={3}
          placeholder="Anything else we should know?"
          className={`${fieldClass} resize-none`}
        />
      </div>

      <div className="sm:col-span-2">
        <button
          type="submit"
          className="glow-btn inline-flex w-full items-center justify-center gap-2 rounded-full bg-ember-500 px-7 py-3.5 text-[0.95rem] font-medium text-stone-950 transition-all duration-200 ease-out hover:bg-ember-400 active:scale-[0.98] sm:w-auto"
        >
          Send via WhatsApp
        </button>
        <p className="mt-3 text-[0.8rem] text-mist-light">
          {sent
            ? "Opened WhatsApp with your details — send the message to confirm your booking with us."
            : "We'll open WhatsApp with your details pre-filled so you can confirm directly with us."}
        </p>
      </div>
    </form>
  );
}
