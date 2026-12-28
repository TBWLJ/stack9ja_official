import { CustomerOrderStatus } from "@/components/CustomerOrderStatus";

export default async function OrderPage({ params }: { params: Promise<{ reference: string }> }) {
  const { reference } = await params;
  return <CustomerOrderStatus reference={reference} />;
}
