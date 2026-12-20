import { useState, type FormEvent } from 'react';

const whatsappUrl = `https://wa.me/923411198663?text=${encodeURIComponent('Hello Abubakar, I found your portfolio and would like to connect.')}`;

function WhatsAppIcon() {
  return (
    <svg className="whatsapp-icon" viewBox="0 0 24 24" aria-hidden="true" focusable="false">
      <path d="M20.52 3.48A11.86 11.86 0 0 0 12.08 0C5.5 0 .15 5.35.15 11.93c0 2.1.55 4.15 1.6 5.95L.05 24l6.26-1.64a11.93 11.93 0 0 0 5.77 1.47h.01c6.58 0 11.93-5.35 11.94-11.93a11.86 11.86 0 0 0-3.51-8.42ZM12.09 21.8h-.01a9.9 9.9 0 0 1-5.04-1.38l-.36-.21-3.72.98.99-3.63-.23-.37a9.9 9.9 0 0 1-1.52-5.26c0-5.45 4.44-9.89 9.9-9.89a9.82 9.82 0 0 1 7 2.9 9.82 9.82 0 0 1 2.89 7c0 5.46-4.44 9.9-9.9 9.9Z" />
      <path d="M17.53 14.42c-.3-.15-1.76-.87-2.03-.97-.27-.1-.47-.15-.67.15-.2.3-.77.97-.94 1.17-.17.2-.35.22-.65.07-.3-.15-1.26-.46-2.4-1.48-.89-.8-1.49-1.79-1.66-2.09-.17-.3-.02-.46.13-.61.13-.13.3-.35.45-.52.15-.17.2-.3.3-.5.1-.2.05-.37-.02-.52-.08-.15-.67-1.62-.92-2.22-.24-.58-.49-.5-.67-.51h-.57c-.2 0-.52.07-.8.37-.27.3-1.04 1.02-1.04 2.49s1.07 2.89 1.22 3.09c.15.2 2.1 3.22 5.09 4.51.71.31 1.26.5 1.69.64.71.23 1.36.2 1.88.12.57-.08 1.76-.72 2.01-1.42.25-.7.25-1.3.17-1.42-.07-.13-.27-.2-.57-.35Z" />
    </svg>
  );
}
const skills = [
  { title: 'Pharmacy operations', items: ['Pharmacy operations and management', 'Medicine purchasing and procurement', 'Inventory and stock management', 'Sales management', 'Customer handling'] },
  { title: 'Excel and data', items: ['Microsoft Excel', 'Sales reports and charts', 'Profit and profit margin analysis', 'Data entry and data management'] },
  { title: 'Creative and learning', items: ['CapCut video editing', 'Beginner-level AI', 'Beginner-level web development'] },
];

function ContactForm() {
  const [status, setStatus] = useState('');
  const endpoint = import.meta.env.VITE_FORMSPREE_ENDPOINT?.trim();

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    if (!endpoint) {
      setStatus('The form is not connected yet. Please use the email contact option or check back later.');
      return;
    }
    setStatus('Sending your message…');
    try {
      const response = await fetch(endpoint, {
        method: 'POST',
        body: new FormData(form),
        headers: { Accept: 'application/json' },
      });
      if (!response.ok) {
        setStatus(`Form service returned HTTP ${response.status}. Please try again or use the email contact option.`);
        return;
      }
      form.reset();
      setStatus('Thank you. Your message was sent.');
    } catch {
      setStatus('A network error prevented your message from being sent. Please check your connection and try again.');
    }
  }
  return (
    <form className="contact-form" onSubmit={submit}>
      <label>Name<input name="name" autoComplete="name" required maxLength={100} /></label>
      <label>Email<input name="email" type="email" autoComplete="email" required maxLength={200} /></label>
      <label>Subject<input name="subject" required maxLength={160} /></label>
      <label>Message<textarea name="message" rows={5} required maxLength={4000} /></label>
      <button className="button button-primary" type="submit">Send message <span aria-hidden="true">↗</span></button>
      <p className="form-note" role="status" aria-live="polite">{status || (endpoint ? 'Your details will be sent securely to the configured form service.' : 'Email delivery is not configured yet. Add a Formspree endpoint to enable delivery.')}</p>
      <p className="privacy-note">Submitting this form shares your message and email address with Formspree for delivery.</p>
    </form>
  );
}

function App() {
  const [profilePhotoFailed, setProfilePhotoFailed] = useState(false);
  return (
    <>
      <header className="site-header">
        <a className="brand" href="#home" aria-label="Abubakar Qureshi home"><span className="brand-mark">AQ</span><span>Abubakar Qureshi</span></a>
        <nav aria-label="Main navigation">
          <a href="#about">About</a><a href="#skills">Skills</a><a href="#experience">Experience</a><a href="#projects">Projects</a><a className="nav-contact" href="#contact">Contact <span aria-hidden="true">↗</span></a>
        </nav>
      </header>
      <main>
        <section className="hero section-shell" id="home">
          <div className="hero-copy reveal">
            <p className="eyebrow"><span className="status-dot" /> Pharmacy operations · Excel & data</p>
            <h1>Good records help<br />good work <span>move forward.</span></h1>
            <p className="hero-intro">I’m Abubakar Qureshi, a pharmacy operations specialist with more than five years of hands-on experience, and a focus on clear, useful business data.</p>
            <div className="hero-actions"><a className="button button-primary" href="#projects">Explore my work <span aria-hidden="true">↘</span></a><a className="text-link" href="#about">More about me <span aria-hidden="true">↓</span></a></div>
            <div className="hero-meta"><span><strong>5+</strong> years in pharmacy operations</span><span className="meta-rule" /><span><strong>6+</strong> years of pharmacy records in Excel</span></div>
          </div>
          <div className="hero-visual reveal">
            <div className="portrait-frame"><div className="portrait-placeholder">
              {profilePhotoFailed ? <><span className="portrait-initials">AQ</span><span className="portrait-caption">Add photo to public/images/profile.png</span></> : <img className="profile-photo" src="/images/profile.png" alt="Portrait of Abubakar Qureshi" onError={() => setProfilePhotoFailed(true)} />}
            </div><span className="portrait-ring ring-one" /><span className="portrait-ring ring-two" /></div>
            <div className="photo-note"><span className="note-icon">✳</span><span>Operations minded<br />Data curious</span></div>
            <span className="visual-index">01 / PROFILE</span>
          </div>
          <a className="scroll-cue" href="#about"><span /> Scroll to explore</a>
        </section>

        <section className="section section-light" id="about">
          <div className="section-shell about-grid">
            <div><p className="eyebrow eyebrow-dark">01 — About me</p><h2>Practical experience.<br /><span>Thoughtful data.</span></h2></div>
            <div className="about-copy"><p className="lead">I work across the everyday details that keep pharmacy operations moving, from procurement and stock records to sales and customer handling.</p><p>I maintain more than six years of pharmacy business records in Excel. I’m interested in making that information easier to understand through organized data, useful reports, and clear charts.</p><p>I’m also learning about AI and web development, and building my skills step by step.</p><a className="text-link text-link-dark" href="#contact">Let’s connect <span aria-hidden="true">↗</span></a></div>
            <div className="about-stamp"><span>Hands-on</span><strong>PHARMACY<br />OPERATIONS</strong><span>Records · Stock · Sales</span></div>
          </div>
        </section>

        <section className="section section-navy" id="skills">
          <div className="section-shell"><div className="section-heading"><div><p className="eyebrow">02 — Skills & services</p><h2>What I can <span>help with.</span></h2></div><p>Organized operations and practical data support for day-to-day business needs.</p></div>
            <div className="skill-grid">{skills.map((group, index) => <article className="skill-card" key={group.title}><span className="card-index">0{index + 1}</span><h3>{group.title}</h3><ul>{group.items.map((item) => <li key={item}><span aria-hidden="true">↗</span>{item}</li>)}</ul></article>)}</div>
          </div>
        </section>

        <section className="section section-muted" id="experience">
          <div className="section-shell experience-grid"><div><p className="eyebrow eyebrow-dark">03 — Experience</p><h2>Grounded in<br /><span>daily operations.</span></h2><p className="experience-summary">More than five years of hands-on pharmacy operations and management experience.</p></div>
            <div className="experience-list"><article><span className="experience-count">01</span><div><h3>Pharmacy operations & management</h3><p>Supporting the practical flow of pharmacy work, including medicine purchasing, stock management, sales, and customer handling.</p></div></article><article><span className="experience-count">02</span><div><h3>Business records & reporting</h3><p>Maintaining more than six years of pharmacy business records in Excel, with an interest in useful sales reports, charts, and margin analysis.</p></div></article></div>
          </div>
        </section>

        <section className="section section-light projects-section" id="projects">
          <div className="section-shell"><div className="section-heading section-heading-dark"><div><p className="eyebrow eyebrow-dark">04 — Featured project</p><h2>Making business records<br /><span>easier to work with.</span></h2></div><p>A practical area of work shaped by real pharmacy record-keeping experience.</p></div>
            <article className="project-card"><div className="project-art" aria-label="Illustrative spreadsheet-style graphic"><div className="sheet-window"><div className="sheet-top"><span /><span /><span /><i>WORKBOOK / OVERVIEW</i></div><div className="sheet-title">Pharmacy business records</div><div className="sheet-subtitle">Sales & inventory management</div><div className="sheet-grid"><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /><span /></div><div className="sheet-chart"><i /><i /><i /><i /><i /><i /><i /></div></div><span className="art-tag">EXCEL · RECORDS · REPORTING</span></div>
              <div className="project-copy"><p className="eyebrow eyebrow-dark">PROJECT 01</p><h3>Pharmacy Sales & Inventory Management</h3><p>I maintain more than six years of pharmacy business records in Excel. This featured project highlights the sales and inventory record-keeping work, with a focus on organized information that can support reporting and review.</p><div className="project-tags"><span>Sales records</span><span>Inventory</span><span>Excel</span><span>Reports & charts</span></div><p className="project-privacy">Private pharmacy records and identifying business information are not displayed here.</p></div>
            </article>
          </div>
        </section>

        <section className="section contact-section" id="contact">
          <div className="section-shell contact-grid"><div><p className="eyebrow">05 — Contact</p><h2>Have a project<br />or a question?</h2><p className="contact-intro">For conversations about pharmacy operations, Excel and data management, or related opportunities, send me a message.</p><div className="contact-direct"><span className="direct-icon">✉</span><span><small>Prefer email?</small><br /><a href="mailto:qabubaker67@gmail.com">qabubaker67@gmail.com</a></span></div>              <a className="button whatsapp-cta" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Abubakar on WhatsApp. Opens in a new tab."><WhatsAppIcon />Chat on WhatsApp</a>
              <p className="contact-setup">WhatsApp opens with a short greeting ready to send.</p></div><div className="form-panel"><div className="form-panel-heading"><h3>Send a message</h3><span>All fields required</span></div><ContactForm /></div></div>
        </section>
      </main>
      <a className="whatsapp-float" href={whatsappUrl} target="_blank" rel="noopener noreferrer" aria-label="Chat with Abubakar on WhatsApp. Opens in a new tab."><WhatsAppIcon /><span className="whatsapp-tooltip">Chat on WhatsApp</span></a>      <footer className="site-footer"><a className="brand footer-brand" href="#home"><span className="brand-mark">AQ</span><span>Abubakar Qureshi</span></a><span>Pharmacy operations · Excel & data management</span><a href="#home">Back to top ↑</a></footer>
    </>
  );
}

export default App;
