"use client";

import React, { useState } from "react";
import { Check } from "lucide-react";
import { CAFE_INFO } from "@/data/store";

export function ContactForm() {
  const [name, setName] = useState("");
  const [contact, setContact] = useState("");
  const [message, setMessage] = useState("");
  const [submitted, setSubmitted] = useState(false);

  const handleSubmit = (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (!name.trim() || !message.trim()) return;
    setSubmitted(true);
  };

  const whatsappHandoffUrl = `https://wa.me/${CAFE_INFO.whatsappNumber}?text=${encodeURIComponent(
    `Hi Mera Mehfil Cafe! My name is ${name.trim() || "a guest"}${
      contact.trim() ? ` (${contact.trim()})` : ""
    }.\n\n${message.trim()}`
  )}`;

  if (submitted) {
    return (
      <div className="border border-[#C6922B]/30 bg-[#FAF6F0]/[0.03] p-6 sm:p-8">
        <p className="eb inline-flex items-center gap-2 text-[11px]">
          <Check className="h-3.5 w-3.5" />
          MESSAGE READY
        </p>
        <h3 className="font-castoro mt-3 text-2xl text-[#FAF6F0]">
          Thank you, {name}.
        </h3>
        <p className="mt-2.5 text-sm leading-relaxed text-[#FAF6F0]/[0.72]">
          Your note has been drafted. For the fastest reply from the cafe desk,
          send it straight to our WhatsApp or write another message below.
        </p>

        <div className="mt-6 flex flex-wrap items-center gap-3">
          <a
            href={whatsappHandoffUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="btn-solid min-h-[44px] px-6 text-[11.5px]"
          >
            OPEN IN WHATSAPP →
          </a>
          <button
            type="button"
            onClick={() => {
              setSubmitted(false);
              setName("");
              setContact("");
              setMessage("");
            }}
            className="btn min-h-[44px] px-5 text-[11.5px]"
          >
            NEW MESSAGE
          </button>
        </div>
      </div>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="space-y-7">
      <div>
        <label
          htmlFor="contact-name"
          className="font-jost block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6922B]"
        >
          Your Name
        </label>
        <input
          id="contact-name"
          name="name"
          type="text"
          required
          value={name}
          onChange={(e) => setName(e.target.value)}
          placeholder="e.g. Ananya Mohanty"
          className="mt-2 w-full border-b border-[#FAF6F0]/25 bg-transparent pb-3 text-[15px] text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 transition-colors focus:border-[#C6922B] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-info"
          className="font-jost block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6922B]"
        >
          Phone or Email
        </label>
        <input
          id="contact-info"
          name="contact"
          type="text"
          value={contact}
          onChange={(e) => setContact(e.target.value)}
          placeholder="+91 98765 43210 or email@example.com"
          className="mt-2 w-full border-b border-[#FAF6F0]/25 bg-transparent pb-3 text-[15px] text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 transition-colors focus:border-[#C6922B] focus:outline-none"
        />
      </div>

      <div>
        <label
          htmlFor="contact-message"
          className="font-jost block text-[11px] font-semibold uppercase tracking-[0.2em] text-[#C6922B]"
        >
          Message
        </label>
        <textarea
          id="contact-message"
          name="message"
          required
          rows={4}
          value={message}
          onChange={(e) => setMessage(e.target.value)}
          placeholder="Table inquiry, birthday booking, group pre-order, or feedback..."
          className="mt-2 w-full resize-none border-b border-[#FAF6F0]/25 bg-transparent pb-3 text-[15px] leading-relaxed text-[#FAF6F0] placeholder:text-[#FAF6F0]/35 transition-colors focus:border-[#C6922B] focus:outline-none"
        />
      </div>

      <div className="pt-2">
        <button
          type="submit"
          className="btn min-h-[46px] px-7 text-[12px]"
        >
          SEND MESSAGE →
        </button>
      </div>
    </form>
  );
}
