"use client";

import { useState } from "react";
import { supabase } from "@/lib/supabaseClient";
import emailjs from "@emailjs/browser";


export const metadata = {
  title: "Get a Free Quote | NodeNet",
  description:
    "Tell us about your project. We reply within 24 hours — usually much faster over WhatsApp.",
};

export default function Contact() {
  const [formData, setFormData] = useState({
    name: "",
    phone: "",
    email: "",
    projectDetails: "",
  });
  const [status, setStatus] = useState<"idle" | "loading" | "success" | "error">("idle");

  function handleChange(
    e: React.ChangeEvent<HTMLInputElement | HTMLTextAreaElement>
  ) {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  }

  async function handleSubmit(e: React.FormEvent) {
    e.preventDefault();

    if (!formData.name || !formData.phone) {
      setStatus("error");
      return;
    }

    setStatus("loading");


    const { error } = await supabase.from("leads").insert({
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      project_details: formData.projectDetails,
    });

    if (error) {
      console.error(error);
      setStatus("error");
      return;
    }
    

    try {
  await emailjs.send(
    process.env.NEXT_PUBLIC_EMAILJS_SERVICE_ID!,
    process.env.NEXT_PUBLIC_EMAILJS_TEMPLATE_ID!,
    {
      name: formData.name,
      phone: formData.phone,
      email: formData.email,
      project_details: formData.projectDetails,
    },
    process.env.NEXT_PUBLIC_EMAILJS_PUBLIC_KEY!
  );
} catch (err) {
  console.error("Email notification failed:", err);
  // Don't block the success state — the lead is already saved in Supabase either way
}
    setStatus("success");
    setFormData({ name: "", phone: "", email: "", projectDetails: "" });
  }

  return (
    <section id="contact" className="px-6 py-20 scroll-mt-24 flex flex-col items-center text-center">
  <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide border border-border rounded-pill px-4 py-2 mb-6">
    <span className="text-accent">●</span> GET IN TOUCH
  </span>

  <h2 className="font-heading font-bold text-3xl md:text-4xl leading-tight mb-4 max-w-lg">
    Stop losing deals. Start growing.
  </h2>

  <p className="text-text-muted max-w-md mb-10 leading-relaxed">
    You're losing customers to competitors with better digital
    experiences right now. Tell us what you need — we'll reply today
    with a plan.
  </p>

      <div className="flex flex-col md:flex-row gap-3 mb-8 max-w-2xl">
        <div className="flex items-center gap-3 border border-border rounded-card px-4 py-3 flex-1">
           <a 
           href="https://wa.me/919343952413?text=Hi%2C%20I%27m%20interested%20in%20a%20website%20for%20my%20business"
  target="_blank"
  rel="noopener noreferrer"
  className="flex items-center gap-3 border border-border rounded-card px-4 py-3 flex-1 hover:border-accent transition-colors"
>
          <span className="text-accent">●</span>
          <div>
            <div className="text-sm font-semibold">Fastest Reply: WhatsApp</div>
            <div className="text-xs text-text-muted">Usually replies in 10 minutes</div>
          </div>
          </a>
        </div>
       <button
  type="button"
  onClick={() => {
    navigator.clipboard.writeText("youremail@gmail.com");
    alert("Email copied to clipboard!");
  }}
  className="flex items-center gap-3 border border-border rounded-card px-4 py-3 flex-1 hover:border-accent transition-colors text-left"
>
            <span className="text-text-muted">✉</span>
            <div>
              <div className="text-sm font-semibold">General Inquiries</div>
              <div className="text-xs text-text-muted">khan2710zaid@gmail.com</div>
            </div>
          </button>
      </div>
       

      <span className="inline-flex items-center gap-2 font-mono text-xs tracking-wide border border-border rounded-pill px-4 py-2 mb-8">
        <span className="w-1.5 h-1.5 rounded-full bg-green-400" /> CURRENTLY ACCEPTING NEW CLIENTS
      </span>

      <div className="border border-border rounded-card p-6 max-w-xl">
        {status === "success" ? (
          <div className="text-center py-10">
            <div className="text-accent text-3xl mb-3">✓</div>
            <h3 className="font-heading font-bold text-lg mb-2">
              We got your request
            </h3>
            <p className="text-text-muted text-sm">
              We'll reply within 24 hours — usually much sooner over WhatsApp.
            </p>
          </div>
        ) : (
          <form onSubmit={handleSubmit}>
            <h3 className="font-heading font-bold text-lg mb-1">Request a Quote</h3>
            <p className="text-text-muted text-sm mb-6">
              Fill out the specs below. We'll crunch the numbers.
            </p>

            <label className="block font-mono text-xs text-text-muted mb-2">
              NAME / COMPANY *
            </label>
            <input
              name="name"
              value={formData.name}
              onChange={handleChange}
              placeholder="e.g. Sunrise Dental Clinic"
              className="w-full border border-border rounded-card px-4 py-2.5 mb-4 bg-transparent text-sm focus:outline-none focus:border-accent"
            />

            <label className="block font-mono text-xs text-text-muted mb-2">
              PHONE *
            </label>
            <input
              name="phone"
              value={formData.phone}
              onChange={handleChange}
              placeholder="WhatsApp preferred"
              className="w-full border border-border rounded-card px-4 py-2.5 mb-4 bg-transparent text-sm focus:outline-none focus:border-accent"
            />

            <label className="block font-mono text-xs text-text-muted mb-2">
              EMAIL
            </label>
            <input
              name="email"
              value={formData.email}
              onChange={handleChange}
              placeholder="name@company.com"
              className="w-full border border-border rounded-card px-4 py-2.5 mb-4 bg-transparent text-sm focus:outline-none focus:border-accent"
            />

            <label className="block font-mono text-xs text-text-muted mb-2">
              PROJECT DETAILS
            </label>
            <textarea
              name="projectDetails"
              value={formData.projectDetails}
              onChange={handleChange}
              placeholder="What's the current problem? What do you want to build?"
              rows={3}
              className="w-full border border-border rounded-card px-4 py-2.5 mb-6 bg-transparent text-sm focus:outline-none focus:border-accent resize-none"
            />

            {status === "error" && (
              <p className="text-red-400 text-xs mb-4">
                Please fill in your name and phone, then try again.
              </p>
            )}

            <button
              type="submit"
              disabled={status === "loading"}
              className="w-full bg-accent hover:bg-accent-hover text-black font-semibold py-3 rounded-pill transition-colors disabled:opacity-50"
            >
              {status === "loading" ? "Sending..." : "Request Build Proposal →"}
            </button>

            <p className="text-text-muted text-xs text-center mt-4">
              We value your privacy. No spam, ever.
            </p>
          </form>
        )}
      </div>
    </section>
  );
}