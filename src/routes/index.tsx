import { createFileRoute } from "@tanstack/react-router";
import { useState, type FormEvent, type ReactNode } from "react";
import {
  ArrowRight,
  ArrowLeft,
  Check,
  CheckCheck,
  MessageSquare,
  BarChart3,
  Fingerprint,
  LockKeyhole,
  BookOpen,
  Layers,
  Video,
  Users,
  CircleCheck,
  TrendingUp,
  Info,
  X,
  FileText,
  Printer,
  LoaderCircle,
} from "lucide-react";
import { Button } from "@/components/ui/button";
import { Input } from "@/components/ui/input";
import { Textarea } from "@/components/ui/textarea";
import {
  buildGoogleFormBody,
  GOOGLE_FORM_ACTION,
  leadSchema,
  type ChecklistDetails,
} from "@/lib/partnership-submission";

export const Route = createFileRoute("/")({
  head: () => ({
    meta: [
      { title: "Zero-Risk Partnership — Operator-Creator Checklist" },
      {
        name: "description",
        content:
          "Gather your audience signals, define your digital offer, and create your Operator-Creator partnership blueprint.",
      },
      { property: "og:title", content: "Zero-Risk Partnership — Operator-Creator Checklist" },
      {
        property: "og:description",
        content: "Turn audience demand into a clear digital product and partnership blueprint.",
      },
      { property: "og:type", content: "website" },
      { name: "twitter:card", content: "summary_large_image" },
    ],
  }),
  component: Index,
});

type Screen = "signals" | "offer" | "lead" | "dashboard";

const formats = [
  { label: "Ebook / Written Guide", icon: BookOpen },
  { label: "Actionable Toolkit / Checklists", icon: Layers },
  { label: "Pre-Recorded Video Masterclass", icon: Video },
  { label: "1-on-1 Consulting / Strategy Calls", icon: Users },
];

const reviewRows = [
  {
    label: "The Sales Page",
    value: "What are the 3 most important benefits the customer needs to see before clicking 'Buy'?",
  },
  {
    label: "Checkout & Delivery",
    value: "Frictionless checkout and automated, instant digital file delivery via Whop.",
  },
  {
    label: "Marketing Materials",
    value:
      "Which launch assets feel most natural for your brand? (e.g., Instagram Carousels, dedicated Reels, email newsletters).",
  },
  {
    label: "Post-Launch Review",
    value:
      "Agree on a date to review sales data, customer feedback, and conversion rates to optimize the funnel.",
  },
];

function Brand() {
  return (
    <div className="brand">
      <div className="brand-icon">
        <CheckCheck size={22} />
      </div>
      <div>
        <div className="brand-name">Zero-Risk Partnership</div>
        <div className="brand-caption">Operator × Creator</div>
      </div>
    </div>
  );
}

function FieldCard({
  title,
  description,
  icon,
  children,
}: {
  title: string;
  description?: string;
  icon: ReactNode;
  children: ReactNode;
}) {
  return (
    <section className="field-card">
      <h2 className="field-heading">
        {icon}
        {title}
      </h2>
      {description && <p className="field-description">{description}</p>}
      {children}
    </section>
  );
}

function SummaryRow({ label, value }: { label: string; value: string }) {
  return (
    <div className="summary-row">
      <span className="summary-label">{label}</span>
      <span>{value.trim() || "Not provided"}</span>
    </div>
  );
}

function Index() {
  const [screen, setScreen] = useState<Screen>("signals");
  const [bannerVisible, setBannerVisible] = useState(true);
  const [bannerClosing, setBannerClosing] = useState(false);
  const [instructionsOpen, setInstructionsOpen] = useState(false);
  const [questions, setQuestions] = useState(["", "", ""]);
  const [content, setContent] = useState("");
  const [monetization, setMonetization] = useState("");
  const [demand, setDemand] = useState("");
  const [audience, setAudience] = useState("");
  const [problem, setProblem] = useState("");
  const [result, setResult] = useState("");
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [firstName, setFirstName] = useState("");
  const [email, setEmail] = useState("");
  const [fieldErrors, setFieldErrors] = useState({ firstName: "", email: "" });
  const [isSubmitting, setIsSubmitting] = useState(false);

  const stage = screen === "signals" ? 1 : screen === "offer" ? 2 : screen === "lead" ? 3 : 4;
  const go = (next: Screen) => {
    setScreen(next);
    window.scrollTo({ top: 0, behavior: "instant" });
  };
  const navItems = [
    {
      screen: "signals" as const,
      title: "Audience Signals",
      short: "Signals",
      note: "Understand the demand",
      icon: MessageSquare,
      number: "01",
    },
    {
      screen: "offer" as const,
      title: "Digital Offer",
      short: "Offer",
      note: "Define the transformation",
      icon: Layers,
      number: "02",
    },
    {
      screen: "dashboard" as const,
      title: "Your Dashboard",
      short: "Dashboard",
      note: "Review the experience",
      icon: BarChart3,
      number: "04",
    },
  ];
  const isActive = (id: Screen) => screen === id;
  const dismissBanner = () => {
    setBannerClosing(true);
    window.setTimeout(() => setBannerVisible(false), 300);
  };
  const checklistDetails: ChecklistDetails = {
    questions: questions.map((question) => question.trim() || "None"),
    content: content.trim() || "None",
    monetization: monetization.trim() || "None",
    demand: demand.trim() || "None",
    audience: audience.trim() || "None",
    problem: problem.trim() || "None",
    result: result.trim() || "None",
    selectedFormats,
  };

  const handleSubmit = async (event: FormEvent<HTMLFormElement>) => {
    console.log("Submitting Screen 3", { firstName, email });
    event.preventDefault();
    if (isSubmitting) return;

    const parsedLead = leadSchema.safeParse({ firstName, email });
    if (!parsedLead.success) {
      const errors = parsedLead.error.flatten().fieldErrors;
      setFieldErrors({ firstName: errors.firstName?.[0] ?? "", email: errors.email?.[0] ?? "" });
      return;
    }

    setFieldErrors({ firstName: "", email: "" });
    setIsSubmitting(true);
    try {
      await fetch(GOOGLE_FORM_ACTION, {
        method: "POST",
        mode: "no-cors",
        headers: { "Content-Type": "application/x-www-form-urlencoded" },
        body: buildGoogleFormBody(parsedLead.data, checklistDetails),
      });
    } catch {
      // A network failure should not discard the creator's work or block their blueprint.
    } finally {
      setIsSubmitting(false);
      go("dashboard");
    }
  };

  return (
    <div className="app-shell">
      <aside className="desktop-sidebar">
        <Brand />
        <div className="sidebar-intro">YOUR PARTNERSHIP ROADMAP</div>
        <nav className="sidebar-nav" aria-label="Partnership steps">
          {navItems.map((item) => (
            <Button
              key={item.screen}
              variant="ghost"
              className="nav-item"
              data-active={isActive(item.screen)}
              aria-current={isActive(item.screen) ? "step" : undefined}
              onClick={() => go(item.screen)}
            >
              <span className="nav-number">
                {(item.screen === "signals" && stage > 1) ||
                (item.screen === "offer" && stage > 2) ? (
                  <Check size={13} />
                ) : (
                  item.number
                )}
              </span>
              <div>
                <div className="nav-title">{item.title}</div>
                <div className="nav-note">{item.note}</div>
              </div>
            </Button>
          ))}
        </nav>
        <div className="sidebar-bottom">
          <LockKeyhole size={17} className="mb-3" />
          <strong>Your expertise. Our execution.</strong>
          <br />
          One zero-risk partnership.
          <div className="mt-5 text-[9px]">ANDREW SANDSTROM DIGITAL</div>
        </div>
      </aside>

      <div className="main-shell">
        <header className="topbar">
          <div className="mobile-brand">
            <Brand />
          </div>
          <div className="topbar-title">Partnership Conversation Checklist</div>
          <div className="demo-badge">
            <span className="status-dot" /> INTERACTIVE DEMO
          </div>
        </header>

        {screen === "lead" ? (
          <main className="conversion screen-enter" key="lead">
            <div className="conversion-inner">
              <div className="step-eyebrow">
                STEP 03 / 04 <span>—</span> LET’S MAKE IT YOURS
              </div>
              <div className="conversion-mark">
                <Fingerprint size={34} strokeWidth={1.2} />
              </div>
              <h1 className="conversion-heading">The Zero-Risk Partnership Conversation Checklist</h1>
              <p className="conversion-description">
                Before we meet, use this checklist to gather your audience signals and identify what you want
                to achieve. Bring this to our call, and we will leave with a clear product roadmap, a launch
                timeline, and a defined zero-risk partnership agreement.
              </p>
              <form className="conversion-form" onSubmit={handleSubmit} noValidate>
                <div>
                  <label htmlFor="first-name">First Name</label>
                  <Input
                    className="form-input"
                    id="first-name"
                    value={firstName}
                    onChange={(event) => {
                      setFirstName(event.target.value);
                      setFieldErrors((errors) => ({ ...errors, firstName: "" }));
                    }}
                    placeholder="Your first name"
                    autoComplete="given-name"
                    maxLength={100}
                    aria-invalid={Boolean(fieldErrors.firstName)}
                    aria-describedby={fieldErrors.firstName ? "first-name-error" : undefined}
                    required
                  />
                  {fieldErrors.firstName && (
                    <p className="form-error text-sm font-normal" id="first-name-error" role="alert">
                      {fieldErrors.firstName}
                    </p>
                  )}
                </div>
                <div>
                  <label htmlFor="creator-email">Creator Email Address</label>
                  <Input
                    className="form-input"
                    id="creator-email"
                    type="email"
                    value={email}
                    onChange={(event) => {
                      setEmail(event.target.value);
                      setFieldErrors((errors) => ({ ...errors, email: "" }));
                    }}
                    placeholder="you@example.com"
                    autoComplete="email"
                    maxLength={255}
                    aria-invalid={Boolean(fieldErrors.email)}
                    aria-describedby={fieldErrors.email ? "creator-email-error" : undefined}
                    required
                  />
                  {fieldErrors.email && (
                    <p className="form-error text-sm font-normal" id="creator-email-error" role="alert">
                      {fieldErrors.email}
                    </p>
                  )}
                </div>
                <Button className="download-action" type="submit" disabled={isSubmitting} aria-busy={isSubmitting}>
                  {isSubmitting ? (
                    <>
                      Sending your blueprint… <LoaderCircle className="loading-spinner" />
                    </>
                  ) : (
                    <>
                      Generate Product Blueprint &amp; Open Dashboard <ArrowRight />
                    </>
                  )}
                </Button>
              </form>
              <Button variant="link" className="mt-5 px-0 text-xs" onClick={() => go("offer")}>
                <ArrowLeft /> Back to your offer
              </Button>
            </div>
          </main>
        ) : (
          <main className="content screen-enter" key={screen}>
            <div className="step-eyebrow">
              STEP {String(stage).padStart(2, "0")} / 04 <span>—</span>{" "}
              {screen === "signals"
                ? "LISTEN BEFORE YOU BUILD"
                : screen === "offer"
                  ? "MAKE YOUR EXPERTISE TANGIBLE"
                  : "CONFIRM THE CUSTOMER EXPERIENCE"}
            </div>
            <h1 className="page-heading">
              {screen === "signals"
                ? "1. GATHER YOUR AUDIENCE SIGNALS"
                : screen === "offer"
                  ? "2. DEFINE THE DIGITAL OFFER"
                  : "4. CONFIRMING THE CUSTOMER EXPERIENCE"}
            </h1>
            <p className="page-subtitle">
              {screen === "signals"
                ? "Identify what your audience is already asking you for. We will use this data to validate the commercial demand for your digital product."
                : screen === "offer"
                  ? "We will use this section to shape the transformation your product will deliver."
                  : "How your audience will interact with the final product."}
            </p>
            <div className="progress-track" aria-label={`Step ${stage} of 4`}>
              {[1, 2, 3, 4].map((number) => (
                <div className="progress-segment" data-filled={number <= stage} key={number} />
              ))}
            </div>

            {screen === "signals" && (
              <>
                {bannerVisible && (
                  <div className="notice-block" data-closing={bannerClosing}>
                    <div className="notice-clip">
                      <section className="notice-banner">
                        <Info size={14} className="notice-icon" aria-hidden="true" />
                        <button
                          type="button"
                          className="notice-text"
                          aria-expanded={instructionsOpen}
                          onClick={() => setInstructionsOpen((open) => !open)}
                        >
                          ⚡ Complete steps 1 &amp; 2 below to generate your printable partnership roadmap
                          blueprint. <span className="notice-hint">(Tap to view full instructions)</span>
                        </button>
                        <button
                          type="button"
                          className="notice-close"
                          aria-label="Dismiss instructions"
                          onClick={dismissBanner}
                        >
                          <X size={14} />
                        </button>
                      </section>
                      <div className="notice-expand" data-open={instructionsOpen} inert={!instructionsOpen}>
                        <div>
                          <ol className="notice-steps">
                            <li>
                              <strong>Gather your audience signals.</strong> Record the exact questions your
                              followers ask in DMs and comments, plus your highest-performing content and
                              current monetization, so we can validate real demand.
                            </li>
                            <li>
                              <strong>Define the digital offer.</strong> Name your target audience, the core
                              problem you solve, the tangible result they walk away with, and the product
                              format that fits your brand.
                            </li>
                            <li>
                              <strong>Generate your blueprint.</strong> Enter your name and email to produce
                              your printable partnership roadmap blueprint and bring it to our zero-risk
                              partnership call.
                            </li>
                          </ol>
                        </div>
                      </div>
                    </div>
                  </div>
                )}
                <div className="form-stack">
                  <FieldCard
                    title="Recurring Questions"
                    icon={<MessageSquare size={16} />}
                    description="List 3 questions your followers consistently ask in DMs or comments (keep their exact wording):"
                  >
                    {questions.map((question, index) => (
                      <div className="question-line" key={index}>
                        <span className="question-index">0{index + 1}</span>
                        <Input
                          className="form-input"
                          aria-label={`Recurring question ${index + 1}`}
                          placeholder={`Question ${index + 1}`}
                          value={question}
                          maxLength={500}
                          onChange={(event) =>
                            setQuestions((previous) =>
                              previous.map((old, questionIndex) =>
                                questionIndex === index ? event.target.value : old,
                              ),
                            )
                          }
                        />
                      </div>
                    ))}
                  </FieldCard>
                  <FieldCard
                    title="High-Performing Content"
                    icon={<TrendingUp size={16} />}
                    description="Name 1-2 posts or videos that drew the highest engagement or save rates recently. What specific topic did they cover?"
                  >
                    <Textarea
                      className="form-input"
                      aria-label="High-Performing Content"
                      placeholder="The content your audience couldn’t get enough of…"
                      value={content}
                      maxLength={2000}
                      onChange={(event) => setContent(event.target.value)}
                    />
                  </FieldCard>
                  <FieldCard
                    title="Current Monetization"
                    icon={<Layers size={16} />}
                    description="List any products or services your audience can already buy from you (or write 'None')."
                  >
                    <Input
                      className="form-input"
                      aria-label="Current Monetization"
                      placeholder="Your current products or services"
                      value={monetization}
                      maxLength={500}
                      onChange={(event) => setMonetization(event.target.value)}
                    />
                  </FieldCard>
                  <FieldCard
                    title="The Demand Pattern"
                    icon={<Fingerprint size={16} />}
                    description="Complete this sentence:"
                  >
                    <div className="sentence-block">
                      <label htmlFor="demand">People repeatedly ask me for help with</label>
                      <Input
                        id="demand"
                        className="form-input"
                        placeholder="e.g., setting up automated email workflows"
                        value={demand}
                        maxLength={500}
                        onChange={(event) => setDemand(event.target.value)}
                      />
                      <span>.</span>
                    </div>
                  </FieldCard>
                </div>
                <div className="actions">
                  <div className="action-note">
                    <LockKeyhole size={12} /> Your answers stay in this session.
                  </div>
                  <Button className="primary-action" onClick={() => go("offer")}>
                    Continue to Digital Offer <ArrowRight />
                  </Button>
                </div>
              </>
            )}

            {screen === "offer" && (
              <>
                <div className="form-stack">
                  <FieldCard title="Target Audience" icon={<Users size={16} />}>
                    <Textarea
                      className="form-input"
                      aria-label="Target Audience"
                      placeholder="Who specifically is this for? (e.g., 'Busy professionals who want to strength train', not just 'people who like fitness')."
                      value={audience}
                      maxLength={1000}
                      onChange={(event) => setAudience(event.target.value)}
                    />
                  </FieldCard>
                  <FieldCard title="The Core Problem" icon={<MessageSquare size={16} />}>
                    <Textarea
                      className="form-input"
                      aria-label="The Core Problem"
                      placeholder="State the exact friction point your audience is facing in one sentence."
                      value={problem}
                      maxLength={1000}
                      onChange={(event) => setProblem(event.target.value)}
                    />
                  </FieldCard>
                  <FieldCard title="The Useful Result" icon={<CircleCheck size={16} />}>
                    <Textarea
                      className="form-input"
                      aria-label="The Useful Result"
                      placeholder="What tangible outcome will the customer achieve after consuming this product?"
                      value={result}
                      maxLength={1000}
                      onChange={(event) => setResult(event.target.value)}
                    />
                  </FieldCard>
                  <FieldCard
                    title="Product Format"
                    icon={<Layers size={16} />}
                    description="Check the formats you are interested in exploring:"
                  >
                    <div className="format-grid">
                      {formats.map(({ label, icon: Icon }) => (
                        <Button
                          variant="ghost"
                          role="checkbox"
                          aria-checked={selectedFormats.includes(label)}
                          key={label}
                          className="format-card"
                          data-selected={selectedFormats.includes(label)}
                          onClick={() =>
                            setSelectedFormats((previous) =>
                              previous.includes(label)
                                ? previous.filter((value) => value !== label)
                                : [...previous, label],
                            )
                          }
                        >
                          <span className="check-square">
                            {selectedFormats.includes(label) && <Check size={12} />}
                          </span>
                          <Icon size={18} />
                          <span>{label}</span>
                        </Button>
                      ))}
                    </div>
                  </FieldCard>
                </div>
                <div className="actions">
                  <Button variant="ghost" className="text-xs px-0" onClick={() => go("signals")}>
                    <ArrowLeft /> Back to Signals
                  </Button>
                  <Button className="primary-action" onClick={() => go("lead")}>
                    Analyze Partnership Fit <ArrowRight />
                  </Button>
                </div>
              </>
            )}

            {screen === "dashboard" && (
              <>
                <section className="document" aria-labelledby="blueprint-title">
                  <div className="document-header">
                    <div>
                      <h2 className="document-title" id="blueprint-title">
                        Product Blueprint Summary
                      </h2>
                      <div className="document-caption">
                        Prepared for {firstName.trim() || "Creator"}
                        {email.trim() ? ` · ${email.trim()}` : ""}
                      </div>
                    </div>
                    <FileText size={25} strokeWidth={1.4} aria-hidden="true" />
                  </div>
                  <div className="summary-section">
                    <h3>Audience Signals</h3>
                    {questions.map((question, index) => (
                      <SummaryRow label={`Recurring Question 0${index + 1}`} value={question} key={index} />
                    ))}
                    <SummaryRow label="High-Performing Content" value={content} />
                    <SummaryRow label="Current Monetization" value={monetization} />
                    <SummaryRow
                      label="The Demand Pattern"
                      value={demand.trim() ? `People repeatedly ask me for help with ${demand.trim()}.` : ""}
                    />
                  </div>
                  <div className="summary-section">
                    <h3>Digital Offer</h3>
                    <SummaryRow label="Target Audience" value={audience} />
                    <SummaryRow label="The Core Problem" value={problem} />
                    <SummaryRow label="The Useful Result" value={result} />
                    <SummaryRow label="Product Format" value={selectedFormats.join(", ")} />
                  </div>
                </section>
                <h2 className="review-heading">Customer Experience Review</h2>
                <section className="review-matrix" aria-label="Customer experience review">
                  {reviewRows.map((row) => (
                    <div className="matrix-row" key={row.label}>
                      <div>{row.label}</div>
                      <div>{row.value}</div>
                    </div>
                  ))}
                </section>
                <Button className="download-action" type="button" onClick={() => window.print()}>
                  Print / Save Blueprint (PDF) <Printer />
                </Button>
                <div className="actions">
                  <Button variant="ghost" className="text-xs px-0" onClick={() => go("lead")}>
                    <ArrowLeft /> Back to your details
                  </Button>
                </div>
              </>
            )}

            <footer className="page-footer">
              <span>© 2026 Andrew Sandstrom Digital</span>
              <span>Built around your audience. Designed for a partnership.</span>
            </footer>
          </main>
        )}
      </div>

      <nav className="mobile-nav" aria-label="Main navigation">
        {navItems.map(({ screen: id, short, icon: Icon }) => (
          <Button
            key={id}
            variant="ghost"
            className="mobile-nav-item"
            data-active={isActive(id)}
            aria-current={isActive(id) ? "page" : undefined}
            onClick={() => go(id)}
          >
            <Icon size={19} />
            {short}
          </Button>
        ))}
      </nav>
    </div>
  );
}
