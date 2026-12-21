"use client";

import { useEffect, useState, type FormEvent } from "react";
import { CheckCircle2, Info } from "lucide-react";
import { site } from "@/config/site";
import { contactCopy as c, topics } from "@/content/copy";
import { services } from "@/config/services";
import { useLang } from "@/lib/i18n";

export function ContactForm() {
  const { p } = useLang();
  const [topic, setTopic] = useState("general");
  const [state, setState] = useState<"idle" | "sending" | "done" | "error">("idle");

  // /contact?topic=business preselects a topic.
  useEffect(() => {
    const t = new URLSearchParams(location.search).get("topic");
    if (t && (t in topics || services.some((s) => s.slug === t))) setTopic(t);
  }, []);

  if (!site.formEndpoint) {
    return (
      <div className="panel">
        <Info size={28} aria-hidden="true" />
        <h2>{p(c.closedTitle)}</h2>
        <p>{p(c.closedText)}</p>
        {site.email && <a className="more" href={`mailto:${site.email}`}>{site.email}</a>}
        {site.phone && <a className="more" href={`tel:${site.phone}`}>{site.phone}</a>}
      </div>
    );
  }

  async function onSubmit(e: FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const body = new FormData(e.currentTarget);
    if (body.get("website")) return setState("done");
    setState("sending");
    try {
      const res = await fetch(site.formEndpoint, { method: "POST", body, headers: { Accept: "application/json" } });
      setState(res.ok ? "done" : "error");
    } catch {
      setState("error");
    }
  }

  if (state === "done") {
    return <div className="panel" role="status"><CheckCircle2 size={28} aria-hidden="true" /><p>{p(c.done)}</p></div>;
  }

  return (
    <form className="panel" onSubmit={onSubmit}>
      <label>{p(c.topic)}
        <select name="topic" value={topic} onChange={(e) => setTopic(e.target.value)}>
          {Object.entries(topics).map(([k, v]) => <option key={k} value={k}>{p(v)}</option>)}
          {services.map((s) => <option key={s.slug} value={s.slug}>{p(s.name)}</option>)}
        </select>
      </label>
      <label>{p(c.name)}<input name="name" required maxLength={80} autoComplete="name" /></label>
      <label>{p(c.reach)}<input name="contact" required minLength={6} maxLength={120} /></label>
      <label>{p(c.message)}<textarea name="message" rows={4} maxLength={1500} /></label>
      <input name="website" tabIndex={-1} autoComplete="off" className="sr" aria-hidden="true" />
      {state === "error" && <p className="error" role="alert">{p(c.fail)}</p>}
      <button className="btn btn--accent" disabled={state === "sending"}>{p(state === "sending" ? c.sending : c.send)}</button>
      <small>{p(c.consent)}</small>
    </form>
  );
}
