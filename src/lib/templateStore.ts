import crypto from "node:crypto";
import path from "node:path";
import { getTemplateBySlug, type TemplateItem } from "@/data/templates";

export class TemplateStoreConfigError extends Error {
  constructor(message: string) {
    super(message);
    this.name = "TemplateStoreConfigError";
  }
}

type RazorpayOrderResponse = {
  id: string;
  amount: number;
  currency: string;
  receipt: string;
  status: string;
  notes?: Record<string, string>;
};

export function getRazorpayConfig() {
  const keyId = (
    process.env.RAZORPAY_KEY_ID ??
    process.env.NEXT_PUBLIC_RAZORPAY_KEY_ID ??
    ""
  ).trim();
  const keySecret = (process.env.RAZORPAY_KEY_SECRET ?? "").trim();

  if (!keyId || !keySecret) {
    throw new TemplateStoreConfigError(
      "Razorpay is not configured. Set RAZORPAY_KEY_ID and RAZORPAY_KEY_SECRET in environment variables.",
    );
  }

  return { keyId, keySecret };
}

function getRazorpayAuthHeader(keyId: string, keySecret: string): string {
  return `Basic ${Buffer.from(`${keyId}:${keySecret}`).toString("base64")}`;
}

export async function createRazorpayOrder(template: TemplateItem): Promise<{
  orderId: string;
  amount: number;
  currency: string;
  keyId: string;
}> {
  const { keyId, keySecret } = getRazorpayConfig();
  const amountPaise = template.priceInr * 100;
  const receipt = `tpl_${template.id}_${Date.now()}`.slice(0, 40);

  const res = await fetch("https://api.razorpay.com/v1/orders", {
    method: "POST",
    headers: {
      "Content-Type": "application/json",
      Authorization: getRazorpayAuthHeader(keyId, keySecret),
    },
    body: JSON.stringify({
      amount: amountPaise,
      currency: "INR",
      receipt,
      notes: {
        template_slug: template.slug,
        template_name: template.name,
        zip_file: template.zipFileName,
      },
    }),
    signal: AbortSignal.timeout(15_000),
  });

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Razorpay order creation failed (${res.status}): ${errText}`);
  }

  const order = (await res.json()) as RazorpayOrderResponse;
  return {
    orderId: order.id,
    amount: order.amount,
    currency: order.currency,
    keyId,
  };
}

export async function fetchRazorpayOrder(
  orderId: string,
): Promise<RazorpayOrderResponse> {
  const { keyId, keySecret } = getRazorpayConfig();

  const res = await fetch(
    `https://api.razorpay.com/v1/orders/${encodeURIComponent(orderId)}`,
    {
      method: "GET",
      headers: {
        Authorization: getRazorpayAuthHeader(keyId, keySecret),
      },
      signal: AbortSignal.timeout(15_000),
    },
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(`Razorpay order lookup failed (${res.status}): ${errText}`);
  }

  return (await res.json()) as RazorpayOrderResponse;
}

export function verifyRazorpaySignature(params: {
  orderId: string;
  paymentId: string;
  signature: string;
}): boolean {
  const { keySecret } = getRazorpayConfig();
  const expected = crypto
    .createHmac("sha256", keySecret)
    .update(`${params.orderId}|${params.paymentId}`)
    .digest("hex");

  const expectedBuf = Buffer.from(expected, "utf8");
  const actualBuf = Buffer.from(params.signature, "utf8");
  if (expectedBuf.length !== actualBuf.length) return false;
  return crypto.timingSafeEqual(expectedBuf, actualBuf);
}

type DownloadTokenPayload = {
  slug: string;
  zipFileName: string;
  paymentId: string;
  exp: number;
};

function signLocalDownloadToken(payload: DownloadTokenPayload): string {
  const secret =
    process.env.TEMPLATE_DOWNLOAD_SECRET ?? getRazorpayConfig().keySecret;
  const encoded = Buffer.from(JSON.stringify(payload), "utf8").toString(
    "base64url",
  );
  const sig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");
  return `${encoded}.${sig}`;
}

export function verifyLocalDownloadToken(
  token: string,
): DownloadTokenPayload | null {
  const parts = token.split(".");
  if (parts.length !== 2) return null;

  const [encoded, sig] = parts;
  const secret =
    process.env.TEMPLATE_DOWNLOAD_SECRET ??
    process.env.RAZORPAY_KEY_SECRET ??
    "";
  if (!secret) return null;

  const expectedSig = crypto
    .createHmac("sha256", secret)
    .update(encoded)
    .digest("base64url");

  const a = Buffer.from(expectedSig, "utf8");
  const b = Buffer.from(sig, "utf8");
  if (a.length !== b.length || !crypto.timingSafeEqual(a, b)) return null;

  try {
    const parsed = JSON.parse(
      Buffer.from(encoded, "base64url").toString("utf8"),
    ) as DownloadTokenPayload;

    if (!parsed.slug || !parsed.zipFileName || !parsed.exp) return null;
    if (Date.now() > parsed.exp) return null;

    const template = getTemplateBySlug(parsed.slug);
    if (!template || template.zipFileName !== path.basename(parsed.zipFileName)) {
      return null;
    }

    return parsed;
  } catch {
    return null;
  }
}

function getSupabaseConfig() {
  const url = (process.env.SUPABASE_URL ?? "").trim().replace(/\/+$/, "");
  const serviceKey = (process.env.SUPABASE_SERVICE_ROLE_KEY ?? "").trim();
  const bucket =
    (process.env.SUPABASE_STORAGE_BUCKET ?? "").trim() || "template-zips";
  return url && serviceKey ? { url, serviceKey, bucket } : null;
}

async function recordSupabaseOrder(params: {
  url: string;
  serviceKey: string;
  template: TemplateItem;
  orderId: string;
  paymentId: string;
  buyerName?: string;
  buyerEmail?: string;
}) {
  try {
    const res = await fetch(`${params.url}/rest/v1/template_orders`, {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: params.serviceKey,
        Authorization: `Bearer ${params.serviceKey}`,
        Prefer: "resolution=ignore-duplicates,return=minimal",
      },
      body: JSON.stringify({
        razorpay_order_id: params.orderId,
        razorpay_payment_id: params.paymentId,
        template_id: params.template.id,
        template_slug: params.template.slug,
        template_name: params.template.name,
        zip_file: params.template.zipFileName,
        amount_inr: params.template.priceInr,
        buyer_name: params.buyerName || null,
        buyer_email: params.buyerEmail || null,
        status: "paid",
      }),
      signal: AbortSignal.timeout(10_000),
    });

    if (!res.ok) {
      console.error(
        "Supabase order log warning:",
        res.status,
        await res.text(),
      );
    }
  } catch (err) {
    console.error("Supabase order log failed:", err);
  }
}

async function createSupabaseSignedUrl(params: {
  url: string;
  serviceKey: string;
  bucket: string;
  zipFileName: string;
  expiresInSeconds: number;
}): Promise<string> {
  const objectPath = encodeURIComponent(params.zipFileName);
  const res = await fetch(
    `${params.url}/storage/v1/object/sign/${encodeURIComponent(params.bucket)}/${objectPath}`,
    {
      method: "POST",
      headers: {
        "Content-Type": "application/json",
        apikey: params.serviceKey,
        Authorization: `Bearer ${params.serviceKey}`,
      },
      body: JSON.stringify({ expiresIn: params.expiresInSeconds }),
      signal: AbortSignal.timeout(10_000),
    },
  );

  if (!res.ok) {
    const errText = await res.text();
    throw new Error(
      `Supabase Storage signed URL failed (${res.status}): ${errText}`,
    );
  }

  const data = (await res.json()) as { signedURL?: string };
  if (!data.signedURL) {
    throw new Error("Supabase Storage did not return a signedURL.");
  }

  const rawSigned = data.signedURL;
  const fullUrl = rawSigned.startsWith("http")
    ? rawSigned
    : rawSigned.startsWith("/storage/v1")
      ? `${params.url}${rawSigned}`
      : `${params.url}/storage/v1${rawSigned}`;

  const separator = fullUrl.includes("?") ? "&" : "?";
  return `${fullUrl}${separator}download=${encodeURIComponent(params.zipFileName)}`;
}

export async function issueTemplateDownload(params: {
  template: TemplateItem;
  orderId: string;
  paymentId: string;
  buyerName?: string;
  buyerEmail?: string;
}): Promise<{
  downloadUrl: string;
  fileName: string;
  expiresInSeconds: number;
}> {
  const expiresInSeconds = 600; // 10 minutes
  const supabase = getSupabaseConfig();

  if (supabase) {
    await recordSupabaseOrder({
      url: supabase.url,
      serviceKey: supabase.serviceKey,
      template: params.template,
      orderId: params.orderId,
      paymentId: params.paymentId,
      buyerName: params.buyerName,
      buyerEmail: params.buyerEmail,
    });

    const downloadUrl = await createSupabaseSignedUrl({
      url: supabase.url,
      serviceKey: supabase.serviceKey,
      bucket: supabase.bucket,
      zipFileName: params.template.zipFileName,
      expiresInSeconds,
    });

    return {
      downloadUrl,
      fileName: params.template.zipFileName,
      expiresInSeconds,
    };
  }

  if (process.env.TEMPLATE_ZIPS_DIR) {
    const token = signLocalDownloadToken({
      slug: params.template.slug,
      zipFileName: params.template.zipFileName,
      paymentId: params.paymentId,
      exp: Date.now() + expiresInSeconds * 1000,
    });

    return {
      downloadUrl: `/api/templates/download?token=${encodeURIComponent(token)}`,
      fileName: params.template.zipFileName,
      expiresInSeconds,
    };
  }

  throw new TemplateStoreConfigError(
    "Template storage is not configured. Set SUPABASE_URL, SUPABASE_SERVICE_ROLE_KEY, and SUPABASE_STORAGE_BUCKET (or TEMPLATE_ZIPS_DIR for local testing).",
  );
}
