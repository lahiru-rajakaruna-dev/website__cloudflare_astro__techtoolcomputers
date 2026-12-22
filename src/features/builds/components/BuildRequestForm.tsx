import { useState, type ChangeEvent } from "react";
import { SHOP_CONTACT } from "@/config/shop";
import { buildWhatsAppChatLink } from "@/features/cart/utils/buildWhatsAppLink";
import {
  EMPTY_BUILD_REQUEST,
  buildBuildRequestMailtoLink,
  buildBuildRequestMessage,
  hasAnyRequestDetails,
  type BuildRequestFieldName,
} from "../utils/buildRequestMessage";

type TextField = { name: BuildRequestFieldName; label: string; placeholder: string };

/** Plain text boxes, as agreed: the visitor types what they want, with no lists to choose from */
const TEXT_FIELDS: TextField[] = [
  { name: "budget", label: "Budget (Rs.)", placeholder: "For example 250,000" },
  { name: "processor", label: "Processor", placeholder: "For example Ryzen 5" },
  { name: "graphics", label: "Graphics card", placeholder: "For example RTX 4060" },
  { name: "memory", label: "Memory", placeholder: "For example 16 GB" },
  { name: "storage", label: "Storage", placeholder: "For example 1 TB SSD" },
];

const BUTTON_CLASSES = "btn btn-lg flex-1 rounded-xl";

/** Sends what the visitor typed to the shop on WhatsApp, or by email from their own mail app */
export default function BuildRequestForm() {
  const [fields, setFields] = useState(EMPTY_BUILD_REQUEST);

  const canSend = hasAnyRequestDetails(fields);
  const whatsAppLink = buildWhatsAppChatLink(buildBuildRequestMessage(fields));
  const emailLink = buildBuildRequestMailtoLink(SHOP_CONTACT.email, fields);

  function updateField(name: BuildRequestFieldName) {
    return (event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) =>
      setFields((current) => ({ ...current, [name]: event.target.value }));
  }

  return (
    <form onSubmit={(event) => event.preventDefault()} className="space-y-4">
      <div className="grid gap-3 sm:grid-cols-2">
        {TEXT_FIELDS.map((field) => (
          <label key={field.name} className="fieldset">
            <span className="fieldset-legend">{field.label}</span>
            <input
              type="text"
              className="input w-full"
              placeholder={field.placeholder}
              value={fields[field.name]}
              onChange={updateField(field.name)}
            />
          </label>
        ))}

        <label className="fieldset sm:col-span-2">
          <span className="fieldset-legend">Anything else we should know</span>
          <textarea
            className="textarea min-h-24 w-full"
            placeholder="What will you use it for? Any colour or size wishes?"
            value={fields.notes}
            onChange={updateField("notes")}
          />
        </label>
      </div>

      <div className="flex flex-col gap-3 sm:flex-row">
        {canSend ? (
          <>
            <a href={whatsAppLink} target="_blank" rel="noopener" className={`${BUTTON_CLASSES} btn-primary`}>
              Send on WhatsApp
            </a>
            <a href={emailLink} className={`${BUTTON_CLASSES} bg-neutral text-white`}>
              Send by email
            </a>
          </>
        ) : (
          <>
            <button type="button" disabled className={`${BUTTON_CLASSES} btn-primary`}>
              Send on WhatsApp
            </button>
            <button type="button" disabled className={BUTTON_CLASSES}>
              Send by email
            </button>
          </>
        )}
      </div>
      {!canSend && <p className="text-base-content/60 text-sm">Fill in at least one box to send your request.</p>}
    </form>
  );
}
