import { useState, type FormEvent } from "react";
import { ArrowUpRight, Check, Copy } from "lucide-react";
import { Button } from "@/components/ui/button";
import Seo from "@/components/Seo";
import { cn } from "@/lib/utils";
import { personalInfo } from "@/data/portfolio";

const EMPTY = { name: "", email: "", message: "" };
type Field = keyof typeof EMPTY;
type Status = "idle" | "sending" | "sent" | "failed";

const profiles = [
  { label: "GitHub", href: personalInfo.social.github },
  { label: "LinkedIn", href: personalInfo.social.linkedin },
  { label: "Kaggle", href: personalInfo.social.kaggle },
  { label: "LeetCode", href: personalInfo.social.leetcode },
];

const check = (form: typeof EMPTY) => {
  const e: Partial<Record<Field, string>> = {};
  if (!form.name.trim()) e.name = "Add your name.";
  if (!form.email.trim()) e.email = "Add your email, so I can reply.";
  else if (!/^\S+@\S+\.\S+$/.test(form.email.trim())) e.email = "This doesn't look like a full email address.";
  if (!form.message.trim()) e.message = "Write a message first.";
  return e;
};

const Contact = () => {
  const [form, setForm] = useState(EMPTY);
  const [errors, setErrors] = useState<Partial<Record<Field, string>>>({});
  const [status, setStatus] = useState<Status>("idle");
  const [copied, setCopied] = useState(false);
  // Honeypot: hidden from people; bots tick it and the message is dropped.
  const [botcheck, setBotcheck] = useState(false);

  const submit = async (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    if (botcheck || status === "sending") return;
    const found = check(form);
    setErrors(found);
    const first = Object.keys(found)[0];
    if (first) {
      e.currentTarget.querySelector<HTMLElement>(`[name="${first}"]`)?.focus();
      return;
    }
    setStatus("sending");
    try {
      const res = await fetch("https://api.web3forms.com/submit", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ access_key: "d66016d8-f59d-4799-913d-1433391f42e5", botcheck, ...form }),
      });
      if (!res.ok) throw new Error(`HTTP ${res.status}`);
      setForm(EMPTY);
      setStatus("sent");
    } catch {
      setStatus("failed");
    }
  };

  const copyEmail = async () => {
    try {
      await navigator.clipboard.writeText(personalInfo.email);
      setCopied(true);
      setTimeout(() => setCopied(false), 1800);
    } catch {
      // Clipboard blocked: the address is on screen to select by hand.
    }
  };

  const field = (name: Field, label: string, type: "text" | "email" | "textarea") => {
    const props = {
      id: `contact-${name}`,
      name,
      value: form[name],
      autoComplete: name === "message" ? "off" : name,
      "aria-invalid": !!errors[name],
      "aria-describedby": errors[name] ? `contact-${name}-error` : undefined,
      className: cn(
        "mt-2 block w-full rounded-control border-[1.5px] bg-surface px-4 text-[1.0625rem] transition-colors",
        errors[name] ? "border-bad" : "border-ink/50 hover:border-ink",
      ),
      onChange: (e: { target: { value: string } }) => {
        setForm({ ...form, [name]: e.target.value });
        if (errors[name]) setErrors({ ...errors, [name]: undefined });
        if (status !== "sending") setStatus("idle");
      },
    };
    return (
      <div>
        <label htmlFor={props.id} className="font-semibold">
          {label}
        </label>
        {type === "textarea" ? (
          <textarea {...props} rows={6} className={cn(props.className, "resize-y py-3 leading-normal")} />
        ) : (
          <input {...props} type={type} className={cn(props.className, "h-12")} />
        )}
        {errors[name] && (
          <p id={`contact-${name}-error`} className="mt-1.5 text-[0.9375rem] font-semibold text-bad">
            {errors[name]}
          </p>
        )}
      </div>
    );
  };

  return (
    <>
      <Seo
        title="Contact"
        description="Get in touch with Aman Parganiha about AI and ML roles, freelance work or consulting."
        path="/contact"
      />
      <div className="wrap pb-24 pt-12 lg:pt-20">
        <h1 className="t-page">Contact</h1>
        <p className="t-lede mt-6 max-w-[52ch]">{personalInfo.availability}</p>

        <div className="mt-14 grid gap-x-20 gap-y-16 lg:grid-cols-[minmax(0,7fr)_minmax(0,5fr)]">
          <form onSubmit={submit} noValidate className="space-y-6">
            {field("name", "Your name", "text")}
            {field("email", "Your email", "email")}
            {field("message", "Message", "textarea")}
            <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
              <input
                type="checkbox"
                name="botcheck"
                checked={botcheck}
                onChange={(e) => setBotcheck(e.target.checked)}
                className="hidden"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
              />
              <Button type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Sending" : "Send message"}
              </Button>
              <p role="status" className="font-semibold">
                {status === "sent" && "Message sent. I'll reply by email."}
                {status === "failed" && (
                  <span className="text-bad">The message didn't send. Try again, or email me directly.</span>
                )}
              </p>
            </div>
          </form>

          <div className="space-y-10">
            <div>
              <h2 className="text-xl">Email</h2>
              <p className="mt-3">
                <a href={`mailto:${personalInfo.email}`} className="link break-all text-lg font-semibold">
                  {personalInfo.email}
                </a>
              </p>
              <Button variant="quiet" size="sm" className="mt-4" onClick={copyEmail}>
                {copied ? <Check size={16} aria-hidden="true" /> : <Copy size={16} aria-hidden="true" />}
                <span aria-live="polite">{copied ? "Copied" : "Copy address"}</span>
              </Button>
            </div>
            <div>
              <h2 className="text-xl">Elsewhere</h2>
              <ul className="mt-3 border-b">
                {profiles.map((p) => (
                  <li key={p.label} className="border-t">
                    <a
                      href={p.href}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="flex min-h-[3.25rem] items-center justify-between font-semibold"
                    >
                      <span className="row-title">{p.label}</span> <ArrowUpRight size={18} aria-hidden="true" />
                    </a>
                  </li>
                ))}
              </ul>
            </div>
            <p className="text-ink-2">Based in {personalInfo.location}.</p>
          </div>
        </div>
      </div>
    </>
  );
};

export default Contact;
