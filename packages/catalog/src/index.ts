export type PackageKey = "starter" | "business" | "store" | "custom";
export type Price = { min: number; max?: number; kind: "fixed" | "range" | "quote" };

export type ServicePackage = {
  key: PackageKey;
  name: string;
  eyebrow: string;
  description: string;
  price: Price;
  features: string[];
  bestFor: string;
};

export const servicePackages: ServicePackage[] = [
  {
    key: "starter",
    name: "Stack9ja Starter",
    eyebrow: "A confident first step",
    description: "A professional single-page website for individuals, entrepreneurs and small businesses ready to show up online.",
    price: { min: 35000, kind: "fixed" },
    bestFor: "Individuals, founders and small businesses",
    features: ["Single-page professional website", "Mobile-responsive design", "Business information and services showcase", "WhatsApp and contact details", "Basic SEO configuration", "Deployment and handover"],
  },
  {
    key: "business",
    name: "Stack9ja Business",
    eyebrow: "Room for your whole business",
    description: "A multi-page business website with room to explain your offer, build trust and invite enquiries.",
    price: { min: 55000, max: 75000, kind: "range" },
    bestFor: "Growing businesses that need a fuller online presence",
    features: ["Up to 5 standard pages, depending on scope", "Product or service catalogue", "Contact forms and WhatsApp enquiries", "Gallery and testimonial sections", "Basic SEO configuration", "Mobile-responsive design and deployment"],
  },
  {
    key: "store",
    name: "Stack9ja Store",
    eyebrow: "Sell online with confidence",
    description: "An online storefront for displaying products, receiving orders and accepting online payments.",
    price: { min: 85000, max: 130000, kind: "range" },
    bestFor: "Businesses ready to take orders online",
    features: ["E-commerce storefront and product categories", "Product management", "Shopping cart and checkout", "Payment gateway integration", "Order management and notifications", "Store administration and deployment"],
  },
  {
    key: "custom",
    name: "Stack9ja Custom",
    eyebrow: "Built around your operation",
    description: "Bespoke software for organisations with specific operational needs and workflows.",
    price: { min: 0, kind: "quote" },
    bestFor: "Organisations with a clearly defined business problem",
    features: ["Business and school management systems", "Church and community platforms", "Inventory, logistics and booking systems", "Customer management software", "Custom web applications", "APIs and third-party integrations"],
  },
];

export type CarePlan = {
  key: "basic-care" | "business-care" | "store-care";
  name: string;
  priceMonthly: number;
  description: string;
  coverage: string[];
  limits: string;
  backupFrequency: string;
  updateFrequency: string;
  responseTarget: string;
  autoRenewSupported: boolean;
  paystackPlanCode?: string;
  status: "draft-configurable";
};

// Initial draft coverage is centrally defined and must be confirmed by an administrator before sale.
export const carePlans: CarePlan[] = [
  { key: "basic-care", name: "Basic Care", priceMonthly: 7000, description: "Essential ongoing website care for small businesses.", coverage: ["Monthly website health check", "Monthly backup", "Routine platform and plugin updates", "Small content updates"], limits: "Up to 1 small content request per month", backupFrequency: "Monthly", updateFrequency: "Monthly", responseTarget: "Within 2 business days", status: "draft-configurable", autoRenewSupported: false },
  { key: "business-care", name: "Business Care", priceMonthly: 9000, description: "More hands-on maintenance for growing business websites.", coverage: ["Monthly website health check", "Monthly backup", "Routine platform and plugin updates", "Broken form and link checks", "Small content updates"], limits: "Up to 2 small support requests per month", backupFrequency: "Monthly", updateFrequency: "Monthly", responseTarget: "Within 2 business days", status: "draft-configurable", autoRenewSupported: false },
  { key: "store-care", name: "Store Care", priceMonthly: 14000, description: "Ongoing technical care for ecommerce storefronts.", coverage: ["Weekly backup", "Monthly platform and plugin updates", "Checkout and payment-flow health check", "Product and order-flow support", "Small content updates"], limits: "Up to 3 small support requests per month", backupFrequency: "Weekly", updateFrequency: "Monthly", responseTarget: "Within 1 business day", status: "draft-configurable", autoRenewSupported: false },
];

export type AddOn = { key: string; name: string; description: string; pricing: "quote" | "fixed"; oneTime: boolean };

export const addOns: AddOn[] = [
  { key: "domain", name: "Domain registration", description: "Domain choice and registration assistance. Final cost depends on the domain and registrar.", pricing: "quote", oneTime: true },
  { key: "hosting", name: "Hosting", description: "Hosting setup matched to your website and expected usage.", pricing: "quote", oneTime: false },
  { key: "extra-pages", name: "Additional pages", description: "Pages beyond the selected package scope.", pricing: "quote", oneTime: true },
  { key: "integrations", name: "Additional integrations", description: "Third-party services or workflows beyond the included package scope.", pricing: "quote", oneTime: true },
];

export function formatNaira(amount: number): string {
  return new Intl.NumberFormat("en-NG", { style: "currency", currency: "NGN", maximumFractionDigits: 0 }).format(amount);
}

export function packagePriceLabel(item: ServicePackage): string {
  if (item.price.kind === "quote") return "Custom quotation";
  if (item.price.kind === "range" && item.price.max) return `${formatNaira(item.price.min)} – ${formatNaira(item.price.max)}`;
  return formatNaira(item.price.min);
}
