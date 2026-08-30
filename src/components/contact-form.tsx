"use client";

import { FormEvent, useState } from "react";

const CONTACT_EMAIL = "dev.htetaungwai@gmail.com";

export function ContactForm() {
  const [sent, setSent] = useState(false);

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = new FormData(event.currentTarget);
    const name = String(form.get("name") || "");
    const email = String(form.get("email") || "");
    const company = String(form.get("company") || "Not provided");
    const type = String(form.get("type") || "Not selected");
    const budget = String(form.get("budget") || "Not selected");
    const message = String(form.get("message") || "");
    const subject = `Portfolio inquiry from ${name} — ${type}`;
    const body = [`Name: ${name}`, `Email: ${email}`, `Company: ${company}`, `Project type: ${type}`, `Budget: ${budget}`, "", "Project details:", message].join("\n");

    window.location.href = `mailto:${CONTACT_EMAIL}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
    setSent(true);
  }

  if (sent) return <div className="success" role="status"><span>✓</span><h3>Your email is ready.</h3><p>Your mail app should now be open with the project details filled in. Review the email and press Send to deliver it to me.</p><button onClick={() => setSent(false)}>Write another inquiry</button></div>;

  return <form onSubmit={submit} className="contact-form"><label><span>Name *</span><input required name="name" placeholder="Your name" /></label><label><span>Email *</span><input required type="email" name="email" placeholder="you@company.com" /></label><label><span>Company</span><input name="company" placeholder="Company name" /></label><label><span>Project type *</span><select required name="type" defaultValue=""><option value="" disabled>Select one</option><option>Business Website</option><option>Web Application</option><option>Full-Stack Development</option><option>Automation</option><option>AI Integration</option><option>Other</option></select></label><label><span>Budget range</span><select name="budget" defaultValue=""><option value="" disabled>Select a range</option><option>Under $500</option><option>$500 – $1,000</option><option>$1,000 – $3,000</option><option>$3,000+</option><option>Not sure yet</option></select></label><label className="full"><span>Tell me about the project *</span><textarea required minLength={20} rows={5} name="message" placeholder="What are you looking to build?" /></label><button className="submit" type="submit">Prepare email inquiry ↗</button></form>;
}
