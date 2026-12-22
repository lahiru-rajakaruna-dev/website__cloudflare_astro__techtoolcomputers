import { useState } from "react";
import { buildWhatsAppChatLink } from "@/features/cart/utils/buildWhatsAppLink";

/** Builds the message the shop receives. The name is left out if the visitor did not type one. */
function buildQuickMessage(name: string, message: string): string {
  const greeting = name.trim() ? `Hello, my name is ${name.trim()}.` : "Hello,";
  return `${greeting}\n${message.trim()}`;
}

/** A short message that opens WhatsApp with the words already typed */
export default function QuickMessageForm() {
  const [name, setName] = useState("");
  const [message, setMessage] = useState("");

  const canSend = message.trim() !== "";

  return (
    <form onSubmit={(event) => event.preventDefault()} className="flex h-full flex-col gap-3">
      <h2 className="font-display text-xl">Send a message</h2>

      <label className="fieldset">
        <span className="fieldset-legend">Your name</span>
        <input type="text" className="input w-full" value={name} onChange={(event) => setName(event.target.value)} />
      </label>

      <label className="fieldset flex-1 grid-rows-[auto_1fr]">
        <span className="fieldset-legend">Message</span>
        <textarea
          className="textarea min-h-28 w-full flex-1"
          placeholder="How can we help?"
          value={message}
          onChange={(event) => setMessage(event.target.value)}
        />
      </label>

      {canSend ? (
        <a
          href={buildWhatsAppChatLink(buildQuickMessage(name, message))}
          target="_blank"
          rel="noopener"
          className="btn btn-primary btn-lg rounded-xl"
        >
          Send on WhatsApp
        </a>
      ) : (
        <button type="button" disabled className="btn btn-primary btn-lg rounded-xl">
          Send on WhatsApp
        </button>
      )}
    </form>
  );
}
