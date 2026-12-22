export type BuildRequestFields = {
  budget: string;
  processor: string;
  graphics: string;
  memory: string;
  storage: string;
  notes: string;
};

export type BuildRequestFieldName = keyof BuildRequestFields;

export const EMPTY_BUILD_REQUEST: BuildRequestFields = {
  budget: "",
  processor: "",
  graphics: "",
  memory: "",
  storage: "",
  notes: "",
};

/** How each field is named in the message the shop receives */
const MESSAGE_LABELS: Record<BuildRequestFieldName, string> = {
  budget: "Budget (Rs.)",
  processor: "Processor",
  graphics: "Graphics card",
  memory: "Memory",
  storage: "Storage",
  notes: "Notes",
};

const FIELD_NAMES = Object.keys(MESSAGE_LABELS) as BuildRequestFieldName[];

export const BUILD_REQUEST_EMAIL_SUBJECT = "Custom PC build request";

/** True once the visitor has typed at least one detail */
export function hasAnyRequestDetails(fields: BuildRequestFields): boolean {
  return FIELD_NAMES.some((name) => fields[name].trim() !== "");
}

/** The message sent to the shop. Empty fields are left out. */
export function buildBuildRequestMessage(fields: BuildRequestFields): string {
  const detailLines = FIELD_NAMES.filter((name) => fields[name].trim() !== "").map(
    (name) => `${MESSAGE_LABELS[name]}: ${fields[name].trim()}`,
  );

  return ["Hello, I'd like a quote for a custom PC build.", ...detailLines].join("\n");
}

/** Opens the visitor's own email app with the message already written */
export function buildBuildRequestMailtoLink(shopEmail: string, fields: BuildRequestFields): string {
  const subject = encodeURIComponent(BUILD_REQUEST_EMAIL_SUBJECT);
  const body = encodeURIComponent(buildBuildRequestMessage(fields));
  return `mailto:${shopEmail}?subject=${subject}&body=${body}`;
}

/** The message sent from a build's spotlight, naming the build and linking back to it */
export function buildSpotlightRequestMessage(buildTitle: string, buildPageUrl: string): string {
  return `Hello, I'd like a PC build like "${buildTitle}". Could you send me a quote?\n${buildPageUrl}`;
}
