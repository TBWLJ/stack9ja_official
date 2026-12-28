"use client";

import { useEffect, useState } from "react";
import { apiBase } from "@/lib/api";

type OrderSummary = {
  reference: string;
  packageNameSnapshot: string;
  status: string;
  paymentStatus: string;
  amountDue: number;
  quotedAmount: number | null;
  monthlyAmount: number;
  createdAt: string;
  items: {
    name: string;
    description: string | null;
    totalAmount: number;
    recurring: boolean;
  }[];
};
type Result = { order: OrderSummary; error?: { message?: string } };
const money = (amount: number) =>
  new Intl.NumberFormat("en-NG", {
    style: "currency",
    currency: "NGN",
    maximumFractionDigits: 0,
  }).format(amount);

export function CustomerOrderStatus({ reference }: { reference: string }) {
  const [order, setOrder] = useState<OrderSummary | null>(null);
  const [error, setError] = useState("");
  const [busy, setBusy] = useState(false);
  const [accepted, setAccepted] = useState(false);
  useEffect(() => {
    let live = true;
    fetch(`${apiBase}/api/v1/public/orders/${encodeURIComponent(reference)}`)
      .then(async (response) => {
        const result = (await response.json()) as Result;
        if (!response.ok)
          throw new Error(result.error?.message ?? "Order not found.");
        return result.order;
      })
      .then((value) => {
        if (live) setOrder(value);
      })
      .catch((cause) => {
        if (live)
          setError(
            cause instanceof Error
              ? cause.message
              : "Could not load this order.",
          );
      });
    return () => {
      live = false;
    };
  }, [reference]);
  async function acceptQuote() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(
        `${apiBase}/api/v1/public/orders/${encodeURIComponent(reference)}/accept-quote`,
        {
          method: "POST",
          headers: { "Content-Type": "application/json" },
          body: JSON.stringify({ accepted: true }),
        },
      );
      const result = await response.json();
      if (!response.ok)
        throw new Error(
          result?.error?.message ?? "Could not accept this quotation.",
        );
      setAccepted(true);
      const refresh = await fetch(
        `${apiBase}/api/v1/public/orders/${encodeURIComponent(reference)}`,
      );
      const data = (await refresh.json()) as Result;
      if (refresh.ok) setOrder(data.order);
    } catch (cause) {
      setError(
        cause instanceof Error
          ? cause.message
          : "Could not accept this quotation.",
      );
    } finally {
      setBusy(false);
    }
  }
  async function pay() {
    setBusy(true);
    setError("");
    try {
      const response = await fetch(`${apiBase}/api/v1/payments/initialize`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderReference: reference }),
      });
      const result = await response.json();
      if (!response.ok)
        throw new Error(result?.error?.message ?? "Payment is unavailable.");
      window.location.assign(result.authorizationUrl);
    } catch (cause) {
      setError(
        cause instanceof Error ? cause.message : "Payment is unavailable.",
      );
    } finally {
      setBusy(false);
    }
  }
  return (
    <main className="customer-status">
      <a className="onboarding-brand" href="/">
        Stack<span>9ja</span>
        <small>BUILD · LAUNCH · SCALE</small>
      </a>
      <section className="customer-status-card">
        {error && !order ? (
          <div className="onboarding-error">{error}</div>
        ) : !order ? (
          <p>Loading order…</p>
        ) : (
          <>
            <span className="onboarding-eyebrow">
              STACK9JA ORDER · {order.reference}
            </span>
            <h1>
              {order.status === "AWAITING_CUSTOMER_FEEDBACK"
                ? "Your quotation is ready."
                : order.paymentStatus === "SUCCESSFUL"
                  ? "Payment confirmed."
                  : "Your request is in."}
            </h1>
            <p className="customer-status-lede">
              {order.packageNameSnapshot} · Received{" "}
              {new Date(order.createdAt).toLocaleDateString()}
            </p>
            <div className="customer-order-status">
              <span>
                Order status <b>{order.status.replaceAll("_", " ")}</b>
              </span>
              <span>
                Payment status <b>{order.paymentStatus.replaceAll("_", " ")}</b>
              </span>
            </div>
            <div className="customer-order-lines">
              {order.items.map((item, index) => (
                <div key={`${item.name}-${index}`}>
                  <span>
                    {item.name}
                    {item.recurring ? " · monthly" : ""}
                  </span>
                  <b>
                    {item.totalAmount
                      ? money(item.totalAmount)
                      : "To be quoted"}
                  </b>
                </div>
              ))}
            </div>
            {order.monthlyAmount > 0 && (
              <p className="customer-recurring-note">
                Care plan renewals: {money(order.monthlyAmount)} monthly. Manual
                renewal links and reminders will be used unless an eligible
                recurring payment setup is confirmed.
              </p>
            )}
            {order.status === "AWAITING_CUSTOMER_FEEDBACK" &&
              order.quotedAmount && (
                <div className="customer-quote-box">
                  <span>One-time project quotation</span>
                  <b>{money(order.quotedAmount)}</b>
                  {order.monthlyAmount > 0 && (
                    <small>
                      Plus {money(order.monthlyAmount)} for the first care-plan
                      month.
                    </small>
                  )}
                  <button
                    className="button button-green"
                    onClick={() => void acceptQuote()}
                    disabled={busy || accepted}
                  >
                    {accepted
                      ? "Quotation accepted"
                      : busy
                        ? "Saving…"
                        : "Accept quotation"}
                  </button>
                </div>
              )}
            {order.status === "AWAITING_PAYMENT" && (
              <div className="customer-pay-box">
                <span>Total payable now</span>
                <b>{money(order.amountDue)}</b>
                <button
                  className="button button-green"
                  onClick={() => void pay()}
                  disabled={busy}
                >
                  {busy
                    ? "Opening secure checkout…"
                    : "Continue to secure payment"}
                </button>
              </div>
            )}
            {error && <div className="onboarding-error">{error}</div>}
            <div className="customer-status-help">
              <p>Keep this order reference for future communication.</p>
              <a
                href={`https://wa.me/2348120940814?text=${encodeURIComponent(`Hello Stack9ja, I have a question about order ${reference}.`)}`}
                target="_blank"
                rel="noreferrer"
              >
                Contact Stack9ja on WhatsApp ↗
              </a>
            </div>
          </>
        )}
      </section>
    </main>
  );
}

export function PaymentReturn({ reference }: { reference: string }) {
  const [state, setState] = useState<"checking" | "verified" | "not-verified">(
    "checking",
  );
  const [orderReference, setOrderReference] = useState("");
  const [message, setMessage] = useState("");
  useEffect(() => {
    let live = true;
    fetch(`${apiBase}/api/v1/payments/verify/${encodeURIComponent(reference)}`)
      .then(async (response) => {
        const result = await response.json();
        if (!response.ok)
          throw new Error(
            result?.error?.message ?? "We could not confirm this payment yet.",
          );
        return result;
      })
      .then((result) => {
        if (!live) return;
        if (result.valid) {
          setState("verified");
          setOrderReference(result.orderReference ?? "");
        } else {
          setState("not-verified");
          setMessage(
            "The provider has not confirmed this payment. Your order remains unpaid until verification completes.",
          );
        }
      })
      .catch((cause) => {
        if (live) {
          setState("not-verified");
          setMessage(
            cause instanceof Error
              ? cause.message
              : "We could not confirm this payment yet.",
          );
        }
      });
    return () => {
      live = false;
    };
  }, [reference]);
  return (
    <main className="customer-status">
      <a className="onboarding-brand" href="/">
        Stack<span>9ja</span>
        <small>BUILD · LAUNCH · SCALE</small>
      </a>
      <section className="customer-status-card">
        <span className="onboarding-eyebrow">SECURE PAYMENT CHECK</span>
        <h1>
          {state === "checking"
            ? "Confirming your payment…"
            : state === "verified"
              ? "Payment confirmed."
              : "Payment not confirmed yet."}
        </h1>
        <p className="customer-status-lede">
          {state === "checking"
            ? "We’re checking the transaction directly with the payment provider."
            : state === "verified"
              ? "Your payment was verified by Stack9ja’s server."
              : message}
        </p>
        {state === "verified" && orderReference && (
          <a
            className="button button-green"
            href={`/order/${encodeURIComponent(orderReference)}`}
          >
            View your order ↗
          </a>
        )}
        {state === "not-verified" && (
          <a className="customer-status-link" href="/get-started">
            Return to Stack9ja ↗
          </a>
        )}
      </section>
    </main>
  );
}
