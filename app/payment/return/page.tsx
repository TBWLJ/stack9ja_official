import { PaymentReturn } from "@/components/CustomerOrderStatus";

export default async function PaymentReturnPage({ searchParams }: { searchParams: Promise<{ reference?: string }> }) {
  const { reference } = await searchParams;
  return reference ? <PaymentReturn reference={reference} /> : <main className="customer-status"><section className="customer-status-card"><h1>Payment reference missing.</h1><p>Return to your order page to continue.</p></section></main>;
}
