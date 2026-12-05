import "server-only";

const DEFAULT_INTAKE_URL = "https://arkisolcrm.vercel.app/api/public/intake/arkitech";

type WebsiteInquiry = {
  name: string;
  email: string;
  phone?: string;
  company?: string;
  message: string;
};

export async function sendToPortal(inquiry: WebsiteInquiry): Promise<void> {
  const secret = process.env.PORTAL_INTAKE_SECRET?.trim();
  if (!secret) throw new Error("PORTAL_INTAKE_SECRET is not configured.");

  const url = process.env.PORTAL_INTAKE_URL?.trim() || DEFAULT_INTAKE_URL;
  const response = await fetch(url, {
    method: "POST",
    headers: { "Content-Type": "application/json", "x-website-intake-key": secret },
    body: JSON.stringify({ ...inquiry, source: "website" }),
    redirect: "error",
    signal: AbortSignal.timeout(8000),
  });
  if (!response.ok) throw new Error(`Portal intake returned HTTP ${response.status}.`);

  const result = (await response.json().catch(() => null)) as { ok?: unknown; id?: unknown } | null;
  if (result?.ok !== true || typeof result.id !== "string" || !result.id) {
    throw new Error("Portal intake did not confirm the lead was saved.");
  }
}
