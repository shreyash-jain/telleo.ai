/**
 * "Try the AI call" (/try-ai-call/, linked from the home page and the exhibition QR). The
 * form saves the visitor as a lead in the "Telleo – Try AI call (Exhibition)" list on the
 * Telleo demo institute, using the same open lead endpoint as leadSubmit.ts. The number the
 * visitor will call from is then sent to the demo's own caller endpoint (not with the lead,
 * where it would trip the one-lead-per-person check and break "try another language"). The
 * backend gives an inbound call the waiting form with the caller's number, never anyone
 * else's; forms with no number fall back to the oldest waiting one. It then answers as the
 * admission counsellor of the organisation they typed, in the language they picked.
 * Browser-side, like leadSubmit.ts.
 */
import { TEST_LINE, TEST_LINE_DISPLAY } from "./site";
import { utmNote } from "./track";

const API_BASE = "https://backend-stage.vacademy.io";
/** Telleo demo institute (CRM, ex-VOOM Sales) that owns the demo line. */
export const DEMO_INSTITUTE_ID = "3f343028-c866-442d-9b17-5fe681aaaebb";
/** Its "Telleo – Try AI call (Exhibition)" lead list. */
const DEMO_AUDIENCE_ID = "1d7e7d4d-60b8-4865-aff9-4550d43d3ce5";

// Custom-field ids on that list (ids, not names).
const FIELD = {
  fullName: "145b36f8-2e7b-4f50-b579-91b5d872e56c",
  organisation: "c750cc32-a2ad-4521-bc5e-d140aae43b0d",
  language: "53958528-8be4-4f95-9168-c3d26e8897e4",
} as const;

/** Digits of a phone the visitor typed, as +<digits>; 10 digits are taken as an Indian mobile. Null if not a phone. */
export function normalisePhone(raw: string): string | null {
  let d = raw.replace(/\D/g, "");
  if (d.length === 11 && d.startsWith("0")) d = d.slice(1);
  if (d.length === 10) return /^[6-9]/.test(d) ? `+91${d}` : null;
  if (d.length >= 11 && d.length <= 15 && !raw.trim().startsWith("0")) return `+${d}`;
  return null;
}

export const DIAL_NUMBER = TEST_LINE;
export const DIAL_DISPLAY = TEST_LINE_DISPLAY;

export interface DemoLanguage {
  code: string;
  label: string;
  nativeLabel: string;
}

/** Must match AiDemoCallLanguages in admin_core (the label is what the lead stores). */
export const LANGUAGES: DemoLanguage[] = [
  { code: "english", label: "English", nativeLabel: "English" },
  { code: "hinglish", label: "Hinglish", nativeLabel: "Hinglish" },
  { code: "hindi", label: "Hindi", nativeLabel: "हिन्दी" },
  { code: "tamil", label: "Tamil", nativeLabel: "தமிழ்" },
  { code: "malayalam", label: "Malayalam", nativeLabel: "മലയാളം" },
  { code: "kannada", label: "Kannada", nativeLabel: "ಕನ್ನಡ" },
  { code: "telugu", label: "Telugu", nativeLabel: "తెలుగు" },
  { code: "marathi", label: "Marathi", nativeLabel: "मराठी" },
  { code: "bengali", label: "Bengali", nativeLabel: "বাংলা" },
  { code: "gujarati", label: "Gujarati", nativeLabel: "ગુજરાતી" },
];

export type DemoStatus = "PENDING" | "CONNECTED" | "ENDED" | "EXPIRED";

export type SubmitResult =
  | { ok: true; leadId: string | null } // null = the server reported a duplicate
  | { ok: false; error: string };

const isLeadId = (s: string) => /^[0-9a-f-]{32,36}$/i.test(s.trim());

/** Saves the visitor as a lead (the number they will call from goes to setDemoCaller). */
export async function submitDemoLead(input: {
  name: string;
  organisation: string;
  language: string;
}): Promise<SubmitResult> {
  try {
    const res = await fetch(`${API_BASE}/admin-core-service/open/v1/audience/lead/submit`, {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({
        audience_id: DEMO_AUDIENCE_ID,
        source_type: "AUDIENCE_CAMPAIGN",
        source_id: utmNote() || "try-ai-call",
        custom_field_values: {
          [FIELD.fullName]: input.name,
          [FIELD.organisation]: input.organisation,
          [FIELD.language]: input.language,
        },
        user_dto: {
          id: "", username: "", email: "", full_name: input.name, address_line: "", city: "", region: "",
          pin_code: "", mobile_number: "", date_of_birth: null, gender: "", password: "",
          profile_pic_file_id: "", roles: [], last_login_time: null, root_user: false,
        },
      }),
    });
    const text = (await res.text().catch(() => "")).trim();
    if (res.status === 429) return { ok: false, error: "Too many tries from this network. Please wait a minute." };
    if (!res.ok) return { ok: false, error: "network" };
    if (isLeadId(text)) return { ok: true, leadId: text };
    if (/already/i.test(text)) return { ok: true, leadId: null };
    return { ok: false, error: "network" };
  } catch {
    return { ok: false, error: "network" };
  }
}

/**
 * Records the number the visitor will call from on their waiting demo lead, so their call
 * finds their form. False if not accepted (or an older backend without the endpoint): the
 * call then falls back to the oldest waiting form, as before.
 */
export async function setDemoCaller(leadId: string, phone: string): Promise<boolean> {
  try {
    const res = await fetch(
      `${API_BASE}/admin-core-service/open/v1/ai-demo-call/lead/${encodeURIComponent(leadId)}/caller`,
      { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify({ phone }) },
    );
    return res.ok;
  } catch {
    return false;
  }
}

export async function fetchDemoStatus(leadId: string): Promise<DemoStatus | null> {
  try {
    const res = await fetch(
      `${API_BASE}/admin-core-service/open/v1/ai-demo-call/lead/${encodeURIComponent(leadId)}/status`,
      { cache: "no-store" },
    );
    if (!res.ok) return null;
    return ((await res.json()) as { status: DemoStatus }).status;
  } catch {
    return null;
  }
}
