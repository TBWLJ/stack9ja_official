"use client";

import { useEffect, useState } from "react";
import { addOns, carePlans, formatNaira, packagePriceLabel, servicePackages, type AddOn, type CarePlan, type ServicePackage } from "@stack9ja/catalog";
import { FiArrowDownRight as ArrowDownRight, FiArrowRight as ArrowRight, FiArrowUpRight as ArrowUpRight, FiCheck as Check, FiChevronDown as ChevronDown, FiCode as Code2, FiCpu as Cpu, FiLayers as Layers3, FiMenu as Menu, FiShield as Shield, FiStar as Sparkles, FiX as X } from "react-icons/fi";

const services = [
  {
    icon: Code2,
    no: "01",
    title: "Web & custom software",
    text: "Purpose-built websites, web apps, customer portals and internal tools that make complex work feel simple.",
  },
  {
    icon: Layers3,
    no: "02",
    title: "Mobile applications",
    text: "Useful, polished iOS and Android apps designed around the people who use them every day.",
  },
  {
    icon: Shield,
    no: "03",
    title: "E-commerce solutions",
    text: "Online stores and marketplaces with product, order and payment flows built around your business.",
  },
  {
    icon: Cpu,
    no: "04",
    title: "Systems & cloud",
    text: "Cloud infrastructure, integrations, IoT devices and data pipelines that connect the physical to the digital.",
  },
  {
    icon: Shield,
    no: "05",
    title: "Cybersecurity",
    text: "Security reviews, resilient infrastructure and practical protection for your digital operations.",
  },
  {
    icon: Code2,
    no: "06",
    title: "Support & maintenance",
    text: "Ongoing updates, monitoring and technical support to keep your product dependable after launch.",
  },
];

const faqs = [
  [
    "What does a typical project cost?",
    "Every project is scoped around the outcome, complexity and timeline. After a discovery call, we share a clear proposal with deliverables, milestones and investment before any work begins.",
  ],
  [
    "How long does it take to build a product?",
    "A focused first release can take 6–12 weeks. Larger platforms are delivered in staged releases, so you can validate early and keep building with confidence.",
  ],
  [
    "Can you work with our existing team or systems?",
    "Yes. We can join an existing product team, modernise a legacy system, or integrate with the tools and providers your organisation already relies on.",
  ],
  [
    "Do you provide support after launch?",
    "We plan for what happens after launch. We offer handover, ongoing maintenance and product partnerships based on the level of support your team needs.",
  ],
];

const clientWork = [
  {
    number: "01",
    name: "Kiosk-Link",
    kind: "CONNECTED PRODUCT",
    detail: "A wearable access product concept designed for businesses that need smoother, more modern customer experiences.",
    href: "#contact",
  },
  {
    number: "02",
    name: "Panelly",
    kind: "CLIENT PORTAL",
    detail: "A branded client portal built to help freelancers and agencies manage a more joined-up client experience.",
    href: "https://panelly.name.ng",
  },
  {
    number: "03",
    name: "Finswitz",
    kind: "FINTECH",
    detail: "Payment infrastructure focused on helping businesses accept payments and automate collections.",
    href: "https://finswitz.com",
  },
  {
    number: "04",
    name: "ListingJet",
    kind: "DIGITAL PLATFORM",
    detail: "A digital platform project in the Stack9ja product portfolio.",
    href: "https://listingjet.name.ng",
  },
  {
    number: "05",
    name: "Mivelo",
    kind: "E-COMMERCE",
    detail: "A marketplace experience connecting shoppers with vendors and products.",
    href: "https://mivelo.name.ng",
  },
];

function InquiryForm() {
  const [sent, setSent] = useState(false);
  return (
    <form
      className="inquiry-form"
      onSubmit={(event) => {
        event.preventDefault();
        const data = new FormData(event.currentTarget);
        const message = encodeURIComponent(
          `Project enquiry for Stack9ja\n\nName: ${data.get("name")}\nWork email: ${data.get("email")}\nCompany: ${data.get("company")}\nProject type: ${data.get("project")}\nTimeline: ${data.get("timeline")}\n\nProject brief:\n${data.get("brief")}`,
        );
        window.open(`https://wa.me/2348120940814?text=${message}`, "_blank", "noopener,noreferrer");
        setSent(true);
      }}
    >
      <div className="form-grid">
        <label>
          Your name
          <input required name="name" placeholder="Ada Okafor" />
        </label>
        <label>
          Work email
          <input
            required
            type="email"
            name="email"
            placeholder="ada@company.com"
          />
        </label>
        <label>
          Company
          <input name="company" placeholder="Your organisation" />
        </label>
        <label>
          What do you need?
          <span className="select-wrap">
            <select name="project" defaultValue="">
              <option value="" disabled>
                Select a service
              </option>
              <option>Web application</option>
              <option>Mobile app</option>
              <option>Cybersecurity</option>
              <option>IoT / connected product</option>
              <option>Product strategy</option>
              <option>Something else</option>
            </select>
            <ChevronDown size={16} />
          </span>
        </label>
        <label>
          Ideal timeline
          <span className="select-wrap">
            <select name="timeline" defaultValue="">
              <option value="" disabled>Choose a timeline</option>
              <option>As soon as possible</option>
              <option>Within 1–3 months</option>
              <option>Within 3–6 months</option>
              <option>Still exploring</option>
            </select>
            <ChevronDown size={16} />
          </span>
        </label>
        <label className="brief-label">
          Tell us about the opportunity
          <textarea
            required
            name="brief"
            rows={3}
            placeholder="What are you trying to make possible? A little context helps us prepare for our first conversation."
          />
        </label>
      </div>
      <div className="form-submit">
        <p>
          <Shield size={15} /> Your project brief opens in WhatsApp so you can send it directly.
        </p>
        <button className="button button-green" type="submit">
          {sent ? "WhatsApp opened" : "Send project brief"}
          <ArrowUpRight size={17} />
        </button>
      </div>
    </form>
  );
}

export default function Home() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [openFaq, setOpenFaq] = useState<number | null>(0);
  const [publicPackages, setPublicPackages] = useState<ServicePackage[]>(servicePackages);
  const [publicCarePlans, setPublicCarePlans] = useState<CarePlan[]>(carePlans);
  const [publicAddOns, setPublicAddOns] = useState<AddOn[]>(addOns);
  useEffect(() => {
    const apiBase = process.env.NEXT_PUBLIC_API_BASE_URL;
    if (!apiBase) return;
    fetch(`${apiBase.replace(/\/$/, "")}/api/v1/catalog`)
      .then((response) => { if (!response.ok) throw new Error("Catalogue unavailable"); return response.json(); })
      .then((catalog: { packages?: Array<Record<string, unknown>>; carePlans?: Array<Record<string, unknown>>; addOns?: Array<Record<string, unknown>> }) => {
        if (catalog.packages) setPublicPackages(catalog.packages.map((item) => ({ key: item.key as ServicePackage["key"], name: String(item.name), eyebrow: String(item.eyebrow ?? "A Stack9ja solution"), description: String(item.description), price: { kind: String(item.priceKind).toLowerCase() as ServicePackage["price"]["kind"], min: Number(item.priceMin), max: item.priceMax == null ? undefined : Number(item.priceMax) }, features: Array.isArray(item.features) ? item.features.map(String) : [], bestFor: String(item.bestFor ?? "Businesses with a clear digital goal") })));
        if (catalog.carePlans) setPublicCarePlans(catalog.carePlans.map((item) => ({ key: item.key as CarePlan["key"], name: String(item.name), description: String(item.description), priceMonthly: Number(item.monthlyPrice), coverage: Array.isArray(item.includedServices) ? item.includedServices.map(String) : [], limits: String(item.supportLimits), backupFrequency: String(item.backupFrequency), updateFrequency: String(item.updateFrequency), responseTarget: String(item.responseTarget), status: "draft-configurable", autoRenewSupported: Boolean(item.autoRenewSupported), paystackPlanCode: typeof item.paystackPlanCode === "string" ? item.paystackPlanCode : undefined })));
        if (catalog.addOns) setPublicAddOns(catalog.addOns.map((item) => ({ key: String(item.key), name: String(item.name), description: String(item.description), pricing: String(item.pricing).toLowerCase() === "fixed" ? "fixed" : "quote", oneTime: !Boolean(item.isRecurring) })));
      })
      .catch(() => undefined);
  }, []);
  return (
    <main>
      <header className="site-header">
        <a href="#top" className="brand" aria-label="Stack9ja home">
          <span className="brand-mark">
            <span />
            <span />
            <span />
          </span>
          <span className="brand-name">
            Stack<span>9ja</span>
            <small>BUILD · LAUNCH · SCALE</small>
          </span>
        </a>
        <button
          className="menu-toggle"
          onClick={() => setMenuOpen(!menuOpen)}
          aria-label="Toggle navigation"
        >
          {menuOpen ? <X /> : <Menu />}
        </button>
        <nav className={menuOpen ? "nav-open" : ""}>
          <a href="#services" onClick={() => setMenuOpen(false)}>
            What we do
          </a>
          <a href="/build" onClick={() => setMenuOpen(false)}>
            Websites
          </a>
          <a href="#approach" onClick={() => setMenuOpen(false)}>
            How we work
          </a>
          <a href="#clients" onClick={() => setMenuOpen(false)}>
            Client work
          </a>
          <a href="#testimonials" onClick={() => setMenuOpen(false)}>
            Feedback
          </a>
          <a href="#faq" onClick={() => setMenuOpen(false)}>
            FAQs
          </a>
          <a
            className="nav-cta"
            href="#contact"
            onClick={() => setMenuOpen(false)}
          >
            Let’s talk <ArrowUpRight size={15} />
          </a>
        </nav>
      </header>

      <section className="hero" id="top">
        <div className="hero-copy">
          <div className="eyebrow">
            <span className="live-dot" /> INDEPENDENT DIGITAL STUDIO · CANADA ↔ NIGERIA
          </div>
          <h1>
            We build what
            <br />
            businesses need to <em>grow.</em>
          </h1>
          <p className="hero-lede">
            Professional technology for real business needs. Start with a clear
            package or work with us on a custom solution.
          </p>
          <div className="hero-actions">
            <a className="button button-green" href="/get-started">
              Get started <ArrowUpRight size={17} />
            </a>
            <a className="text-link" href="#services">
              Explore our capabilities <ArrowDownRight size={16} />
            </a>
          </div>
          <div className="hero-proof">
            <div className="avatar-stack">
              <i>S9</i>
              <i>NG</i>
              <i>+</i>
            </div>
            <span>
              Built across borders
              <br />
              <b>Ready for global growth.</b>
            </span>
            <span className="proof-rule" />
            <span>
              <b>Canada to Nigeria.</b>
              <br />
              One connected team.
            </span>
          </div>
        </div>
        <div
          className="hero-art"
          aria-label="Abstract layered digital product illustration"
        >
          <div className="art-orbit orbit-one" />
          <div className="art-orbit orbit-two" />
          <div className="art-grid" />
          <div className="glass-card card-back">
            <span className="card-label">SYSTEM STATUS</span>
            <span className="status-line">
              <i /> ALL SYSTEMS OPERATIONAL
            </span>
            <div className="mini-bars">
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
              <i />
            </div>
                <small>monitoring / active</small>
          </div>
          <div className="glass-card card-front">
            <div className="card-top">
              <span className="cube-logo">
                <i />
                <i />
                <i />
              </span>
              <span>
                STACK9JA
                <br />
                <small>PRODUCT SYSTEMS</small>
              </span>
              <span className="card-menu">•••</span>
            </div>
            <div className="card-heading">
              Everything
              <br />
              in <em>motion.</em>
            </div>
            <div className="card-data">
              <span>
                  <small>PRODUCT STATUS</small>
                  <b>Active</b>
              </span>
              <span>
                  <small>DELIVERY MODEL</small>
                  <b>Ready</b>
              </span>
              <span className="wave">
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
                <i />
              </span>
            </div>
            <div className="card-bottom">
              <span>LIVE PRODUCT MONITOR</span>
              <span>↗</span>
            </div>
          </div>
          <div className="floating-tag">
            <Sparkles size={14} /> Thoughtfully engineered
          </div>
          <div className="hero-index">
            01 <span /> 04
          </div>
        </div>
        <div className="hero-bottom">
          <span>GOOD SOFTWARE CHANGES WHAT’S POSSIBLE.</span>
          <div>
            <span>DESIGN</span>
            <b>✳</b>
            <span>ENGINEERING</span>
            <b>✳</b>
            <span>PARTNERSHIP</span>
          </div>
          <span>CANADA · NIGERIA · WORKING WORLDWIDE</span>
        </div>
      </section>

      <section className="intro section-pad">
        <div className="section-kicker">
          A BETTER KIND OF TECH PARTNER <span>01 / 04</span>
        </div>
        <div className="intro-layout">
          <h2>
            Software should
            <br />
            move your business
            <br />
            <em>forward.</em>
          </h2>
          <div className="intro-copy">
            <p>
              Stack9ja is a software engineering and digital product studio
              working across Canada and Nigeria. We bring sharp thinking,
              considered design and dependable engineering together to solve the
              right problem.
            </p>
            <p>
              From the first sketch to the thousandth user, we stay close,
              communicate clearly and build for the real world your business
              operates in, wherever your team is based.
            </p>
            <a className="text-link dark-link" href="#approach">
              A little more about us <ArrowUpRight size={16} />
            </a>
          </div>
        </div>
        <div className="intro-stats">
          <div>
            <b>01</b>
            <span>
              Senior, hands-on
              <br />
              delivery team
            </span>
          </div>
          <div>
            <b>02</b>
            <span>
              Clear milestones.
              <br />
              No black boxes.
            </span>
          </div>
          <div>
            <b>03</b>
            <span>
              Built to evolve
              <br />
              with your business.
            </span>
          </div>
          <div className="stat-note">
            Great work starts
            <br />
            with the right questions.
          </div>
        </div>
      </section>

      <section className="services section-pad" id="services">
        <div className="section-kicker">
          WHAT WE BRING TO THE TABLE <span>02 / 04</span>
        </div>
        <div className="section-heading">
          <h2>
            From first thought
            <br />
              to <em>real-world impact.</em>
          </h2>
          <p>
            One partner across the whole journey. Choose a starting point, or
            bring us the complicated thing you’re still figuring out.
          </p>
        </div>
        <div className="service-grid">
          {services.map(({ icon: Icon, no, title, text }) => (
            <a className="service-card" href="#contact" key={no}>
              <div className="service-top">
                <span>{no} / CAPABILITY</span>
                <Icon size={24} strokeWidth={1.5} />
              </div>
              <h3>{title}</h3>
              <p>{text}</p>
              <div className="service-bottom">
                <span>Explore this capability</span>
                <ArrowUpRight size={17} />
              </div>
            </a>
          ))}
        </div>
        <div className="service-note">
          <span className="note-icon">↗</span>
          <p>
            <b>Have a challenge that doesn’t fit a box?</b> That’s often where
            we do our best work.
          </p>
          <a href="#contact">
            Tell us about it <ArrowRight size={15} />
          </a>
        </div>
      </section>

      <section className="packages section-pad" id="packages">
        <div className="section-kicker">PROFESSIONAL TECHNOLOGY, ACCESSIBLE PRICING <span>PRODUCTIZED SOLUTIONS</span></div>
        <div className="packages-heading">
          <h2>Start with the<br /><em>right-sized solution.</em></h2>
          <p>Choose a package that meets you where your business is today. If your needs go beyond it, we’ll shape the scope with you before you commit.</p>
        </div>
        <div className="package-grid">
          {publicPackages.map((item, index) => (
            <article className={`package-card ${index === 2 ? "package-card-featured" : ""}`} key={item.key}>
              <div className="package-eyebrow"><span>{String(index + 1).padStart(2, "0")} / PACKAGE</span>{index === 2 && <b>ONLINE STORES</b>}</div>
              <h3>{item.name}</h3>
              <p className="package-description">{item.description}</p>
              <div className="package-price"><small>{item.price.kind === "quote" ? "PRICING" : item.price.kind === "range" ? "PRICE RANGE" : "ONE-TIME"}</small><strong>{packagePriceLabel(item)}</strong>{item.price.kind === "range" && <span>Final price depends on selected requirements.</span>}</div>
              <p className="package-best">A good fit for: {item.bestFor}</p>
              <ul>{item.features.map((feature) => <li key={feature}><Check size={14}/>{feature}</li>)}</ul>
              <a className="package-cta" href={`/get-started?package=${item.key}`}>{item.key === "custom" ? "Discuss your project" : "Choose this package"}<ArrowUpRight size={16}/></a>
            </article>
          ))}
        </div>
        <p className="package-note">Package prices cover the listed development scope. Domain, hosting and other optional services are quoted separately and only added with your approval.</p>
      </section>

      <section className="care section-pad" id="care">
        <div className="section-kicker">KEEP YOUR SITE IN GOOD SHAPE <span>OPTIONAL MONTHLY SUPPORT</span></div>
        <div className="care-heading"><h2>Launch is a milestone.<br /><em>Care is ongoing.</em></h2><p>Website care is separate from your build. Choose support that fits your website; coverage and limits are shown up front.</p></div>
        <div className="care-grid">{publicCarePlans.map((plan) => <article className="care-card" key={plan.key}><span className="care-label">{plan.name.toUpperCase()}</span><h3>{formatNaira(plan.priceMonthly)}<small>/ month</small></h3><p>{plan.description}</p><ul>{plan.coverage.map((service) => <li key={service}><Check size={13}/>{service}</li>)}</ul><div className="care-limits"><span>{plan.limits}</span><span>{plan.backupFrequency} backups · {plan.updateFrequency} updates</span><span>Response target: {plan.responseTarget}</span></div><a href={`/get-started?care=${plan.key}`}>Add to my project <ArrowUpRight size={15}/></a><small className="draft-label">Draft coverage — subject to confirmation</small></article>)}</div>
        <div className="addon-note"><b>Optional add-ons</b><span>{publicAddOns.map((addon) => addon.name).join(" · ")}</span><small>We confirm provider-dependent and additional-scope charges before they’re added to your order.</small></div>
      </section>

      <section className="approach section-pad" id="approach">
        <div className="section-kicker">
          GOOD WORK IS A TEAM SPORT <span>HOW WE WORK</span>
        </div>
        <div className="approach-head">
          <h2>
            Clear thinking.
            <br />
            <em>Thoughtful making.</em>
          </h2>
          <p>
            No mystery process. Just good people working closely with your team
            to make something that matters.
          </p>
        </div>
        <div className="steps">
          <article>
            <span>01</span>
            <div>
              <h3>Get to the real problem</h3>
              <p>
                We listen, ask better questions and map what success actually
                looks like before a solution is chosen.
              </p>
            </div>
            <small>DISCOVER</small>
          </article>
          <article>
            <span>02</span>
            <div>
              <h3>Shape the right first release</h3>
              <p>
                We turn the opportunity into a clear plan, a usable prototype
                and a scope everyone understands.
              </p>
            </div>
            <small>DEFINE</small>
          </article>
          <article>
            <span>03</span>
            <div>
              <h3>Build together, in the open</h3>
              <p>
                Small releases, regular demos and direct access to the people
                making your product.
              </p>
            </div>
            <small>DELIVER</small>
          </article>
          <article>
            <span>04</span>
            <div>
              <h3>Launch with room to grow</h3>
              <p>
                We help you get live, learn from real use and make the next
                improvement with confidence.
              </p>
            </div>
            <small>EVOLVE</small>
          </article>
        </div>
      </section>

      <section className="work section-pad" id="work">
        <div className="section-kicker">
          BUILT AROUND REAL NEEDS <span>SELECTED PRODUCT THINKING</span>
        </div>
        <div className="work-head">
          <h2>
            Useful beats
            <br />
            <em>impressive on paper.</em>
          </h2>
          <p>
            We care about what changes for the people using what we build. Here
            are a few of the product problems we’re built to solve.
          </p>
        </div>
        <div className="work-grid">
          <article className="work-feature">
            <div className="work-visual visual-one">
              <div className="dash-window">
                <div className="dash-nav">
                  <span className="dash-logo">
                    S<span>•</span>
                  </span>
                  <small>
                    OVERVIEW
                    <br />
                    CUSTOMERS
                    <br />
                    OPERATIONS
                  </small>
                </div>
                <div className="dash-main">
                  <span className="dash-title">
                    Good morning, Ada <i>↗</i>
                  </span>
                  <span className="dash-sub">
                    Here’s what’s happening today.
                  </span>
                  <div className="dash-metrics">
                    <i>
                      <small>WORKFLOW</small>
                      <b>Connected</b>
                      <em>Designed for clarity</em>
                    </i>
                    <i>
                      <small>OPERATIONS</small>
                      <b>In sync</b>
                      <em>Designed to scale</em>
                    </i>
                  </div>
                  <div className="dash-chart">
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                    <span />
                  </div>
                </div>
              </div>
              <span className="visual-orb" />
            </div>
            <div className="work-meta">
              <div>
                <span>01 / BUSINESS OPERATIONS</span>
                <h3>See your business clearly.</h3>
                <p>
                  Connected dashboards and workflows that turn scattered data
                  into confident decisions.
                </p>
              </div>
              <ArrowUpRight />
            </div>
          </article>
          <article className="work-feature">
            <div className="work-visual visual-two">
              <div className="phone phone-back">
                <div className="phone-screen-alt">
                  <span>YOUR DAY, SIMPLIFIED</span>
                  <b>
                    Everything
                    <br />
                    in its place.
                  </b>
                  <i>Appointments　↗</i>
                  <i>Payments　↗</i>
                  <i>Messages　↗</i>
                </div>
              </div>
              <div className="phone phone-front">
                <div className="phone-island" />
                <small>9:41</small>
                <div className="phone-screen">
                  <span>GOOD MORNING, ADA</span>
                  <b>
                    Welcome
                    <br />
                    back.
                  </b>
                  <p>Your team's ready when you are.</p>
                  <button>Open dashboard　↗</button>
                  <div className="phone-nav">◉　　　 ◫　　　◎</div>
                </div>
              </div>
              <div className="mobile-orbit" />
            </div>
            <div className="work-meta">
              <div>
                <span>02 / CUSTOMER EXPERIENCE</span>
                <h3>Make every interaction count.</h3>
                <p>
                  Digital experiences that remove friction for your customers
                  and create room for loyalty.
                </p>
              </div>
              <ArrowUpRight />
            </div>
          </article>
        </div>
        <div className="work-disclaimer">
          <span>PRODUCT CONCEPTS</span> Visual examples of the kinds of business
          outcomes we help create. Your product, shaped around your users.
        </div>
      </section>

      <section className="client-work section-pad" id="clients">
        <div className="section-kicker">
          BUILT WITH REAL TEAMS <span>SELECTED CLIENT WORK</span>
        </div>
        <div className="client-work-heading">
          <h2>Good work is<br />better <em>together.</em></h2>
          <p>We’re proud to have partnered with teams building useful products across fintech, e-commerce, access and business operations.</p>
        </div>
        <div className="client-work-grid">
          {clientWork.map((item) => (
            <a className="client-work-card" href={item.href} key={item.name} target={item.href.startsWith("http") ? "_blank" : undefined} rel={item.href.startsWith("http") ? "noreferrer" : undefined}>
              <div className="client-work-top"><span>{item.number} / {item.kind}</span><ArrowUpRight size={17}/></div>
              <h3>{item.name}</h3>
              <p>{item.detail}</p>
              <span className="client-work-link">VIEW COLLABORATION <ArrowUpRight size={13}/></span>
            </a>
          ))}
        </div>
        <p className="client-work-note">Selected projects and products from our work together. These are project summaries, not attributed client quotations.</p>
      </section>

      <section className="voices section-pad" id="testimonials">
        <div className="section-kicker">
          THE WAY WE WORK MATTERS <span>CLIENT FEEDBACK</span>
        </div>
        <div className="voices-heading">
          <h2>Good work is felt<br />long after <em>launch.</em></h2>
          <p>Clear communication and thoughtful delivery are part of the product. Here’s how two people we’ve worked with described the experience.</p>
        </div>
        <div className="voices-grid">
          <article className="voice-card">
            <span className="quote-mark">“</span>
            <blockquote>Stack9ja gave us clear direction from the first conversation and delivered a product our users could understand immediately.</blockquote>
            <div className="voice-person"><span>PR</span><div><b>Precious</b><small>Project lead</small></div></div>
          </article>
          <article className="voice-card">
            <span className="quote-mark">“</span>
            <blockquote>The process felt organized and transparent. We always knew what was being built, why it mattered, and what was coming next.</blockquote>
            <div className="voice-person"><span>RB</span><div><b>Reuben</b><small>Business owner</small></div></div>
          </article>
        </div>
      </section>

      <section className="promise section-pad">
        <div className="promise-mark">
          <span className="cube-logo large">
            <i />
            <i />
            <i />
          </span>
          <span>WHY STACK9JA</span>
        </div>
        <div className="promise-content">
          <h2>
            A partner that takes
            <br />
            your <em>outcome personally.</em>
          </h2>
          <div className="promise-points">
            <div>
              <Check />
              <p>
                <b>Senior people, doing the work.</b>
                <br />
                Talk directly to the designers and engineers building your
                product.
              </p>
            </div>
            <div>
              <Check />
              <p>
                <b>Honest, plain-English advice.</b>
                <br />
                We’ll tell you what’s worth building, what can wait and why.
              </p>
            </div>
            <div>
              <Check />
              <p>
                <b>Built with care for what’s next.</b>
                <br />
                Solid foundations, security in mind and a path to keep
                improving.
              </p>
            </div>
            <div>
              <Check />
              <p>
                <b>Ownership stays with you.</b>
                <br />
                Your code, your data, your product. Clear handover and no
                lock-in.
              </p>
            </div>
          </div>
        </div>
      </section>

      <section className="faq section-pad" id="faq">
        <div className="section-kicker">
          A FEW THINGS YOU MAY BE WONDERING <span>GOOD TO KNOW</span>
        </div>
        <div className="faq-layout">
          <h2>
            Before we
            <br />
            <em>get started.</em>
            <p>Anything else on your mind? We’re happy to talk it through.</p>
            <a href="#contact" className="text-link dark-link">
              Ask us directly <ArrowUpRight size={16} />
            </a>
          </h2>
          <div className="faq-list">
            {faqs.map(([question, answer], i) => (
              <article
                className={openFaq === i ? "faq-item active" : "faq-item"}
                key={question}
              >
                <button onClick={() => setOpenFaq(openFaq === i ? null : i)}>
                  <span>{question}</span>
                  <i>{openFaq === i ? "−" : "+"}</i>
                </button>
                {openFaq === i && <p>{answer}</p>}
              </article>
            ))}
          </div>
        </div>
      </section>

      <section className="contact section-pad" id="contact">
        <div className="contact-top">
          <div className="section-kicker">
            YOUR IDEA HAS A PLACE TO START <span>LET’S TALK</span>
          </div>
          <div className="contact-title">
            <h2>
              Tell us what
              <br />
              you’re <em>imagining.</em>
            </h2>
            <p>
              A little context is all we need. We’ll take a look and get back to
              you within two working days with a good next step.
            </p>
          </div>
        </div>
        <InquiryForm />
        <div className="contact-direct">
          <span>PREFER A QUICK CONVERSATION?</span>
          <a
            href="https://wa.me/2348120940814"
            target="_blank"
            rel="noreferrer"
          >
            WhatsApp our team <ArrowUpRight size={15} />
          </a>
        </div>
      </section>

      <footer className="footer">
        <div className="footer-main">
          <a href="#top" className="brand footer-brand">
            <span className="brand-mark">
              <span />
              <span />
              <span />
            </span>
            <span className="brand-name">
            Stack<span>9ja</span>
            <small>BUILD · LAUNCH · SCALE</small>
            </span>
          </a>
          <p>
            Thoughtful software for
            <br />
            ambitious organisations.
          </p>
          <a className="footer-top" href="#top">
            BACK TO TOP ↑
          </a>
        </div>
        <div className="footer-bottom">
          <span>© 2026 STACK9JA</span>
          <span>CANADA · NIGERIA · BUILDING EVERYWHERE</span>
          <a href="https://wa.me/2348120940814" target="_blank" rel="noreferrer">SAY HELLO ↗</a>
        </div>
      </footer>
    </main>
  );
}
