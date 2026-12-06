import Image from "next/image";
import { ContactForm } from "@/components/contact-form";
import { Header } from "@/components/header";

const projects = [
  { no: "01", title: "SME POS & Inventory", category: "Full-Stack Business System", desc: "Sales, stock, reports, roles and barcode workflows in one offline-ready operating system.", stack: ["React Native", "Spring Boot", "MySQL", "JWT"], image: "/projects/pos-inventory-sample.webp", alt: "Sample point-of-sale and inventory dashboard interface", featured: true },
  { no: "02", title: "AI Contract Manager", category: "AI & Business Automation", desc: "Document processing, reminders, dashboards and intelligent search for contract operations.", stack: ["Python", "LLM", "SQLite", "Automation"], image: "/projects/ai-contract-manager-sample.webp", alt: "Sample AI contract management dashboard interface" },
  { no: "03", title: "Coffee Ordering App", category: "Full-Stack Web App", desc: "A smooth customer ordering flow with menu, admin controls and live order tracking.", stack: ["Next.js", "TypeScript", "Supabase"], image: "/projects/coffee-ordering-sample.webp", alt: "Sample mobile coffee ordering application interface" },
  { no: "04", title: "Approval Automation", category: "Enterprise Automation", desc: "Multi-level approval workflows, notifications and custom operational dashboards.", stack: ["ServiceNow", "Flow Designer", "REST API"], image: "/projects/approval-automation-sample.webp", alt: "Sample enterprise approval automation dashboard interface" },
  { no: "05", title: "Infrastructure Automation", category: "Enterprise Operations", desc: "Reliable job execution workflows connecting infrastructure and enterprise systems.", stack: ["Exastro", "Ansible", "REST / JSON"], image: "/projects/infrastructure-automation-sample.webp", alt: "Sample infrastructure automation operations dashboard" },
];

const services = [
  ["01", "Business Websites", "Credible, responsive company sites, landing pages and service experiences built to convert."],
  ["02", "Custom Web Apps", "Purpose-built POS, inventory, booking, CRM, dashboards and internal business tools."],
  ["03", "Full-Stack Systems", "Complete products spanning frontend, backend, APIs, authentication, databases and deployment."],
  ["04", "Business Automation", "Connected workflows that remove repetitive tasks, approvals, notifications and data processing."],
  ["05", "AI Integration", "Practical chatbots, document search, assistants and AI-powered workflows inside real products."],
];

const skills = [
  ["Frontend", "React · Next.js · TypeScript · JavaScript · Tailwind CSS"], ["Backend", "Spring Boot · Java · Python · REST APIs"], ["Database", "MySQL · PostgreSQL · SQLite · Supabase"], ["Automation", "ServiceNow · Ansible · Exastro · n8n"], ["AI", "LLM Integration · AI Chatbots · Document Analysis · Local AI"], ["Tools & Mobile", "Docker · Git · GitHub · Linux · React Native · Expo"],
];

export default function Home() {
  return <main><Header />
    <section id="home" className="hero shell">
      <div className="eyebrow-row"><span>✳ FULL-STACK DEVELOPER</span><span>AVAILABLE FOR FREELANCE <b>⟶</b></span></div>
      <div className="hero-word" aria-label="Portfolio">PORTFOLIO</div>
      <div className="hero-grid">
        <div className="hero-copy"><p className="kicker">HELLO, I&apos;M</p><h1>HTETAUNG<br />WAI</h1><p className="accent-line">WEB APPS · AUTOMATION · AI</p><p className="intro">I build modern websites, custom web applications, and automation solutions that help businesses work more efficiently.</p><div className="hero-actions"><a className="button solid" href="#projects">View my work</a><a className="button" href="#contact">Start a project</a></div></div>
        <div className="portrait-wrap"><div className="sun" /><Image className="portrait" src="/profile-halfbody.png" width={1086} height={1448} quality={100} sizes="(max-width: 900px) 100vw, 760px" priority alt="Portfolio owner half-body portrait" /><div className="availability"><span>OPEN FOR</span><strong>NEW<br />PROJECTS</strong></div></div>
        <div className="side-note"><span>FULL-STACK</span><i /><span>DIGITAL SOLUTIONS</span></div>
      </div>
      <div className="trust-strip"><span>FULL-STACK DEVELOPMENT</span><span>BUSINESS AUTOMATION</span><span>AI INTEGRATION</span><span>WEB APPLICATIONS</span></div>
    </section>

    <section id="about" className="section shell ruled about"><div><p className="section-index">01 / ABOUT</p><h2>TECHNOLOGY WITH<br /><em>BUSINESS PURPOSE.</em></h2></div><div className="about-copy"><p className="quote">“</p><p className="lead">I turn business requirements into reliable digital products—across interfaces, APIs, databases, automation and AI.</p><p>I enjoy solving practical problems, building complete systems, learning new technology and automating repetitive work. The result is technology that feels clear to use and makes the business behind it run better.</p><div className="facts"><span><small>LOCATION</small>Hlaing, Yangon</span><span><small>WORK MODE</small>REMOTE WORLDWIDE</span><span><small>STATUS</small>AVAILABLE FOR FREELANCE</span></div><span className="text-link disabled">DOWNLOAD CV — COMING SOON ↗</span></div></section>

    <section id="services" className="section shell ruled"><div className="section-heading"><div><p className="section-index">02 / SERVICES</p><h2>WHAT I<br /><em>BUILD</em></h2></div><p>From a focused public website to the operating system behind a business.</p></div><div className="service-list">{services.map(([n,t,d]) => <article key={n} className="service"><span>{n}</span><h3>{t}</h3><p>{d}</p><span className="arrow">↗</span></article>)}</div></section>

    <section id="projects" className="section shell ruled projects"><div className="section-heading"><div><p className="section-index">03 / SELECTED WORK</p><h2>FEATURED<br /><em>PROJECTS</em></h2></div><p>A selection of systems designed around real workflows, useful automation and measurable clarity.</p></div><div className="project-grid">{projects.map((p) => <article className={`project ${p.featured ? "featured" : ""}`} key={p.no}><div className="project-visual"><Image className="project-image" src={p.image} alt={p.alt} fill sizes={p.featured ? "(max-width: 900px) 100vw, 1440px" : "(max-width: 900px) 100vw, 720px"} /><span className="project-sample">SAMPLE CONCEPT</span><span className="project-open">CASE STUDY ↗</span></div><div className="project-meta"><span>{p.no}</span><div><h3>{p.title}</h3><small>{p.category}</small></div></div><p>{p.desc}</p><div className="tags">{p.stack.map(s => <span key={s}>{s}</span>)}</div><div className="project-links"><span>View project — preview soon</span><span>GitHub — private / soon</span></div></article>)}</div></section>

    <section id="process" className="section shell ruled process"><div><p className="section-index">04 / PROCESS</p><h2>FROM PROBLEM<br /><em>TO PRODUCT.</em></h2></div><ol>{[["Understand","Clarify the business problem and requirements."],["Plan","Define scope, architecture and the right solution."],["Build","Create the interface, system and integrations."],["Test","Verify reliability, responsiveness and experience."],["Launch","Deploy, improve and support what we built."]].map(([a,b],i)=><li key={a}><span>0{i+1}</span><h3>{a}</h3><p>{b}</p></li>)}</ol></section>

    <section id="skills" className="section shell ruled skills"><div className="section-heading"><div><p className="section-index">05 / EXPERTISE</p><h2>SKILLS &<br /><em>SYSTEMS</em></h2></div><p>Flexible across the stack, focused on choosing tools that fit the work.</p></div><div className="skill-grid">{skills.map(([a,b])=><article key={a}><span className="skill-icon">{a.slice(0,2).toUpperCase()}</span><h3>{a}</h3><p>{b}</p></article>)}</div></section>

    <section className="section shell ruled why"><div><p className="section-index">06 / WHY ME</p><h2>BUILT FOR<br /><em>THE LONG RUN.</em></h2></div><div className="why-grid">{[["Business-focused","I solve the business problem, not just the technical ticket."],["Full-stack capable","One connected view across frontend, backend, data, APIs and deployment."],["Automation mindset","I actively find ways to reduce friction and repetitive work."],["Long-term thinking","Maintainable foundations that leave room for tomorrow’s improvements."]].map(([a,b],i)=><article key={a}><span>0{i+1}</span><h3>{a}</h3><p>{b}</p></article>)}</div></section>

    <section className="section shell ruled testimonials"><p className="section-index">07 / CLIENT WORDS</p><h2>TRUST IS EARNED,<br /><em>NOT INVENTED.</em></h2><p>Client testimonials will be added here after completed engagements.</p></section>

    <section id="contact" className="section shell ruled contact"><div className="contact-title"><p className="section-index">08 / CONTACT</p><h2>HAVE A PROJECT<br />IN <em>MIND?</em></h2><p>Whether you need a website, custom web application, automation workflow, or AI-powered solution, let&apos;s discuss how I can help.</p><div className="contact-details"><a href="mailto:dev.htetaungwai@gmail.com"><small>EMAIL</small><span>dev.htetaungwai@gmail.com</span><b>↗</b></a><a href="https://www.linkedin.com/in/htet-aung-wai-45538942a" target="_blank" rel="noreferrer"><small>LINKEDIN</small><span>linkedin.com/in/htet-aung-wai-45538942a</span><b>↗</b></a><a href="https://github.com/haw-hub" target="_blank" rel="noreferrer"><small>GITHUB</small><span>github.com/haw-hub</span><b>↗</b></a></div></div><ContactForm /></section>
    <footer className="footer shell"><div><strong>HTETAUNGWAI</strong><p>Full-Stack Web Developer | Web Apps, Automation & AI Solutions</p></div><div><a href="#home">Back to top ↑</a><p>Built with Next.js and TypeScript · © {new Date().getFullYear()}</p></div></footer>
  </main>;
}
