import React from 'react';
import { Activity, Braces, Check, ChartNoAxesCombined, Layers3, Workflow, ShieldCheck, Plus } from 'lucide-react';
import { services } from './siteConfig';

export const servicePages = {
  healthcare: {
    file: 'healthcare-billing.html', icon: Activity, theme: 'healthcare',
    title: 'Healthcare billing support',
    headline: <>Bring clarity to<br/>your billing <em>operations.</em></>,
    intro: 'Structured support for the administrative work behind healthcare revenue: organised workflows, reconciled records and reporting your team can act on.',
    audience: ['Medical practices', 'Billing & RCM companies', 'Healthcare operations teams'],
    capabilities: [
      ['Billing workflow support', 'Organise work queues, check administrative completeness and track outstanding actions against an agreed process.', 'Documented task queues and exception logs'],
      ['Payment reconciliation', 'Compare approved payment records, identify mismatches and prepare discrepancies for the client’s review.', 'Reconciliation summaries and review lists'],
      ['Accounts-receivable tracking', 'Bring structure to ageing reports, follow-up priorities and the status of unresolved balances.', 'Ageing views and follow-up trackers'],
      ['Denial & exception reporting', 'Categorise supplied denial information, track recurring issues and make review priorities visible.', 'Exception registers and trend reports'],
      ['Operational dashboards', 'Turn approved operational data into clear views of workload, turnaround and outstanding items.', 'Management dashboards and regular reports'],
      ['Process documentation', 'Map handoffs, record working instructions and establish checkpoints so work is easier to review.', 'Workflow maps, SOPs and review checklists'],
    ],
    workflow: [
      ['Understand your operation', 'Review the workflow, systems, bottlenecks and the precise administrative support required.'],
      ['Agree the delivery conditions', 'Confirm specialist review, access permissions, applicable safeguards, agreements and offshore approval before data access.'],
      ['Start with a defined scope', 'Agree a bounded set of tasks, review criteria, reporting format and communication rhythm.'],
      ['Review before expanding', 'Review accuracy, exceptions and turnaround with the client before increasing the workload.'],
    ],
    exampleTitle: 'A clearer reconciliation workflow',
    example: 'An operations team receives payment files and needs an organised view of discrepancies. We define a reconciliation format, track exceptions and prepare a summary for the designated reviewer.',
    outputs: ['A reconciled working file', 'An exception list for review', 'A concise management summary'],
    boundary: 'The initial offer centres on administrative support, reconciliation and reporting. Coding, clinical decisions, claim submission and payer contact require separately agreed expertise, authorisation and review. Patient-data access is subject to applicable HIPAA safeguards, appropriate agreements and the client’s offshore and system-access approvals. This preview does not claim HIPAA certification.',
    cta: 'Let’s understand your billing workflow.',
  },
  technology: {
    file: 'it-software.html', icon: Braces, theme: 'technology',
    title: 'IT & software',
    headline: <>Better software.<br/>More time for <em>your business.</em></>,
    intro: 'Websites, business applications, automation and AI-assisted tools built around the work you need to get done.',
    audience: ['Growing businesses', 'Professional service firms', 'Operations teams'],
    capabilities: [
      ['Business websites', 'Present your company with clear service pages, responsive layouts and a simple route for enquiries.', 'A focused, responsive web presence'],
      ['Business applications', 'Replace scattered spreadsheets and repeated manual steps with tools built around your process.', 'Portals, internal tools and workflow apps'],
      ['Workflow automation', 'Connect routine steps, reduce repeated data entry and make handoffs easier to track.', 'Automated tasks with review checkpoints'],
      ['AI-assisted tools', 'Explore document assistance, knowledge search and task support with clear boundaries and human review.', 'Demonstrable AI workflows using approved data'],
      ['Dashboards & reporting', 'Bring approved data together so teams can see priorities and make informed operational decisions.', 'Useful reporting views and dashboards'],
      ['System integrations', 'Connect compatible tools through agreed interfaces and document how data moves between them.', 'Connected systems and documented handovers'],
    ],
    workflow: [
      ['Define the problem', 'Understand the users, current workflow and what a useful improvement would look like.'],
      ['Design the first version', 'Agree the scope, user journey, integrations, data boundaries and acceptance criteria.'],
      ['Build and demonstrate', 'Develop a working version and review it with the people who will use it.'],
      ['Launch and improve', 'Complete agreed checks, document the handover and prioritise improvements from real feedback.'],
    ],
    exampleTitle: 'From manual updates to one useful view',
    example: 'A service team tracks enquiries across separate files. We map the process and build a focused tool to record requests, assign the next action and display outstanding work.',
    outputs: ['A working application', 'A clear operational dashboard', 'A documented handover'],
    boundary: 'Technology choices, hosting, integrations, support and data handling are agreed for each project. AI outputs are reviewed where required; demonstrations use fictional or approved non-sensitive information.',
    cta: 'What would you like to build or improve?',
  },
};

export function ServiceVisual({ type }) {
  return type === 'healthcare' ? <div className="billing-board" role="img" aria-label="Illustrative billing workflow, not live client data">
    <div className="board-heading"><Activity size={21}/><span>Billing operations</span><span className="board-example">Illustration</span></div>
    <div className="board-flow"><span>Records</span><i/><span>Reconcile</span><i/><span>Review</span></div>
    <div className="board-row"><span className="board-icon"><Check size={16}/></span><div><strong>Payment reconciliation</strong><span>Compare records. Surface discrepancies.</span></div></div>
    <div className="board-row"><span className="board-icon"><ChartNoAxesCombined size={16}/></span><div><strong>Exception reporting</strong><span>Clear priorities for the next action.</span></div></div>
    <div className="board-bars" aria-hidden="true">{[48,72,57,88,67,93,79,100,86].map((height,i)=><span key={i} style={{height:`${height}%`}}/>)}</div>
    <div className="board-bottom"><span>Structured work</span><span>Visible progress</span></div>
  </div> : <div className="software-board" role="img" aria-label="Illustrative software workflow">
    <div className="board-heading"><Braces size={21}/><span>Business, connected</span><span className="board-example">Illustration</span></div>
    <div className="system-flow"><span><Layers3 size={27}/><small>Your process</small></span><i/><span className="system-core"><Braces size={36}/><small>Your solution</small></span><i/><span><Workflow size={27}/><small>Better flow</small></span></div>
    <div className="code-preview" aria-hidden="true"><span><b>understand</b>(business.need)</span><span><b>build</b>(useful.solution)</span><span><b>review</b>(real.feedback)</span></div>
    <div className="board-bottom"><span>Designed around people</span><span>Built for purpose</span></div>
  </div>;
}

export function ServiceCards() {
  return <div className="service-grid service-grid-expanded">{Object.entries(servicePages).map(([key,page])=>{
    const Icon = page.icon;
    return <article className={`service-card ${page.theme}-card expanded-card`} key={key}>
      <div className="service-top"><span className="service-type">{services[key].eyebrow}</span><Icon size={28} strokeWidth={1.4}/></div>
      <h3><a href={`./${page.file}`}>{page.title}</a></h3><p>{key==='healthcare' ? 'Billing workflows, payment reconciliation and reporting that bring structure to healthcare operations.' : 'Websites, applications, automation and AI-assisted tools shaped around your business.'}</p>
      <div className="service-pills">{(key==='healthcare' ? ['Billing support','Reconciliation','Revenue reporting'] : ['Web & applications','Automation','AI tools']).map(label=><span key={label}>{label}</span>)}</div>
      <ServiceVisual type={key}/>
      <div className="service-bottom"><a className="service-page-link" href={`./${page.file}`}>Explore {key==='healthcare' ? 'healthcare billing' : 'IT & software'} <Plus size={19}/></a></div>
    </article>;
  })}</div>;
}

export function ServicesIndex({ onEnquire }) {
  return <>
    <section className="services-hub-hero"><div className="container"><a className="breadcrumb" href="./">Home /</a><span className="eyebrow">Our services</span><h1>Specialist focus.<br/><em>Practical possibilities.</em></h1><p>Explore healthcare billing support and digital solutions under one consultancy. Start with the business need, then define the right service.</p></div></section>
    <section className="section services-section services-hub-grid"><div className="container"><ServiceCards/></div></section>
    <section className="section service-selection"><div className="container selection-inner"><div><span className="eyebrow">A connected approach</span><h2>Operations and technology.<br/><span className="muted">Better together.</span></h2></div><div><p>A billing workflow may need clearer reporting. A growing business may need a better internal tool. We look at both the process and the technology, then agree a focused starting point.</p><button className="button button-primary" onClick={()=>onEnquire()}>Discuss your requirement <Plus size={18}/></button></div></div></section>
  </>;
}

export function ServiceLanding({ type, onEnquire }) {
  const page = servicePages[type]; const Icon = page.icon; const other = servicePages[type==='healthcare'?'technology':'healthcare'];
  return <>
    <section className={`detail-hero detail-${page.theme}`}><div className="container"><div className="breadcrumbs"><a href="./">Home</a><span>/</span><a href="./services.html">Services</a><span>/</span><span>{page.title}</span></div><div className="detail-hero-grid"><div><span className="eyebrow">{services[type].eyebrow}</span><h1>{page.headline}</h1><p>{page.intro}</p><button className="button button-primary" onClick={()=>onEnquire(page.title)}>Discuss {type==='healthcare'?'billing support':'your project'} <Plus size={18}/></button></div><ServiceVisual type={type}/></div><div className="audience-row"><span>Designed for</span>{page.audience.map(item=><strong key={item}>{item}</strong>)}</div></div></section>
    <section className="section capability-section"><div className="container"><div className="section-intro"><div><span className="eyebrow">What we can support</span><h2>Clear services.<br/><span className="muted">Tangible deliverables.</span></h2></div><p>Choose a defined area of work. Each engagement has an agreed scope, review process and output.</p></div><div className="capability-grid">{page.capabilities.map(([title,copy,output])=><article key={title}><Icon size={24} strokeWidth={1.4}/><h3>{title}</h3><p>{copy}</p><div className="capability-output"><Check size={16}/><span>{output}</span></div></article>)}</div></div></section>
    <section className="section detail-process"><div className="container"><div className="section-intro"><div><span className="eyebrow">How we work</span><h2>A structured path<br/><span className="muted">from need to delivery.</span></h2></div></div><div className="detail-steps">{page.workflow.map(([title,copy])=><article key={title}><span className="process-node"><Check size={18}/></span><h3>{title}</h3><p>{copy}</p></article>)}</div></div></section>
    <section className="section detail-example"><div className="container example-layout"><div><span className="eyebrow">Illustrative engagement</span><h2>{page.exampleTitle}</h2><p>{page.example}</p><small>A possible engagement scenario, not a client case study.</small></div><div className={`example-output example-${page.theme}`}><Layers3 size={29}/><h3>What the work produces</h3>{page.outputs.map(item=><p key={item}><Check size={18}/>{item}</p>)}</div></div></section>
    <section className="delivery-note"><div className="container"><ShieldCheck size={25}/><div><h3>Scope and readiness before delivery</h3><p>{page.boundary}</p></div></div></section>
    <section className="service-detail-cta"><div className="container"><span className="eyebrow">Let’s start with the need</span><h2>{page.cta}</h2><p>Share a little business context and we can discuss a practical next step.</p><button className="button button-dark" onClick={()=>onEnquire(page.title)}>Prepare a project brief <Plus size={18}/></button><a href={`./${other.file}`}>Also explore {other.title}</a></div></section>
  </>;
}
