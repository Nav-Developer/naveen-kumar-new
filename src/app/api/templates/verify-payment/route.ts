import { NextResponse } from "next/server";
import { getTemplateBySlug } from "@/data/templates";
import {
  fetchRazorpayOrder,
  issueTemplateDownload,
  TemplateStoreConfigError,
  verifyRazorpaySignature,
} from "@/lib/templateStore";

type VerifyRequestBody = {
  slug?: unknown;
  razorpay_order_id?: unknown;
  razorpay_payment_id?: unknown;
  razorpay_signature?: unknown;
  buyerName?: unknown;
  buyerEmail?: unknown;
};

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as VerifyRequestBody;
    const slug = typeof body.slug === "string" ? body.slug.trim() : "";
    const orderId =
      typeof body.razorpay_order_id === "string"
        ? body.razorpay_order_id.trim()
        : "";
    const paymentId =
      typeof body.razorpay_payment_id === "string"
        ? body.razorpay_payment_id.trim()
        : "";
    const signature =
      typeof body.razorpay_signature === "string"
        ? body.razorpay_signature.trim()
        : "";
    const buyerName =
      typeof body.buyerName === "string" ? body.buyerName.trim().slice(0, 120) : "";
    const buyerEmail =
      typeof body.buyerEmail === "string" ? body.buyerEmail.trim().slice(0, 180) : "";

    if (!slug || !orderId || !paymentId || !signature) {
      return NextResponse.json(
        { ok: false, error: "Missing payment verification fields." },
        { status: 400 },
      );
    }

    const template = getTemplateBySlug(slug);
    if (!template) {
      return NextResponse.json(
        { ok: false, error: "Template not found." },
        { status: 404 },
      );
    }

    const signatureValid = verifyRazorpaySignature({
      orderId,
      paymentId,
      signature,
    });

    if (!signatureValid) {
      return NextResponse.json(
        { ok: false, error: "Invalid payment signature." },
        { status: 400 },
      );
    }

    const order = await fetchRazorpayOrder(orderId);
    const expectedAmount = template.priceInr * 100;
    if (
      order.amount !== expectedAmount ||
      order.currency !== "INR" ||
      (order.notes?.template_slug && order.notes.template_slug !== template.slug)
    ) {
      return NextResponse.json(
        { ok: false, error: "Order details do not match selected template." },
        { status: 400 },
      );
    }

    const grant = await issueTemplateDownload({
      template,
      orderId,
      paymentId,
      buyerName: buyerName || undefined,
      buyerEmail: buyerEmail || undefined,
    });

    return NextResponse.json({
      ok: true,
      paymentId,
      orderId,
      templateName: template.name,
      ...grant,
    });
  } catch (err) {
    if (err instanceof TemplateStoreConfigError) {
      return NextResponse.json(
        { ok: false, error: err.message },
        { status: 503 },
      );
    }
    console.error("verify-payment failed:", err);
    return NextResponse.json(
      { ok: false, error: "Payment verification failed. Contact support on WhatsApp with your Payment ID." },
      { status: 500 },
    );
  }
}
