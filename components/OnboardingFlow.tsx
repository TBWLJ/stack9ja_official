"use client";

import { useEffect, useMemo, useRef, useState, type ChangeEvent } from "react";
import { addOns, carePlans, formatNaira, packagePriceLabel, servicePackages, type PackageKey } from "@stack9ja/catalog";
import { FiArrowLeft, FiArrowRight, FiCheck, FiChevronDown, FiShield } from "react-icons/fi";
import { useRouter } from "next/navigation";

type Customer = { fullName: string; businessName: string; email: string; phone: string; whatsapp: string; location: string; category: string };
type Business = { description: string; productsServices: string; idealCustomers: string; differentiator: string; existingWebsite: string; social: string; preferredDomain: string; preferredColors: string };
type FormState = { packageKey: PackageKey; customer: Customer; business: Business; details: Record<string, string>; addOnKeys: string[]; carePlanKey: string };
const emptyForm: FormState = { packageKey: "starter", customer: { fullName: "", businessName: "", email: "", phone: "", whatsapp: "", location: "", category: "" }, business: { description: "", productsServices: "", idealCustomers: "", differentiator: "", existingWebsite: "", social: "", preferredDomain: "", preferredColors: "" }, details: {}, addOnKeys: [], carePlanKey: "" };
const termsVersion = "stack9ja-onboarding-v1-2026-12-26";
const apiBase = (process.env.NEXT_PUBLIC_API_BASE_URL ?? (process.env.NODE_ENV === "development" ? "http://localhost:4000" : "")).replace(/\/$/, "");

async function apiPost<T>(path: string, body: unknown): Promise<T> {
  if (!apiBase) throw new Error("Online order intake is not configured yet. Please contact Stack9ja and share your selected package.");
  const response = await fetch(`${apiBase}/api/v1${path}`, { method: "POST", headers: { "Content-Type": "application/json" }, body: JSON.stringify(body) });
  const result = await response.json().catch(() => ({}));
  if (!response.ok) throw new Error(result?.error?.message ?? "We couldn’t submit your request. Please try again.");
  return result as T;
}

export function OnboardingFlow({ initialPackage, initialCarePlan }: { initialPackage?: string; initialCarePlan?: string }) {
  const router = useRouter();
  const sectionRef = useRef<HTMLDivElement>(null);
  const [step, setStep] = useState(1);
  const [form, setForm] = useState<FormState>({ ...emptyForm, packageKey: (initialPackage as PackageKey) ?? "starter", carePlanKey: initialCarePlan ?? "" });
  const [draftToken, setDraftToken] = useState("");
  const [loadingDraft, setLoadingDraft] = useState(true);
  const [termsAccepted, setTermsAccepted] = useState(false);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [saveMessage, setSaveMessage] = useState("");
  const [idempotencyKey, setIdempotencyKey] = useState("");
  const [availablePackages, setAvailablePackages] = useState(servicePackages);
  const [availableCarePlans, setAvailableCarePlans] = useState(carePlans);
  const [availableAddOns, setAvailableAddOns] = useState(addOns);
  const packageInfo = useMemo(() => availablePackages.find((item) => item.key === form.packageKey) ?? availablePackages[0], [form.packageKey, availablePackages]);
  const carePlan = availableCarePlans.find((item) => item.key === form.carePlanKey);

  useEffect(() => {
    if (!apiBase) return;
    fetch(`${apiBase}/api/v1/catalog`).then((response) => { if (!response.ok) throw new Error("Catalogue unavailable"); return response.json(); }).then((catalog: { packages?: Array<Record<string, unknown>>; carePlans?: Array<Record<string, unknown>>; addOns?: Array<Record<string, unknown>> }) => {
      if (catalog.packages?.length) setAvailablePackages(catalog.packages.map((item) => ({ key: item.key as PackageKey, name: String(item.name), eyebrow: String(item.eyebrow ?? "A Stack9ja solution"), description: String(item.description), price: { kind: String(item.priceKind).toLowerCase() as "fixed" | "range" | "quote", min: Number(item.priceMin), max: item.priceMax == null ? undefined : Number(item.priceMax) }, features: Array.isArray(item.features) ? item.features.map(String) : [], bestFor: String(item.bestFor ?? "Businesses with a clear digital goal") })));
      if (catalog.carePlans) setAvailableCarePlans(catalog.carePlans.map((item) => ({ key: item.key as typeof carePlans[number]["key"], name: String(item.name), description: String(item.description), priceMonthly: Number(item.monthlyPrice), coverage: Array.isArray(item.includedServices) ? item.includedServices.map(String) : [], limits: String(item.supportLimits), backupFrequency: String(item.backupFrequency), updateFrequency: String(item.updateFrequency), responseTarget: String(item.responseTarget), status: "draft-configurable", autoRenewSupported: Boolean(item.autoRenewSupported), paystackPlanCode: typeof item.paystackPlanCode === "string" ? item.paystackPlanCode : undefined })));
      if (catalog.addOns) setAvailableAddOns(catalog.addOns.map((item) => ({ key: String(item.key), name: String(item.name), description: String(item.description), pricing: String(item.pricing).toLowerCase() === "fixed" ? "fixed" : "quote", oneTime: !Boolean(item.isRecurring) })));
    }).catch(() => undefined);
  }, []);

  useEffect(() => {
    const token = window.sessionStorage.getItem("stack9ja-onboarding-draft");
    if (!token || !apiBase) { setLoadingDraft(false); return; }
    fetch(`${apiBase}/api/v1/onboarding/drafts/${encodeURIComponent(token)}`).then(async (response) => {
      if (!response.ok) throw new Error("Draft not available");
      return response.json();
    }).then((draft: { token: string; lastStep: number; payload: FormState }) => {
      setDraftToken(draft.token);
      setForm(draft.payload);
      setStep(Math.min(5, Math.max(1, draft.lastStep)));
      setSaveMessage("Your saved draft is ready.");
    }).catch(() => window.sessionStorage.removeItem("stack9ja-onboarding-draft")).finally(() => setLoadingDraft(false));
  }, []);

  function updateCustomer(event: ChangeEvent<HTMLInputElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, customer: { ...current.customer, [name]: value } }));
  }
  function updateBusiness(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement>) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, business: { ...current.business, [name]: value } }));
  }
  function updateDetail(event: ChangeEvent<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>) {
    const { name, value } = event.target;
    setForm((current) => ({ ...current, details: { ...current.details, [name]: value } }));
  }
  function toggleAddOn(key: string) {
    setForm((current) => ({ ...current, addOnKeys: current.addOnKeys.includes(key) ? current.addOnKeys.filter((item) => item !== key) : [...current.addOnKeys, key] }));
  }

  async function saveDraft(nextStep: number) {
    if (!apiBase) { setSaveMessage("Draft saving becomes available when the shared API is configured."); return; }
    try {
      const result = await apiPost<{ token: string }>("/onboarding/drafts", { token: draftToken || undefined, packageKey: form.packageKey, lastStep: nextStep, payload: form });
      setDraftToken(result.token);
      window.sessionStorage.setItem("stack9ja-onboarding-draft", result.token);
      setSaveMessage("Draft saved securely for 7 days on this device.");
    } catch { setSaveMessage("We couldn’t save your draft right now. Your current page is still open."); }
  }

  function next() {
    const required = sectionRef.current?.querySelectorAll<HTMLInputElement | HTMLTextAreaElement | HTMLSelectElement>("[required]") ?? [];
    for (const field of required) if (!field.checkValidity()) { field.reportValidity(); return; }
    const nextStep = Math.min(5, step + 1);
    setStep(nextStep);
    setError("");
    void saveDraft(nextStep);
    window.scrollTo({ top: 0, behavior: "smooth" });
  }
  function back() { setStep(Math.max(1, step - 1)); setError(""); window.scrollTo({ top: 0, behavior: "smooth" }); }

  async function submitOrder() {
    if (!termsAccepted) { setError("Accept the project and payment terms before submitting."); return; }
    setBusy(true); setError("");
    try {
      const submissionKey = idempotencyKey || crypto.randomUUID();
      if (!idempotencyKey) setIdempotencyKey(submissionKey);
      const result = await apiPost<{ orderReference: string; paymentRequired: boolean; quoteRequired: boolean }>("/onboarding", {
        idempotencyKey: submissionKey, packageKey: form.packageKey, customer: form.customer,
        business: { ...form.business, socialHandles: form.business.social ? { links: form.business.social } : {} },
        details: form.details, addOnKeys: form.addOnKeys, carePlanKey: form.carePlanKey || undefined,
        termsAccepted: true, termsVersion, draftToken: draftToken || undefined,
      });
      window.sessionStorage.removeItem("stack9ja-onboarding-draft");
      if (result.paymentRequired) {
        try {
          const payment = await apiPost<{ authorizationUrl: string }>("/payments/initialize", { orderReference: result.orderReference });
          window.location.assign(payment.authorizationUrl);
        } catch {
          router.push(`/order/${encodeURIComponent(result.orderReference)}`);
        }
      } else router.push(`/order/${encodeURIComponent(result.orderReference)}`);
    } catch (cause) {
      setError(cause instanceof Error ? cause.message : "We couldn’t submit your order. Please try again.");
    } finally { setBusy(false); }
  }

  const steps = ["Choose a solution", "Your details", "Your business", "Requirements", "Review & submit"];
  if (loadingDraft) return <main className="onboarding-wrap"><p className="onboarding-loading">Checking for a saved draft…</p></main>;
  return <main className="onboarding-wrap">
    <header className="onboarding-header"><a className="onboarding-brand" href="/">Stack<span>9ja</span><small>BUILD · LAUNCH · SCALE</small></a><a href="/">Back to Stack9ja ↗</a></header>
    <div className="onboarding-intro"><span className="onboarding-eyebrow">GET STARTED · CANADA ↔ NIGERIA</span><h1>Let’s make your<br/><em>next move.</em></h1><p>A few clear steps. No technical jargon. Your saved draft stays available on this device for seven days.</p></div>
    <div className="onboarding-layout">
      <section className="onboarding-main">
        <div className="onboarding-progress"><span>STEP {step} OF 5</span><b>{steps[step - 1]}</b><div><i style={{ width: `${step * 20}%` }} /></div></div>
        {saveMessage && <div className="draft-status"><FiShield/>{saveMessage}</div>}
        {error && <div className="onboarding-error" role="alert">{error}</div>}
        <div ref={sectionRef}>
          {step === 1 && <section className="onboarding-step"><h2>What would you like to build?</h2><p>Choose a starting point. Custom projects start with a conversation and a clear quote.</p><div className="solution-options">{availablePackages.map((item) => <button type="button" key={item.key} className={form.packageKey === item.key ? "solution-option selected" : "solution-option"} onClick={() => setForm((current) => ({ ...current, packageKey: item.key }))}><span><b>{item.name}</b><small>{item.bestFor}</small></span><strong>{packagePriceLabel(item)}</strong><i>{form.packageKey === item.key ? <FiCheck/> : null}</i></button>)}</div><div className="onboarding-field"><label htmlFor="carePlanKey">Add optional monthly care</label><span className="onboarding-select"><select id="carePlanKey" value={form.carePlanKey} onChange={(event) => setForm((current) => ({ ...current, carePlanKey: event.target.value }))}><option value="">No care plan now</option>{availableCarePlans.map((plan) => <option key={plan.key} value={plan.key}>{plan.name} · {formatNaira(plan.priceMonthly)}/month (draft coverage)</option>)}</select><FiChevronDown/></span></div></section>}
          {step === 2 && <section className="onboarding-step"><h2>How can we reach you?</h2><p>We’ll use these details for your order updates and project conversations.</p><div className="onboarding-fields"><label>Full name<input required name="fullName" value={form.customer.fullName} onChange={updateCustomer} autoComplete="name"/></label><label>Business name<input name="businessName" value={form.customer.businessName} onChange={updateCustomer} autoComplete="organization"/></label><label>Email address<input required type="email" name="email" value={form.customer.email} onChange={updateCustomer} autoComplete="email"/></label><label>Phone number<input required type="tel" name="phone" value={form.customer.phone} onChange={updateCustomer} autoComplete="tel"/></label><label>WhatsApp number<input name="whatsapp" type="tel" value={form.customer.whatsapp} onChange={updateCustomer}/></label><label>Business location<input required name="location" value={form.customer.location} onChange={updateCustomer} placeholder="City, state or province"/></label><label className="full-field">Business category<select required name="category" value={form.customer.category} onChange={updateCustomer}><option value="">Select a category</option>{["Professional services", "Retail & ecommerce", "Education", "Healthcare", "Finance & fintech", "Logistics", "Hospitality", "Non-profit / community", "Other"].map((item) => <option key={item}>{item}</option>)}</select></label></div></section>}
          {step === 3 && <section className="onboarding-step"><h2>Tell us about your business.</h2><p>This helps us shape a useful product around your customers and the way you work.</p><div className="onboarding-fields"><label className="full-field">What does the business do?<textarea required name="description" rows={4} value={form.business.description} onChange={updateBusiness}/></label><label className="full-field">Products or services<textarea name="productsServices" rows={3} value={form.business.productsServices} onChange={updateBusiness}/></label><label>Who are your customers?<textarea name="idealCustomers" rows={3} value={form.business.idealCustomers} onChange={updateBusiness}/></label><label>What makes your business different?<textarea name="differentiator" rows={3} value={form.business.differentiator} onChange={updateBusiness}/></label><label>Existing website<input type="url" name="existingWebsite" value={form.business.existingWebsite} onChange={updateBusiness} placeholder="https://"/></label><label>Social media links<input name="social" value={form.business.social} onChange={updateBusiness} placeholder="Instagram, LinkedIn, Facebook…"/></label><label>Preferred domain name<input name="preferredDomain" value={form.business.preferredDomain} onChange={updateBusiness} placeholder="YourName.com"/></label><label>Preferred colours<input name="preferredColors" value={form.business.preferredColors} onChange={updateBusiness}/></label></div></section>}
          {step === 4 && <section className="onboarding-step"><h2>Shape the requirements.</h2><p>{packageInfo.name} · We’ll use these details to prepare your scope.</p><div className="onboarding-fields">{form.packageKey === "starter" && <><label className="full-field">What should the page help visitors understand or do?<textarea required name="pageGoal" rows={4} value={form.details.pageGoal ?? ""} onChange={updateDetail}/></label><label>Preferred design style<input name="designStyle" value={form.details.designStyle ?? ""} onChange={updateDetail} placeholder="Modern, minimal, bold…"/></label></>}{form.packageKey === "business" && <><label className="full-field">Pages you expect to need<textarea required name="requiredPages" rows={3} value={form.details.requiredPages ?? ""} onChange={updateDetail} placeholder="About, services, contact…"/></label><label className="full-field">Additional functionality<textarea name="additionalFeatures" rows={3} value={form.details.additionalFeatures ?? ""} onChange={updateDetail}/></label></>}{form.packageKey === "store" && <><label>Estimated product count<input required name="productCount" value={form.details.productCount ?? ""} onChange={updateDetail}/></label><label>Product categories<input required name="productCategories" value={form.details.productCategories ?? ""} onChange={updateDetail}/></label><label>Variations or options<textarea name="variations" rows={3} value={form.details.variations ?? ""} onChange={updateDetail}/></label><label>Payments and checkout<textarea required name="paymentRequirements" rows={3} value={form.details.paymentRequirements ?? ""} onChange={updateDetail}/></label><label>Delivery or pickup<textarea name="fulfilment" rows={3} value={form.details.fulfilment ?? ""} onChange={updateDetail}/></label><label>Order notifications and store policies<textarea name="storePolicies" rows={3} value={form.details.storePolicies ?? ""} onChange={updateDetail}/></label></>}{form.packageKey === "custom" && <><label className="full-field">What business problem should the software solve?<textarea required name="problemStatement" rows={4} value={form.details.problemStatement ?? ""} onChange={updateDetail}/></label><label>How does this work today?<textarea name="currentProcess" rows={3} value={form.details.currentProcess ?? ""} onChange={updateDetail}/></label><label>Who will use it?<textarea name="expectedUsers" rows={3} value={form.details.expectedUsers ?? ""} onChange={updateDetail}/></label><label>Features you already have in mind<textarea required name="requiredFeatures" rows={3} value={form.details.requiredFeatures ?? ""} onChange={updateDetail}/></label><label>Integrations<textarea name="integrations" rows={3} value={form.details.integrations ?? ""} onChange={updateDetail}/></label><label>Optional budget estimate<input name="estimatedBudget" value={form.details.estimatedBudget ?? ""} onChange={updateDetail}/></label><label>Optional expected timeline<input name="expectedTimeline" value={form.details.expectedTimeline ?? ""} onChange={updateDetail}/></label></>}</div><div className="onboarding-addons"><b>Optional services — choose only what you want us to quote.</b>{availableAddOns.map((item) => <label key={item.key}><input type="checkbox" checked={form.addOnKeys.includes(item.key)} onChange={() => toggleAddOn(item.key)}/><span><strong>{item.name}</strong><small>{item.description}</small></span></label>)}</div></section>}
          {step === 5 && <section className="onboarding-step"><h2>Review before we get to work.</h2><p>We’ll confirm scope and any quoted add-ons before you pay.</p><div className="review-card"><div><span>Selected package</span><b>{packageInfo.name}</b><strong>{packagePriceLabel(packageInfo)}</strong></div><div><span>Contact</span><b>{form.customer.fullName}</b><small>{form.customer.email} · {form.customer.phone}</small></div><div><span>Business</span><b>{form.customer.businessName || "Individual / not provided"}</b><small>{form.customer.category} · {form.customer.location}</small></div>{carePlan && <div><span>Monthly care plan</span><b>{carePlan.name}</b><strong>{formatNaira(carePlan.priceMonthly)} / month</strong></div>}<div><span>Optional services to quote</span><b>{form.addOnKeys.length ? availableAddOns.filter((item) => form.addOnKeys.includes(item.key)).map((item) => item.name).join(", ") : "None selected"}</b></div><div className="review-total"><span>What happens next</span><b>{packageInfo.price.kind === "fixed" ? `Initial package charge: ${packagePriceLabel(packageInfo)}${carePlan ? ` + ${formatNaira(carePlan.priceMonthly)} first month` : ""}` : "We’ll review your requirements and send a quotation. No payment is due before you approve it."}</b>{carePlan && <small>Future care renewals: {formatNaira(carePlan.priceMonthly)} monthly. Renewal payment method and reminders are confirmed before activation.</small>}</div></div><label className="terms-check"><input type="checkbox" checked={termsAccepted} onChange={(event) => setTermsAccepted(event.target.checked)}/><span>I agree to the project scope, payment terms and privacy notice. I understand optional add-ons will not be added unless I approve their quote.</span></label><p className="terms-links"><a href="/terms" target="_blank">Project terms</a> · <a href="/privacy" target="_blank">Privacy notice</a> · Version {termsVersion}</p></section>}
        </div>
        <div className="onboarding-controls">{step > 1 ? <button type="button" className="onboarding-back" onClick={back}><FiArrowLeft/> Back</button> : <span/>}{step < 5 ? <button type="button" className="button button-green" onClick={() => next()} disabled={busy}>Continue <FiArrowRight/></button> : <button type="button" className="button button-green" onClick={() => void submitOrder()} disabled={busy || !termsAccepted}>{busy ? "Submitting…" : "Submit order"}<FiArrowRight/></button>}</div>
      </section>
      <aside className="onboarding-summary"><span>YOUR STARTING POINT</span><h2>{packageInfo.name}</h2><p>{packageInfo.eyebrow}</p><div className="summary-price">{packagePriceLabel(packageInfo)}{packageInfo.price.kind === "fixed" && <small>one-time</small>}</div>{carePlan && <div className="summary-care"><span>{carePlan.name}</span><b>{formatNaira(carePlan.priceMonthly)} / month</b></div>}<p className="summary-copy">{packageInfo.description}</p><div className="summary-security"><FiShield/><span>We’ll verify payment on the server. Your order is not marked paid from a browser response.</span></div><a href="https://wa.me/2348120940814" target="_blank" rel="noreferrer">Questions? Chat with Stack9ja ↗</a></aside>
    </div>
    <footer className="onboarding-footer">STACK9JA · PROFESSIONAL TECHNOLOGY. ACCESSIBLE PRICING. RELIABLE DELIVERY.</footer>
  </main>;
}
