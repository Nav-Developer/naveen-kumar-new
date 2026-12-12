import { NextResponse } from "next/server";
import { getTemplateBySlug } from "@/data/templates";
import {
  createRazorpayOrder,
  TemplateStoreConfigError,
} from "@/lib/templateStore";

export async function POST(req: Request) {
  try {
    const body = (await req.json()) as { slug?: unknown };
    const slug = typeof body.slug === "string" ? body.slug.trim() : "";

    const template = getTemplateBySlug(slug);
    if (!template) {
      return NextResponse.json(
        { ok: false, error: "Template not found." },
        { status: 404 },
      );
    }

    const order = await createRazorpayOrder(template);

    return NextResponse.json({
      ok: true,
      orderId: order.orderId,
      amount: order.amount,
      currency: order.currency,
      keyId: order.keyId,
      template: {
        slug: template.slug,
        name: template.name,
        priceInr: template.priceInr,
      },
    });
  } catch (err) {
    if (err instanceof TemplateStoreConfigError) {
      return NextResponse.json(
        { ok: false, error: err.message },
        { status: 503 },
      );
    }
    console.error("create-order failed:", err);
    return NextResponse.json(
      { ok: false, error: "Unable to initiate Razorpay checkout right now." },
      { status: 500 },
    );
  }
}
