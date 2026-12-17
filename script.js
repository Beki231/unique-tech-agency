<!DOCTYPE html>
<html lang="en">
<head>
  <meta charset="UTF-8" />
  <meta name="viewport" content="width=device-width, initial-scale=1.0" />
  <title>Unique Tech Agency | Building Digital Solutions. Growing Businesses.</title>
  <link rel="stylesheet" href="style.css" />
</head>
<body>
  <header class="navbar">
    <div class="container nav-inner">
      <a href="#home" class="brand">UNIQUE TECH <span>AGENCY</span></a>
      <nav class="nav-links" aria-label="Primary Navigation">
        <a href="#about">About</a>
        <a href="#services">Services</a>
        <a href="#projects">Projects</a>
        <a href="#why-us">Why Us</a>
        <a href="#contact" class="nav-cta">Contact</a>
      </nav>
    </div>
  </header>

  <main>
    <!-- 01. Home / Hero -->
    <section id="home" class="hero">
      <div class="container hero-grid">
        <div class="hero-content">
          <span class="badge">Ethiopian & International Clients</span>
          <h1>Building Digital Solutions. Growing Businesses.</h1>
          <p>
            Unique Tech Agency builds custom websites, Telegram bots and automation systems,
            and targeted digital marketing campaigns designed to turn attention into real growth.
          </p>
          <div class="hero-actions">
            <a href="#contact" class="btn btn-primary">Start a Project</a>
            <a href="#projects" class="btn btn-secondary">View Demo Projects</a>
          </div>
        </div>

        <div class="hero-card">
          <div class="metric-box">
            <span class="metric-label">Core Capabilities</span>
            <strong class="metric-value">Web • Bots • Growth</strong>
            <span class="metric-note">Tailored systems for modern teams</span>
          </div>
          <ul class="hero-highlights">
            <li>Custom Websites & Landing Pages</li>
            <li>Telegram Bots & Order Workflows</li>
            <li>Direct Telegram Handoff (@Aropc)</li>
          </ul>
        </div>
      </div>
    </section>

    <!-- 02. About Us -->
    <section id="about" class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">01 / About Us</span>
          <h2>Practical Technology Built for Real Results</h2>
          <p>
            Unique Tech Agency is an online digital solutions agency serving businesses,
            channel owners, and founders across Ethiopia and global markets. We combine
            software engineering, automation, and digital promotion to solve real operational
            and customer-acquisition problems.
          </p>
        </div>
      </div>
    </section>

    <!-- 03. Services -->
    <section id="services" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">02 / Services</span>
          <h2>What We Build & Scale</h2>
        </div>

        <div class="cards-grid">
          <article class="card">
            <h3>Website Development</h3>
            <p>Fast, responsive business websites, landing pages, and clean interfaces tailored to convert visitors.</p>
          </article>
          <article class="card">
            <h3>Telegram Bots & Automation</h3>
            <p>Custom Telegram bots, order and payment workflows, admin notifications, and automated customer flows.</p>
          </article>
          <article class="card">
            <h3>Digital Marketing & Ads</h3>
            <p>Targeted Telegram and online campaigns, promotional copy, and growth execution focused on real leads.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 04. Our Projects (Demos) -->
    <section id="projects" class="section">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">03 / Our Projects</span>
          <h2>Featured Concepts & Demos</h2>
        </div>

        <div class="projects-grid">
          <article class="project-card">
            <span class="project-tag">Demo 01 • Web</span>
            <h3>Business & Agency Website</h3>
            <p>Clean dark-navy and electric-blue agency showcase with structured sections and direct inquiry flow.</p>
          </article>
          <article class="project-card">
            <span class="project-tag">Demo 02 • Telegram Bot</span>
            <h3>Order & P2P Workflow Bot</h3>
            <p>Automated request handling, payment proof steps, and instant operator alerts for fast execution.</p>
          </article>
          <article class="project-card">
            <span class="project-tag">Demo 03 • Marketing</span>
            <h3>Growth & Campaign Funnel</h3>
            <p>Structured promotional messaging and community targeting designed for measurable reach.</p>
          </article>
          <article class="project-card">
            <span class="project-tag">Demo 04 • Portfolio</span>
            <h3>Client Showcase System</h3>
            <p>Clear case-study presentation helping local and international clients evaluate capabilities fast.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 05. Why Choose Us -->
    <section id="why-us" class="section section-alt">
      <div class="container">
        <div class="section-head">
          <span class="eyebrow">04 / Why Choose Us</span>
          <h2>Focused on Speed, Clarity & Reliability</h2>
        </div>

        <div class="cards-grid">
          <article class="card">
            <h3>Direct Communication</h3>
            <p>Work directly with the builder—no layers of delay, clear milestones, and honest scoping.</p>
          </article>
          <article class="card">
            <h3>Custom Architecture</h3>
            <p>Solutions tailored to your actual workflow rather than bloated templates you do not need.</p>
          </article>
          <article class="card">
            <h3>Local & Global Ready</h3>
            <p>Built to support both Ethiopian online businesses and international/Web3 clients smoothly.</p>
          </article>
        </div>
      </div>
    </section>

    <!-- 06. Contact Us -->
    <section id="contact" class="section">
      <div class="container contact-wrap">
        <div class="section-head">
          <span class="eyebrow">05 / Contact Us</span>
          <h2>Start a Project with Unique Tech Agency</h2>
          <p>Fill out your project brief below or message directly on Telegram at <strong>@Aropc</strong>.</p>
        </div>

        <form id="inquiryForm" class="inquiry-form" novalidate>
          <div class="form-row">
            <div class="form-group">
              <label for="clientName">Your Name</label>
              <input type="text" id="clientName" name="name" placeholder="Name or brand" required />
            </div>
            <div class="form-group">
              <label for="clientBudget">Budget (ETB / USD)</label>
              <input type="text" id="clientBudget" name="budget" placeholder="e.g. 8,000 ETB or $150" />
            </div>
          </div>

          <div class="form-group">
            <label for="serviceType">Service</label>
            <select id="serviceType" name="service">
              <option value="Website Development">Website Development</option>
              <option value="Telegram Bot & Automation">Telegram Bot & Automation</option>
              <option value="Digital Marketing & Ads">Digital Marketing & Ads</option>
              <option value="Complete Package">Complete Package</option>
            </select>
          </div>

          <div class="form-group">
            <label for="projectDetails">Project Details</label>
            <textarea id="projectDetails" name="details" rows="4" placeholder="Tell us what you want to build, automate, or promote..." required></textarea>
          </div>

          <div class="form-actions">
            <button type="submit" class="btn btn-primary">Send to Telegram (@Aropc)</button>
            <a href="https://t.me/Aropc" target="_blank" rel="noopener noreferrer" class="btn btn-secondary">
              Open @Aropc
            </a>
          </div>
        </form>
      </div>
    </section>
  </main>

  <footer class="footer">
    <div class="container footer-inner">
      <p>© <span id="year"></span> Unique Tech Agency. All rights reserved.</p>
      <a href="https://t.me/Aropc" target="_blank" rel="noopener noreferrer">Telegram: @Aropc</a>
    </div>
  </footer>

  <div id="toast" class="toast" role="status" aria-live="polite"></div>

  <script src="script.js"></script>
</body>
</html>
