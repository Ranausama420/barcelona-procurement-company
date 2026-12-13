import React, { useState, useEffect, useRef } from 'react';
import { createRoot } from 'react-dom/client';
import { Activity, Braces, Plus, X, Menu, Globe2, ShieldCheck, Layers3, Workflow, Linkedin, Copy, Check, Building2, ChartNoAxesCombined, Package, Wrench, Users, ShoppingBag, ExternalLink } from 'lucide-react';
import { siteConfig, services } from './siteConfig';
import './styles.css';

const asset = (name) => `${import.meta.env.BASE_URL}${name}`;

function Brand({ footer = false }) {
  return <a href="#home" className={`brand ${footer ? 'brand-footer' : ''}`} aria-label={`${siteConfig.name} home`}>
    <img src={asset(siteConfig.logo)} alt="" width="40" height="40" />
    <span><strong>{siteConfig.shortName}</strong><small>{siteConfig.descriptor}</small></span>
  </a>;
}

function OrbitVisual() {
  const canvasRef = useRef(null);
  useEffect(() => {
    const canvas = canvasRef.current;
    const context = canvas.getContext('2d');
    if (!context) return;
    let frame = 0, width = 0, height = 0, visible = true;
    const reduced = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const resize = () => {
      const bounds = canvas.getBoundingClientRect();
      width = bounds.width; height = bounds.height;
      const scale = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = width * scale; canvas.height = height * scale;
      context.setTransform(scale, 0, 0, scale, 0, 0);
    };
    const points = Array.from({ length: 310 }, (_, i) => {
      const phi = Math.acos(1 - 2 * (i + .5) / 310);
      const theta = Math.PI * (1 + Math.sqrt(5)) * i;
      return [Math.sin(phi) * Math.cos(theta), Math.cos(phi), Math.sin(phi) * Math.sin(theta)];
    });
    function draw(time) {
      if (!visible && !reduced) { frame = requestAnimationFrame(draw); return; }
      context.clearRect(0, 0, width, height);
      const cx = width * .5, cy = height * .49, radius = Math.min(width, height) * .29;
      const angle = reduced ? .5 : time * .000065;
      const glow = context.createRadialGradient(cx, cy, 10, cx, cy, radius * 2.2);
      glow.addColorStop(0, 'rgba(137,188,78,.08)'); glow.addColorStop(1, 'rgba(137,188,78,0)');
      context.fillStyle = glow; context.fillRect(0, 0, width, height);
      context.save(); context.translate(cx, cy); context.rotate(-.55);
      for (let i = 0; i < 3; i++) {
        context.beginPath(); context.ellipse(0, 0, radius * (1.42 + i * .14), radius * (.50 + i * .1), 0, 0, Math.PI * 2);
        context.strokeStyle = i === 0 ? 'rgba(205,244,122,.32)' : 'rgba(148,170,155,.13)'; context.lineWidth = .8; context.stroke();
      }
      context.restore();
      const projected = points.map(([x, y, z]) => {
        const rx = x * Math.cos(angle) + z * Math.sin(angle);
        const rz = -x * Math.sin(angle) + z * Math.cos(angle);
        return { x: cx + rx * radius, y: cy + y * radius, z: rz };
      });
      projected.forEach((p, i) => {
        if (p.z > .15) {
          projected.slice(i + 1).forEach(q => {
            const distance = Math.hypot(p.x - q.x, p.y - q.y);
            if (q.z > .15 && distance < radius * .18) {
              context.beginPath(); context.moveTo(p.x, p.y); context.lineTo(q.x, q.y);
              context.strokeStyle = `rgba(205,244,122,${.12 * (1 - distance / (radius * .18))})`; context.lineWidth = .6; context.stroke();
            }
          });
        }
        context.beginPath(); context.arc(p.x, p.y, p.z > .7 ? 1.8 : 1.1, 0, Math.PI * 2);
        context.fillStyle = `rgba(205,244,122,${.14 + (p.z + 1) * .32})`; context.fill();
      });
      const t = reduced ? 1.3 : time * .0002;
      [[1.55, .64, t], [1.42, .5, t + Math.PI]].forEach(([rx, ry, a]) => {
        const x = Math.cos(a) * radius * rx, y = Math.sin(a) * radius * ry;
        const px = cx + x * Math.cos(-.55) - y * Math.sin(-.55), py = cy + x * Math.sin(-.55) + y * Math.cos(-.55);
        context.beginPath(); context.arc(px, py, 4, 0, Math.PI * 2); context.fillStyle = '#cdf47a'; context.fill();
      });
      if (!reduced) frame = requestAnimationFrame(draw);
    }
    resize(); frame = requestAnimationFrame(draw);
    const observer = new ResizeObserver(resize); observer.observe(canvas);
    const visibility = new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }); visibility.observe(canvas);
    return () => { cancelAnimationFrame(frame); observer.disconnect(); visibility.disconnect(); };
  }, []);
  return <div className="orbit-visual" aria-label="Illustration of connected expertise across borders" role="img">
    <canvas ref={canvasRef} aria-hidden="true" />
    <div className="orbit-label orbit-label-top"><span className="orbit-label-icon"><Layers3 size={17}/></span> Connected expertise</div>
    <div className="orbit-label orbit-label-bottom"><span className="orbit-label-icon"><Globe2 size={17}/></span> A global perspective</div>
    <div className="orbit-caption"><span/> PEOPLE. PROCESS. POSSIBILITY.</div>
  </div>;
}

function ServiceDialog({ service, onClose, onEnquire }) {
  const ref = useRef(null);
  useEffect(() => {
    if (service && !ref.current.open) ref.current.showModal();
    if (!service && ref.current.open) ref.current.close();
  }, [service]);
  return <dialog ref={ref} className="modal service-dialog" onCancel={onClose} onClick={e => { if (e.target === ref.current) onClose(); }} aria-labelledby="service-dialog-title">
    {service && <><button className="icon-button modal-close" onClick={onClose} aria-label="Close service details"><X/></button>
      <span className="eyebrow">{service.eyebrow}</span>
      <h2 id="service-dialog-title">{service.name}</h2><p className="modal-lead">{service.summary}</p>
      <h3>A starting point for our conversation</h3><ul className="deliverables">{service.deliverables.map(item => <li key={item}><Check size={18}/>{item}</li>)}</ul>
      <p>{service.approach}</p><div className="service-note"><ShieldCheck size={20}/><p>{service.note}</p></div>
      <button className="button button-primary" onClick={() => onEnquire(service.name)}>Prepare a project brief <Plus size={17}/></button>
    </>}
  </dialog>;
}

function BriefDialog({ open, initialService, onClose }) {
  const ref = useRef(null);
  const [copied, setCopied] = useState(false);
  const [error, setError] = useState('');
  const [value, setValue] = useState({ name: '', company: '', service: 'General enquiry', message: '' });
  useEffect(() => {
    if (open) { setCopied(false); setError(''); setValue(v => ({ ...v, service: initialService || 'General enquiry' })); if (!ref.current.open) ref.current.showModal(); }
    else if (ref.current.open) ref.current.close();
  }, [open, initialService]);
  const update = e => { setValue(v => ({ ...v, [e.target.name]: e.target.value })); setCopied(false); };
  async function copy(e) {
    e.preventDefault(); setError('');
    const text = `Hello Rana Consultancy Group,\n\nI would like to discuss ${value.service.toLowerCase()}.\n\nName: ${value.name}\nCompany: ${value.company || 'Not provided'}\n\n${value.message}\n\nPlease let me know a suitable next step.`;
    try { await navigator.clipboard.writeText(text); setCopied(true); }
    catch { setError('Your browser blocked clipboard access. You can select and copy the brief below.'); }
  }
  return <dialog ref={ref} className="modal brief-dialog" onCancel={onClose} onClick={e => { if (e.target === ref.current) onClose(); }} aria-labelledby="brief-dialog-title">
    <button className="icon-button modal-close" onClick={onClose} aria-label="Close project brief"><X/></button>
    <span className="eyebrow">Start a conversation</span><h2 id="brief-dialog-title">A little context.<br/>A better first conversation.</h2>
    <p>Prepare a short business brief, then share it with Rana on LinkedIn. Keep patient records and sensitive information out of your message.</p>
    <form onSubmit={copy}>
      <div className="form-row"><label>Your name<input name="name" autoComplete="name" required maxLength="100" value={value.name} onChange={update}/></label><label>Company <span>(optional)</span><input name="company" autoComplete="organization" maxLength="120" value={value.company} onChange={update}/></label></div>
      <label>What would you like to discuss?<select name="service" value={value.service} onChange={update}><option>General enquiry</option><option>Healthcare billing support</option><option>IT & software</option></select></label>
      <label>Your business challenge<textarea name="message" required minLength="15" maxLength="2000" rows="4" placeholder="What would you like to improve, build or understand?" value={value.message} onChange={update}/></label>
      <button className="button button-primary" type="submit">{copied ? 'Brief copied' : 'Copy project brief'}{copied ? <Check size={17}/> : <Copy size={17}/>}</button>
      <p role="status" className="form-status">{copied ? 'Copied. Open LinkedIn and paste your brief into a message. This form has not sent it.' : 'Your details stay in this page until you choose to copy or share them.'}</p>
      {error && <><p role="alert">{error}</p><textarea readOnly aria-label="Project brief to copy" value={`Hello Rana Consultancy Group,\nName: ${value.name}\nCompany: ${value.company}\nService: ${value.service}\n\n${value.message}`}/></>}
      <a className="text-link" href={siteConfig.founder.linkedin} target="_blank" rel="noreferrer">Open Rana’s LinkedIn <ExternalLink size={15}/></a>
    </form>
  </dialog>;
}

function App() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [activeSection, setActiveSection] = useState('home');
  const [service, setService] = useState(null);
  const [briefOpen, setBriefOpen] = useState(false);
  const [briefService, setBriefService] = useState('General enquiry');
  const [faqOpen, setFaqOpen] = useState(0);
  const [scrolled, setScrolled] = useState(false);
  const enquire = (name = 'General enquiry') => { setService(null); setBriefService(name); setBriefOpen(true); setMenuOpen(false); };
  useEffect(() => {
    const change = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', change, { passive: true }); change();
    const key = e => { if (e.key === 'Escape') setMenuOpen(false); };
    window.addEventListener('keydown', key);
    const observer = new IntersectionObserver(entries => entries.forEach(e => { if (e.isIntersecting) setActiveSection(e.target.id); }), { rootMargin: '-15% 0px -65% 0px' });
    document.querySelectorAll('main > section[id]').forEach(section => observer.observe(section));
    return () => { window.removeEventListener('scroll', change); window.removeEventListener('keydown', key); observer.disconnect(); };
  }, []);
  const navigation = [['services', 'Our focus'], ['approach', 'Our approach'], ['founder', 'Our founder'], ['vision', 'The bigger picture']];
  const future = [[ChartNoAxesCombined, 'Accounts & finance'], [Package, 'Procurement & supply chain'], [Wrench, 'Engineering'], [Users, 'Management advisory'], [ShoppingBag, 'Ecommerce']];
  const faqs = [
    ['What does the group focus on first?', 'Healthcare billing support and IT & software are our initial service directions. Other capabilities are part of a longer-term vision and are clearly marked as planned.'],
    ['How does a conversation become an engagement?', 'We first understand the problem, assess the required capability and agree a defined output. Scope, review responsibilities, fees and delivery conditions are agreed before work begins.'],
    ['How will healthcare information be handled?', 'Any engagement involving patient information requires the applicable safeguards, agreements, qualified review and customer access approvals before work begins. This concept website does not make a HIPAA certification claim.'],
    ['Is this the final company name?', 'Rana Consultancy Group is the working name for this concept preview. The identity, logo and domain will be finalised following family feedback and the appropriate availability checks.'],
  ];
  return <>
    <a className="skip-link" href="#main">Skip to content</a>
    <header className={`site-header ${scrolled ? 'is-scrolled' : ''}`}><div className="container header-inner"><Brand/>
      <nav className="desktop-nav" aria-label="Main navigation">{navigation.map(([id, label]) => <a key={id} href={`#${id}`} aria-current={activeSection === id ? 'location' : undefined}>{label}</a>)}</nav>
      <button className="button header-cta" onClick={() => enquire()}>Let’s talk <Plus size={16}/></button>
      <button className="icon-button menu-toggle" aria-label={menuOpen ? 'Close navigation' : 'Open navigation'} aria-expanded={menuOpen} aria-controls="mobile-navigation" onClick={() => setMenuOpen(!menuOpen)}>{menuOpen ? <X/> : <Menu/>}</button>
    </div>{menuOpen && <nav id="mobile-navigation" className="mobile-nav" aria-label="Mobile navigation">{navigation.map(([id, label]) => <a key={id} href={`#${id}`} onClick={() => setMenuOpen(false)}>{label}</a>)}<button className="button button-primary" onClick={() => enquire()}>Let’s talk</button></nav>}</header>

    <main id="main">
      <section id="home" className="hero"><div className="hero-grid" aria-hidden="true"/><div className="container hero-inner">
        <div className="hero-copy"><div className="eyebrow hero-eyebrow"><span className="mini-line"/> Independent thinking. Connected delivery.</div>
          <h1>Expertise that<br/>moves business<br/><em>forward.</em></h1>
          <p className="hero-description">Commercial perspective meets digital possibility. A founder-led consultancy connecting healthcare operations, technology and the people behind them.</p>
          <div className="hero-actions"><a className="button button-primary" href="#services">Explore our focus <Plus size={18}/></a><a className="button button-quiet" href="#founder">Meet our founder</a></div>
          <div className="hero-footnote"><span className="small-diamond"/> One group. A connected way of thinking.</div>
        </div><OrbitVisual/>
      </div><div className="container hero-bottom"><span>Built on perspective. Designed for progress.</span><a href="#services" className="scroll-cue">Discover the group <span aria-hidden="true">↓</span></a></div></section>

      <div className="perspective-strip"><div className="container perspective-inner"><span>A family-led vision.<br/><strong>An international perspective.</strong></span><div><span>Pakistan</span><i/><span>United Kingdom</span><i/><span>Canada</span></div><p>Family connections across borders.<br/>A shared ambition to build something useful.</p></div></div>

      <section id="services" className="section services-section"><div className="container"><div className="section-intro"><div><span className="eyebrow">Our initial focus</span><h2>Two disciplines.<br/><span className="muted">One connected partner.</span></h2></div><p>We start where operational understanding and digital capability can make a practical difference. Focused services, under one consultancy.</p></div>
        <div className="service-grid"><article className="service-card healthcare-card"><div className="service-top"><span className="service-type">Healthcare operations</span><Activity size={27} strokeWidth={1.4}/></div><h3>Clarity behind<br/>the care.</h3><p>Healthcare billing support shaped around reporting, reconciliation and operational visibility.</p>
          <div className="reconciliation-visual" aria-label="Illustrative reconciliation workflow"><div><span>Payment records</span><span className="visual-tag">Review</span></div><div className="visual-track"><span/><span/><span/><span/><span/></div><div><span>Exceptions identified</span><Check size={16}/></div></div>
          <div className="service-bottom"><span>Healthcare billing support</span><button className="round-button" aria-label="Explore healthcare billing support" onClick={() => setService(services.healthcare)}><Plus size={22}/></button></div>
        </article><article className="service-card technology-card"><div className="service-top"><span className="service-type">IT & software</span><Braces size={27} strokeWidth={1.4}/></div><h3>Better systems.<br/>More possibility.</h3><p>Websites, applications, automation and AI tools built around real business problems.</p>
          <div className="workflow-visual" aria-label="Illustrative connected software workflow"><div className="workflow-node"><Layers3 size={22}/></div><div className="workflow-connector"/><div className="workflow-node workflow-node-main"><Braces size={27}/></div><div className="workflow-connector"/><div className="workflow-node"><ChartNoAxesCombined size={22}/></div><span>Connect. Build. Improve.</span></div>
          <div className="service-bottom"><span>Digital solutions</span><button className="round-button" aria-label="Explore IT and software" onClick={() => setService(services.technology)}><Plus size={22}/></button></div>
        </article></div><div className="services-caption"><ShieldCheck size={17}/><p>Clear scope. Relevant expertise. Appropriate safeguards before delivery.</p><span>Built around your business.</span></div>
      </div></section>

      <section id="approach" className="section approach-section"><div className="container approach-layout"><div><span className="eyebrow">Our approach</span><h2>Start with clarity.<br/><span className="muted">Build with purpose.</span></h2><p className="section-body">Useful work starts with the right questions. We bring structure to the conversation before moving into delivery.</p><button className="text-link" onClick={() => enquire()}>Tell us what you’re working on <Plus size={17}/></button></div><div className="approach-steps">{[[Globe2,'Understand the context','Listen to the business, map the workflow and identify what needs to change.'],[Layers3,'Define a useful outcome','Agree the deliverable, expertise, responsibilities and conditions for starting.'],[Workflow,'Build, review and improve','Make progress visible, review the output and shape the next step together.']].map(([Icon,title,copy]) => <article key={title}><div className="step-icon"><Icon size={23} strokeWidth={1.5}/></div><div><h3>{title}</h3><p>{copy}</p></div></article>)}</div></div></section>

      <section id="founder" className="section founder-section"><div className="container founder-layout"><div className="founder-image-wrap"><div className="founder-image-frame"><img src={asset(siteConfig.founder.image)} alt="Rana Saeed Ahmed wearing a blue suit" loading="lazy" width="2553" height="3191"/></div><div className="founder-image-label"><span>Founder’s perspective</span><strong>People. Process. Purpose.</strong></div></div>
        <div className="founder-copy"><span className="eyebrow">Meet our founder</span><h2>Rana Saeed<br/>Ahmed<span className="credential">{siteConfig.founder.designation}</span></h2><p className="founder-lead">{siteConfig.founder.intro}</p><p>{siteConfig.founder.bio}</p><p>That operational lens shapes the group’s direction: understand the need, bring the right capability together and build a clear path to delivery.</p><div className="founder-expertise"><span>Procurement & sourcing</span><span>Supply-chain operations</span><span>Commercial perspective</span></div><a className="button button-outline" href={siteConfig.founder.linkedin} target="_blank" rel="noreferrer"><Linkedin size={17}/> View professional profile</a><small className="source-note">Background informed by his public LinkedIn profile. Previous organisations are not presented as clients or endorsers of this group.</small></div>
      </div></section>

      <section id="vision" className="section vision-section"><div className="container"><div className="section-intro"><div><span className="eyebrow">The bigger picture</span><h2>A focused beginning.<br/><span className="muted">Room to grow.</span></h2></div><p>One consultancy identity, with a longer-term vision for connected services. These additional areas are planned for future exploration.</p></div><div className="future-grid">{future.map(([Icon,title]) => <article className="future-card" key={title}><Icon size={25} strokeWidth={1.3}/><h3>{title}</h3><span>Planned</span></article>)}</div><div className="vision-note"><Building2 size={19}/><p>One company. One website. Each service with its own clear focus.</p></div></div></section>

      <section className="section faq-section"><div className="container faq-layout"><div><span className="eyebrow">Good questions</span><h2>A clearer<br/><span className="muted">starting point.</span></h2></div><div className="faq-list">{faqs.map(([question,answer],i) => <article className={`faq-item ${faqOpen === i ? 'is-open' : ''}`} key={question}><h3><button aria-expanded={faqOpen === i} aria-controls={`faq-answer-${i}`} onClick={() => setFaqOpen(faqOpen === i ? null : i)}>{question}<Plus size={20}/></button></h3><div id={`faq-answer-${i}`} hidden={faqOpen !== i}><p>{answer}</p></div></article>)}</div></div></section>

      <section id="contact" className="contact-section"><div className="container contact-inner"><div><span className="eyebrow">Let’s start with a conversation</span><h2>What’s your<br/><em>next move?</em></h2><p>Tell us what you want to improve, build or explore.<br/>A useful conversation starts with a little context.</p></div><div className="contact-actions"><button className="button button-dark" onClick={() => enquire()}>Prepare a project brief <Plus size={18}/></button><a className="contact-link" href={siteConfig.founder.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18}/> Connect with Rana on LinkedIn</a><small>Business enquiries only.<br/>Please do not send patient records or sensitive information.</small></div></div></section>
    </main>

    <footer className="site-footer"><div className="container"><div className="footer-top"><Brand footer/><p>Expertise, connected.<br/>Possibility, considered.</p><a href="#home" className="back-top">Back to top ↑</a></div><div className="footer-bottom"><span>© {new Date().getFullYear()} {siteConfig.name}</span><span>Working brand · Concept preview</span><span>Healthcare operations & digital capability</span></div></div></footer>
    <ServiceDialog service={service} onClose={() => setService(null)} onEnquire={enquire}/>
    <BriefDialog open={briefOpen} initialService={briefService} onClose={() => setBriefOpen(false)}/>
  </>;
}

createRoot(document.getElementById('root')).render(<React.StrictMode><App/></React.StrictMode>);
