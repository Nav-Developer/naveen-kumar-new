"use client";

import Link from "next/link";
import { useEffect, useState, useSyncExternalStore } from "react";
import { createPortal } from "react-dom";
import { AnimatePresence, motion } from "framer-motion";
import {
  ArrowUpRight,
  Check,
  CheckCircle2,
  Download,
  ExternalLink,
  Eye,
  FileArchive,
  Loader2,
  MessageCircle,
  ShieldCheck,
  ShoppingBag,
  Sparkles,
  X,
} from "lucide-react";
import Reveal from "./Reveal";
import SectionHeader from "./SectionHeader";
import MotionBackground from "./MotionBackground";
import { WHATSAPP_NUMBER } from "@/data/constant";
import {
  templatesCatalog,
  type TemplateItem,
} from "@/data/templates";

type Category = (typeof templatesCatalog.categories)[number];

type RazorpaySuccessResponse = {
  razorpay_payment_id: string;
  razorpay_order_id: string;
  razorpay_signature: string;
};

type RazorpayOptions = {
  key: string;
  amount: number;
  currency: string;
  name: string;
  description: string;
  order_id: string;
  prefill?: {
    name?: string;
    email?: string;
  };
  notes?: Record<string, string>;
  theme?: { color?: string };
  modal?: { ondismiss?: () => void };
  handler: (response: RazorpaySuccessResponse) => void;
};

declare global {
  interface Window {
    Razorpay?: new (options: RazorpayOptions) => {
      open: () => void;
      on: (
        event: string,
        handler: (resp: { error?: { description?: string } }) => void,
      ) => void;
    };
  }
}

let razorpayScriptPromise: Promise<boolean> | null = null;

function loadRazorpayScript(): Promise<boolean> {
  if (typeof window === "undefined") return Promise.resolve(false);
  if (window.Razorpay) return Promise.resolve(true);
  if (razorpayScriptPromise) return razorpayScriptPromise;

  razorpayScriptPromise = new Promise((resolve) => {
    const script = document.createElement("script");
    script.src = "https://checkout.razorpay.com/v1/checkout.js";
    script.async = true;
    script.onload = () => resolve(true);
    script.onerror = () => {
      razorpayScriptPromise = null;
      resolve(false);
    };
    document.body.appendChild(script);
  });

  return razorpayScriptPromise;
}

type CheckoutSuccess = {
  downloadUrl: string;
  fileName: string;
  paymentId: string;
  expiresInSeconds: number;
};

function triggerBrowserDownload(url: string, fileName: string) {
  const link = document.createElement("a");
  link.href = url;
  link.download = fileName;
  link.rel = "noopener noreferrer";
  document.body.appendChild(link);
  link.click();
  document.body.removeChild(link);
}

const emptySubscribe = () => () => {};

export function TemplatesSection({
  showAll = true,
  embedded = false,
}: {
  showAll?: boolean;
  embedded?: boolean;
}) {
  const isBrowser = useSyncExternalStore(
    emptySubscribe,
    () => true,
    () => false,
  );
  const [activeCat, setActiveCat] = useState<Category>("All");
  const [previewItem, setPreviewItem] = useState<TemplateItem | null>(null);
  const [previewImgIdx, setPreviewImgIdx] = useState(0);
  const [selected, setSelected] = useState<TemplateItem | null>(null);
  const [buyerName, setBuyerName] = useState("");
  const [buyerEmail, setBuyerEmail] = useState("");
  const [status, setStatus] = useState<
    "idle" | "creating_order" | "awaiting_payment" | "verifying" | "paid"
  >("idle");
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [successData, setSuccessData] = useState<CheckoutSuccess | null>(null);

  const filtered = !showAll
    ? templatesCatalog.items.slice(0, 3)
    : activeCat === "All"
      ? templatesCatalog.items
      : templatesCatalog.items.filter((t) => t.category === activeCat);

  const closeModal = () => {
    if (status === "verifying" || status === "creating_order") return;
    setSelected(null);
    setStatus("idle");
    setErrorMsg(null);
    setSuccessData(null);
  };

  useEffect(() => {
    if (!selected && !previewItem) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === "Escape") {
        if (previewItem) setPreviewItem(null);
        else closeModal();
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  });

  const openPreview = (item: TemplateItem) => {
    setPreviewImgIdx(0);
    setPreviewItem(item);
  };

  const openCheckout = (item: TemplateItem) => {
    setSelected(item);
    setStatus("idle");
    setErrorMsg(null);
    setSuccessData(null);
  };

  const handlePayWithRazorpay = async () => {
    if (!selected) return;
    setErrorMsg(null);
    setStatus("creating_order");

    try {
      const scriptLoaded = await loadRazorpayScript();
      if (!scriptLoaded || !window.Razorpay) {
        throw new Error(
          "Could not load Razorpay Checkout. Please check your internet connection and try again.",
        );
      }

      const orderRes = await fetch("/api/templates/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ slug: selected.slug }),
      });

      const orderJson = (await orderRes.json()) as {
        ok?: boolean;
        error?: string;
        orderId?: string;
        amount?: number;
        currency?: string;
        keyId?: string;
      };

      if (!orderRes.ok || !orderJson.ok || !orderJson.orderId || !orderJson.keyId) {
        throw new Error(
          orderJson.error || "Unable to create Razorpay order right now.",
        );
      }

      setStatus("awaiting_payment");

      const rzp = new window.Razorpay({
        key: orderJson.keyId,
        amount: orderJson.amount ?? selected.priceInr * 100,
        currency: orderJson.currency ?? "INR",
        name: "Naveen Kumar Templates",
        description: `${selected.name} — Source Code ZIP`,
        order_id: orderJson.orderId,
        prefill: {
          name: buyerName.trim() || undefined,
          email: buyerEmail.trim() || undefined,
        },
        notes: {
          template_slug: selected.slug,
        },
        theme: {
          color: "#121213",
        },
        modal: {
          ondismiss: () => {
            setStatus((prev) => (prev === "awaiting_payment" ? "idle" : prev));
          },
        },
        handler: async (paymentResp) => {
          setStatus("verifying");
          setErrorMsg(null);
          try {
            const verifyRes = await fetch("/api/templates/verify-payment", {
              method: "POST",
              headers: { "Content-Type": "application/json" },
              body: JSON.stringify({
                slug: selected.slug,
                razorpay_order_id: paymentResp.razorpay_order_id,
                razorpay_payment_id: paymentResp.razorpay_payment_id,
                razorpay_signature: paymentResp.razorpay_signature,
                buyerName: buyerName.trim(),
                buyerEmail: buyerEmail.trim(),
              }),
            });

            const verifyJson = (await verifyRes.json()) as {
              ok?: boolean;
              error?: string;
              downloadUrl?: string;
              fileName?: string;
              paymentId?: string;
              expiresInSeconds?: number;
            };

            if (
              !verifyRes.ok ||
              !verifyJson.ok ||
              !verifyJson.downloadUrl ||
              !verifyJson.fileName
            ) {
              throw new Error(
                verifyJson.error ||
                  `Payment verified failed. Save Payment ID ${paymentResp.razorpay_payment_id} and contact support.`,
              );
            }

            const result: CheckoutSuccess = {
              downloadUrl: verifyJson.downloadUrl,
              fileName: verifyJson.fileName,
              paymentId: verifyJson.paymentId || paymentResp.razorpay_payment_id,
              expiresInSeconds: verifyJson.expiresInSeconds ?? 600,
            };

            setSuccessData(result);
            setStatus("paid");
            triggerBrowserDownload(result.downloadUrl, result.fileName);
          } catch (err) {
            setStatus("idle");
            setErrorMsg(
              err instanceof Error
                ? err.message
                : "Payment verification failed.",
            );
          }
        },
      });

      rzp.on("payment.failed", (resp) => {
        setStatus("idle");
        setErrorMsg(
          resp?.error?.description || "Payment was cancelled or failed.",
        );
      });

      rzp.open();
    } catch (err) {
      setStatus("idle");
      setErrorMsg(
        err instanceof Error ? err.message : "Something went wrong.",
      );
    }
  };

  const content = (
    <div className="mx-auto max-w-7xl">
      {embedded ? (
        <Reveal>
          <div className="mb-10 text-center">
            <span className="inline-block rounded-full border border-line bg-surface px-3.5 py-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-muted">
              {templatesCatalog.eyebrow}
            </span>
            <h3 className="mt-4 text-3xl font-extrabold tracking-tight text-fg md:text-4xl">
              {templatesCatalog.heading}
            </h3>
            <p className="mx-auto mt-2 max-w-2xl text-sm text-muted md:text-base">
              {templatesCatalog.subtitle}
            </p>
          </div>
        </Reveal>
      ) : (
        <SectionHeader
          eyebrow={templatesCatalog.eyebrow}
          heading={templatesCatalog.heading}
          subheading={templatesCatalog.subtitle}
        />
      )}

        {/* Trust / Pricing Strip */}
        <Reveal>
          <div className="mb-10 flex flex-wrap items-center justify-center gap-2.5 text-xs text-muted">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5 text-fg">
              <Sparkles className="h-3.5 w-3.5" />
              Flat ₹49 per template
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5">
              <FileArchive className="h-3.5 w-3.5" />
              Full Next.js Source + Docs ZIP
            </span>
            <span className="inline-flex items-center gap-1.5 rounded-full border border-line bg-surface px-3.5 py-1.5">
              <ShieldCheck className="h-3.5 w-3.5" />
              Razorpay Verified Instant Download
            </span>
          </div>
        </Reveal>

        {/* Category Filters */}
        {showAll && (
          <Reveal>
            <div className="mb-12 flex flex-wrap justify-center gap-2">
              {templatesCatalog.categories.map((cat) => (
                <button
                  key={cat}
                  type="button"
                  onClick={() => setActiveCat(cat)}
                  className={`relative cursor-pointer rounded-full border px-4 py-2 text-sm transition ${
                    activeCat === cat
                      ? "border-transparent text-bg"
                      : "border-line bg-surface text-muted hover:text-fg"
                  }`}
                >
                  {activeCat === cat && (
                    <motion.span
                      layoutId="template-filter-pill"
                      className="absolute inset-0 rounded-full bg-fg"
                      transition={{
                        type: "spring",
                        stiffness: 300,
                        damping: 30,
                      }}
                    />
                  )}
                  <span className="relative">{cat}</span>
                </button>
              ))}
            </div>
          </Reveal>
        )}

        {/* Templates Grid */}
        <motion.div
          layout
          className="grid gap-6 md:grid-cols-2 lg:grid-cols-3"
        >
          <AnimatePresence mode="popLayout">
            {filtered.map((tpl) => (
              <motion.article
                key={tpl.id}
                layout
                initial={{ opacity: 0, scale: 0.94 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.94 }}
                whileHover={{ y: -6 }}
                className="group flex flex-col overflow-hidden rounded-3xl border border-line bg-surface shadow-[var(--card-shadow)]"
              >
                {/* Preview Image */}
                <div className="relative aspect-[4/3] overflow-hidden bg-surface-2">
                  <img
                    src={tpl.previewImage}
                    alt={`${tpl.name} template preview`}
                    loading="lazy"
                    className="h-full w-full object-cover transition duration-500 group-hover:scale-105"
                  />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/15 to-transparent" />

                  <span className="absolute left-3 top-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-medium uppercase tracking-widest text-white backdrop-blur">
                    {tpl.style}
                  </span>

                  <span className="absolute right-3 top-3 inline-flex items-baseline gap-1.5 rounded-full border border-white/20 bg-black/70 px-3 py-1 text-xs font-bold text-white backdrop-blur">
                    <span>₹{tpl.priceInr}</span>
                    <del className="text-[10px] font-normal text-white/60">
                      ₹{tpl.originalPriceInr}
                    </del>
                  </span>

                  <span className="absolute bottom-3 left-3 rounded-full border border-white/15 bg-black/55 px-2.5 py-1 text-[10px] font-medium text-white/90 backdrop-blur">
                    {tpl.category}
                  </span>
                </div>

                {/* Details */}
                <div className="flex flex-1 flex-col p-6">
                  <div>
                    <p className="text-[11px] font-medium uppercase tracking-wider text-muted">
                      {tpl.tagline}
                    </p>
                    <h3 className="mt-1 text-lg font-bold text-fg">
                      {tpl.name}
                    </h3>
                    <p className="mt-2 text-sm leading-relaxed text-muted">
                      {tpl.desc}
                    </p>
                  </div>

                  <ul className="mt-4 space-y-1.5 border-t border-line pt-4 text-xs text-fg">
                    {tpl.features.slice(0, 3).map((feat) => (
                      <li key={feat} className="flex items-start gap-2">
                        <Check className="mt-0.5 h-3.5 w-3.5 shrink-0 text-muted" />
                        <span>{feat}</span>
                      </li>
                    ))}
                  </ul>

                  <div className="mt-4 flex flex-wrap gap-1.5">
                    {tpl.techStack.map((tech) => (
                      <span
                        key={tech}
                        className="rounded-md border border-line bg-surface-2 px-2 py-0.5 font-mono text-[11px] text-fg"
                      >
                        #{tech.toLowerCase().replace(/\s+/g, "-")}
                      </span>
                    ))}
                  </div>

                  {/* Card Actions */}
                  <div className="mt-auto flex items-center gap-2.5 pt-6">
                    {tpl.liveUrl ? (
                      <a
                        href={tpl.liveUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="inline-flex flex-1 items-center justify-center gap-1.5 rounded-full border border-line bg-surface-2 px-4 py-2.5 text-sm font-semibold text-fg transition hover:border-fg"
                      >
                        <ExternalLink className="h-3.5 w-3.5" />
                        Live Demo
                      </a>
                    ) : (
                      <button
                        type="button"
                        onClick={() => openPreview(tpl)}
                        className="inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full border border-line bg-surface-2 px-4 py-2.5 text-sm font-semibold text-fg transition hover:border-fg"
                      >
                        <Eye className="h-3.5 w-3.5" />
                        Preview
                      </button>
                    )}

                    <button
                      type="button"
                      onClick={() => openCheckout(tpl)}
                      className="btn-primary inline-flex flex-1 cursor-pointer items-center justify-center gap-1.5 rounded-full px-4 py-2.5 text-sm font-semibold transition hover:opacity-85 active:scale-95"
                    >
                      <ShoppingBag className="h-3.5 w-3.5" />
                      Buy ₹{tpl.priceInr}
                    </button>
                  </div>
                </div>
              </motion.article>
            ))}
          </AnimatePresence>
        </motion.div>

        {!showAll && templatesCatalog.items.length > 3 && (
          <div className="mt-12 flex justify-center">
            <Link
              href="/templates"
              className="btn-primary inline-flex items-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:opacity-85"
            >
              Show More Templates ({templatesCatalog.items.length})
              <ArrowUpRight className="h-4 w-4" />
            </Link>
          </div>
        )}
    </div>
  );

  const previewGallery =
    previewItem?.galleryImages && previewItem.galleryImages.length > 0
      ? previewItem.galleryImages
      : previewItem
        ? [previewItem.previewImage]
        : [];

  const previewModal = (
    <AnimatePresence>
      {previewItem && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={() => setPreviewItem(null)}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/75 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-preview-title"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="relative max-h-[90vh] w-full max-w-3xl overflow-y-auto rounded-3xl border border-line bg-surface p-6 shadow-2xl md:p-8"
          >
            <button
              type="button"
              aria-label="Close preview"
              onClick={() => setPreviewItem(null)}
              className="absolute right-4 top-4 z-10 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-2 text-fg transition hover:border-fg"
            >
              <X className="h-4 w-4" />
            </button>

            <div className="pr-10">
              <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                {previewItem.category} · {previewItem.style}
              </span>
              <h3
                id="template-preview-title"
                className="mt-1 text-2xl font-bold text-fg"
              >
                {previewItem.name}
              </h3>
              <p className="mt-1 text-sm text-muted">{previewItem.desc}</p>
            </div>

            <div className="mt-5 overflow-hidden rounded-2xl border border-line bg-surface-2">
              <img
                src={previewGallery[previewImgIdx] ?? previewItem.previewImage}
                alt={`${previewItem.name} screenshot ${previewImgIdx + 1}`}
                className="aspect-[16/10] w-full object-cover"
              />
            </div>

            {previewGallery.length > 1 && (
              <div className="mt-3 flex gap-2 overflow-x-auto pb-1">
                {previewGallery.map((img, idx) => (
                  <button
                    key={img}
                    type="button"
                    onClick={() => setPreviewImgIdx(idx)}
                    className={`h-14 w-20 shrink-0 cursor-pointer overflow-hidden rounded-xl border transition ${
                      idx === previewImgIdx
                        ? "border-fg ring-1 ring-fg"
                        : "border-line opacity-70 hover:opacity-100"
                    }`}
                  >
                    <img
                      src={img}
                      alt={`${previewItem.name} thumbnail ${idx + 1}`}
                      className="h-full w-full object-cover"
                    />
                  </button>
                ))}
              </div>
            )}

            <div className="mt-5 flex flex-col gap-4 border-t border-line pt-5 sm:flex-row sm:items-center sm:justify-between">
              <ul className="grid gap-1.5 text-xs text-fg sm:grid-cols-2">
                {previewItem.features.map((feat) => (
                  <li key={feat} className="flex items-center gap-1.5">
                    <Check className="h-3.5 w-3.5 shrink-0 text-muted" />
                    <span>{feat}</span>
                  </li>
                ))}
              </ul>

              <button
                type="button"
                onClick={() => {
                  const item = previewItem;
                  setPreviewItem(null);
                  openCheckout(item);
                }}
                className="btn-primary inline-flex shrink-0 cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:opacity-85"
              >
                <ShoppingBag className="h-4 w-4" />
                Buy ₹{previewItem.priceInr}
              </button>
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const modal = (
    <AnimatePresence>
      {selected && (
        <motion.div
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          onClick={closeModal}
          className="fixed inset-0 z-[70] flex items-center justify-center bg-black/70 p-4 backdrop-blur-sm"
        >
          <motion.div
            role="dialog"
            aria-modal="true"
            aria-labelledby="template-checkout-title"
            initial={{ opacity: 0, y: 20, scale: 0.96 }}
            animate={{ opacity: 1, y: 0, scale: 1 }}
            exit={{ opacity: 0, y: 20, scale: 0.96 }}
            onClick={(e) => e.stopPropagation()}
            className="relative w-full max-w-lg overflow-hidden rounded-3xl border border-line bg-surface p-6 shadow-2xl md:p-8"
          >
            <button
              type="button"
              aria-label="Close checkout"
              onClick={closeModal}
              className="absolute right-4 top-4 flex h-9 w-9 cursor-pointer items-center justify-center rounded-full border border-line bg-surface-2 text-fg transition hover:border-fg"
            >
              <X className="h-4 w-4" />
            </button>

            {status === "paid" && successData ? (
              <div className="space-y-5">
                <div className="inline-flex items-center gap-2 rounded-full border border-emerald-500/30 bg-emerald-500/10 px-3 py-1 text-xs font-semibold text-emerald-500">
                  <CheckCircle2 className="h-4 w-4" />
                  Payment Verified
                </div>

                <div>
                  <h3
                    id="template-checkout-title"
                    className="text-2xl font-bold text-fg"
                  >
                    Your Template ZIP is Ready!
                  </h3>
                  <p className="mt-1 text-sm text-muted">
                    Thank you for purchasing <strong>{selected.name}</strong>.
                    Your download should start automatically.
                  </p>
                </div>

                <div className="rounded-2xl border border-line bg-surface-2 p-4 text-xs">
                  <div className="flex items-center justify-between gap-2 text-muted">
                    <span>File</span>
                    <span className="font-mono text-fg">
                      {successData.fileName}
                    </span>
                  </div>
                  <div className="mt-2 flex items-center justify-between gap-2 text-muted">
                    <span>Payment ID</span>
                    <span className="font-mono text-fg">
                      {successData.paymentId}
                    </span>
                  </div>
                </div>

                <a
                  href={successData.downloadUrl}
                  download={successData.fileName}
                  className="btn-primary inline-flex w-full items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:opacity-85"
                >
                  <Download className="h-4 w-4" />
                  Download ZIP Now
                </a>

                <p className="text-center text-xs text-muted">
                  Link stays active for{" "}
                  {Math.round(successData.expiresInSeconds / 60)} minutes. Need
                  customization help?{" "}
                  <a
                    href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                      `Hi Naveen, I just purchased ${selected.name} (Payment ID: ${successData.paymentId}).`,
                    )}`}
                    target="_blank"
                    rel="noopener noreferrer"
                    className="underline text-fg"
                  >
                    Message on WhatsApp
                  </a>
                  .
                </p>
              </div>
            ) : (
              <div className="space-y-5">
                <div className="flex items-center gap-4 pr-8">
                  <img
                    src={selected.previewImage}
                    alt={selected.name}
                    className="h-16 w-20 shrink-0 rounded-xl border border-line object-cover"
                  />
                  <div className="min-w-0">
                    <span className="text-[10px] font-semibold uppercase tracking-widest text-muted">
                      {selected.category} · {selected.style}
                    </span>
                    <h3
                      id="template-checkout-title"
                      className="truncate text-lg font-bold text-fg"
                    >
                      {selected.name}
                    </h3>
                    <p className="mt-0.5 flex items-baseline gap-2 text-sm">
                      <span className="font-bold text-fg">
                        ₹{selected.priceInr}
                      </span>
                      <del className="text-xs text-muted">
                        ₹{selected.originalPriceInr}
                      </del>
                      <span className="text-xs text-muted">· Instant ZIP</span>
                    </p>
                  </div>
                </div>

                <div className="rounded-2xl border border-line bg-surface-2 p-4">
                  <p className="text-xs font-semibold uppercase tracking-wider text-muted">
                    Included in {selected.zipFileName}
                  </p>
                  <ul className="mt-2.5 grid gap-1.5 text-xs text-fg sm:grid-cols-2">
                    <li className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      Full Next.js source code
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      Single site.config.ts setup
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      Setup documentation
                    </li>
                    <li className="flex items-center gap-1.5">
                      <Check className="h-3.5 w-3.5 shrink-0" />
                      Commercial license
                    </li>
                  </ul>
                </div>

                <div className="grid gap-3 sm:grid-cols-2">
                  <div>
                    <label
                      htmlFor="tpl-buyer-name"
                      className="mb-1 block text-xs font-medium text-muted"
                    >
                      Your Name (optional)
                    </label>
                    <input
                      id="tpl-buyer-name"
                      type="text"
                      value={buyerName}
                      onChange={(e) => setBuyerName(e.target.value)}
                      placeholder="Naveen Kumar"
                      className="w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-fg outline-none transition focus:border-fg"
                    />
                  </div>
                  <div>
                    <label
                      htmlFor="tpl-buyer-email"
                      className="mb-1 block text-xs font-medium text-muted"
                    >
                      Email for Receipt (optional)
                    </label>
                    <input
                      id="tpl-buyer-email"
                      type="email"
                      value={buyerEmail}
                      onChange={(e) => setBuyerEmail(e.target.value)}
                      placeholder="you@example.com"
                      className="w-full rounded-xl border border-line bg-surface-2 px-3.5 py-2.5 text-sm text-fg outline-none transition focus:border-fg"
                    />
                  </div>
                </div>

                {errorMsg && (
                  <div className="rounded-2xl border border-red-500/30 bg-red-500/10 p-3.5 text-xs text-red-500">
                    <p>{errorMsg}</p>
                    <a
                      href={`https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(
                        `Hi Naveen, I want to buy the "${selected.name}" template (₹${selected.priceInr}).`,
                      )}`}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="mt-2 inline-flex items-center gap-1.5 font-semibold underline"
                    >
                      <MessageCircle className="h-3.5 w-3.5" />
                      Get it directly on WhatsApp
                    </a>
                  </div>
                )}

                <div className="flex flex-col gap-2.5">
                  <button
                    type="button"
                    disabled={
                      status === "creating_order" ||
                      status === "awaiting_payment" ||
                      status === "verifying"
                    }
                    onClick={handlePayWithRazorpay}
                    className="btn-primary inline-flex w-full cursor-pointer items-center justify-center gap-2 rounded-full px-6 py-3 text-sm font-semibold transition hover:opacity-85 disabled:cursor-not-allowed disabled:opacity-60"
                  >
                    {status === "creating_order" && (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Creating Razorpay Order...
                      </>
                    )}
                    {status === "awaiting_payment" && (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Complete Payment in Razorpay...
                      </>
                    )}
                    {status === "verifying" && (
                      <>
                        <Loader2 className="h-4 w-4 animate-spin" />
                        Verifying Payment &amp; Preparing ZIP...
                      </>
                    )}
                    {status === "idle" && (
                      <>
                        <ShieldCheck className="h-4 w-4" />
                        Pay ₹{selected.priceInr} with Razorpay
                      </>
                    )}
                  </button>

                  <p className="text-center text-[11px] text-muted">
                    UPI, Cards, Netbanking &amp; Wallets supported · Instant ZIP
                    unlocked after payment
                  </p>
                </div>
              </div>
            )}
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );

  const portals = isBrowser
    ? createPortal(
        <>
          {previewModal}
          {modal}
        </>,
        document.body,
      )
    : null;

  return embedded ? (
    <div className="relative mt-24 border-t border-line pt-20">
      {content}
      {portals}
    </div>
  ) : (
    <MotionBackground className="relative py-32 px-6">
      {content}
      {portals}
    </MotionBackground>
  );
}

export default TemplatesSection;
