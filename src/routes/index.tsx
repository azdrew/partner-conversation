import { createFileRoute } from '@tanstack/react-router';
import { useState, type ReactNode } from 'react';
import { ArrowRight, ArrowLeft, Check, CheckCheck, ChevronRight, FileText, MessageSquare, BarChart3, Fingerprint, LockKeyhole, Download, BookOpen, Layers, Video, Users, Sparkles, CircleCheck, TrendingUp } from 'lucide-react';
import { Button } from '@/components/ui/button';
import { Input } from '@/components/ui/input';
import { Textarea } from '@/components/ui/textarea';

export const Route = createFileRoute('/')({
  head: () => ({ meta: [
    { title: 'Zero-Risk Partnership — Operator-Creator Checklist' },
    { name: 'description', content: 'Gather your audience signals, define your digital offer, and create your Operator-Creator partnership blueprint.' },
    { property: 'og:title', content: 'Zero-Risk Partnership — Operator-Creator Checklist' },
    { property: 'og:description', content: 'Turn audience demand into a clear digital product and partnership blueprint.' },
    { property: 'og:type', content: 'website' },
    { name: 'twitter:card', content: 'summary_large_image' },
  ] }),
  component: Index,
});

type Screen = 'signals' | 'offer' | 'lead' | 'dashboard';
const formats = [
  { label: 'Ebook / Written Guide', icon: BookOpen },
  { label: 'Actionable Toolkit / Checklists', icon: Layers },
  { label: 'Pre-Recorded Video Masterclass', icon: Video },
  { label: '1-on-1 Consulting / Strategy Calls', icon: Users },
];
const reviewRows = [
  ['The Sales Page', "What are the 3 most important benefits the customer needs to see before clicking 'Buy'?"],
  ['Checkout & Delivery', 'Frictionless checkout and automated, instant digital file delivery via Whop.'],
  ['Marketing Materials', 'Which launch assets feel most natural for your brand? (e.g., Instagram Carousels, dedicated Reels, email newsletters).'],
  ['Post-Launch Review', 'Agree on a date to review sales data, customer feedback, and conversion rates to optimize the funnel.'],
];
function Brand() { return <div className="brand"><div className="brand-icon"><CheckCheck size={22}/></div><div><div className="brand-name">Zero-Risk Partnership</div><div className="brand-caption">Operator × Creator</div></div></div>; }
function FieldCard({ title, description, icon, children }: { title: string; description?: string; icon: ReactNode; children: ReactNode }) {
  return <section className="field-card"><h2 className="field-heading">{icon}{title}</h2>{description && <p className="field-description">{description}</p>}{children}</section>;
}
function SummaryRow({ label, value }: { label: string; value: string }) { return <div className="summary-row"><div className="summary-label">{label}</div><div>{value || 'Not provided'}</div></div>; }
function Index() {
  const [screen, setScreen] = useState<Screen>('signals');
  const [questions, setQuestions] = useState(['', '', '']);
  const [content, setContent] = useState('');
  const [monetization, setMonetization] = useState('');
  const [demand, setDemand] = useState('');
  const [audience, setAudience] = useState('');
  const [problem, setProblem] = useState('');
  const [result, setResult] = useState('');
  const [selectedFormats, setSelectedFormats] = useState<string[]>([]);
  const [firstName, setFirstName] = useState('');
  const [email, setEmail] = useState('');
  const [generated, setGenerated] = useState(false);
  const stage = screen === 'signals' ? 1 : screen === 'offer' ? 2 : screen === 'lead' ? 3 : 4;
  const go = (next: Screen) => { setScreen(next); window.scrollTo({ top: 0, behavior: 'instant' }); };
  const navigate = (next: Screen) => go(next === 'dashboard' && !generated ? 'lead' : next);
  const navItems = [
    { screen: 'signals' as const, title: 'Audience Signals', short: 'Signals', note: 'Understand the demand', icon: MessageSquare, number: '01' },
    { screen: 'offer' as const, title: 'Digital Offer', short: 'Offer', note: 'Define the transformation', icon: Layers, number: '02' },
    { screen: 'dashboard' as const, title: 'Your Dashboard', short: 'Dashboard', note: 'Bring it all together', icon: BarChart3, number: '03' },
  ];
  const isActive = (id: Screen) => screen === id || (screen === 'lead' && id === 'dashboard');
  return <div className="app-shell">
    <aside className="desktop-sidebar"><Brand/><div className="sidebar-intro">YOUR PARTNERSHIP ROADMAP</div><nav className="sidebar-nav" aria-label="Partnership steps">{navItems.map(item => <Button key={item.screen} variant="ghost" className="nav-item" data-active={isActive(item.screen)} aria-current={isActive(item.screen) ? 'step' : undefined} onClick={() => navigate(item.screen)}><span className="nav-number">{(item.screen === 'signals' && stage > 1) || (item.screen === 'offer' && stage > 2) ? <Check size={13}/> : item.number}</span><div><div className="nav-title">{item.title}</div><div className="nav-note">{item.note}</div></div></Button>)}</nav><div className="sidebar-bottom"><LockKeyhole size={17} className="mb-3"/><strong>Your expertise. Our execution.</strong><br/>One zero-risk partnership.<div className="mt-5 text-[9px]">ANDREW SANDSTROM DIGITAL</div></div></aside>
    <div className="main-shell"><header className="topbar"><div className="mobile-brand"><Brand/></div><div className="topbar-title">Partnership Conversation Checklist</div><div className="demo-badge"><span className="status-dot"/> INTERACTIVE DEMO</div></header>
    {screen === 'lead' ? <main className="conversion screen-enter" key="lead"><div className="conversion-inner"><div className="step-eyebrow">STEP 03 / 04 <span>—</span> LET’S MAKE IT YOURS</div><div className="conversion-mark"><Fingerprint size={34} strokeWidth={1.2}/></div><h1 className="conversion-heading">The Zero-Risk Partnership Conversation Checklist</h1><p className="conversion-description">Before we meet, use this checklist to gather your audience signals and identify what you want to achieve. Bring this to our call, and we will leave with a clear product roadmap, a launch timeline, and a defined zero-risk partnership agreement.</p><form className="conversion-form" onSubmit={event => { event.preventDefault(); setGenerated(true); go('dashboard'); }}><div><label htmlFor="first-name">First Name</label><Input className="form-input" id="first-name" value={firstName} onChange={e => setFirstName(e.target.value)} placeholder="Your first name" autoComplete="given-name" required/></div><div><label htmlFor="creator-email">Creator Email Address</label><Input className="form-input" id="creator-email" type="email" value={email} onChange={e => setEmail(e.target.value)} placeholder="you@example.com" autoComplete="email" required/></div><Button className="download-action" type="submit">Generate Product Blueprint &amp; Open Dashboard <ArrowRight/></Button></form><Button variant="link" className="mt-5 px-0 text-xs" onClick={() => go('offer')}><ArrowLeft/> Back to your offer</Button></div></main> :
    <main className="content screen-enter" key={screen}><div className="step-eyebrow">STEP {String(stage).padStart(2, '0')} / 04 <span>—</span> {screen === 'signals' ? 'LISTEN BEFORE YOU BUILD' : screen === 'offer' ? 'MAKE YOUR EXPERTISE TANGIBLE' : 'YOUR PARTNERSHIP BLUEPRINT'}</div><h1 className="page-heading">{screen === 'signals' ? '1. GATHER YOUR AUDIENCE SIGNALS' : screen === 'offer' ? '2. DEFINE THE DIGITAL OFFER' : '4. CONFIRMING THE CUSTOMER EXPERIENCE'}</h1><p className="page-subtitle">{screen === 'signals' ? 'Identify what your audience is already asking you for. We will use this data to validate the commercial demand for your digital product.' : screen === 'offer' ? 'We will use this section to shape the transformation your product will deliver.' : 'How your audience will interact with the final product.'}</p><div className="progress-track" aria-label={`Step ${stage} of 4`}>{[1,2,3,4].map(n => <div className="progress-segment" data-filled={n <= stage} key={n}/>)}</div>
    {screen === 'signals' && <><div className="form-stack">
      <FieldCard title="Recurring Questions" icon={<MessageSquare size={16}/>} description="List 3 questions your followers consistently ask in DMs or comments (keep their exact wording):">{questions.map((q, i) => <div className="question-line" key={i}><span className="question-index">0{i+1}</span><Input className="form-input" aria-label={`Recurring question ${i+1}`} placeholder={`Question ${i+1}`} value={q} onChange={e => setQuestions(prev => prev.map((old, j) => j === i ? e.target.value : old))}/></div>)}</FieldCard>
      <FieldCard title="High-Performing Content" icon={<TrendingUp size={16}/>} description="Name 1-2 posts or videos that drew the highest engagement or save rates recently. What specific topic did they cover?"><Textarea className="form-input" aria-label="High-Performing Content" placeholder="The content your audience couldn’t get enough of…" value={content} onChange={e => setContent(e.target.value)}/></FieldCard>
      <FieldCard title="Current Monetization" icon={<Layers size={16}/>} description="List any products or services your audience can already buy from you (or write 'None')."><Input className="form-input" aria-label="Current Monetization" placeholder="Your current products or services" value={monetization} onChange={e => setMonetization(e.target.value)}/></FieldCard>
      <FieldCard title="The Demand Pattern" icon={<Fingerprint size={16}/>} description="Complete this sentence:"><div className="sentence-block"><label htmlFor="demand">People repeatedly ask me for help with</label><Input id="demand" className="form-input" placeholder="e.g., setting up automated email workflows" value={demand} onChange={e => setDemand(e.target.value)}/><span>.</span></div></FieldCard>
    </div><div className="actions"><div className="action-note"><LockKeyhole size={12}/> Your answers stay in this session.</div><Button className="primary-action" onClick={() => go('offer')}>Continue to Digital Offer <ArrowRight/></Button></div></>}
    {screen === 'offer' && <><div className="form-stack"><FieldCard title="Target Audience" icon={<Users size={16}/>}><Textarea className="form-input" aria-label="Target Audience" placeholder="Who specifically is this for? (e.g., 'Busy professionals who want to strength train', not just 'people who like fitness')." value={audience} onChange={e => setAudience(e.target.value)}/></FieldCard><FieldCard title="The Core Problem" icon={<MessageSquare size={16}/>}><Textarea className="form-input" aria-label="The Core Problem" placeholder="State the exact friction point your audience is facing in one sentence." value={problem} onChange={e => setProblem(e.target.value)}/></FieldCard><FieldCard title="The Useful Result" icon={<CircleCheck size={16}/>}><Textarea className="form-input" aria-label="The Useful Result" placeholder="What tangible outcome will the customer achieve after consuming this product?" value={result} onChange={e => setResult(e.target.value)}/></FieldCard><FieldCard title="Product Format" icon={<Layers size={16}/>} description="Check the formats you are interested in exploring:"><div className="format-grid">{formats.map(({label, icon: Icon}) => <Button variant="ghost" role="checkbox" aria-checked={selectedFormats.includes(label)} key={label} className="format-card" data-selected={selectedFormats.includes(label)} onClick={() => setSelectedFormats(prev => prev.includes(label) ? prev.filter(v => v !== label) : [...prev, label])}><span className="check-square">{selectedFormats.includes(label) && <Check size={12}/>}</span><Icon size={18}/><span>{label}</span></Button>)}</div></FieldCard></div><div className="actions"><Button variant="ghost" className="text-xs px-0" onClick={() => go('signals')}><ArrowLeft/> Back to Signals</Button><Button className="primary-action" onClick={() => go('lead')}>Analyze Partnership Fit <ArrowRight/></Button></div></>}
    {screen === 'dashboard' && <><article className="document"><header className="document-header"><div><h2 className="document-title">Product Blueprint Summary</h2><div className="document-caption">Prepared for {firstName}<br/>{email}</div></div><FileText size={28} strokeWidth={1.2}/></header><section className="summary-section"><h3>01 — Audience Signals</h3>{questions.map((q,i) => <SummaryRow key={i} label={`Recurring Question ${i+1}`} value={q}/>)}<SummaryRow label="High-Performing Content" value={content}/><SummaryRow label="Current Monetization" value={monetization}/><SummaryRow label="The Demand Pattern" value={demand ? `People repeatedly ask me for help with ${demand}.` : ''}/></section><section className="summary-section"><h3>02 — Digital Offer</h3><SummaryRow label="Target Audience" value={audience}/><SummaryRow label="The Core Problem" value={problem}/><SummaryRow label="The Useful Result" value={result}/><SummaryRow label="Product Format" value={selectedFormats.join(' · ')}/></section></article><h2 className="review-heading">The customer journey</h2><div className="review-matrix" role="table" aria-label="Customer experience review">{reviewRows.map(([label, text]) => <div className="matrix-row" key={label} role="row"><div role="rowheader">{label}</div><div role="cell">{text}</div></div>)}</div><Button asChild className="download-action"><a href="https://whop.com/andrewsandstrom-digital/andrew-sandstrom-digital-monetize-book/" target="_blank" rel="noopener noreferrer"><Download/> Download Complete Framework Blueprint (PDF) <ChevronRight/></a></Button><div className="actions"><Button variant="ghost" className="text-xs px-0" onClick={() => go('offer')}><ArrowLeft/> Edit your offer</Button><div className="action-note"><Check size={13}/> Blueprint ready</div></div></>}
    <footer className="page-footer"><span>© 2026 Andrew Sandstrom Digital</span><span>Built around your audience. Designed for a partnership.</span></footer></main>}
    </div><nav className="mobile-nav" aria-label="Main navigation">{navItems.map(({screen: id, short, icon: Icon}) => <Button key={id} variant="ghost" className="mobile-nav-item" data-active={isActive(id)} aria-current={isActive(id) ? 'page' : undefined} onClick={() => navigate(id)}><Icon size={19}/>{short}</Button>)}</nav>
  </div>;
}
